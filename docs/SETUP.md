# PingPal local setup

This guide covers the M1.3 technical foundation only. Authentication, functional player profiles/discovery, messaging, moderation, database migrations, and a live Supabase project are not part of this milestone.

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
- `/players/*`, `/register`, `/login`, and `/inbox/*` explain that those features belong to later milestones.
- Unknown paths show an accessible not-found page.
- The Supabase client factory is lazy and does not issue requests. No authentication or database behavior is implemented.

If a later approved milestone adds a real Supabase environment, review the project region, privacy/retention gates, and authorization architecture before configuring it.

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

## M2 hosted `pingpal-dev` project setup

Create the project manually in the Supabase dashboard:

1. Sign in to the Supabase account that will own the `pingpal-dev` development project.
2. Create a project named exactly `pingpal-dev`.
3. Select the exact **North EU — Stockholm (`eu-north-1`)** region.
4. Confirm the project Free-plan availability and that the project is not paused or inactive.
5. Use a separate development database password. Do not send the database password or service-role key through chat.
6. Record the project reference for identity confirmation before linking or pushing migrations.
7. In **Authentication → Providers → Email**, enable email/password and enable confirmed email/signup verification.
8. Set the local site URL and redirect URLs:
   - `http://127.0.0.1:5173/**`
   - `http://localhost:5173/**`
9. Configure local/hosted callback behavior for `http://127.0.0.1:5173/verify-email`.
10. Use fictional test accounts for validation.
11. Do not enable Storage, external OAuth providers, edge functions, or service-role browser configuration for M2.

After project creation, confirm the project name, exact region, project reference and publishable environment values. Do not paste a database password or service-role key into chat or a repository file.

## Stockholm hosted environment configured

The linked project is `pingpal-dev-eu` (`bmkyrrglpkvudzkcckha`) in `eu-north-1` Stockholm. The browser environment is stored in ignored `.env.local`:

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

The hosted M3 migration is `20261202000000_m3_player_discovery.sql`. Apply it only to the explicitly approved Stockholm project with:

```powershell
npx supabase db push --remote=bmkyrrglpkvudzkcckha --yes
```

Do not apply M3 migrations to the London project or an unverified project reference.

## M4 messaging migration

M4 migration `20261203000000_m4_messaging_safety.sql` was applied only after separate hosted approval to `pingpal-dev-eu` in Stockholm.

The local database stack for M4 uses:

```powershell
npx supabase db reset
npx supabase test db
```

Authenticated Realtime and hosted test accounts require the existing Stockholm project and separate manual/fictional test validation. Do not place private credentials or service-role keys in `.env.local` or source control.
