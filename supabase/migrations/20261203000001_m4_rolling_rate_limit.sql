create table public.message_send_events (
  id uuid primary key default gen_random_uuid(),
  sender_id uuid not null references auth.users(id) on delete cascade,
  sent_at timestamptz not null default timezone('utc', now())
);

create index message_send_events_sender_time_idx
  on public.message_send_events (sender_id, sent_at desc);

alter table public.message_send_events enable row level security;
revoke all on public.message_send_events from public, anon, authenticated;

drop function if exists public.send_message(uuid, text);

create or replace function public.send_message(p_conversation_id uuid, p_body text)
returns table (message_id uuid, sequence bigint, sent_at timestamptz)
language plpgsql
security definer
set search_path = pg_catalog, public
as $$
declare
  v_caller uuid := auth.uid();
  v_low uuid;
  v_high uuid;
  v_sequence bigint;
  v_now timestamptz := timezone('utc', now());
  v_recent_count integer;
  v_message_id uuid;
  v_created_at timestamptz;
begin
  if v_caller is null then
    raise exception 'Authentication required';
  end if;
  if p_body is null
    or char_length(p_body) < 1
    or char_length(p_body) > 2000
    or public.pingpal_is_unicode_whitespace(p_body)
  then
    raise exception 'Invalid message body';
  end if;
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

  if v_low is null
    or (v_caller <> v_low and v_caller <> v_high)
  then
    raise exception 'Conversation participant required';
  end if;

  if exists (
    select 1
    from public.blocks b
    where (b.blocker_id = v_low and b.blocked_id = v_high)
       or (b.blocker_id = v_high and b.blocked_id = v_low)
  ) then
    raise exception 'Messaging is blocked';
  end if;

  -- Sender-wide serialization comes after the canonical-pair and conversation locks.
  perform pg_advisory_xact_lock(
    hashtextextended('sender:' || v_caller::text, 0)
  );

  delete from public.message_send_events
  where sender_id = v_caller
    and public.message_send_events.sent_at <= v_now - interval '60 seconds';

  select count(*)
    into v_recent_count
  from public.message_send_events
  where sender_id = v_caller
    and public.message_send_events.sent_at > v_now - interval '60 seconds';

  if v_recent_count >= 20 then
    raise exception 'Message rate limit exceeded';
  end if;

  insert into public.message_send_events(sender_id, sent_at)
  values (v_caller, v_now);

  insert into public.message_rate_state(
    user_id, window_started_at, accepted_count, updated_at
  )
  values (
    v_caller,
    v_now - interval '60 seconds',
    v_recent_count + 1,
    v_now
  )
  on conflict (user_id) do update
  set
    window_started_at = v_now - interval '60 seconds',
    accepted_count = v_recent_count + 1,
    updated_at = v_now;

  update public.conversations
  set last_message_sequence = last_message_sequence + 1
  where id = p_conversation_id
  returning last_message_sequence into v_sequence;

  insert into public.messages(conversation_id, sender_id, sequence, body, created_at)
  values (p_conversation_id, v_caller, v_sequence, p_body, v_now)
  returning id, created_at into v_message_id, v_created_at;

  message_id := v_message_id;
  sequence := v_sequence;
  sent_at := v_created_at;
  return next;
end;
$$;

revoke all on function public.send_message(uuid, text) from public, anon;
grant execute on function public.send_message(uuid, text) to authenticated;
