create table public.conversations (
  id uuid primary key default gen_random_uuid(),
  participant_low_id uuid not null references auth.users(id) on delete cascade,
  participant_high_id uuid not null references auth.users(id) on delete cascade,
  created_by uuid not null references auth.users(id) on delete cascade,
  last_message_sequence bigint not null default 0,
  created_at timestamptz not null default timezone('utc', now()),
  constraint conversations_distinct check (participant_low_id < participant_high_id),
  constraint conversations_creator check (
    created_by = participant_low_id or created_by = participant_high_id
  ),
  constraint conversations_unique_pair unique (participant_low_id, participant_high_id)
);

create table public.messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.conversations(id) on delete cascade,
  sender_id uuid not null references auth.users(id) on delete cascade,
  sequence bigint not null,
  body text not null,
  created_at timestamptz not null default timezone('utc', now()),
  constraint messages_sequence_positive check (sequence > 0),
  constraint messages_body_length check (char_length(body) between 1 and 2000),
  constraint messages_unique_sequence unique (conversation_id, sequence)
);

create table public.conversation_read_state (
  conversation_id uuid not null references public.conversations(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  last_read_sequence bigint not null default 0,
  updated_at timestamptz not null default timezone('utc', now()),
  primary key (conversation_id, user_id),
  constraint conversation_read_state_nonnegative check (last_read_sequence >= 0)
);

create table public.blocks (
  blocker_id uuid not null references auth.users(id) on delete cascade,
  blocked_id uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default timezone('utc', now()),
  primary key (blocker_id, blocked_id),
  constraint blocks_distinct check (blocker_id <> blocked_id)
);

create table public.message_rate_state (
  user_id uuid primary key references auth.users(id) on delete cascade,
  window_started_at timestamptz not null,
  accepted_count integer not null default 0,
  updated_at timestamptz not null default timezone('utc', now()),
  constraint message_rate_count check (accepted_count >= 0)
);

create table public.moderation_roles (
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null,
  granted_by uuid not null references auth.users(id),
  granted_at timestamptz not null default timezone('utc', now()),
  primary key (user_id, role),
  constraint moderation_roles_admin check (role = 'admin')
);

create table public.report_cases (
  id uuid primary key default gen_random_uuid(),
  reporter_id uuid not null references auth.users(id) on delete cascade,
  subject_profile_id uuid references public.player_profiles(user_id) on delete cascade,
  subject_message_id uuid references public.messages(id) on delete cascade,
  details text,
  status text not null default 'open',
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  constraint report_exact_subject check (
    (subject_profile_id is not null and subject_message_id is null)
    or
    (subject_profile_id is null and subject_message_id is not null)
  ),
  constraint report_status check (status in ('open', 'in_review', 'resolved')),
  constraint report_details_length check (details is null or char_length(details) <= 2000)
);

create table public.report_actions (
  id uuid primary key default gen_random_uuid(),
  case_id uuid not null references public.report_cases(id) on delete cascade,
  admin_user_id uuid not null references auth.users(id),
  action text not null default 'resolved',
  resolution_note text,
  created_at timestamptz not null default timezone('utc', now()),
  constraint report_action_resolved check (action = 'resolved'),
  constraint report_action_note_length check (
    resolution_note is null or char_length(resolution_note) <= 2000
  )
);

create table public.unicode15_whitespace_codepoints (
  codepoint text primary key
);

insert into public.unicode15_whitespace_codepoints(codepoint) values
  (chr(9)),(chr(10)),(chr(11)),(chr(12)),(chr(13)),(chr(32)),
  (chr(133)),(chr(160)),(chr(5760)),
  (chr(8192)),(chr(8193)),(chr(8194)),(chr(8195)),(chr(8196)),
  (chr(8197)),(chr(8198)),(chr(8199)),(chr(8200)),(chr(8201)),
  (chr(8202)),(chr(8232)),(chr(8233)),(chr(8239)),(chr(8287)),
  (chr(12288))
on conflict do nothing;

create or replace function public.pingpal_is_unicode_whitespace(p_value text)
returns boolean language sql immutable
set search_path = pg_catalog, public
as $$
  select coalesce(p_value, '') <> ''
    and not exists (
      select 1
      from generate_series(1, char_length(p_value)) i
      left join public.unicode15_whitespace_codepoints w
        on w.codepoint = substr(p_value, i, 1)
      where w.codepoint is null
    )
$$;

create or replace function public.pingpal_is_verified_eligible(p_user_id uuid)
returns boolean language sql stable security definer
set search_path = pg_catalog, public
as $$
  select exists (
    select 1
    from auth.users u
    join public.eligibility_declarations e on e.user_id = u.id
    where u.id = p_user_id
      and u.email_confirmed_at is not null
      and e.declared_18_plus
  )
$$;

create or replace function public.pingpal_pair_lock(p_user_a uuid, p_user_b uuid)
returns void language plpgsql security definer
set search_path = pg_catalog, public
as $$
declare v_low text; v_high text;
begin
  if p_user_a::text < p_user_b::text then
    v_low := p_user_a::text; v_high := p_user_b::text;
  else
    v_low := p_user_b::text; v_high := p_user_a::text;
  end if;
  perform pg_advisory_xact_lock(hashtextextended(v_low || ':' || v_high, 0));
end;
$$;

create or replace function public.get_inbox(p_limit integer default 20, p_offset integer default 0)
returns table (
  conversation_id uuid,
  participant_id uuid,
  participant_name text,
  last_message_sequence bigint,
  last_message_preview text,
  last_message_at timestamptz,
  unread_count bigint
)
language sql security definer stable
set search_path = pg_catalog, public
as $$
  with inbox as (
    select c.id,
      case
        when c.participant_low_id = auth.uid() then c.participant_high_id
        else c.participant_low_id
      end as participant_id,
      c.last_message_sequence,
      c.created_at
    from public.conversations c
    where c.participant_low_id = auth.uid()
       or c.participant_high_id = auth.uid()
  )
  select i.id,
    i.participant_id,
    coalesce(p.display_name, 'Player'),
    i.last_message_sequence,
    left(m.body, 120),
    m.created_at,
    (
      select count(*)::bigint
      from public.messages mx
      where mx.conversation_id = i.id
        and mx.sender_id <> auth.uid()
        and mx.sequence >
          coalesce(
            (
              select rs.last_read_sequence
              from public.conversation_read_state rs
              where rs.conversation_id = i.id
                and rs.user_id = auth.uid()
            ),
            0
          )
    )
  from inbox i
  left join public.player_profiles p on p.user_id = i.participant_id
  left join lateral (
    select mx.body, mx.created_at
    from public.messages mx
    where mx.conversation_id = i.id
    order by mx.sequence desc
    limit 1
  ) m on true
  order by coalesce(m.created_at, i.created_at) desc, i.id
  limit greatest(least(coalesce(p_limit, 20), 100), 1)
  offset greatest(coalesce(p_offset, 0), 0)
$$;

create or replace function public.get_conversation_history(
  p_conversation_id uuid,
  p_before_sequence bigint default null,
  p_limit integer default 50
)
returns table (
  message_id uuid,
  sender_id uuid,
  sequence bigint,
  body text,
  created_at timestamptz
)
language sql security definer stable
set search_path = pg_catalog, public
as $$
  select m.id, m.sender_id, m.sequence, m.body, m.created_at
  from public.messages m
  join public.conversations c on c.id = m.conversation_id
  where m.conversation_id = p_conversation_id
    and (c.participant_low_id = auth.uid() or c.participant_high_id = auth.uid())
    and (p_before_sequence is null or m.sequence < p_before_sequence)
  order by m.sequence desc
  limit greatest(least(coalesce(p_limit, 50), 100), 1)
$$;

create or replace function public.mark_conversation_read(
  p_conversation_id uuid,
  p_requested_sequence bigint
)
returns bigint
language plpgsql security definer
set search_path = pg_catalog, public
as $$
declare
  v_caller uuid := auth.uid();
  v_latest bigint;
  v_result bigint;
begin
  if v_caller is null then raise exception 'Authentication required'; end if;
  select c.last_message_sequence into v_latest
  from public.conversations c
  where c.id = p_conversation_id
    and (c.participant_low_id = v_caller or c.participant_high_id = v_caller);
  if v_latest is null then raise exception 'Conversation participant required'; end if;
  if p_requested_sequence is null or p_requested_sequence < 0
    or p_requested_sequence > v_latest
  then raise exception 'Invalid read sequence'; end if;
  insert into public.conversation_read_state(conversation_id, user_id, last_read_sequence, updated_at)
  values (p_conversation_id, v_caller, p_requested_sequence, timezone('utc', now()))
  on conflict (conversation_id, user_id) do update
  set last_read_sequence = greatest(
        public.conversation_read_state.last_read_sequence,
        excluded.last_read_sequence
      ),
      updated_at = timezone('utc', now())
  returning last_read_sequence into v_result;
  return v_result;
end;
$$;

create or replace function public.set_block(p_blocked_user_id uuid)
returns void language plpgsql security definer
set search_path = pg_catalog, public
as $$
declare v_caller uuid := auth.uid();
begin
  if v_caller is null then raise exception 'Authentication required'; end if;
  if p_blocked_user_id is null or p_blocked_user_id = v_caller then
    raise exception 'Invalid block target';
  end if;
  perform public.pingpal_pair_lock(v_caller, p_blocked_user_id);
  insert into public.blocks(blocker_id, blocked_id)
  values (v_caller, p_blocked_user_id)
  on conflict do nothing;
end;
$$;

create or replace function public.remove_own_block(p_blocked_user_id uuid)
returns void language plpgsql security definer
set search_path = pg_catalog, public
as $$
declare v_caller uuid := auth.uid();
begin
  if v_caller is null then raise exception 'Authentication required'; end if;
  if p_blocked_user_id is null or p_blocked_user_id = v_caller then
    raise exception 'Invalid unblock target';
  end if;
  perform public.pingpal_pair_lock(v_caller, p_blocked_user_id);
  delete from public.blocks
  where blocker_id = v_caller and blocked_id = p_blocked_user_id;
end;
$$;

create or replace function public.is_messaging_blocked(p_other_user_id uuid)
returns boolean language sql security definer stable
set search_path = pg_catalog, public
as $$
  select exists (
    select 1
    from public.blocks b
    where (b.blocker_id = auth.uid() and b.blocked_id = p_other_user_id)
       or (b.blocker_id = p_other_user_id and b.blocked_id = auth.uid())
  )
$$;

create or replace function public.create_or_get_conversation(p_target_user_id uuid)
returns uuid language plpgsql security definer
set search_path = pg_catalog, public
as $$
declare
  v_caller uuid := auth.uid();
  v_low uuid;
  v_high uuid;
  v_id uuid;
begin
  if v_caller is null then raise exception 'Authentication required'; end if;
  if p_target_user_id is null or p_target_user_id = v_caller then
    raise exception 'Invalid conversation target';
  end if;
  if not public.pingpal_is_verified_eligible(v_caller)
    or not public.pingpal_is_verified_eligible(p_target_user_id)
  then raise exception 'Verified eligible participants required'; end if;

  if v_caller::text < p_target_user_id::text then
    v_low := v_caller; v_high := p_target_user_id;
  else
    v_low := p_target_user_id; v_high := v_caller;
  end if;

  perform public.pingpal_pair_lock(v_low, v_high);

  select c.id into v_id
  from public.conversations c
  where c.participant_low_id = v_low
    and c.participant_high_id = v_high
  for update;
  if v_id is not null then return v_id; end if;

  insert into public.conversations(participant_low_id, participant_high_id, created_by)
  values (v_low, v_high, v_caller)
  on conflict (participant_low_id, participant_high_id) do nothing
  returning id into v_id;
  if v_id is null then
    select c.id into v_id
    from public.conversations c
    where c.participant_low_id = v_low
      and c.participant_high_id = v_high;
  end if;
  return v_id;
end;
$$;

create or replace function public.send_message(p_conversation_id uuid, p_body text)
returns table (message_id uuid, sequence bigint, sent_at timestamptz)
language plpgsql security definer
set search_path = pg_catalog, public
as $$
declare
  v_caller uuid := auth.uid();
  v_low uuid;
  v_high uuid;
  v_sequence bigint;
  v_window timestamptz := date_trunc('minute', timezone('utc', now()));
  v_count integer;
  v_message_id uuid;
  v_created_at timestamptz;
begin
  if v_caller is null then raise exception 'Authentication required'; end if;
  if p_body is null
    or char_length(p_body) < 1
    or char_length(p_body) > 2000
    or public.pingpal_is_unicode_whitespace(p_body)
  then raise exception 'Invalid message body'; end if;
  if not public.pingpal_is_verified_eligible(v_caller) then
    raise exception 'Verified eligible participant required';
  end if;

  select c.participant_low_id, c.participant_high_id
    into v_low, v_high
  from public.conversations c
  where c.id = p_conversation_id;
  if v_low is null then
    raise exception 'Conversation not found';
  end if;
  if v_caller <> v_low and v_caller <> v_high then
    raise exception 'Conversation participant required';
  end if;

  perform public.pingpal_pair_lock(v_low, v_high);

  select c.participant_low_id, c.participant_high_id
    into v_low, v_high
  from public.conversations c
  where c.id = p_conversation_id
  for update;
  if v_low is null or (v_caller <> v_low and v_caller <> v_high) then
    raise exception 'Conversation participant required';
  end if;

  if exists (
    select 1
    from public.blocks b
    where (b.blocker_id = v_low and b.blocked_id = v_high)
       or (b.blocker_id = v_high and b.blocked_id = v_low)
  ) then raise exception 'Messaging is blocked'; end if;

  insert into public.message_rate_state(user_id, window_started_at, accepted_count, updated_at)
  values (v_caller, v_window, 1, timezone('utc', now()))
  on conflict (user_id) do update
  set
    accepted_count =
      case
        when public.message_rate_state.window_started_at <> v_window then 1
        else public.message_rate_state.accepted_count + 1
      end,
    window_started_at =
      case
        when public.message_rate_state.window_started_at <> v_window then v_window
        else public.message_rate_state.window_started_at
      end,
    updated_at = timezone('utc', now())
  where public.message_rate_state.window_started_at <> v_window
     or public.message_rate_state.accepted_count < 20
  returning accepted_count into v_count;
  if v_count is null then raise exception 'Message rate limit exceeded'; end if;

  update public.conversations
  set last_message_sequence = last_message_sequence + 1
  where id = p_conversation_id
  returning last_message_sequence into v_sequence;

  insert into public.messages(conversation_id, sender_id, sequence, body, created_at)
  values (p_conversation_id, v_caller, v_sequence, p_body, timezone('utc', now()))
  returning id, created_at into v_message_id, v_created_at;

  message_id := v_message_id;
  sequence := v_sequence;
  sent_at := v_created_at;
  return next;
end;
$$;

create or replace function public.submit_profile_report(
  p_subject_profile_id uuid,
  p_details text default null
)
returns text language plpgsql security definer
set search_path = pg_catalog, public
as $$
declare v_caller uuid := auth.uid();
begin
  if v_caller is null then raise exception 'Authentication required'; end if;
  if p_subject_profile_id is null or p_subject_profile_id = v_caller then
    raise exception 'Invalid report subject';
  end if;
  if not exists (
    select 1 from public.player_profiles p where p.user_id = p_subject_profile_id
  ) then raise exception 'Invalid report subject'; end if;
  if p_details is not null and char_length(p_details) > 2000 then
    raise exception 'Invalid report details';
  end if;
  begin
    insert into public.report_cases(reporter_id, subject_profile_id, details)
    values (v_caller, p_subject_profile_id, p_details);
  exception when unique_violation then
    null;
  end;
  return 'submitted';
end;
$$;

create or replace function public.submit_message_report(
  p_subject_message_id uuid,
  p_details text default null
)
returns text language plpgsql security definer
set search_path = pg_catalog, public
as $$
declare
  v_caller uuid := auth.uid();
  v_sender uuid;
  v_conversation_id uuid;
begin
  if v_caller is null then raise exception 'Authentication required'; end if;
  if p_subject_message_id is null then raise exception 'Invalid report subject'; end if;
  if p_details is not null and char_length(p_details) > 2000 then
    raise exception 'Invalid report details';
  end if;
  select m.sender_id, m.conversation_id
    into v_sender, v_conversation_id
  from public.messages m
  where m.id = p_subject_message_id;
  if v_conversation_id is null or v_sender = v_caller then
    raise exception 'Invalid report subject';
  end if;
  if not exists (
    select 1
    from public.conversations c
    where c.id = v_conversation_id
      and (c.participant_low_id = v_caller or c.participant_high_id = v_caller)
  ) then raise exception 'Invalid report subject'; end if;
  begin
    insert into public.report_cases(reporter_id, subject_message_id, details)
    values (v_caller, p_subject_message_id, p_details);
  exception when unique_violation then
    null;
  end;
  return 'submitted';
end;
$$;

create or replace function public.pingpal_is_moderator(p_user_id uuid default auth.uid())
returns boolean language sql security definer stable
set search_path = pg_catalog, public
as $$
  select exists (
    select 1
    from public.moderation_roles mr
    where mr.user_id = p_user_id
      and mr.role = 'admin'
  )
$$;

create or replace function public.list_report_cases()
returns table (
  case_id uuid,
  reporter_id uuid,
  subject_profile_id uuid,
  subject_message_id uuid,
  details text,
  status text,
  created_at timestamptz
)
language sql security definer stable
set search_path = pg_catalog, public
as $$
  select rc.id, rc.reporter_id, rc.subject_profile_id,
         rc.subject_message_id, rc.details, rc.status, rc.created_at
  from public.report_cases rc
  where public.pingpal_is_moderator(auth.uid())
  order by rc.created_at asc
$$;

create or replace function public.resolve_report_case(
  p_case_id uuid,
  p_resolution_note text default null
)
returns void language plpgsql security definer
set search_path = pg_catalog, public
as $$
declare v_admin uuid := auth.uid();
begin
  if v_admin is null or not public.pingpal_is_moderator(v_admin) then
    raise exception 'Moderator access required';
  end if;
  if p_resolution_note is not null and char_length(p_resolution_note) > 2000 then
    raise exception 'Invalid resolution note';
  end if;
  if not exists (
    select 1
    from public.report_cases rc
    where rc.id = p_case_id
      and rc.status <> 'resolved'
  ) then raise exception 'Report case not found'; end if;
  update public.report_cases
  set status = 'resolved', updated_at = timezone('utc', now())
  where id = p_case_id;
  insert into public.report_actions(case_id, admin_user_id, action, resolution_note)
  values (p_case_id, v_admin, 'resolved', p_resolution_note);
end;
$$;

create index conversations_participant_low_idx
  on public.conversations (participant_low_id);
create index conversations_participant_high_idx
  on public.conversations (participant_high_id);
create index conversations_created_at_idx
  on public.conversations (created_at desc);
create index messages_history_idx
  on public.messages (conversation_id, sequence desc);
create index messages_sender_idx
  on public.messages (sender_id);
create index blocks_blocked_idx
  on public.blocks (blocked_id, blocker_id);
create index report_cases_status_created_idx
  on public.report_cases (status, created_at);
create index report_cases_profile_idx
  on public.report_cases (subject_profile_id);
create index report_cases_message_idx
  on public.report_cases (subject_message_id);
create index report_actions_case_idx
  on public.report_actions (case_id);

create unique index report_profile_unresolved_unique
  on public.report_cases (reporter_id, subject_profile_id)
  where subject_profile_id is not null
    and status in ('open', 'in_review');

create unique index report_message_unresolved_unique
  on public.report_cases (reporter_id, subject_message_id)
  where subject_message_id is not null
    and status in ('open', 'in_review');

alter table public.conversations enable row level security;
alter table public.messages enable row level security;
alter table public.conversation_read_state enable row level security;
alter table public.blocks enable row level security;
alter table public.message_rate_state enable row level security;
alter table public.moderation_roles enable row level security;
alter table public.report_cases enable row level security;
alter table public.report_actions enable row level security;

create policy conversations_participant_select
  on public.conversations for select to authenticated
  using (
    participant_low_id = (select auth.uid())
    or participant_high_id = (select auth.uid())
  );

create policy messages_participant_select
  on public.messages for select to authenticated
  using (
    exists (
      select 1
      from public.conversations c
      where c.id = conversation_id
        and (
          c.participant_low_id = (select auth.uid())
          or c.participant_high_id = (select auth.uid())
        )
    )
  );

create policy conversation_read_state_owner_select
  on public.conversation_read_state
  for select to authenticated
  using (user_id = (select auth.uid()));

create policy blocks_owner_select
  on public.blocks
  for select to authenticated
  using (blocker_id = (select auth.uid()));

do $$
begin
  if not exists (
    select 1
    from pg_publication_tables
    where pubname = 'supabase_realtime'
      and schemaname = 'public'
      and tablename = 'messages'
  ) then
    alter publication supabase_realtime add table public.messages;
  end if;
end;
$$;

revoke all on public.conversations, public.messages,
  public.conversation_read_state, public.blocks,
  public.message_rate_state, public.moderation_roles,
  public.report_cases, public.report_actions
from public, anon, authenticated;

grant select on public.conversations, public.messages,
  public.conversation_read_state, public.blocks
to authenticated;

revoke all on function public.create_or_get_conversation(uuid) from public, anon;
grant execute on function public.create_or_get_conversation(uuid) to authenticated;
revoke all on function public.send_message(uuid, text) from public, anon;
grant execute on function public.send_message(uuid, text) to authenticated;
revoke all on function public.get_inbox(integer, integer) from public, anon;
grant execute on function public.get_inbox(integer, integer) to authenticated;
revoke all on function public.get_conversation_history(uuid, bigint, integer) from public, anon;
grant execute on function public.get_conversation_history(uuid, bigint, integer) to authenticated;
revoke all on function public.mark_conversation_read(uuid, bigint) from public, anon;
grant execute on function public.mark_conversation_read(uuid, bigint) to authenticated;
revoke all on function public.set_block(uuid) from public, anon;
grant execute on function public.set_block(uuid) to authenticated;
revoke all on function public.remove_own_block(uuid) from public, anon;
grant execute on function public.remove_own_block(uuid) to authenticated;
revoke all on function public.is_messaging_blocked(uuid) from public, anon;
grant execute on function public.is_messaging_blocked(uuid) to authenticated;
revoke all on function public.submit_profile_report(uuid, text) from public, anon;
grant execute on function public.submit_profile_report(uuid, text) to authenticated;
revoke all on function public.submit_message_report(uuid, text) from public, anon;
grant execute on function public.submit_message_report(uuid, text) to authenticated;
revoke all on function public.list_report_cases() from public, anon, authenticated;
grant execute on function public.list_report_cases() to authenticated;
revoke all on function public.resolve_report_case(uuid, text) from public, anon, authenticated;
grant execute on function public.resolve_report_case(uuid, text) to authenticated;
