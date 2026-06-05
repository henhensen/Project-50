-- ============================================================
-- Project 50 — Initial Schema
-- Run this in your Supabase SQL editor
-- ============================================================

-- ── challenge_days ──────────────────────────────────────────
-- One row per user per day (day 1–50).
-- habits stored as JSONB: { "wake_up": true, "exercise": false, ... }
create table if not exists challenge_days (
  id           uuid primary key default gen_random_uuid(),
  user_id      uuid references auth.users not null,
  day_number   int  not null check (day_number between 1 and 50),
  date         date not null,
  habits       jsonb not null default '{}',
  journal_note text,
  created_at   timestamptz default now(),
  updated_at   timestamptz default now(),
  unique (user_id, day_number)
);

-- Auto-update updated_at on row change
create or replace function update_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger challenge_days_updated_at
  before update on challenge_days
  for each row execute function update_updated_at();

-- ── milestones ───────────────────────────────────────────────
-- Custom user milestones on any day.
create table if not exists milestones (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid references auth.users not null,
  day_number  int  not null check (day_number between 1 and 50),
  title       text not null,
  description text,
  created_at  timestamptz default now()
);

-- ── Row-Level Security ────────────────────────────────────────
alter table challenge_days enable row level security;
alter table milestones     enable row level security;

-- challenge_days: users can only touch their own rows
create policy "challenge_days: own rows only"
  on challenge_days for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- milestones: users can only touch their own rows
create policy "milestones: own rows only"
  on milestones for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- ── Indexes ───────────────────────────────────────────────────
create index if not exists idx_challenge_days_user_id on challenge_days(user_id);
create index if not exists idx_challenge_days_date    on challenge_days(date);
create index if not exists idx_milestones_user_id     on milestones(user_id);
