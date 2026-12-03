begin;

alter table public.unicode15_casefold_mappings enable row level security;
alter table public.unicode15_whitespace_codepoints enable row level security;

revoke all on table public.unicode15_casefold_mappings,
  public.unicode15_whitespace_codepoints
from public, anon, authenticated, service_role;

grant select on table public.unicode15_casefold_mappings,
  public.unicode15_whitespace_codepoints
to anon, authenticated, service_role;

create policy unicode15_casefold_mappings_read
  on public.unicode15_casefold_mappings
  for select to anon, authenticated, service_role
  using (true);

create policy unicode15_whitespace_codepoints_read
  on public.unicode15_whitespace_codepoints
  for select to anon, authenticated, service_role
  using (true);

commit;
