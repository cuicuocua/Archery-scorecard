
create table if not exists public.sessions (
  id text primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  data jsonb not null,
  updated_at timestamptz not null default now()
);

create index if not exists sessions_user_id_idx on public.sessions(user_id);

alter table public.sessions enable row level security;

create policy "select own sessions" on public.sessions
  for select using (auth.uid() = user_id);

create policy "insert own sessions" on public.sessions
  for insert with check (auth.uid() = user_id);

create policy "update own sessions" on public.sessions
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "delete own sessions" on public.sessions
  for delete using (auth.uid() = user_id);

create table if not exists public.tournaments (
  id text primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  data jsonb not null,
  updated_at timestamptz not null default now()
);

create index if not exists tournaments_user_id_idx on public.tournaments(user_id);

alter table public.tournaments enable row level security;

create policy "select own tournaments" on public.tournaments
  for select using (auth.uid() = user_id);

create policy "insert own tournaments" on public.tournaments
  for insert with check (auth.uid() = user_id);

create policy "update own tournaments" on public.tournaments
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "delete own tournaments" on public.tournaments
  for delete using (auth.uid() = user_id);

create unique index if not exists tournaments_share_token_idx
  on public.tournaments ((data ->> 'shareToken'))
  where data ->> 'shareToken' is not null;

create or replace function public.get_shared_tournament(p_token text)
returns table(data jsonb, updated_at timestamptz)
language sql
security definer
set search_path = public
stable
as $$
  select data, updated_at from public.tournaments
  where data ->> 'shareToken' = p_token
  limit 1;
$$;

grant execute on function public.get_shared_tournament(text) to anon, authenticated;

create or replace function public.identify_participant(p_token text, p_email text, p_name text)
returns table(participant_id text, data jsonb, updated_at timestamptz)
language sql
security definer
set search_path = public
stable
as $$
  select p ->> 'id', t.data, t.updated_at
  from public.tournaments t,
       jsonb_array_elements(t.data -> 'participants') p
  where t.data ->> 'shareToken' = p_token
    and lower(trim(p ->> 'email')) = lower(trim(p_email))
    and lower(trim(p ->> 'name')) = lower(trim(p_name))
  limit 1;
$$;

grant execute on function public.identify_participant(text, text, text) to anon, authenticated;

create or replace function public.submit_participant_match(
  p_token text, p_email text, p_name text, p_match_key text, p_submission jsonb
)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  v_participant_id text;
begin
  select p ->> 'id' into v_participant_id
  from public.tournaments t, jsonb_array_elements(t.data -> 'participants') p
  where t.data ->> 'shareToken' = p_token
    and lower(trim(p ->> 'email')) = lower(trim(p_email))
    and lower(trim(p ->> 'name')) = lower(trim(p_name))
  limit 1;

  if v_participant_id is null then
    raise exception 'not a recognized participant';
  end if;

  update public.tournaments
  set data = jsonb_set(
        coalesce(data, '{}'),
        array['pendingSubmissions'],
        coalesce(data -> 'pendingSubmissions', '{}'::jsonb) ||
          jsonb_build_object(p_match_key,
            coalesce(data -> 'pendingSubmissions' -> p_match_key, '{}'::jsonb) ||
              jsonb_build_object(v_participant_id, p_submission)
          ),
        true
      ),
      updated_at = now()
  where data ->> 'shareToken' = p_token;
end;
$$;

grant execute on function public.submit_participant_match(text, text, text, text, jsonb) to anon, authenticated;

insert into storage.buckets (id, name, public)
values ('tournament-logos', 'tournament-logos', true)
on conflict (id) do nothing;

create policy "select own logos" on storage.objects
  for select to authenticated
  using (bucket_id = 'tournament-logos' and (storage.foldername(name))[1] = auth.uid()::text);

create policy "insert own logos" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'tournament-logos' and (storage.foldername(name))[1] = auth.uid()::text);

create policy "update own logos" on storage.objects
  for update to authenticated
  using (bucket_id = 'tournament-logos' and (storage.foldername(name))[1] = auth.uid()::text);

create policy "delete own logos" on storage.objects
  for delete to authenticated
  using (bucket_id = 'tournament-logos' and (storage.foldername(name))[1] = auth.uid()::text);
