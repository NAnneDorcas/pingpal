# PingPal academic project completion report

**Prepared:** 2026-12-04
**Release target:** Controlled academic demonstration  
**Status:** Accelerated controlled academic-demo scope completed on 2026-12-04. The Vercel Hobby deployment is protected by Vercel Authentication for all deployments. PingPal sign-in was not independently verified, and this is not a claim of unrestricted production readiness.

## Project summary

PingPal is a responsive racket-sport partner discovery application for recreational players. The implemented MVP supports verified email/password accounts, player profiles, public discovery and filtering, one-to-one text messaging, blocking, and reporting. Supported sports are Table Tennis, Tennis, Badminton, Padel, and Pickleball; target cities are Tallinn, Riga, Vilnius, and Helsinki.

The stack is React, TypeScript, Vite, Tailwind CSS, Supabase Auth/PostgreSQL/Realtime, Vitest, Playwright, axe-core, and GitHub Actions. The frontend is deployed on Vercel Hobby; Supabase remains in Stockholm.

## Milestone completion

| Milestone | Outcome | Status |
|---|---|---|
| M1 — Foundation and governance | Product definition, UX, architecture, development foundation | Approved 2026-11-30 |
| M2 — Authentication and profiles | Verified authentication, owner-managed profiles and private-by-default contacts | Approved 2026-12-02 |
| M3 — Player discovery | Unicode-aware search, combined filters, public allowlists and profile views | Approved 2026-12-02 |
| M4 — Messaging and safety | Private messaging, Realtime, unread markers, blocking, reporting and moderation | Approved 2026-12-02 |
| M5 — Accelerated controlled demo | Stockholm ACL correction, protected Vercel deployment and essential production smoke checks | Complete for the accelerated demo scope on 2026-12-04; PingPal sign-in remains unverified |

## Verified implementation and validation

- The two approved ACL migrations were applied on 2026-12-03 to `pingpal-dev-eu` (`bmkyrrglpkvudzkcckha`) in `eu-north-1` (Stockholm). Remote migration history confirms both IDs. London was not modified.
- Read-only hosted probes confirmed an internal helper is not executable by anonymous users, the internal pair-lock helper is not executable by authenticated users, the authenticated `send_message` RPC remains executable, Unicode casefold-table RLS is enabled, and anonymous inserts are denied.
- Local database validation passed 184 pgTAP assertions across seven SQL files. Independent-connection concurrency checks passed for conversation creation, sender-wide rate limits, monotonic sequencing, rolling-window boundaries, and concurrent send/block ordering.
- Existing local validation passed lint, TypeScript type-check, 43 unit tests, 14 Playwright tests, and production build. The build still reports a 545.83 kB JavaScript chunk advisory.
- GitHub Actions run [47212225599](https://github.com/NAnneDorcas/pingpal/actions/runs/47212225599) completed successfully on deployed commit `e72dd48`, including database/RLS, concurrency, lint, type-check, unit, build, and browser/accessibility checks.
- Vercel Hobby project `pingpal` is deployed at [pingpal-nine.vercel.app](https://pingpal-nine.vercel.app) from `e72dd48`. Historical pre-protection probes returned HTTP 200 for the landing, player-discovery, login, and inbox routes.
- Live response headers include `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: DENY`, the configured `Permissions-Policy`, and HSTS. Player and auth routes returned `X-Robots-Tag: noindex, nofollow`; the landing route was not noindexed.
- The previously recorded aggregate-only inspection found one email-verified Auth account and one profile in Stockholm. In the authenticated Vercel session, `/players` loaded that single profile and `/login` rendered. The developer specified the existing account/profile is fictional; no email, contact, message, or report contents were retrieved, and identity was not independently verified.

## Deployment status and handoff

The existing Stockholm development project is reused for this controlled demonstration; no separate Supabase demo project was created. `.env.local` contains only the Stockholm project URL and publishable key and remains ignored/untracked. The developer confirmed commit `e72dd48` was pushed; the assistant did not commit or push. Vercel project `pingpal` is deployed at `https://pingpal-nine.vercel.app`.

Vercel Authentication is enabled with **Require Log In** and **All Deployments**. Unauthenticated requests to `/` and `/players` returned HTTP 302 to Vercel SSO. In the authenticated Vercel team-member browser session, `/players` loaded the Stockholm discovery profile and `/login` rendered the application login form. Visitors need an authorized Vercel account and project/team access; this is not public access, a PingPal login, or a substitute for application/database authorization. With explicit developer approval, the Stockholm Auth redirect allow-list includes `https://pingpal-nine.vercel.app/**`; the Supabase Site URL remains `http://localhost:3000`, and Confirm email remains enabled. A successful PingPal sign-in and email delivery are not independently verified. The live landing page still has stale copy saying M3/M4 features are not available and should be corrected before it is used as the current feature summary.

## Success measures and contribution evidence

The original discovery-time, skill-mismatch, and cross-channel-message baselines remain estimates, not measured findings. No hallway or prospective-player study has been conducted, so no user feedback, participant count, or product-success conclusion is claimed.

The original team identity is documented in the README. Individual work attribution is not independently established by this report; see [CONTRIBUTIONS.md](./CONTRIBUTIONS.md). No contribution claims are inferred.

## Deferred checks and limitations

- Additional Lighthouse measurements on discovery/profile/authenticated routes and further bundle optimization.
- Comprehensive security review/penetration testing and a full authenticated hosted authorization/Realtime regression.
- Hallway and prospective-player usability studies.
- Custom SMTP setup and delivery/robustness testing.
- Comprehensive legal/privacy policy decisions, including age assurance, moderation operations, retention, and deletion processing.
- Independent authenticated sign-in and email-verification completion; the redirect allow-list was added but end-to-end email delivery was not tested.
- Vercel Hobby Vercel Authentication access for any external evaluator. Access is limited to Vercel users with granted project/team access; confirm access for intended evaluators before the demonstration. The Hobby plan limits external access.
- Correction of stale landing-page copy before using the landing page as a current feature summary.
- Additional Lighthouse measurements, comprehensive penetration testing, usability studies, custom SMTP, and legal/privacy-policy approval.

M5 is complete only for the accelerated, Vercel-authenticated academic demonstration scope. This deployment is not unrestricted public production readiness. Treat the deferred items as known limitations, not as passed checks.
