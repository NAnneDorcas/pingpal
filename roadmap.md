# PingPal roadmap

This roadmap defines five outcome-based milestones. Dates and completion claims are recorded only when agreed and evidenced. Every M1 substage has its own review gate; completing a stage does not authorize the next.
The canonical product definition is [docs/PRODUCT.md](./docs/PRODUCT.md).

| Milestone | Outcome | Main scope | Gate |
|---|---|---|---|
| **M1 — Foundation and governance** | Approved product, UX/architecture, and technical foundation | M1.1 Documentation and governance; M1.2 UX and architecture; M1.3 technical foundation | Review and approve M1.1, then M1.2, then M1.3 independently |
| **M2 — Authentication and profiles** | Verified player accounts and owner-controlled profiles | Registration/login/logout; profile creation/editing; supported city/sport/skill choices; opt-in contact data | Auth, ownership, and privacy acceptance checks pass |
| **M3 — Player discovery** | Players can find relevant partners | Public profiles; city/sport/skill filtering; profile recency; responsive loading/empty/error/success states | Discovery requirements and privacy checks pass |
| **M4 — Messaging and safety** | Players can privately coordinate and manage unsafe interactions | Persisted/realtime one-to-one messages; history; unread indicators; blocking and reporting | Participant-authorization, block/report, and messaging privacy checks pass |
| **M5 — Final validation and deployment** | Controlled academic demonstration readiness, not unrestricted production | Regression, accessibility, performance, security/privacy, dependency and credential checks, consent-based usability, hosted/demo preparation, policies, documentation | M5 in progress; security authorization, hosted resources, human studies/policies, and deployment each retain their own gates |

## M1 stage breakdown

### M1.1 — Documentation and governance

Complete README, AGENTS.md, Copilot instructions, project plan, roadmap, product statement, problem definition, numbered functional/non-functional requirements, measurable user stories, traceability, a labelled event-storming hypothesis, gate-report requirements, and learning/session processes. Acknowledge Kishor Sapkota, Anne Dorcas Nguewouo Njamen, and Leon Vabishtshevitsh as the original team without unsupported attribution. **Status: implemented, reviewed, and approved by the developer on 2026-11-30.**

### M1.2 — UX and architecture

Create hypothetical personas, complete journeys, paired mobile/desktop SVG wireframes for all fourteen requested screens, navigation and loading/empty/error/success/blocked/restricted states, private messaging/safety flows, accessibility requirements, and separate usability protocols. Document system architecture, proposed normalized database schema/RLS/security boundaries, six SVG diagrams, validation/testing strategy, and traceability. **Status: implemented, reviewed, and approved by the developer on 2026-11-30. No application is initialized.**

### M1.3 — Technical foundation

Initialize React, TypeScript, Vite, React Router, Tailwind, npm/package-lock, safe Supabase environment handling, ESLint, TypeScript checks, Vitest, Playwright, axe-core, GitHub Actions CI, and an accessible responsive shell. Run relevant validation and report exact results. **Status: implemented, reviewed, and approved by the developer on 2026-11-30. M2 implementation later began and was approved separately.**

**Milestone 1 status:** M1.1, M1.2, and M1.3 are approved; Milestone 1 is complete as of 2026-11-30. Remaining release-readiness, security, usability, performance, and operational validation remains outstanding.

### M2 — Authentication and player profiles

Implement verified email/password registration, mandatory email verification, login/logout/session restoration, protected routes, owner-controlled profile creation/editing, supported city/sport/skill choices, initials avatars, private-by-default contacts and deletion-request submission. **Status: implemented and approved by the developer on 2026-12-02.** Automated local and hosted authorization checks and developer-reported manual browser validation are distinguished from outstanding email-delivery/SMTP, broader security and usability checks. M3 implementation later began and was completed for final approval.

### M3 — Player discovery and filtering

Implement public fictional player cards and profiles, trimmed partial display-name search, Unicode 15.1.0 full case folding, multi-select city/sport/skill filters, AND/OR semantics, same-row sport/skill matching, load-more pagination, result counts and allowlisted public contact data. **Status: implemented and approved by the developer on 2026-12-02.** Outstanding performance, broader security, usability and email-delivery checks remain separate gates. M4 — Private Messaging and Safety was implemented and approved on 2026-12-02; M5 has since started.

### M4 — Private messaging and safety

Implement persisted one-to-one conversations, sequence-ordered history, unread markers, Realtime updates, bidirectional blocking, exact-subject profile/message reports, and server-enforced atomic 20-per-rolling-60-second sender rate limits. **Status: implemented and approved by the developer on 2026-12-02.** Automated local checks, local independent-connection concurrency tests, hosted anonymous authorization probes and developer-reported authenticated manual checks are recorded separately. Automated authenticated hosted/Realtime checks, broader security, usability and policy gates remain pending. The M3 CI correction was confirmed successful in Actions run 46963588322.

### M5 — Final validation and deployment

**Accelerated academic-demo status:** Complete on 2026-12-04 for the reduced, explicitly approved scope only. The Vercel Hobby production deployment is protected by Vercel Authentication for all deployments. This does not close the deferred unrestricted-production release gates below.

The developer approved an accelerated controlled academic demonstration using existing `pingpal-dev-eu` in Stockholm and Vercel Hobby. The two corrective ACL migrations were applied to Stockholm after explicit approval and confirmed in remote history. No separate `pingpal-demo-eu` project was created. Vercel Hobby project `pingpal` is deployed at `https://pingpal-nine.vercel.app` from commit `e72dd48`; GitHub Actions run 47212225599 passed.

Route-level lazy loading reduced the largest production JS chunk from 599.96 kB (177.73 kB gzip) to 545.83 kB (159.67 kB gzip); the 500 kB Vite warning remains. Prior landing-route Lighthouse medians met approved targets; further route measurements are deferred. Both ACL corrective migrations are applied to the verified Stockholm `pingpal-dev-eu` project and confirmed in remote history, with focused remote permission probes passing. The full local database suite passes 184 pgTAP assertions across seven files. The existing dev project is reused with fictional verified account data per developer direction; one verified account and one profile were confirmed using aggregate-only queries. Vercel Authentication with Require Log In and All Deployments now gates the production and preview URLs; unauthenticated probes return HTTP 302 to Vercel SSO. An authorized Vercel session loaded the discovery profile from Stockholm and rendered `/login`. The Auth redirect allow-list contains the Vercel origin and email confirmation remains enabled. PingPal sign-in remains unverified. The live landing page contains stale copy that should be corrected before using it as a feature overview. Further Lighthouse/bundle work, SMTP, usability, penetration testing, and comprehensive legal-policy review are deferred; see [VALIDATION.md](./docs/VALIDATION.md).

## Cross-milestone validation gates

Approved targets are Lighthouse performance ≥90, Lighthouse accessibility ≥95, zero serious/critical axe-core violations, and partner discovery under five minutes during usability evaluation. Lighthouse runs must use the production build and record route, device mode, viewport, tool/browser versions, cache/throttling conditions, individual runs, and the median of three runs per core route and device mode. Usability sessions must use consenting participants aged 18+ and a fixed discovery task; record actual completion times and participant count.

Planned validation also includes ESLint, TypeScript type checking, production build, Vitest, Playwright, dependency security audits, Supabase RLS tests, authentication/messaging privacy tests, and real usability testing. These are plans, not reported results. Each item is marked passed only after actual successful execution.

The current production build passes but reports a 545.83 kB JavaScript chunk above Vite's 500 kB advisory threshold after route-level code splitting. Further measured optimization remains open in M5.

No milestone date, user feedback, test result, team contribution, or release status is inferred by this roadmap.
