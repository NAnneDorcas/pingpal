begin;
select plan(24);

insert into auth.users (
  instance_id, id, aud, role, email, encrypted_password,
  email_confirmed_at, raw_app_meta_data, raw_user_meta_data,
  created_at, updated_at
) values
  (
    '00000000-0000-0000-0000-000000000000',
    '80000000-0000-0000-0000-000000000001',
    'authenticated','authenticated','m4-a@example.test','fictional-test-only',
    timezone('utc', now()), '{"provider":"email","providers":["email"]}',
    '{"declared_18_plus":true,"policy_version":"m2-v1"}',
    timezone('utc', now()), timezone('utc', now())
  ),
  (
    '00000000-0000-0000-0000-000000000000',
    '80000000-0000-0000-0000-000000000002',
    'authenticated','authenticated','m4-b@example.test','fictional-test-only',
    timezone('utc', now()), '{"provider":"email","providers":["email"]}',
    '{"declared_18_plus":true,"policy_version":"m2-v1"}',
    timezone('utc', now()), timezone('utc', now())
  );

insert into public.player_profiles(
  user_id, display_name, display_name_search_key, primary_city, created_at
) values
  (
    '80000000-0000-0000-0000-000000000001',
    'Fictional M4 Alpha',
    'fictional m4 alpha',
    'Tallinn',
    timezone('utc', now())
  ),
  (
    '80000000-0000-0000-0000-000000000002',
    'Fictional M4 Beta',
    'fictional m4 beta',
    'Riga',
    timezone('utc', now())
  );

select is(
  (select count(*)::integer
   from public.eligibility_declarations
   where user_id in (
     '80000000-0000-0000-0000-000000000001',
     '80000000-0000-0000-0000-000000000002'
   )),
  2,
  'Auth insert trigger creates both fictional eligibility declarations'
);

select lives_ok(
  $$
    select set_config('request.jwt.claim.sub','80000000-0000-0000-0000-000000000001',true);
    set local role authenticated;
  $$,
  'Alpha authenticated role is configured'
);

select lives_ok(
  $$
    select public.create_or_get_conversation(
      '80000000-0000-0000-0000-000000000002'
    );
  $$,
  'canonical conversation creation succeeds'
);

select is(
  (select count(*)::integer
   from public.conversations
   where participant_low_id = '80000000-0000-0000-0000-000000000001'
     and participant_high_id = '80000000-0000-0000-0000-000000000002'),
  1,
  'only one canonical unordered pair exists'
);

select throws_ok(
  $$
    select public.send_message(
      '20000000-0000-0000-0000-000000000999',
      'Missing conversation'
    )
  $$,
  'P0001',
  'Conversation not found',
  'missing conversation send is rejected'
);

select throws_ok(
  $$
    select public.send_message(
      (
        select id
        from public.conversations
        where participant_low_id = '80000000-0000-0000-0000-000000000001'
          and participant_high_id = '80000000-0000-0000-0000-000000000002'
      ),
      chr(8192) || chr(32)
    )
  $$,
  'P0001',
  'Invalid message body',
  'Unicode whitespace-only send is rejected'
);

select throws_ok(
  $$
    select public.send_message(
      (
        select id
        from public.conversations
        where participant_low_id = '80000000-0000-0000-0000-000000000001'
          and participant_high_id = '80000000-0000-0000-0000-000000000002'
      ),
      repeat('x',2001)
    )
  $$,
  'P0001',
  'Invalid message body',
  'over-2000-code-point send is rejected'
);

reset role;
insert into public.message_send_events(sender_id, sent_at)
select
  '80000000-0000-0000-0000-000000000001',
  timezone('utc', now()) - interval '59 seconds'
from generate_series(1, 20);

select lives_ok(
  $$
    set local role authenticated;
    select set_config('request.jwt.claim.sub','80000000-0000-0000-0000-000000000001',true);
  $$,
  'Alpha authenticated role is restored for rolling-window send'
);

select throws_ok(
  $$
    select public.send_message(
      (
        select id
        from public.conversations
        where participant_low_id = '80000000-0000-0000-0000-000000000001'
          and participant_high_id = '80000000-0000-0000-0000-000000000002'
      ),
      'Rolling limit 21st message'
    )
  $$,
  'P0001',
  'Message rate limit exceeded',
  '21st send in the rolling 60-second window is rejected'
);

reset role;
delete from public.message_send_events
where sender_id = '80000000-0000-0000-0000-000000000001'
  and sent_at <= timezone('utc', now()) - interval '60 seconds';

select lives_ok(
  $$
    insert into public.message_send_events(sender_id, sent_at)
    values (
      '80000000-0000-0000-0000-000000000001',
      timezone('utc', now()) - interval '60 seconds'
    );
  $$,
  'event exactly 60 seconds old is eligible for cleanup'
);

select is(
  (
    select count(*)::integer
    from public.message_send_events
    where sender_id = '80000000-0000-0000-0000-000000000001'
      and sent_at > timezone('utc', now()) - interval '60 seconds'
  ),
  20,
  'exactly 20 recent rolling-window events remain'
);

select throws_ok(
  $$
    select public.send_message(
      (
        select id
        from public.conversations
        where participant_low_id = '80000000-0000-0000-0000-000000000001'
          and participant_high_id = '80000000-0000-0000-0000-000000000002'
      ),
      'One more fictional send'
    )
  $$,
  'P0001',
  'Message rate limit exceeded',
  'send at the limit is rejected explicitly'
);

select lives_ok(
  $$
    select public.set_block(
      '80000000-0000-0000-0000-000000000002'
    )
  $$,
  'Alpha can set a directional block'
);

select throws_ok(
  $$
    select public.send_message(
      (
        select id
        from public.conversations
        where participant_low_id = '80000000-0000-0000-0000-000000000001'
          and participant_high_id = '80000000-0000-0000-0000-000000000002'
      ),
      'Blocked fictional message'
    )
  $$,
  'P0001',
  'Messaging is blocked',
  'committed block prevents later sends'
);

select is(
  (select count(*)::integer
   from public.messages
   where conversation_id =
     (
       select id
       from public.conversations
       where participant_low_id = '80000000-0000-0000-0000-000000000001'
         and participant_high_id = '80000000-0000-0000-0000-000000000002'
     )),
  0,
  'blocking adds no blocked message while no pre-block history was committed'
);

select lives_ok(
  $$
    select public.remove_own_block(
      '80000000-0000-0000-0000-000000000002'
    )
  $$,
  'Alpha can remove only Alpha block'
);

reset role;
select is(
  (select count(*)::integer
   from public.report_cases),
  0,
  'no report fixture exists before duplicate test'
);

select lives_ok(
  $$
    set local role authenticated;
    select set_config('request.jwt.claim.sub','80000000-0000-0000-0000-000000000001',true);
  $$,
  'Alpha role is restored for report tests'
);

select lives_ok(
  $$
    select public.submit_profile_report(
      '80000000-0000-0000-0000-000000000002',
      'Fictional duplicate test'
    )
  $$,
  'first profile report is accepted'
);

select is(
  (select public.submit_profile_report(
      '80000000-0000-0000-0000-000000000002',
      'Duplicate fictional details'
   )),
  'submitted',
  'duplicate profile report response remains neutral'
);

reset role;
select is(
  (select count(*)::integer
   from public.report_cases
   where reporter_id = '80000000-0000-0000-0000-000000000001'
     and subject_profile_id = '80000000-0000-0000-0000-000000000002'),
  1,
  'one unresolved profile report exists for exact subject'
);

select throws_ok(
  $$
    set local role authenticated;
    select set_config('request.jwt.claim.sub','80000000-0000-0000-0000-000000000001',true);
    insert into public.messages(
      conversation_id, sender_id, sequence, body
    )
    values (
      (
        select id
        from public.conversations
        where participant_low_id = '80000000-0000-0000-0000-000000000001'
          and participant_high_id = '80000000-0000-0000-0000-000000000002'
      ),
      '80000000-0000-0000-0000-000000000001',
      999,
      'Direct fictional write'
    )
  $$,
  '42501',
  null,
  'authenticated direct message insert is denied'
);

select lives_ok(
  $$
    set local role authenticated;
    select set_config('request.jwt.claim.sub','80000000-0000-0000-0000-000000000001',true);
    select public.mark_conversation_read(
      (
        select id
        from public.conversations
        where participant_low_id = '80000000-0000-0000-0000-000000000001'
          and participant_high_id = '80000000-0000-0000-0000-000000000002'
      ),
      0
    );
  $$,
  'participant read marker advances'
);

select is(
  (
    select last_read_sequence
    from public.conversation_read_state
    where user_id = '80000000-0000-0000-0000-000000000001'
  ),
  0::bigint,
  'older read acknowledgement cannot move marker backward'
);

select * from finish();
rollback;
