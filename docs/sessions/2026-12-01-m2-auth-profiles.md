# 2026-12-01 — M2 Authentication and Profiles

## Objective

Implement the approved M2 authentication and player-profile milestone, including local Supabase tooling, migrations, RLS, Auth UI, profile UI, tests, and documentation.

## Completed work

- Pinned Supabase CLI `3.5.0` and added local lifecycle scripts.
- Initialized the local Supabase configuration.
- Added M2 migrations for eligibility declarations, profiles, sports, contacts, and deletion requests.
- Added owner-only RLS policies and allowlisted public RPCs.
- Added registration, login, email-verification, protected-route, logout, profile, biography, initials, contact-privacy, and deletion-request submission UI.
- Added a reusable `Avatar` component for profiles and future discovery/messaging surfaces, with NFC-normalized Unicode grapheme initials and generic fallback rendering.
- Added unit, route, accessibility, and database-test structure.
- Updated CI, setup, decision, learning, and validation records.

## Approved boundaries

- The original team remains Kishor Sapkota, Anne Dorcas Nguewouo Njamen, and Leon Vabishtshevitsh.
- No discovery, messaging, moderation, actual account deletion, hosted project, credential, commit, push, or deployment was created.
- Stockholm (`eu-north-1`) is the selected future hosted-development region.

## Docker and Supabase outcome

Docker Desktop processes, named pipes, and WSL's `docker-desktop` distribution were present, but the Linux Docker engine did not finish initialization. Docker `_ping` and the init control API repeatedly returned HTTP 500. Supabase start/status commands could not create or inspect `supabase_db_pingpal`.

Therefore:

- Migration reset was not executed.
- PostgreSQL/RLS tests were not executed.
- SQL test plans do not count as passed database validation.
- Hosted Auth and hosted RLS validation were not executed.

## Docker architecture and image diagnosis — resolved database-only workaround

Targeted diagnostics established:

- Host architecture: Windows x86-64 (`AMD64`).
- Docker server architecture: Linux amd64 (`x86_64`).
- Supabase CLI: 3.5.0.
- No `DOCKER_DEFAULT_PLATFORM` was initially configured.
- All inspected service images had amd64 variants, including PostgreSQL, Realtime, Storage, PostgREST, and GoTrue.
- `public.ecr.aws/supabase/storage-api:v1.103.0` locally reports amd64 but contains a zero-byte `/usr/local/bin/docker-entrypoint.sh`.
- pg-meta `v1.1.0` and Studio `2026.11.30-sha-2135b29` reproduced `exec /usr/local/bin/docker-entrypoint.sh: exec format error`.
- The PostgreSQL image `17.12.0.006` passed direct entrypoint and ephemeral database startup checks.
- No dependency version was changed and no volume/image deletion or Docker reset was performed.

The local configuration disables Storage and Vector for M2, and database-only startup excludes the broken optional services. This completed the migration path and did not rebuild the application.

## Outstanding database validation

- `npx supabase db reset`: passed; M2 migration applied successfully.
- `npx supabase test db`: passed; 38 pgTAP assertions across two SQL test files.
- Database container status: PostgreSQL 17.12, healthy.
- Hosted Auth/RLS validation remains pending hosted setup and credentials.

## Actual validation

- `npm ci`: passed
- `npm run lint`: passed
- `npm run typecheck`: passed
- `npm run test:unit`: passed, 6 files and 24 tests
- `npm run build`: passed
- `npm run test:e2e`: passed, 8 tests
- `git diff --check`: passed
- `npx supabase --version`: 3.5.0
- Docker/Supabase local database checks: blocked at Docker engine initialization

## Risks and next step

The migration and RLS design still needs execution against PostgreSQL. Restore the Docker Linux engine and run:

```powershell
npm run supabase:start
npm run supabase:reset
npm run supabase:test
```

Hosted Supabase setup remains pending manual credentials and project creation in `eu-north-1`.

## 2026-12-02 — Hosted Stockholm completion

- Supabase CLI identified `pingpal-dev-eu` (`bmkyrrglpkvudzkcckha`) in `eu-north-1`.
- The project was linked and migration `20261201000000_m2_auth_profiles.sql` was pushed successfully.
- Local migration state matches remote migration state.
- The London project was not linked or modified.
- A browser-safe publishable environment was configured in ignored `.env.local`.
- Hosted public profile RPC returned HTTP 200 and `[]` with no fictional profile rows.
- Hosted anonymous profile save returned HTTP 401 / `42501`, confirming RPC function access denial.
- Developer-reported manual browser validation confirmed registration/email verification, login/logout/session restoration, profile creation/editing, contact visibility/profile ownership and deletion-request submission using a fictional existing account.
- Remaining limitation: save feedback was reported as not immediately clear enough; the success state now explicitly says "Changes saved successfully" and immediately updates the local profile timestamp.

## 2026-12-02 — Hosted setup gate

The local workaround and database validation are accepted. Hosted setup has not been performed:

- The Supabase CLI reports that no access token is configured.
- No project was created or linked.
- No private database password or service-role key was requested or stored.
- Only a manually confirmed project name, Stockholm region, project reference and public environment values can authorize hosted setup.
