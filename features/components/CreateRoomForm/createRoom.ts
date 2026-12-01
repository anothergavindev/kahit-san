"use server";

import { createHash, randomBytes } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";

const ROOM_MINUTES = 15;
const CODE_LENGTH = 6;
const CODE_ATTEMPTS = 5;
const NAME_MAX = 40;
const DISPLAY_NAME_MAX = 24;
const CODE_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

interface CreatedRoom {
  code: string;
}

type CreateRoomResult = CreatedRoom | { error: string };

function supabaseServer() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;

  if (!url || !key) {
    throw new Error("Supabase server env is missing.");
  }

  return createClient(url, key, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}

function fieldError(roomName: string, displayName: string) {
  if (roomName.length === 0) return "Add a room name.";
  if (roomName.length > NAME_MAX) {
    return "Room name must be 40 characters or less.";
  }
  if (displayName.length === 0) return "Add your display name.";
  if (displayName.length > DISPLAY_NAME_MAX) {
    return "Display name must be 24 characters or less.";
  }
  return null;
}

function roomCode() {
  const bytes = randomBytes(CODE_LENGTH);
  let code = "";

  for (const byte of bytes) {
    code += CODE_ALPHABET[byte % CODE_ALPHABET.length];
  }

  return code;
}

function isRoomRow(value: unknown): value is { id: string; code: string } {
  if (typeof value !== "object" || value === null) return false;
  if (!("id" in value) || !("code" in value)) return false;

  return typeof value.id === "string" && typeof value.code === "string";
}

async function removeRoom(
  supabase: ReturnType<typeof supabaseServer>,
  roomId: string,
) {
  const removed = await supabase.from("rooms").delete().eq("id", roomId);
  if (removed.error) console.error(removed.error);
}

export async function createRoom(
  roomName: string,
  displayName: string,
): Promise<CreateRoomResult> {
  const name = roomName.trim();
  const display = displayName.trim();
  const invalid = fieldError(name, display);

  if (invalid) return { error: invalid };

  let supabase;

  try {
    supabase = supabaseServer();
  } catch (error) {
    console.error(error);
    return { error: "We couldn't create the room. Try again." };
  }

  const createdAt = new Date();
  const expiresAt = new Date(createdAt.getTime() + ROOM_MINUTES * 60 * 1000);

  for (let attempt = 0; attempt < CODE_ATTEMPTS; attempt++) {
    const code = roomCode();
    const inserted = await supabase
      .from("rooms")
      .insert({
        name,
        code,
        created_at: createdAt.toISOString(),
        expires_at: expiresAt.toISOString(),
      })
      .select("id, code")
      .single();

    if (inserted.error?.code === "23505") continue;

    if (inserted.error || !isRoomRow(inserted.data)) {
      console.error(inserted.error);
      return { error: "We couldn't create the room. Try again." };
    }

    const token = randomBytes(32).toString("base64url");
    const tokenHash = createHash("sha256").update(token).digest("hex");
    const member = await supabase.from("members").insert({
      room_id: inserted.data.id,
      display_name: display,
      token_hash: tokenHash,
      is_host: true,
    });

    if (member.error) {
      console.error(member.error);
      await removeRoom(supabase, inserted.data.id);
      return { error: "We couldn't create the room. Try again." };
    }

    try {
      const jar = await cookies();
      jar.set("member_token", token, {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        path: "/",
        maxAge: ROOM_MINUTES * 60,
      });
    } catch (error) {
      console.error(error);
      await removeRoom(supabase, inserted.data.id);
      return { error: "We couldn't create the room. Try again." };
    }

    return { code: inserted.data.code };
  }

  return { error: "We couldn't create the room. Try again." };
}
