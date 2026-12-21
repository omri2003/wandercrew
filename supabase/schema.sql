-- Thailand trip planner: shared group votes.
-- Run once in Supabase: SQL Editor → New query → paste → Run.
-- kind: place = a liked place, route = a trip-style vote, plan = a member's edited itinerary (JSON).

create table if not exists public.trip_votes (
  trip_id    text not null check (char_length(trip_id) between 12 and 64),
  member     text not null check (char_length(member) between 1 and 40),
  kind       text not null check (kind in ('place', 'route', 'plan','price')),
  item       text not null check (char_length(item) <= 64),
  value      text check (char_length(value) <= 20000),
  updated_at timestamptz not null default now(),
  primary key (trip_id, member, kind, item)
);

alter table public.trip_votes enable row level security;

-- Anyone holding the page's public (anon) key can read and write votes.
-- The long random trip_id in config.js is what keeps your group's votes private:
-- don't post the link publicly.
create policy "read votes"   on public.trip_votes for select to anon using (true);
create policy "add votes"    on public.trip_votes for insert to anon with check (true);
create policy "change votes" on public.trip_votes for update to anon using (true) with check (true);
create policy "remove votes" on public.trip_votes for delete to anon using (true);

-- Live updates when a friend votes.
alter publication supabase_realtime add table public.trip_votes;
