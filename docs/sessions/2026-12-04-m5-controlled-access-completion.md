# M5 controlled-access completion — 2026-12-04

**Objective:** Complete the approved accelerated academic-demo scope after confirming restricted access, fictional-data-only use, production routing, Supabase connectivity, and authentication configuration.

**User-approved scope:** The user approved creating the Vercel Hobby project `pingpal` and deploying CI-passing main commit `e72dd48`, with the condition that access be restricted and only fictional data used before exposing the application. The approved backend remains `pingpal-dev-eu` in Stockholm. London, paid subscriptions, commits, pushes, and unrelated testing were out of scope.

## Completed

- Reviewed the existing Vercel `pingpal` project and confirmed it was on Hobby, with Vercel Authentication's **Require Log In** enabled but its protection scope set to **Standard Protection**, which does not protect production domains.
- Changed Vercel Authentication's scope to **All Deployments** and saved. Vercel confirmed “Vercel Authentication updated.” The project now requires an authorized Vercel user with project/team access for production and preview URLs. The change used the existing Hobby plan; no purchase was made. No active shareable links were listed.
- Confirmed unauthenticated requests to `https://pingpal-nine.vercel.app/` and `/players` return HTTP 302 to Vercel SSO.
- In the authenticated Vercel team-member browser session, `/players` rendered the existing single Stockholm profile and `/login` rendered the PingPal email/password form. This verifies direct frontend routes and that discovery can read from Supabase. It does not verify a successful PingPal sign-in.
- Used the previously recorded aggregate-only Stockholm inspection: one verified Auth account and one player profile. The developer designated the account/profile as fictional. No email, contact, message, report, or other private record contents were inspected. Fictionality rests on the developer's designation, not independent identity verification.
- Confirmed the documented Stockholm Auth redirect allow-list contains `https://pingpal-nine.vercel.app/**`, the Site URL remains `http://localhost:3000`, and email confirmation remains enabled. No credentials were submitted.
- Updated the README, academic completion report, validation record, setup guide, roadmap, project plan, and session index to record M5 completion for the accelerated controlled-demo scope and preserve deferred limitations.

## Validation evidence and limits

- `curl.exe -sS -o NUL -w 'root HTTP %{http_code}; redirect=%{redirect_url}\n' 'https://pingpal-nine.vercel.app/'` — HTTP 302 to Vercel SSO.
- `curl.exe -sS -o NUL -w 'players HTTP %{http_code}; redirect=%{redirect_url}\n' 'https://pingpal-nine.vercel.app/players'` — HTTP 302 to Vercel SSO.
- Authenticated Vercel browser session — `/players` rendered one profile; `/login` rendered the login form.
- Previous CI evidence remains GitHub Actions run [47212225599](https://github.com/NAnneDorcas/pingpal/actions/runs/47212225599), successful on `e72dd48`; no CI run was repeated for this hosting-setting change.
- A new Supabase aggregate SQL query was attempted read-only but stalled and was cancelled. This session relies on the earlier recorded aggregate-only result and the developer's fictionality designation; it does not claim a fresh count or independent audit of record contents.
- PingPal authenticated sign-in, email delivery, SMTP robustness, broader hosted authorization/Realtime testing, additional Lighthouse and bundle measurements, comprehensive penetration testing, usability studies, and legal/policy review remain unverified or deferred.
- Vercel Authentication protects the hosted frontend; it does not prevent direct requests to data intentionally public through Supabase discovery. Continue using fictional data only.
- The production landing page still has stale feature copy. No application code was changed.

**Outcome:** M5 is complete for the accelerated controlled academic-demonstration scope only. The deployment is restricted to authorized Vercel users and is not unrestricted public production readiness.
