# M5 controlled-demonstration implementation and validation

## Session date and objective

**Date:** 2026-12-02  
**Objective:** Implement approved M5 work toward a controlled academic demonstration, validate local release readiness, and document remaining human and operational gates.

## Prompt source and scope

The work was authorized by the developer's M5 approval message in this conversation. Relevant exact excerpts:

> “Target a controlled academic demonstration rather than an unrestricted public production launch.”

> “Request separate approval before creating or mutating hosted demonstration resources, applying hosted migrations or deploying the application.”

> “Do not commit or push.”

The developer also required fictional data, no fabricated participants or feedback, Vercel Hobby preparation, retention of the Stockholm backend, policy drafts for human review, and separation of automated, manual, and unperformed validation.

## Work completed

- Added route-level lazy loading and an accessible loading status; added a route-rendering error boundary with recovery actions.
- Added Vercel SPA fallback, security headers, and noindex rules for private/player routes. This is local configuration preparation only.
- Prepared draft privacy, retention/deletion, and moderation policy options plus consent-based usability materials.
- Updated project, architecture, development, requirements, setup, contribution, decision, learning, validation, roadmap, and session documentation.
- Pinned Lighthouse 13.6.0 for repeatable local measurements.
- Corrected a test-structure/type issue and a brittle mobile keyboard-focus assertion discovered during the final verification run.
- After separate developer approval, added and applied a local-only ACL correction for three internal definer helpers; no hosted migration or resource was changed.
- On 2026-12-03, a second local catalog review found writable API grants and missing RLS on the two Unicode lookup tables. Added a new corrective migration without changing any previously applied migration, then reset the isolated local database and verified both corrections.
- The helper exposure was triaged high because it permitted arbitrary eligibility/moderator probes and pair-lock contention; writable Unicode lookup data was triaged medium due to shared normalization/search integrity impact. Both risks remain applicable to hosted databases until separately approved migrations are applied.
- A focused read-only source security review covered the local ACL changes, related definer wrappers, RLS/Realtime, and application auth/messaging/report authorization paths. It reported no actionable findings in its reviewed scope; it did not inspect a hosted database or run tests.
- The developer confirmed one free project slot and separately approved creating the fictional-only Stockholm demo project. Creation has not yet been performed because secure database-password entry requires an authenticated interactive session; Computer Use was unavailable in this unattended chat. No password was requested or exposed.
- No London project, private credential, commit, push, or deployment was changed.

## Files changed

- Application and tests: `src/app/router.tsx`, `src/app/routePages.tsx`, `src/app/layout/AppShell.tsx`, `src/app/router.test.tsx`, `e2e/landing.spec.ts`.
- Local database corrections: `supabase/migrations/20261203000002_m5_internal_helper_execute_acl.sql`, `supabase/tests/database/m5_internal_helper_acl.test.sql`, `supabase/migrations/20261203000003_m5_unicode_lookup_table_acl.sql`, `supabase/tests/database/m5_unicode_lookup_acl.test.sql`.
- Tooling/deployment preparation: `package.json`, `package-lock.json`, `vercel.json`.
- Project documentation: `README.md`, `PROJECT_PLAN.md`, `roadmap.md`, `docs/ARCHITECTURE.md`, `docs/CONTRIBUTIONS.md`, `docs/DECISIONS.md`, `docs/DEVELOPMENT_PLAN.md`, `docs/LEARNINGS.md`, `docs/REQUIREMENTS.md`, `docs/SETUP.md`, `docs/TESTPLAN.md`, `docs/USABILITY_TEST_PLAN.md`, `docs/VALIDATION.md`, `docs/POLICY_REVIEW_DRAFTS.md`.
- Session documentation: this record and `docs/sessions/README.md`.

## Human decisions and boundaries

- M5 is for a controlled academic demonstration, not unrestricted public production.
- Vercel Hobby is preferred; Supabase remains in Stockholm.
- The developer confirmed one free project slot and separately approved creating fictional-data-only `pingpal-demo-eu` in Stockholm; project creation remains pending secure local setup.
- The developer separately authorized only a local ACL migration. Applying it or any other migration to a hosted project still requires a separate approval.
- London must not be modified. Hosted migrations, hosted-resource changes, and deployment require separate approval.
- Usability studies, SMTP setup, policy/legal choices, and contribution claims must use actual evidence only.
- The developer selected the available manual follow-ups for SMTP/email, hosted browser validation, policy review, and both consent-based participant studies. No credentials or participant identities were requested.
- M5 has not received final human approval.

## Validation evidence

### Automated local checks

| Command/check | Result |
|---|---|
| `npm run lint` | Passed on final source changes |
| `npm run typecheck` | Passed on final source changes |
| `npm run test:unit` | Passed: 43 tests across 10 files |
| `npm run test:e2e` | Passed: 14 Playwright tests |
| `npm run build` | Passed; largest JavaScript chunk 545.83 kB / 159.67 kB gzip; Vite's 500 kB advisory remains |
| `npm audit --audit-level=high` | Passed: zero vulnerabilities |
| `npx supabase test db` | Passed after both local ACL corrections: 184 pgTAP assertions across seven SQL files, including 36 helper-privilege assertions and 35 Unicode lookup ACL assertions |
| `npm run supabase:test:concurrency` | Passed after the ACL correction: 12 concurrent conversation creates produced one pair; 30 sender-wide sends yielded 20 accepted; 18 messages sequenced 1–18; rolling expiry/boundary checks and concurrent send/block rejection passed |
| Lighthouse 13.6.0, landing route | Three runs per viewport. Mobile medians: Performance 92, Accessibility 100, Best Practices 96, SEO 91. Desktop medians: 100, 100, 96, 91. All approved medians met for the indexable landing route. |
| Secret-pattern scans | No high-confidence matches in non-ignored working-tree files or Git history diffs; only `.env.example` appeared in the history path-name check. Values were not printed. |
| `.env.local` exclusion | Not tracked; `git check-ignore -v` confirmed it is ignored. |

Lighthouse used the production preview with empty Supabase environment settings, simulated throttling, and 360×800 mobile / 1280×800 desktop emulation. Discovery, profiles, and authenticated routes were not measured in Lighthouse. Playwright did exercise fictional populated discovery.

The first final source-validation attempt found a malformed nested test and failed type-checking; it also had one Playwright focus assertion failure. After correcting test structure and keyboard-navigation expectations, lint, type-check, unit tests, targeted mobile test, and the complete 14-test Playwright suite passed.

### Previously completed M5 baseline and hosted/CI evidence

- Local migration `20261203000002_m5_internal_helper_execute_acl.sql` restricts direct execution of `pingpal_is_verified_eligible(uuid)`, `pingpal_pair_lock(uuid, uuid)`, and `pingpal_is_moderator(uuid)` from `PUBLIC`, `anon`, `authenticated`, and `service_role`, retaining owner execution. A second local-only migration, `20261203000003_m5_unicode_lookup_table_acl.sql`, enables RLS and limits both Unicode lookup tables to SELECT for API roles. The focused tests and all 184 pgTAP assertions passed after a local database reset; the independent-connection concurrency suite passed.
- Local catalog checks confirmed the three helpers and legitimate wrapper RPCs are owned by `postgres`, use `SECURITY DEFINER` and `search_path=pg_catalog, public`; anonymous execution is denied and authenticated plus `service_role` execution remains on approved wrappers. The lookup tables remain readable to API roles and non-writable; public-schema CREATE remains denied to API roles.
- Latest known GitHub Actions run is successful run [46963588322](https://github.com/NAnneDorcas/pingpal/actions/runs/46963588322) on the already-pushed M4 commit. It predates uncommitted M5 work; no GitHub Actions run validates the current M5 changes.
- Earlier developer-reported hosted M2/M4 checks remain manual evidence. No new authenticated hosted regression or SMTP/email-delivery test was run during this M5 work.

### Security and credential validation limits

- A local privilege inspection identified overly broad execute grants for three internal `SECURITY DEFINER` helpers and, in follow-up, writable API grants on two Unicode lookup tables. Both issues were corrected without modifying prior migrations and were validated on the isolated local database only.
- A focused read-only source security review covered the ACL migrations/tests, related definer wrappers and grants, RLS/Realtime policies, and application authorization routes. It returned no actionable findings within scope. This is not penetration testing or hosted validation.
- The pattern scans covered high-confidence token/private-key formats and Git history diffs, but do not prove the absence of all possible secret formats.

## What did not happen

- No hosted demo project was created yet. The developer confirmed a free slot and approved creation; secure local password entry/setup remains a prerequisite.
- No London or Stockholm hosted data/configuration was modified during this session.
- No hosted application migration, hosted authorization matrix, SMTP setup, or email-delivery test was run.
- No Vercel account/project configuration or deployment was performed.
- No participant was recruited and neither usability study was conducted.
- Privacy, retention/deletion, report categories, moderator operations, legal obligations, and research-note retention remain unapproved.
- Lighthouse did not cover populated discovery or authenticated routes; the build still emits a chunk-size advisory.
- No hosted migration, hosted auth/Realtime regression, penetration test, SMTP/email-delivery check, or deployment was performed. Neither corrective migration has been applied to Stockholm or any other hosted project.

## Lessons supported by evidence

- The final unit/E2E rerun caught issues in newly added test code; retaining those failures until the test structure and focus assertion were corrected produced a reliable final pass.
- Route-level lazy loading reduced the largest chunk, but the remaining 500 kB advisory and unmeasured data-bearing routes prevent a broad performance-readiness claim.
- Lighthouse evidence must be scoped to its exact route, viewport, backend state, and sample count.
- A clean targeted secret scan does not replace authorization review or inspection of all possible secret formats.
- RLS enabled on a lookup table is insufficient if API roles still have broad table grants; validate both effective privileges and row policies. Static lookup data can remain readable without allowing clients to alter security-sensitive normalization behavior.

## Next steps and approvals

- Use a secure local interaction for the approved `pingpal-demo-eu` creation; do not share or print the database password. Request separate approval before any hosted migration.
- Have the developer configure any SMTP sender/provider outside chat and report only non-secret outcomes; do not request credentials in chat.
- Complete the comprehensive authorization/RLS/Realtime review and hosted fictional-account regression after required approvals and browser interaction.
- Obtain human review of policy drafts and actual participant consent/recruitment before usability sessions.
- Request separate Vercel deployment approval only after release gates and validation are resolved.

