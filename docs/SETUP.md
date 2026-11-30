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
