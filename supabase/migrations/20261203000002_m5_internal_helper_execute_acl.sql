begin;

revoke all on function public.pingpal_is_verified_eligible(uuid)
  from public, anon, authenticated, service_role;
revoke all on function public.pingpal_pair_lock(uuid, uuid)
  from public, anon, authenticated, service_role;
revoke all on function public.pingpal_is_moderator(uuid)
  from public, anon, authenticated, service_role;

commit;
