# M5 accelerated completion — hosted corrections and deployment preparation

**Date:** 2026-12-03  
**Scope:** Apply the two explicitly approved ACL migrations to the verified Stockholm project, assess the existing project for fictional-data demo use, deploy the approved Git revision to Vercel Hobby, validate essential hosted behavior, and update final project records. The developer performed the commit/push; the assistant did not commit or push. No paid subscription, London change, or private credential disclosure.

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
- At the start of the session, the Vercel dashboard required account authentication and no Vercel CLI/local project link existed. After developer authentication and explicit deployment approval, project setup and deployment completed as recorded below.
- Vercel received only the two public Vite variables. Mandatory email verification was preserved, and the final Vercel origin was added to the Stockholm Auth redirect allow-list after explicit approval.

## Documentation and limitations

Updated README, project/development plans, roadmap, architecture, requirements, setup, decisions, validation, learnings, test plan, session index, and the academic completion report. Extended Lighthouse/bundle work, penetration testing, usability studies, custom SMTP, and comprehensive legal-policy review are deferred per the accelerated scope.

## Production deployment and essential checks

- The developer confirmed commit `e72dd48` was pushed to `main`. GitHub Actions run 47212225599 completed successfully on that exact commit; its database/RLS, independent-connection concurrency, lint, type-check, unit, production-build, and browser/accessibility smoke-test steps passed.
- After explicit approval, Vercel Hobby project `pingpal` was created and deployed to Production. The public deployment is `https://pingpal-nine.vercel.app`; the platform-generated domain uses a `-nine` suffix while the project name remains `pingpal`. No account/workspace rename or paid upgrade was performed.
- Vercel used the Vite preset, repository root, and only the two public Stockholm browser variables `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` for Production and Preview.
- Live probes returned HTTP 200 for `/`, `/players`, `/players/demo`, `/login`, and `/inbox`. The browser rendered the landing page, fictional player discovery result, and login form. Unauthenticated `/inbox` redirected to `/login`.
- Live response headers included `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: DENY`, `Permissions-Policy: camera=(), microphone=(), geolocation=()`, and HSTS. The landing route was not noindexed; player/auth routes returned `X-Robots-Tag: noindex, nofollow`.
- With explicit approval, only `https://pingpal-nine.vercel.app/**` was added to the Stockholm Supabase Auth redirect allow-list. The Site URL remained `http://localhost:3000`, and the dashboard showed Confirm email enabled.
- The developer indicated that the existing fictional verified account sign-in had been completed. However, the browser session available for inspection still displayed `/login` and redirected `/inbox` to `/login`; successful authenticated access was not independently verified. Do not claim an authenticated smoke test.
- The live landing page still says discovery, accounts, and private messaging are unavailable or planned, despite those routes rendering implemented features. Correct this copy before presenting the landing page as a current feature summary.

The accelerated deployment objective is live for controlled academic demonstration, but authenticated sign-in, email delivery, SMTP robustness, additional Lighthouse/bundle measurements, comprehensive penetration testing, usability studies, and legal/policy review remain deferred or unverified. `.env.local` remains ignored and untracked; London was not modified; no paid subscription was created; and the assistant did not commit or push.
