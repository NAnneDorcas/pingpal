# PingPal setup

This guide covers local development and the accelerated M5 controlled-demonstration setup. M1–M4 are implemented and approved. The approved ACL corrections are applied to the existing Stockholm development project; public Vercel deployment remains pending account authentication. No separate hosted demo project has been created.

## Requirements

- Node.js `24.15.0` (pinned in `.nvmrc`; supported range is `>=24.15.0 <25`).
- npm `11.13.0` (supported range is `>=11.13.0 <12`).
- Git and a current desktop browser.

Verify the runtime:

```powershell
node --version
npm --version
```

Expected output is `v24.15.0` and `11.13.0`. Use your approved Node version manager to install/select Node 24.15.0 if needed.

## Install and run

From the repository root in PowerShell:

```powershell
npm ci
npm run dev
```

Vite prints the local address. Open it in a browser. The app starts without a `.env` file, Supabase credentials, or a live project.

To produce and preview the static build:

```powershell
npm run build
npm run preview
```

## Environment configuration

Supabase configuration is optional in M1.3. `.env.example` contains variable names with empty values; copy it only if you need to supply configuration for a future approved local service:

```powershell
Copy-Item .env.example .env.local
```

The only supported browser variables are:

| Variable | Purpose | M1.3 behavior |
|---|---|---|
| `VITE_SUPABASE_URL` | Supabase project origin | Optional; HTTPS required except local development |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Public Supabase publishable key | Optional; must use the `sb_publishable_` prefix |

Vite exposes every `VITE_` value in the browser bundle. These values must never contain a password, service-role key, secret key, or other private credential. Do not configure a live project as part of M1.3. Missing values leave the client uninitialized; partial or invalid values produce a clear configuration error when the client is requested.

`.env`, `.env.local`, and other environment files are ignored by Git. Only `.env.example` may be committed, and it must remain placeholder-only.

## Checks

```powershell
npm run lint
npm run typecheck
npm run test:unit
npm run build
```

For browser and accessibility smoke tests, install the Playwright Chromium browser once:

```powershell
npx playwright install chromium
npm run test:e2e
```

The E2E suite checks the landing experience, honest placeholders, mobile menu navigation, horizontal overflow at 360×800 and 1280×800, and serious/critical axe-core findings on the landing state.

## Dependency versions

Direct dependencies are exact-version pinned in `package.json`; `package-lock.json` records the full resolved graph. After changing dependencies, regenerate the lockfile with the approved npm version and verify with `npm ci`. Do not hand-edit the lockfile.

## CI runner reproducibility

The GitHub Actions workflow uses `ubuntu-24.04` rather than the rolling `ubuntu-latest` label to reduce runner-version drift. GitHub-hosted runner images still receive updates, so the label does not make the image immutable. Action references remain version tags in M1.3; pinning actions to commit SHAs is deferred to M5.

## What is available

- `/` is the responsive PingPal landing page.
- `/players` and `/players/:userId` provide public discovery and player profiles.
- `/register`, `/login`, `/verify-email`, and `/profile` provide authentication/profile flows.
- `/inbox`, `/inbox/:conversationId`, and `/admin/reports*` provide protected messaging and moderator routes.
- All backend access remains subject to Supabase Auth, RLS, RPC authorization, and participant checks; frontend route guards are not security controls.
- `.env.local` is optional and ignored by Git. Never expose or paste private credentials; browser configuration may contain only the project URL and publishable key.

## M2 local Supabase setup

M2 adds a pinned Supabase CLI development dependency and local PostgreSQL test configuration.

- Docker Desktop/Linux engine is required for local migrations and RLS tests.
- Node.js `24.15.0`, npm `11.13.0`, Docker Desktop, and the Docker Linux engine must be available.
- `npm run supabase:start` starts the local stack.
- `npm run supabase:reset` applies migrations and fictional seed data.
- `npm run supabase:test` runs database tests.
- `npm run supabase:stop` stops the local stack.
- `npm run supabase:gen-types` generates public-schema database types after the local stack is healthy.

The local Auth configuration requires email confirmations and 12-character passwords. The browser uses only `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY`.

No hosted Supabase project is created in M2 local setup. The selected hosted-development region is `eu-north-1` (Stockholm), but hosted configuration and credentials require the separate manual setup gate.

## M2 local Storage and Vector workaround

The local Docker environment may not start every Supabase service on this Windows/x86-64 host:

- Supabase CLI `3.5.0` is compatible with the amd64 Linux stack.
- The Docker server and host are amd64/x86-64.
- `storage.enabled` is disabled locally because `storage-api:v1.103.0` contained a zero-byte `/usr/local/bin/docker-entrypoint.sh` in the tested environment.
- `storage.vector.enabled` and `analytics.enabled` are disabled locally.
- Studio, pg-meta, Realtime and optional Edge/Email services may also be excluded when using the database-only validation stack.

This workaround does not change application dependencies or delete Docker volumes/images. It does not validate Storage, Vector, hosted billing, or optional service behavior. M2 has no image upload or image storage requirement, so disabling local Storage is compatible with scope.

For local database and RLS validation:

```powershell
npx supabase start -x postgres-meta,studio,edge-runtime,storage-api,imgproxy,vector,logflare,mailpit,realtime,supavisor,kong,gotrue,postgrest
npx supabase db reset
npx supabase test db
npx supabase stop --no-backup
```

The database-only stack is not a complete Supabase local application environment. Auth UI E2E tests remain mocked or browser-safe until a healthy Auth/PostgREST stack is available.

## Stockholm development environment

The authenticated Supabase CLI identified `pingpal-dev-eu` (`bmkyrrglpkvudzkcckha`) in Stockholm (`eu-north-1`). It is separate from London `pingpal-dev` (`pgmkubtixqpsmctcbwdi`), which must not be modified. M2–M4 migrations and the two approved M5 ACL corrections were applied to Stockholm only after project-specific approval.

The browser environment for the development project is stored in ignored `.env.local`:

```text
VITE_SUPABASE_URL=https://bmkyrrglpkvudzkcckha.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=<project publishable key>
```

Never place the service-role key or database password in Vite variables or `.env.local`. `.env.local` remains ignored by Git. Restart Vite after changing its public environment values.

## M3 discovery validation

Local database and browser checks:

```powershell
npx supabase db reset
npx supabase test db
npm run lint
npm run typecheck
npm run test:unit
npm run test:e2e
npm run build
```

The hosted M3 migration `20261202000000_m3_player_discovery.sql` was applied to the verified Stockholm project after explicit approval. Do not run `db push` against any hosted project without renewed, project-specific approval.

## M4 messaging migration

M4 migration `20261203000000_m4_messaging_safety.sql` was applied only after separate hosted approval to `pingpal-dev-eu` in Stockholm.

The local database stack for M4 uses:

```powershell
npx supabase db reset
npx supabase test db
```

Authenticated Realtime and hosted test accounts require the existing Stockholm project and separate manual/fictional test validation. Do not place private credentials or service-role keys in `.env.local` or source control.

## M5 controlled-demonstration preparation

- The controlled demo reuses `pingpal-dev-eu` in Stockholm; no separate demo project was created. Aggregate-only checks found one Auth account, verified email for the account, and one profile. No email, profile, message, or contact values were retrieved. The developer identified the existing verified account as fictional. This is still the development project, not a separately isolated production/demo environment.
- Both M5 ACL migrations are recorded as applied remotely: `20261203000002_m5_internal_helper_execute_acl.sql` and `20261203000003_m5_unicode_lookup_table_acl.sql`. The current local migration history matches Stockholm. Focused remote read-only probes confirmed internal helper execution denial, Unicode-table RLS, anonymous write denial, and continued authenticated access to the messaging RPC.
- `vercel.json` provides the SPA fallback, common security response headers, and `X-Robots-Tag: noindex, nofollow` for player/authenticated routes. Local JSON validation found one rewrite and ten header rules. Platform behavior remains unverified until deployed.
- The local `.env.local` contains only `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY`; the URL points to Stockholm and the key has the publishable prefix. These are the only variables to configure in Vercel Production and Preview. Never add a database password, service-role key, secret key, SMTP secret, or other private credential to Vite variables or source.
- The Vercel dashboard currently redirects to login; no Vercel CLI or local project link is present, so remote project/environment status is unverified. The developer must authenticate before project/environment setup can continue. Do not send login codes, passwords, or tokens in chat.
- Preserve email verification. After obtaining the Vercel deployment URL, add only that exact origin and the verification callback to the Supabase Auth redirect allowlist, then verify the hosted flow with the existing fictional account.
- This is a controlled academic demonstration, not unrestricted public production. Additional Lighthouse and bundle work, comprehensive penetration testing, usability studies, custom SMTP, and comprehensive legal-policy review are explicitly deferred. No paid plan is approved.

### Commit, push, and deployment runbook

The developer performs the commit and push. First review the worktree and whitespace, then stage only the intended PingPal project changes:

```powershell
git status --short
git diff --check
git add -- PROJECT_PLAN.md README.md roadmap.md docs/ARCHITECTURE.md docs/CONTRIBUTIONS.md docs/DECISIONS.md docs/DEVELOPMENT_PLAN.md docs/LEARNINGS.md docs/POLICY_REVIEW_DRAFTS.md docs/REQUIREMENTS.md docs/SETUP.md docs/TESTPLAN.md docs/USABILITY_TEST_PLAN.md docs/VALIDATION.md docs/ACADEMIC_COMPLETION_REPORT.md docs/diagrams/deployment-architecture.svg docs/sessions/README.md docs/sessions/2026-12-02-m5-controlled-demonstration.md docs/sessions/2026-12-03-m5-accelerated-completion.md e2e/landing.spec.ts package.json package-lock.json src/app/layout/AppShell.tsx src/app/router.test.tsx src/app/router.tsx src/app/routePages.tsx supabase/migrations/20261203000002_m5_internal_helper_execute_acl.sql supabase/migrations/20261203000003_m5_unicode_lookup_table_acl.sql supabase/tests/database/m5_internal_helper_acl.test.sql supabase/tests/database/m5_unicode_lookup_acl.test.sql vercel.json
git diff --cached --check
git commit -m "feat: prepare PingPal academic demonstration" -m "Co-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>"
git push origin main
```

In Vercel, import `NAnneDorcas/pingpal`, select the Hobby plan, use the Vite preset, build command `npm run build`, and output directory `dist`. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` from the local setup to Production and Preview scopes; never add private credentials. Keep `vercel.json` so the SPA fallback, security headers, and crawler rules are applied. Deploy only the pushed, reviewed `main` revision. After deployment, verify direct-route refresh, headers, noindex behavior, Auth redirects, and one fictional-account sign-in before presenting the URL.

### Free-tier constraints checked for M5

The following published limits inform the academic-demo option; they are not a guarantee of availability or suitability. Recheck the provider dashboards and terms before setup:

- [Supabase Free](https://supabase.com/pricing) allows two active projects and may pause projects after inactivity. The authenticated CLI showed both `pingpal-dev-eu` and the London project active, but did not expose the organization plan. If this organization is on Free, there is no apparent active-project slot for `pingpal-demo-eu`; no project was paused, deleted, or modified.
- [Vercel Hobby](https://vercel.com/docs/plans/hobby) is free and has monthly usage quotas (including 100 GB fast data transfer, 1 million CDN requests, and 4 active CPU-hours). Exceeding quotas may require waiting for a later usage window. No Vercel project or domain was verified in this workspace; account authentication is required to inspect or configure it.
- [Resend Free](https://resend.com/pricing) currently lists 3,000 transactional emails/month and a 100/day cap, SMTP relay, and up to three custom domains. Domain verification, sender identity, provider configuration, delivery behavior, and suitability for the actual verification flow have not been tested. Supabase default SMTP is restricted to 2 emails/hour and is not suitable evidence of robust delivery.

No paid plan, custom domain, or provider purchase is approved.
