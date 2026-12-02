begin;
select plan(14);

insert into auth.users (
  instance_id,
  id,
  aud,
  role,
  email,
  encrypted_password,
  email_confirmed_at,
  raw_app_meta_data,
  raw_user_meta_data,
  created_at,
  updated_at
) values
  (
    '00000000-0000-0000-0000-000000000000',
    '90000000-0000-0000-0000-000000000001',
    'authenticated',
    'authenticated',
    'alice@example.test',
    'fictional-test-only',
    timezone('utc', now()),
    '{"provider":"email","providers":["email"]}',
    '{"declared_18_plus":true,"policy_version":"m2-v1"}',
    timezone('utc', now()),
    timezone('utc', now())
  ),
  (
    '00000000-0000-0000-0000-000000000000',
    '90000000-0000-0000-0000-000000000002',
    'authenticated',
    'authenticated',
    'bob@example.test',
    'fictional-test-only',
    timezone('utc', now()),
    '{"provider":"email","providers":["email"]}',
    '{"declared_18_plus":true,"policy_version":"m2-v1"}',
    timezone('utc', now()),
    timezone('utc', now())
  ),
  (
    '00000000-0000-0000-0000-000000000000',
    '90000000-0000-0000-0000-000000000003',
    'authenticated',
    'authenticated',
    'unverified@example.test',
    'fictional-test-only',
    null,
    '{"provider":"email","providers":["email"]}',
    '{"declared_18_plus":true,"policy_version":"m2-v1"}',
    timezone('utc', now()),
    timezone('utc', now())
  );

select lives_ok(
  $$
    select set_config('request.jwt.claim.sub', '90000000-0000-0000-0000-000000000001', false);
    set local role authenticated;
  $$,
  'Alice authenticated role can be configured'
);

select lives_ok(
  $$
    select public.save_player_profile(
      'Alice Test',
      'Tallinn',
      'Fictional profile',
      '[{"sport":"Table Tennis","skill_level":"Beginner"}]'::jsonb,
      '[{"kind":"Instagram","value":"alice.test","is_public":true}]'::jsonb
    );
  $$,
  'verified eligible owner can save a complete profile bundle'
);

select is(
  (select count(*)::integer
   from public.player_profiles
   where user_id = '90000000-0000-0000-0000-000000000001'),
  1,
  'owner profile is readable by the owner'
);

select is(
  (select count(*)::integer
   from public.profile_contacts
   where user_id = '90000000-0000-0000-0000-000000000001'
     and is_public = true),
  1,
  'public contact opt-in is stored'
);

select throws_ok(
  $$
    insert into public.player_profiles (
      user_id,
      display_name,
      display_name_search_key,
      primary_city
    ) values (
      '90000000-0000-0000-0000-000000000001',
      'Direct Insert',
      'direct insert',
      'Riga'
    )
  $$,
  '42501',
  null,
  'authenticated role cannot directly insert profiles'
);

select lives_ok(
  $$
    select set_config('request.jwt.claim.sub', '90000000-0000-0000-0000-000000000002', false);
  $$,
  'Bob authenticated role can be configured'
);

select is(
  (select count(*)::integer
   from public.player_profiles
   where user_id = '90000000-0000-0000-0000-000000000001'),
  0,
  'Bob cannot read Alice private profile base row'
);

select is(
  (select count(*)::integer
   from pg_trigger
   where tgname = 'on_auth_user_eligibility'
     and tgrelid = 'auth.users'::regclass
     and not tgisinternal),
  1,
  'Auth-user insert trigger is installed'
);

reset role;
select is(
  (select count(*)::integer
   from public.get_public_player_profiles()
   where user_id = '90000000-0000-0000-0000-000000000001'),
  1,
  'allowlisted public profile RPC exposes a profile'
);

select is(
  (select count(*)::integer
   from public.get_public_opted_in_contacts('90000000-0000-0000-0000-000000000001')),
  1,
  'public contact RPC exposes only opted-in contacts'
);

select is(
  (select declared_18_plus
   from public.eligibility_declarations
   where user_id = '90000000-0000-0000-0000-000000000001'),
  true,
  'eligibility declaration is true'
);

select throws_ok(
  $$
    set local role anon;
    select public.save_player_profile(
      'Anonymous',
      'Helsinki',
      null,
      '[{"sport":"Tennis","skill_level":"Beginner"}]'::jsonb,
      '[]'::jsonb
    );
  $$,
  '42501',
  null,
  'anonymous role cannot execute profile save RPC'
);

select lives_ok(
  $$
    select set_config('request.jwt.claim.sub', '90000000-0000-0000-0000-000000000003', false);
    set local role authenticated;
  $$,
  'unverified test role can be configured'
);

select throws_ok(
  $$
    select public.save_player_profile(
      'Unverified Test',
      'Tallinn',
      null,
      '[{"sport":"Tennis","skill_level":"Intermediate"}]'::jsonb,
      '[]'::jsonb
    );
  $$,
  'P0001',
  'Verified email required',
  'unverified authenticated user cannot save a profile'
);

select * from finish();
rollback;
