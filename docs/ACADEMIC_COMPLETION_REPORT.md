# PingPal academic project completion report

**Prepared:** 2026-12-03  
**Release target:** Controlled academic demonstration  
**Status:** Implementation and Stockholm security corrections complete; Vercel deployment pending account authentication and developer Git operations. This is not a claim of unrestricted production readiness.

## Project summary

PingPal is a responsive racket-sport partner discovery application for recreational players. The implemented MVP supports verified email/password accounts, player profiles, public discovery and filtering, one-to-one text messaging, blocking, and reporting. Supported sports are Table Tennis, Tennis, Badminton, Padel, and Pickleball; target cities are Tallinn, Riga, Vilnius, and Helsinki.

The stack is React, TypeScript, Vite, Tailwind CSS, Supabase Auth/PostgreSQL/Realtime, Vitest, Playwright, axe-core, and GitHub Actions. The frontend is prepared for Vercel Hobby. Supabase remains in Stockholm.

## Milestone completion

| Milestone | Outcome | Status |
|---|---|---|
| M1 — Foundation and governance | Product definition, UX, architecture, development foundation | Approved 2026-11-30 |
| M2 — Authentication and profiles | Verified authentication, owner-managed profiles and private-by-default contacts | Approved 2026-12-02 |
| M3 — Player discovery | Unicode-aware search, combined filters, public allowlists and profile views | Approved 2026-12-02 |
| M4 — Messaging and safety | Private messaging, Realtime, unread markers, blocking, reporting and moderation | Approved 2026-12-02 |
| M5 — Accelerated controlled demo | Stockholm ACL correction, deployment configuration and final handoff | In progress; deployment awaits Vercel authentication |

## Verified implementation and validation

- The two approved ACL migrations were applied on 2026-12-03 to `pingpal-dev-eu` (`bmkyrrglpkvudzkcckha`) in `eu-north-1` (Stockholm). Remote migration history confirms both IDs. London was not modified.
- Read-only hosted probes confirmed an internal helper is not executable by anonymous users, the internal pair-lock helper is not executable by authenticated users, the authenticated `send_message` RPC remains executable, Unicode casefold-table RLS is enabled, and anonymous inserts are denied.
- Local database validation passed 184 pgTAP assertions across seven SQL files. Independent-connection concurrency checks passed for conversation creation, sender-wide rate limits, monotonic sequencing, rolling-window boundaries, and concurrent send/block ordering.
- Existing local validation passed lint, TypeScript type-check, 43 unit tests, 14 Playwright tests, and production build. The build still reports a 545.83 kB JavaScript chunk advisory.
- The latest GitHub Actions run (46963588322) succeeded on the M4 commit; it predates uncommitted M5 changes.
- `vercel.json` passed local structural validation for its SPA rewrite and ten header rules. Vercel host behavior has not been tested.
- Aggregate-only inspection found one email-verified Auth account and one profile in Stockholm. No email, profile, contact, message, or report contents were retrieved. The developer specified the existing account is fictional for the demonstration; no independent identity inspection was performed.

## Deployment status and handoff

The existing Stockholm development project is reused for this controlled demonstration. No separate Supabase demo project was created. `.env.local` contains only the Stockholm project URL and publishable key; it remains ignored and untracked. Vercel currently presents its login page; no local Vercel CLI/project link is present, and remote project/environment state is unverified. No deployment was performed during this task.

The developer must authenticate to Vercel and perform the reviewed Git commit/push. Exact commands and Vercel import/environment instructions are in [SETUP.md](./SETUP.md). Configure only `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` for Production and Preview. Preserve mandatory email verification and allowlist only the final Vercel origin and verification callback.

## Success measures and contribution evidence

The original discovery-time, skill-mismatch, and cross-channel-message baselines remain estimates, not measured findings. No hallway or prospective-player study has been conducted, so no user feedback, participant count, or product-success conclusion is claimed.

The original team identity is documented in the README. Individual work attribution is not independently established by this report; see [CONTRIBUTIONS.md](./CONTRIBUTIONS.md). No contribution claims are inferred.

## Deferred checks and limitations

- Additional Lighthouse measurements on discovery/profile/authenticated routes and further bundle optimization.
- Comprehensive security review/penetration testing and a full authenticated hosted authorization/Realtime regression.
- Hallway and prospective-player usability studies.
- Custom SMTP setup and delivery/robustness testing.
- Comprehensive legal/privacy policy decisions, including age assurance, moderation operations, retention, and deletion processing.
- Vercel deployment, response-header verification, direct-route refresh, and post-deployment Auth/verification checks.

The controlled demonstration is not unrestricted public production readiness. Treat the deferred items as known limitations, not as passed checks.
