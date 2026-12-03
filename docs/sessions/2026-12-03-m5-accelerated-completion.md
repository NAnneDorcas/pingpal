# M5 accelerated completion — hosted corrections and deployment preparation

**Date:** 2026-12-03  
**Scope:** Apply the two explicitly approved ACL migrations to the verified Stockholm project, assess the existing project for fictional-data demo use, prepare deployment configuration, and update final project records. No commit, push, paid subscription, London change, or credential disclosure.

## Hosted project verification and migration

- `npx supabase projects list` identified `pingpal-dev-eu` (`bmkyrrglpkvudzkcckha`) as active/healthy in `eu-north-1` (Stockholm). The linked reference matched. London was not targeted.
- Before applying, `npx supabase migration list --linked` showed only `20261203000002_m5_internal_helper_execute_acl.sql` and `20261203000003_m5_unicode_lookup_table_acl.sql` pending.
- `npx supabase db push --linked --dry-run` listed exactly those two migrations. The user explicitly approved hosted application in the current request. `npx supabase db push --linked --yes` applied them; a subsequent migration list showed both IDs remote and local.

## Focused hosted checks and demo isolation

Read-only remote checks confirmed:

- `pingpal_is_verified_eligible(uuid)` is not executable by `anon`.
- `pingpal_pair_lock(uuid,uuid)` is not executable by `authenticated`.
- `send_message(uuid,text)` remains executable by `authenticated`.
- `unicode15_casefold_mappings` has RLS enabled.
- `anon` does not have INSERT privilege on that lookup table.

Aggregate-only account checks found one Auth account, an email-confirmed account, and one profile. No identity/contact/message values were queried. The developer stated the existing verified account is fictional. The existing development project is reused; no separate `pingpal-demo-eu` project was created. Do not use the project for a demo if that fictionality assumption changes.

## Vercel and environment

- The local `vercel.json` structural check passed: one SPA rewrite and ten header rules.
- `.env.local` metadata inspection found only `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY`; the URL matches Stockholm, the key has the publishable prefix, and no private-key variable name is configured. Values were not printed.
- The Vercel dashboard opened to its login page. Vercel CLI and local project linkage are absent, so account authentication is required before environment setup or deployment. No deployment occurred.
- Deployment instructions are in `docs/SETUP.md`; Vercel should receive only the two public Vite variables. Preserve mandatory email verification and add the exact final site origin/callback to Supabase Auth redirects after a deployment URL exists.

## Documentation and limitations

Updated README, project/development plans, roadmap, architecture, requirements, setup, decisions, validation, learnings, test plan, session index, and the academic completion report. Extended Lighthouse/bundle work, penetration testing, usability studies, custom SMTP, and comprehensive legal-policy review are deferred per the accelerated scope.

M5 remains in progress pending Vercel account authentication, developer commit/push, deployment, and post-deployment smoke checks. No GitHub Actions run validates the uncommitted M5 tree. No private credentials were exposed; `.env.local` remains ignored/untracked. No London modification, commit, push, or paid subscription occurred.
