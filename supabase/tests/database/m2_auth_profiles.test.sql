begin;
select plan(24);

select has_table('public', 'eligibility_declarations', 'eligibility declarations table exists');
select has_table('public', 'player_profiles', 'player profiles table exists');
select has_table('public', 'player_sports', 'per-sport profile table exists');
select has_table('public', 'profile_contacts', 'contact table exists');
select has_table('public', 'account_deletion_requests', 'deletion request table exists');

select col_is_pk('public', 'player_profiles', 'user_id', 'profile primary key is the Auth user');
select col_is_unique('public', 'player_sports', array['user_id', 'sport'], 'one sport level row per owner and sport');
select col_not_null('public', 'profile_contacts', 'is_public', 'contact visibility is never nullable');

select has_column('public', 'player_profiles', 'display_name_search_key', 'profile search key column exists');
select has_column('public', 'player_profiles', 'short_bio', 'NFC biography column exists');
select has_function('public', 'save_player_profile', array['text', 'text', 'text', 'jsonb', 'jsonb'], 'atomic profile save RPC exists');
select has_function('public', 'submit_account_deletion_request', array[]::text[], 'deletion request RPC exists');
select has_function('public', 'get_public_player_profiles', array[]::text[], 'allowlisted public profile RPC exists');
select has_function('public', 'get_public_player_sports', array['uuid'], 'allowlisted public sport RPC exists');
select has_function('public', 'get_public_opted_in_contacts', array['uuid'], 'allowlisted public contact RPC exists');

select fk_ok(
  'public',
  'player_sports',
  'user_id',
  'auth',
  'users',
  'id',
  'player sports owner is an Auth user'
);

select is(
  (select relrowsecurity
   from pg_class
   where oid = 'public.eligibility_declarations'::regclass),
  true,
  'eligibility declarations have RLS'
);
select is(
  (select relrowsecurity
   from pg_class
   where oid = 'public.player_profiles'::regclass),
  true,
  'player profiles have RLS'
);
select is(
  (select relrowsecurity
   from pg_class
   where oid = 'public.player_sports'::regclass),
  true,
  'player sports have RLS'
);
select is(
  (select relrowsecurity
   from pg_class
   where oid = 'public.profile_contacts'::regclass),
  true,
  'profile contacts have RLS'
);
select is(
  (select relrowsecurity
   from pg_class
   where oid = 'public.account_deletion_requests'::regclass),
  true,
  'deletion requests have RLS'
);

select is(
  has_table_privilege('anon', 'public.player_profiles', 'SELECT'),
  false,
  'anonymous users cannot select private profile base data'
);

select is(
  has_function_privilege('anon', 'public.save_player_profile(text,text,text,jsonb,jsonb)', 'EXECUTE'),
  false,
  'anonymous users cannot execute profile save RPC'
);

select is(
  has_function_privilege('authenticated', 'public.save_player_profile(text,text,text,jsonb,jsonb)', 'EXECUTE'),
  true,
  'authenticated users can execute profile save RPC'
);

select * from finish();
rollback;
