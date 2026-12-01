create table public.rooms (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  code text not null,
  created_at timestamptz not null default now(),
  expires_at timestamptz not null,
  constraint rooms_name_length check (char_length(btrim(name)) between 1 and 40),
  constraint rooms_code_format check (
    code ~ '^[ABCDEFGHJKLMNPQRSTUVWXYZ23456789]{6}$'
  ),
  constraint rooms_code_key unique (code),
  constraint rooms_expires_after_create check (expires_at > created_at)
);

create table public.members (
  id uuid primary key default gen_random_uuid(),
  room_id uuid not null references public.rooms (id) on delete cascade,
  display_name text not null,
  token_hash text not null,
  is_host boolean not null default false,
  created_at timestamptz not null default now(),
  constraint members_display_name_length check (
    char_length(btrim(display_name)) between 1 and 24
  ),
  constraint members_token_hash_format check (token_hash ~ '^[0-9a-f]{64}$'),
  constraint members_token_hash_key unique (token_hash)
);

create unique index members_one_host_per_room on public.members (room_id)
where
  is_host;

alter table public.rooms enable row level security;

alter table public.members enable row level security;
