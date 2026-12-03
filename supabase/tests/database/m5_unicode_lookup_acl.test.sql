begin;
select plan(35);

select is(
  (select relrowsecurity
   from pg_class
   where oid = 'public.unicode15_casefold_mappings'::regclass),
  true,
  'casefold lookup table has row-level security enabled'
);
select is(
  (select relrowsecurity
   from pg_class
   where oid = 'public.unicode15_whitespace_codepoints'::regclass),
  true,
  'whitespace lookup table has row-level security enabled'
);

select ok(
  exists (
    select 1 from pg_policies
    where schemaname = 'public'
      and tablename = 'unicode15_casefold_mappings'
      and policyname = 'unicode15_casefold_mappings_read'
      and cmd = 'SELECT'
      and roles @> array['anon', 'authenticated', 'service_role']::name[]
      and qual = 'true'
  ),
  'casefold lookup policy grants read-only access to the three API roles'
);
select ok(
  exists (
    select 1 from pg_policies
    where schemaname = 'public'
      and tablename = 'unicode15_whitespace_codepoints'
      and policyname = 'unicode15_whitespace_codepoints_read'
      and cmd = 'SELECT'
      and roles @> array['anon', 'authenticated', 'service_role']::name[]
      and qual = 'true'
  ),
  'whitespace lookup policy grants read-only access to the three API roles'
);

select is(has_table_privilege('anon', 'public.unicode15_casefold_mappings', 'SELECT'), true, 'anon can read casefold mappings');
select is(has_table_privilege('authenticated', 'public.unicode15_casefold_mappings', 'SELECT'), true, 'authenticated can read casefold mappings');
select is(has_table_privilege('service_role', 'public.unicode15_casefold_mappings', 'SELECT'), true, 'service role can read casefold mappings');
select is(has_table_privilege('anon', 'public.unicode15_whitespace_codepoints', 'SELECT'), true, 'anon can read whitespace codepoints');
select is(has_table_privilege('authenticated', 'public.unicode15_whitespace_codepoints', 'SELECT'), true, 'authenticated can read whitespace codepoints');
select is(has_table_privilege('service_role', 'public.unicode15_whitespace_codepoints', 'SELECT'), true, 'service role can read whitespace codepoints');

select is(has_table_privilege('anon', 'public.unicode15_casefold_mappings', 'INSERT'), false, 'anon cannot insert casefold mappings');
select is(has_table_privilege('anon', 'public.unicode15_casefold_mappings', 'UPDATE'), false, 'anon cannot update casefold mappings');
select is(has_table_privilege('anon', 'public.unicode15_casefold_mappings', 'DELETE'), false, 'anon cannot delete casefold mappings');
select is(has_table_privilege('authenticated', 'public.unicode15_casefold_mappings', 'INSERT'), false, 'authenticated cannot insert casefold mappings');
select is(has_table_privilege('authenticated', 'public.unicode15_casefold_mappings', 'UPDATE'), false, 'authenticated cannot update casefold mappings');
select is(has_table_privilege('authenticated', 'public.unicode15_casefold_mappings', 'DELETE'), false, 'authenticated cannot delete casefold mappings');
select is(has_table_privilege('service_role', 'public.unicode15_casefold_mappings', 'INSERT'), false, 'service role cannot insert casefold mappings');
select is(has_table_privilege('service_role', 'public.unicode15_casefold_mappings', 'UPDATE'), false, 'service role cannot update casefold mappings');
select is(has_table_privilege('service_role', 'public.unicode15_casefold_mappings', 'DELETE'), false, 'service role cannot delete casefold mappings');

select is(has_table_privilege('anon', 'public.unicode15_whitespace_codepoints', 'INSERT'), false, 'anon cannot insert whitespace codepoints');
select is(has_table_privilege('anon', 'public.unicode15_whitespace_codepoints', 'UPDATE'), false, 'anon cannot update whitespace codepoints');
select is(has_table_privilege('anon', 'public.unicode15_whitespace_codepoints', 'DELETE'), false, 'anon cannot delete whitespace codepoints');
select is(has_table_privilege('authenticated', 'public.unicode15_whitespace_codepoints', 'INSERT'), false, 'authenticated cannot insert whitespace codepoints');
select is(has_table_privilege('authenticated', 'public.unicode15_whitespace_codepoints', 'UPDATE'), false, 'authenticated cannot update whitespace codepoints');
select is(has_table_privilege('authenticated', 'public.unicode15_whitespace_codepoints', 'DELETE'), false, 'authenticated cannot delete whitespace codepoints');
select is(has_table_privilege('service_role', 'public.unicode15_whitespace_codepoints', 'INSERT'), false, 'service role cannot insert whitespace codepoints');
select is(has_table_privilege('service_role', 'public.unicode15_whitespace_codepoints', 'UPDATE'), false, 'service role cannot update whitespace codepoints');
select is(has_table_privilege('service_role', 'public.unicode15_whitespace_codepoints', 'DELETE'), false, 'service role cannot delete whitespace codepoints');

select is(has_schema_privilege('anon', 'public', 'CREATE'), false, 'anon cannot create objects in the public schema');
select is(has_schema_privilege('authenticated', 'public', 'CREATE'), false, 'authenticated cannot create objects in the public schema');
select is(has_schema_privilege('service_role', 'public', 'CREATE'), false, 'service role cannot create objects in the public schema');

select is(
  (select count(*)::integer
   from pg_class c
   cross join lateral aclexplode(c.relacl) a
   where c.oid = 'public.unicode15_casefold_mappings'::regclass
     and a.grantee = 0),
  0,
  'casefold lookup table has no PUBLIC ACL entries'
);
select is(
  (select count(*)::integer
   from pg_class c
   cross join lateral aclexplode(c.relacl) a
   where c.oid = 'public.unicode15_whitespace_codepoints'::regclass
     and a.grantee = 0),
  0,
  'whitespace lookup table has no PUBLIC ACL entries'
);

select is(has_table_privilege('postgres', 'public.unicode15_casefold_mappings', 'INSERT'), true, 'migration owner can maintain casefold mappings');
select is(has_table_privilege('postgres', 'public.unicode15_whitespace_codepoints', 'INSERT'), true, 'migration owner can maintain whitespace codepoints');

select * from finish();
rollback;
