begin;
select plan(28);

select has_table('public','conversations','conversations table exists');
select has_table('public','messages','messages table exists');
select has_table('public','conversation_read_state','read state table exists');
select has_table('public','blocks','blocks table exists');
select has_table('public','message_rate_state','rate state table exists');
select has_table('public','moderation_roles','moderation roles table exists');
select has_table('public','report_cases','report cases table exists');
select has_table('public','report_actions','report actions table exists');

select has_function('public','create_or_get_conversation',array['uuid'],'pair conversation RPC exists');
select has_function('public','send_message',array['uuid','text'],'send message RPC exists');
select has_function('public','get_inbox',array['integer','integer'],'inbox RPC exists');
select has_function('public','get_conversation_history',array['uuid','bigint','integer'],'history RPC exists');
select has_function('public','mark_conversation_read',array['uuid','bigint'],'read-state RPC exists');
select has_function('public','set_block',array['uuid'],'block RPC exists');
select has_function('public','remove_own_block',array['uuid'],'unblock RPC exists');
select has_function('public','submit_profile_report',array['uuid','text'],'profile report RPC exists');
select has_function('public','submit_message_report',array['uuid','text'],'message report RPC exists');
select has_function('public','list_report_cases',array[]::text[],'moderator case-list RPC exists');
select has_function('public','resolve_report_case',array['uuid','text'],'moderator resolution RPC exists');

select col_is_pk('public','conversations','id','conversation primary key exists');
select col_is_unique(
  'public',
  'conversations',
  array['participant_low_id','participant_high_id'],
  'unordered participant pair is unique'
);
select col_is_unique(
  'public',
  'messages',
  array['conversation_id','sequence'],
  'per-conversation sequence is unique'
);

select has_index(
  'public',
  'messages',
  'messages_history_idx',
  'message history index exists'
);

select is(
  has_table_privilege('anon','public.messages','INSERT'),
  false,
  'anonymous role cannot directly insert messages'
);

select is(
  has_function_privilege(
    'anon',
    'public.send_message(uuid,text)',
    'EXECUTE'
  ),
  false,
  'anonymous role cannot execute send-message RPC'
);

select is(
  has_function_privilege(
    'authenticated',
    'public.send_message(uuid,text)',
    'EXECUTE'
  ),
  true,
  'authenticated role can execute send-message RPC'
);

select is(
  (select count(*)::integer
   from public.conversations
   where participant_low_id = '10000000-0000-0000-0000-000000000001'
     and participant_high_id = '10000000-0000-0000-0000-000000000002'),
  1,
  'fictional canonical conversation exists'
);

select is(
  (select count(*)::integer
   from public.messages
   where conversation_id = '20000000-0000-0000-0000-000000000001'),
  3,
  'fictional conversation has three sequenced messages'
);

select * from finish();
rollback;
