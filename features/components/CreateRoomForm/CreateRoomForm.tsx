"use client";

import Image from "next/image";
import { FormEvent, useRef, useState } from "react";
import { Typography } from "antd";
import Button from "@/components/ui/Button/Button";
import HintText from "@/components/ui/HintText/HintText";
import TextField from "@/components/ui/Input/TextField";
import Label from "@/components/ui/Label/Label";
import { createRoom } from "./createRoom";

function CreateRoomForm() {
  const { Title } = Typography;
  const pending = useRef(false);
  const [roomName, setRoomName] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [code, setCode] = useState<string | null>(null);

  async function handleCreate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current) return;

    pending.current = true;
    setLoading(true);
    setError(null);

    try {
      const result = await createRoom(roomName, displayName);

      if ("error" in result) {
        setError(result.error);
        return;
      }

      setCode(result.code);
    } catch (caught) {
      console.error(caught);
      setError("We couldn't create the room. Try again.");
    } finally {
      pending.current = false;
      setLoading(false);
    }
  }

  if (code) {
    return (
      <div className="flex flex-col gap-3 pt-8">
        <Title
          level={2}
          className="mb-0 text-center font-inter text-4xl font-extrabold tracking-[0.2em]"
        >
          {code}
        </Title>
        {/* shortcut: copy says 15 minutes, change it when ROOM_MINUTES in createRoom.ts changes */}
        <HintText text="Share this code. This room closes in 15 minutes." />
      </div>
    );
  }

  return (
    <form className="flex flex-col gap-6 pt-8" onSubmit={handleCreate}>
      <div className="flex flex-col gap-2">
        <Label htmlFor="room-name" text="Room name" />
        <TextField
          id="room-name"
          icon={
            <Image src="/icons/utensils.svg" alt="" width={16} height={16} />
          }
          placeholder="e.g. Lunch crew"
          value={roomName}
          onChange={(event) => setRoomName(event.target.value)}
        />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="display-name" text="Your display name" />
        <TextField
          id="display-name"
          icon={<Image src="/icons/user.svg" alt="" width={16} height={16} />}
          placeholder="e.g. Sam"
          value={displayName}
          onChange={(event) => setDisplayName(event.target.value)}
        />
        <HintText
          align="left"
          text="This is how your friends will see you in the room."
        />
      </div>

      <div className="flex flex-col gap-3 pt-4">
        <Button
          htmlType="submit"
          loading={loading}
          icon={
            <Image src="/icons/arrow-right.svg" alt="" width={16} height={16} />
          }
          label="Create a Room"
        />
        {error ? <HintText tone="error" text={error} /> : null}
        <HintText text="You’ll get a unique code to share." />
      </div>

      <div className="pt-4">
        <HintText
          icon={<Image src="/icons/lock.svg" alt="" width={16} height={16} />}
          text="Just you and the people you invite."
        />
      </div>
    </form>
  );
}

export default CreateRoomForm;
