begin;
select plan(36);

select is(
  has_function_privilege('anon', 'public.pingpal_is_verified_eligible(uuid)', 'EXECUTE'),
  false,
  'anonymous role cannot execute eligibility helper'
);
select is(
  has_function_privilege('authenticated', 'public.pingpal_is_verified_eligible(uuid)', 'EXECUTE'),
  false,
  'authenticated role cannot execute eligibility helper'
);
select is(
  has_function_privilege('service_role', 'public.pingpal_is_verified_eligible(uuid)', 'EXECUTE'),
  false,
  'service role cannot execute eligibility helper'
);

select is(
  has_function_privilege('anon', 'public.pingpal_pair_lock(uuid,uuid)', 'EXECUTE'),
  false,
  'anonymous role cannot acquire arbitrary pair locks'
);
select is(
  has_function_privilege('authenticated', 'public.pingpal_pair_lock(uuid,uuid)', 'EXECUTE'),
  false,
  'authenticated role cannot acquire arbitrary pair locks'
);
select is(
  has_function_privilege('service_role', 'public.pingpal_pair_lock(uuid,uuid)', 'EXECUTE'),
  false,
  'service role cannot acquire arbitrary pair locks'
);

select is(
  has_function_privilege('anon', 'public.pingpal_is_moderator(uuid)', 'EXECUTE'),
  false,
  'anonymous role cannot execute moderator helper'
);
select is(
  has_function_privilege('authenticated', 'public.pingpal_is_moderator(uuid)', 'EXECUTE'),
  false,
  'authenticated role cannot execute moderator helper'
);
select is(
  has_function_privilege('service_role', 'public.pingpal_is_moderator(uuid)', 'EXECUTE'),
  false,
  'service role cannot execute moderator helper'
);

select is(
  has_function_privilege(
    (select pg_get_userbyid(p.proowner)
     from pg_proc p
     where p.oid = 'public.pingpal_is_verified_eligible(uuid)'::regprocedure),
    'public.pingpal_is_verified_eligible(uuid)',
    'EXECUTE'
  ),
  true,
  'eligibility helper owner retains execution'
);
select is(
  has_function_privilege(
    (select pg_get_userbyid(p.proowner)
     from pg_proc p
     where p.oid = 'public.pingpal_pair_lock(uuid,uuid)'::regprocedure),
    'public.pingpal_pair_lock(uuid,uuid)',
    'EXECUTE'
  ),
  true,
  'pair-lock helper owner retains execution'
);
select is(
  has_function_privilege(
    (select pg_get_userbyid(p.proowner)
     from pg_proc p
     where p.oid = 'public.pingpal_is_moderator(uuid)'::regprocedure),
    'public.pingpal_is_moderator(uuid)',
    'EXECUTE'
  ),
  true,
  'moderator helper owner retains execution'
);

select is(has_function_privilege('authenticated', 'public.create_or_get_conversation(uuid)', 'EXECUTE'), true, 'authenticated users can create or get conversations');
select is(has_function_privilege('authenticated', 'public.send_message(uuid,text)', 'EXECUTE'), true, 'authenticated users can send messages');
select is(has_function_privilege('authenticated', 'public.get_inbox(integer,integer)', 'EXECUTE'), true, 'authenticated users can get their inbox');
select is(has_function_privilege('authenticated', 'public.get_conversation_history(uuid,bigint,integer)', 'EXECUTE'), true, 'authenticated users can get conversation history');
select is(has_function_privilege('authenticated', 'public.mark_conversation_read(uuid,bigint)', 'EXECUTE'), true, 'authenticated users can advance read markers');
select is(has_function_privilege('authenticated', 'public.set_block(uuid)', 'EXECUTE'), true, 'authenticated users can block a player');
select is(has_function_privilege('authenticated', 'public.remove_own_block(uuid)', 'EXECUTE'), true, 'authenticated users can remove their own block');
select is(has_function_privilege('authenticated', 'public.is_messaging_blocked(uuid)', 'EXECUTE'), true, 'authenticated users can query their messaging block state');
select is(has_function_privilege('authenticated', 'public.submit_profile_report(uuid,text)', 'EXECUTE'), true, 'authenticated users can submit profile reports');
select is(has_function_privilege('authenticated', 'public.submit_message_report(uuid,text)', 'EXECUTE'), true, 'authenticated users can submit message reports');
select is(has_function_privilege('authenticated', 'public.list_report_cases()', 'EXECUTE'), true, 'authenticated role can invoke the moderator-gated case list');
select is(has_function_privilege('authenticated', 'public.resolve_report_case(uuid,text)', 'EXECUTE'), true, 'authenticated role can invoke the moderator-gated resolution RPC');

select is(has_function_privilege('anon', 'public.create_or_get_conversation(uuid)', 'EXECUTE'), false, 'anonymous users cannot create conversations');
select is(has_function_privilege('anon', 'public.send_message(uuid,text)', 'EXECUTE'), false, 'anonymous users cannot send messages');
select is(has_function_privilege('anon', 'public.get_inbox(integer,integer)', 'EXECUTE'), false, 'anonymous users cannot read an inbox');
select is(has_function_privilege('anon', 'public.get_conversation_history(uuid,bigint,integer)', 'EXECUTE'), false, 'anonymous users cannot read conversation history');
select is(has_function_privilege('anon', 'public.mark_conversation_read(uuid,bigint)', 'EXECUTE'), false, 'anonymous users cannot advance read markers');
select is(has_function_privilege('anon', 'public.set_block(uuid)', 'EXECUTE'), false, 'anonymous users cannot create blocks');
select is(has_function_privilege('anon', 'public.remove_own_block(uuid)', 'EXECUTE'), false, 'anonymous users cannot remove blocks');
select is(has_function_privilege('anon', 'public.is_messaging_blocked(uuid)', 'EXECUTE'), false, 'anonymous users cannot query messaging block state');
select is(has_function_privilege('anon', 'public.submit_profile_report(uuid,text)', 'EXECUTE'), false, 'anonymous users cannot submit profile reports');
select is(has_function_privilege('anon', 'public.submit_message_report(uuid,text)', 'EXECUTE'), false, 'anonymous users cannot submit message reports');
select is(has_function_privilege('anon', 'public.list_report_cases()', 'EXECUTE'), false, 'anonymous users cannot list report cases');
select is(has_function_privilege('anon', 'public.resolve_report_case(uuid,text)', 'EXECUTE'), false, 'anonymous users cannot resolve report cases');

select * from finish();
rollback;
