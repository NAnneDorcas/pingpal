begin;
select plan(23);

select has_function('public', 'search_public_players', array['text','text[]','text[]','text[]','integer','integer'], 'public discovery RPC exists');
select has_function('public', 'get_public_player_profile', array['uuid'], 'public profile-detail RPC exists');
select has_table('public', 'unicode15_casefold_mappings', 'Unicode 15.1 mapping table exists');

select is(
  (select count(*)::integer from public.unicode15_casefold_mappings),
  1530,
  'Unicode 15.1 C and F mapping table is complete'
);

select is(
  public.pingpal_unicode15_casefold('Straße'),
  'strasse',
  'full case folding expands sharp s'
);

select is(
  public.pingpal_unicode15_casefold('Élodie'),
  'élodie',
  'diacritics are preserved'
);

select is(
  public.pingpal_unicode15_casefold('Élodie') =
  public.pingpal_unicode15_casefold('Elodie'),
  false,
  'diacritic stripping is not performed'
);

select is(
  (select display_name_search_key
   from public.player_profiles
   where display_name = 'Maße Test'),
  'masse test',
  'profile search key uses Unicode full case folding'
);

select is(
  (select total_count::integer
   from public.search_public_players('', '{}', '{}', '{}', 20, 0)
   limit 1),
  8,
  'empty search and unselected categories return all fictional profiles'
);

select is(
  (select count(*)::integer
   from public.search_public_players('  Mira  ', '{}', '{}', '{}', 20, 0)),
  1,
  'trimmed partial display-name search is case-insensitive'
);

select is(
  (select count(*)::integer
   from public.search_public_players('masse', '{}', '{}', '{}', 20, 0)),
  1,
  'full case-fold query matches sharp-s profile'
);

select is(
  (select total_count::integer
   from public.search_public_players('', '{Tallinn}', '{}', '{}', 20, 0)
   limit 1),
  3,
  'city filtering applies one selected category'
);

select is(
  (select total_count::integer
   from public.search_public_players('', '{Tallinn,Riga}', '{Badminton}', '{Beginner}', 20, 0)
   limit 1),
  1,
  'AND across categories and OR within categories work'
);

select is(
  (select count(*)::integer
   from public.search_public_players(
     '',
     '{}',
     '{Badminton}',
     '{Intermediate}',
     20,
     0
   )),
  1,
  'sport and skill match the same player-sport record'
);

select is(
  (select count(*)::integer
   from public.search_public_players('', '{}', '{Badminton}', '{Advanced}', 20, 0)),
  1,
  'advanced badminton matches the advanced profile'
);

select is(
  (select count(*)::integer
   from public.search_public_players('', '{}', '{}', '{}', 2, 0)),
  2,
  'first discovery page has a 20-row limit guard but test limit returns two rows'
);

select is(
  (select max(display_name)
   from public.search_public_players('', '{}', '{}', '{}', 1, 1)),
  (select display_name
   from public.player_profiles
   order by updated_at desc nulls last, created_at desc, user_id
   offset 1 limit 1),
  'pagination offset is stable'
);

select is(
  (select is_public
   from public.profile_contacts
   where user_id = '10000000-0000-0000-0000-000000000001'
     and kind = 'Instagram'),
  true,
  'fictional public Instagram opt-in is stored'
);

select is(
  (select count(*)::integer
   from public.get_public_player_profile('10000000-0000-0000-0000-000000000001')),
  1,
  'public profile-detail RPC returns an existing profile'
);

select is(
  (select opted_in_contacts
   from public.get_public_player_profile('10000000-0000-0000-0000-000000000001')),
  '[{"kind": "Instagram", "value": "mira-fictional"}]'::jsonb,
  'profile-detail RPC includes only opted-in contact data'
);

select is(
  has_table_privilege('anon', 'public.player_profiles', 'SELECT'),
  false,
  'anonymous role cannot directly select private profile base rows'
);

select is(
  has_function_privilege('anon', 'public.search_public_players(text,text[],text[],text[],integer,integer)', 'EXECUTE'),
  true,
  'anonymous role can execute allowlisted discovery RPC'
);

select is(
  has_function_privilege('anon', 'public.save_player_profile(text,text,text,jsonb,jsonb)', 'EXECUTE'),
  false,
  'anonymous role cannot execute M2 profile-save RPC'
);

select * from finish();
rollback;
