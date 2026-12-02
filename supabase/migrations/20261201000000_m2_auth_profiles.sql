create extension if not exists "pgcrypto";

create table if not exists public.eligibility_declarations (
  user_id uuid primary key references auth.users(id) on delete cascade,
  declared_18_plus boolean not null default false,
  declared_at timestamptz not null default timezone('utc', now()),
  policy_version text not null default 'm2-v1',
  constraint eligibility_declarations_18_plus_check check (declared_18_plus)
);

alter table public.eligibility_declarations enable row level security;

create table if not exists public.player_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null,
  display_name_search_key text not null,
  primary_city text not null,
  short_bio text,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz,
  constraint player_profiles_display_name_check
    check (length(btrim(display_name)) >= 1),
  constraint player_profiles_city_check
    check (primary_city in ('Tallinn', 'Riga', 'Vilnius', 'Helsinki')),
  constraint player_profiles_bio_check
    check (short_bio is null or char_length(short_bio) <= 300)
);

alter table public.player_profiles enable row level security;

create table if not exists public.player_sports (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  sport text not null,
  skill_level text not null,
  constraint player_sports_sport_check
    check (sport in ('Table Tennis', 'Tennis', 'Badminton', 'Padel', 'Pickleball')),
  constraint player_sports_skill_check
    check (skill_level in ('Beginner', 'Intermediate', 'Advanced')),
  constraint player_sports_unique_pair unique (user_id, sport)
);

create index player_sports_lookup_idx
  on public.player_sports (sport, skill_level, user_id);

alter table public.player_sports enable row level security;

create table if not exists public.profile_contacts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  kind text not null,
  value text not null,
  is_public boolean not null default false,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  constraint profile_contacts_kind_check
    check (kind in ('Phone', 'Instagram', 'Telegram')),
  constraint profile_contacts_unique_kind unique (user_id, kind),
  constraint profile_contacts_value_check
    check (length(btrim(value)) between 1 and 500)
);

alter table public.profile_contacts enable row level security;

create table if not exists public.account_deletion_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  status text not null default 'requested',
  requested_at timestamptz not null default timezone('utc', now()),
  processed_at timestamptz,
  constraint account_deletion_requests_status_check
    check (status in ('requested', 'received')),
  constraint account_deletion_requests_processed_check
    check (processed_at is null)
);

alter table public.account_deletion_requests enable row level security;

create or replace function public.handle_eligibility_declaration()
returns trigger
language plpgsql
security definer
set search_path = pg_catalog, public
as $$
begin
  if new.raw_user_meta_data ->> 'declared_18_plus' is distinct from 'true'
  then
    raise exception 'An explicit 18+ self-declaration is required';
  end if;

  insert into public.eligibility_declarations (
    user_id,
    declared_18_plus,
    declared_at,
    policy_version
  )
  values (
    new.id,
    true,
    timezone('utc', now()),
    'm2-v1'
  )
  on conflict (user_id) do nothing;

  return new;
end;
$$;

revoke all on function public.handle_eligibility_declaration() from public, anon, authenticated;
grant execute on function public.handle_eligibility_declaration() to supabase_auth_admin;

drop trigger if exists on_auth_user_eligibility on auth.users;
create trigger on_auth_user_eligibility
  after insert on auth.users
  for each row execute function public.handle_eligibility_declaration();

create or replace function public.set_profile_updated_at()
returns trigger
language plpgsql
set search_path = pg_catalog, public
as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$;

drop trigger if exists set_player_profiles_updated_at on public.player_profiles;
create trigger set_player_profiles_updated_at
  before update on public.player_profiles
  for each row execute function public.set_profile_updated_at();

create or replace function public.normalize_player_profile_fields()
returns trigger
language plpgsql
set search_path = pg_catalog, public
as $$
begin
  new.display_name := btrim(normalize(new.display_name, NFC));
  new.display_name_search_key := lower(normalize(new.display_name, NFC));
  if new.short_bio is not null then
    new.short_bio := normalize(new.short_bio, NFC);
  end if;
  return new;
end;
$$;

drop trigger if exists normalize_player_profile_fields on public.player_profiles;
create trigger normalize_player_profile_fields
  before insert or update on public.player_profiles
  for each row execute function public.normalize_player_profile_fields();

create or replace function public.save_player_profile(
  p_display_name text,
  p_primary_city text,
  p_short_bio text,
  p_sports jsonb,
  p_contacts jsonb default '[]'::jsonb
)
returns void
language plpgsql
security definer
set search_path = pg_catalog, public
as $$
declare
  v_user_id uuid := auth.uid();
  v_sport record;
  v_contact record;
  v_sport_count integer;
begin
  if v_user_id is null then
    raise exception 'Authentication required';
  end if;

  if not exists (
    select 1
    from auth.users u
    where u.id = v_user_id
      and u.email_confirmed_at is not null
  ) then
    raise exception 'Verified email required';
  end if;

  if not exists (
    select 1
    from public.eligibility_declarations e
    where e.user_id = v_user_id
      and e.declared_18_plus
  ) then
    raise exception '18+ declaration required';
  end if;

  if p_display_name is null
    or char_length(btrim(p_display_name)) < 1
  then
    raise exception 'Invalid display name';
  end if;

  if p_primary_city not in ('Tallinn', 'Riga', 'Vilnius', 'Helsinki') then
    raise exception 'Invalid primary city';
  end if;

  if p_short_bio is not null then
    p_short_bio := normalize(p_short_bio, NFC);
    if char_length(p_short_bio) > 300 then
      raise exception 'Biography exceeds 300 characters';
    end if;
  end if;

  select count(*)
  into v_sport_count
  from jsonb_array_elements(p_sports) item
  where item->>'sport' is not null;

  if v_sport_count < 1 then
    raise exception 'At least one sport is required';
  end if;

  insert into public.player_profiles (
    user_id,
    display_name,
    display_name_search_key,
    primary_city,
    short_bio,
    created_at
  )
  values (
    v_user_id,
    btrim(p_display_name),
    lower(normalize(btrim(p_display_name), NFC)),
    p_primary_city,
    nullif(p_short_bio, ''),
    timezone('utc', now())
  )
  on conflict (user_id) do update
  set
    display_name = excluded.display_name,
    display_name_search_key = excluded.display_name_search_key,
    primary_city = excluded.primary_city,
    short_bio = excluded.short_bio,
    updated_at = timezone('utc', now());

  delete from public.player_sports
  where user_id = v_user_id;

  for v_sport in
    select item->>'sport' as sport, item->>'skill_level' as skill_level
    from jsonb_array_elements(p_sports) item
  loop
    insert into public.player_sports (user_id, sport, skill_level)
    values (v_user_id, v_sport.sport, v_sport.skill_level);
  end loop;

  delete from public.profile_contacts
  where user_id = v_user_id;

  for v_contact in
    select item->>'kind' as kind,
           item->>'value' as value,
           coalesce((item->>'is_public')::boolean, false) as is_public
    from jsonb_array_elements(p_contacts) item
    where char_length(btrim(coalesce(item->>'value', ''))) between 1 and 500
  loop
    insert into public.profile_contacts (
      user_id,
      kind,
      value,
      is_public
    )
    values (
      v_user_id,
      v_contact.kind,
      btrim(v_contact.value),
      v_contact.is_public
    );
  end loop;
end;
$$;

revoke all on function public.save_player_profile(text, text, text, jsonb, jsonb) from public, anon;
grant execute on function public.save_player_profile(text, text, text, jsonb, jsonb) to authenticated;

create or replace function public.submit_account_deletion_request()
returns uuid
language plpgsql
security definer
set search_path = pg_catalog, public
as $$
declare
  v_user_id uuid := auth.uid();
  v_request_id uuid;
begin
  if v_user_id is null then
    raise exception 'Authentication required';
  end if;

  insert into public.account_deletion_requests (user_id)
  values (v_user_id)
  returning id into v_request_id;

  return v_request_id;
end;
$$;

revoke all on function public.submit_account_deletion_request() from public, anon;
grant execute on function public.submit_account_deletion_request() to authenticated;

create or replace function public.get_public_player_profiles()
returns table (
  user_id uuid,
  display_name text,
  primary_city text,
  short_bio text,
  updated_at timestamptz
)
language sql
security definer
set search_path = pg_catalog, public
stable
as $$
  select p.user_id, p.display_name, p.primary_city, p.short_bio, p.updated_at
  from public.player_profiles p
  order by p.updated_at desc nulls last, p.created_at desc
$$;

create or replace function public.get_public_player_sports(p_user_id uuid)
returns table (sport text, skill_level text)
language sql
security definer
set search_path = pg_catalog, public
stable
as $$
  select s.sport, s.skill_level
  from public.player_sports s
  where s.user_id = p_user_id
  order by s.sport
$$;

create or replace function public.get_public_opted_in_contacts(p_user_id uuid)
returns table (kind text, value text)
language sql
security definer
set search_path = pg_catalog, public
stable
as $$
  select c.kind, c.value
  from public.profile_contacts c
  where c.user_id = p_user_id
    and c.is_public = true
  order by c.kind
$$;

revoke all on function public.get_public_player_profiles() from public, anon, authenticated;
revoke all on function public.get_public_player_sports(uuid) from public, anon, authenticated;
revoke all on function public.get_public_opted_in_contacts(uuid) from public, anon, authenticated;
grant execute on function public.get_public_player_profiles() to anon, authenticated;
grant execute on function public.get_public_player_sports(uuid) to anon, authenticated;
grant execute on function public.get_public_opted_in_contacts(uuid) to anon, authenticated;

create policy eligibility_declarations_private
  on public.eligibility_declarations
  for select
  to authenticated
  using (user_id = (select auth.uid()));

create policy player_profiles_owner_select
  on public.player_profiles
  for select
  to authenticated
  using (user_id = (select auth.uid()));

create policy player_sports_owner_select
  on public.player_sports
  for select
  to authenticated
  using (user_id = (select auth.uid()));

create policy profile_contacts_owner_select
  on public.profile_contacts
  for select
  to authenticated
  using (user_id = (select auth.uid()));

create policy account_deletion_requests_owner_select
  on public.account_deletion_requests
  for select
  to authenticated
  using (user_id = (select auth.uid()));

revoke all on public.eligibility_declarations, public.player_profiles,
  public.player_sports, public.profile_contacts, public.account_deletion_requests
from anon, authenticated;

grant select on public.eligibility_declarations,
  public.player_profiles,
  public.player_sports,
  public.profile_contacts,
  public.account_deletion_requests
to authenticated;

grant select on public.account_deletion_requests to authenticated;
