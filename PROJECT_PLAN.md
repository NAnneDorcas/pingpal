# PingPal project plan

The canonical product definition is [docs/PRODUCT.md](./docs/PRODUCT.md). This document records delivery, governance, and stage decisions; if a product summary differs, the canonical definition takes precedence.

## Purpose and identity

PingPal is a racket-sport partner discovery platform for recreational players, particularly students and young adults aged 18–35. It addresses the difficulty of finding a compatible playing partner through fragmented WhatsApp, Telegram, and Facebook groups. The target cities are Tallinn, Riga, Vilnius, and Helsinki.

This repository is a new implementation and rework of PingPal. No source code from the previous project is to be reused, and Lovable is not part of the workflow.

The original team members are Kishor Sapkota, Anne Dorcas Nguewouo Njamen, and Leon Vabishtshevitsh. They are acknowledged as the original team; this plan does not assert individual authorship or assign new work to them. New work will be attributed only when supported by actual session and review records.

## Product scope

Supported sports: Table Tennis, Tennis, Badminton, Padel, and Pickleball. Supported skill levels: Beginner, Intermediate, and Advanced.

Functional scope:

- Registration requires explicit 18+ self-declaration (not age verification) and successful email verification before account-only access; login/logout are in scope. No date of birth is collected.
- Player profiles contain display name, one primary city, one or more sports and one skill level per selected sport, optional short biography, opt-in contacts, and last update date; owners can edit and request account/public-profile deletion.
- Public player discovery supports display-name search and the approved city/sport/skill filters.
- Optional phone, Instagram, and Telegram contact details are hidden by default and strictly opt-in. Show the last profile-update date, or “Not available” when unavailable.
- Private, one-to-one, text-only real-time messaging, conversation history, and unread indicators. Only verified, authenticated users with a recorded 18+ self-declaration may initiate; no separate acceptance request is required for the MVP. Self-messaging and duplicate conversations are prohibited.
- Blocking prevents new messages in both directions. Existing history remains accessible to authorized participants after blocking, but sending is disabled. A user can remove only their own block; an independent opposing block remains effective.
- Users can report profiles and individual messages. Reports are accessible only to authorized administrators; reported users cannot access confidential reporter information.
- Server-enforced messaging rate limits and abuse prevention.
- Responsive mobile and desktop interfaces.

Out of scope: coaching, court bookings, payments/subscriptions, push notifications, sports beyond the five listed, group chats, voice calls, and video calls.

## Problem and success measures

The owner supplied these estimated baselines: partner discovery takes 24–72 hours; approximately 40% of games involve mismatched skill levels; players exchange 3–5 messages across different channels when looking for partners. These are estimates, not measured research results. The intended product outcome is partner discovery in under five minutes. Validation methods and evidence must be documented before treating any figure as a measured result.

## Proposed technology

The selected direction is React, TypeScript, Vite, React Router, Tailwind CSS, npm with `package-lock.json`, Supabase Auth/PostgreSQL/Realtime, Vitest, Playwright, axe-core, Lighthouse, and GitHub Actions. PostgreSQL RPC plus RLS is the approved server-side authorization approach. The existing development project is verified in Stockholm (`eu-north-1`); data-residency, backup-location, and legal review remain release gates.

Rationale: Vite supports a focused client application without introducing an unneeded server framework; React Router supports planned multi-screen navigation; Supabase combines identity, relational persistence, and realtime delivery; npm provides a conventional locked dependency workflow. Prefer EU hosting, but select the exact available region during approved technical setup. Tailwind CSS version, Node version, Supabase local-development setup, hosting, and deployment remain to be decided/documented in the appropriate later stage.

### Alternatives considered

| Choice | Selected direction | Alternative considered | Reason / remaining trade-off |
|---|---|---|---|
| Client framework | React + TypeScript + Vite | Next.js or another full-stack framework | The current product is a browser application backed by Supabase; server rendering/server routes are not a stated requirement. A full-stack framework can be reconsidered if SEO or server-side needs emerge. |
| Navigation | React Router | Hand-written route state | React Router fits the planned auth, discovery, profile, and conversation routes; custom route state is smaller initially but creates avoidable routing/URL work. |
| Backend platform | Supabase Auth/PostgreSQL/Realtime | A custom API plus separately hosted identity/database/realtime services | Supabase reduces initial integration work for a small project. It makes correct RLS design, testing, and provider-specific operation essential. |
| Styling | Tailwind CSS | Handwritten CSS or a component library | Tailwind matches the proposed stack and supports responsive utilities; select a major version and avoid configuration drift. No UI component library is selected yet. |
| Package manager | npm with committed `package-lock.json` | pnpm | npm is the developer-selected conventional option and fits a single application. pnpm remains technically possible but is not the selected M1.3 path. |
| Validation | Vitest + Playwright + axe-core, with Lighthouse and audits | One end-to-end suite only | Layered checks cover unit behavior, user journeys, and accessibility; Lighthouse/security/usability evidence requires separate interpretation and is not interchangeable with tests. |

## Human-controlled workflow

GitHub Copilot is the selected AI development assistant. For every task, present a plan, affected-file list, technical choices and alternatives; wait for approval; implement only approved work; run relevant tests; report real results and remaining issues; and wait for approval before committing or pushing. Deployment requires separate explicit approval. See [AGENTS.md](./AGENTS.md) and [.github/copilot-instructions.md](./.github/copilot-instructions.md).

## Milestones and independent gates

### M1 — Foundation and governance

- **M1.1 Documentation and governance:** README, agent instructions, product/problem definition, numbered requirements and measurable stories, event-storming hypothesis, traceability, five-stage roadmap, gate reporting, and learning/session practices. M1.1 was implemented, reviewed, and approved by the developer on 2026-11-30.
- **M1.2 UX and architecture:** hypothetical personas, full journeys, paired mobile/desktop wireframes for the fourteen requested screens, navigation/states/messaging flows, accessibility, separate usability protocols, system architecture, proposed schema/security boundaries, six SVG diagrams, and validation/traceability. Implemented, reviewed, and approved by the developer on 2026-11-30.
- **M1.3 Technical foundation:** React/TypeScript/Vite, React Router, Tailwind, npm lockfile, safe Supabase environment boundary, ESLint/type checks, Vitest, Playwright, axe-core, CI, accessible responsive shell, and relevant validation. Implemented, reviewed, and approved by the developer on 2026-11-30.

M1.1, M1.2, and M1.3 are approved; Milestone 1 is complete (2026-11-30). M2 — Authentication and Player Profiles, M3 — Player Discovery and Filtering, and M4 — Private Messaging and Safety were implemented and approved on 2026-12-02. M5 — Final Validation and Deployment is in progress for a controlled academic demonstration. It is not approved as unrestricted public production.

### M2 — Authentication and player profiles

Implement the approved email/password registration with explicit 18+ self-declaration and successful email verification, login/logout, protected routes, owner-only profile editing, supported city/sport/skill selections, opt-in public contact fields, and account/public-profile deletion requests. Self-declaration is not age verification; approve any stronger age-assurance method before implementation if required and resolve deletion/retention handling before real-user release.

### M3 — Player discovery

Implement public profiles without registration email, approved display-name search, city/sport/skill filter semantics, responsive profile/listing views, and clear loading, empty, success, and error states. Display the required last profile-update date or “Not available”; use matching semantics approved from the UX proposal.

### M4 — Private messaging and safety

Implement verified-user one-to-one text conversations with unique participant pairs, persisted/realtime history, unread indicators, bidirectional blocking/unblocking with authorized history retained and sending disabled, profile/message reports, and server-side rate limits/abuse prevention. The approved sender-wide limit is 20 accepted messages per rolling 60-second window. Report categories/admin operations remain unresolved; retention, deletion handling, and legal/privacy obligations must be resolved before real-user release.

**Status: implemented, locally/hosted-validated, and approved by the developer on 2026-12-02.** Automated local checks, hosted anonymous authorization probes, and developer-reported authenticated manual browser checks are separate evidence. Automated authenticated hosted/Realtime checks and broader security/usability validation remain outstanding.

### M5 — Release readiness and validation

Complete end-to-end flows, accessibility/manual keyboard review, performance and responsive checks, dependency audit, Supabase RLS/auth/messaging privacy tests, consent-based usability testing, privacy/operational review, and a release decision.

**Approved M5 target:** controlled academic demonstration; Vercel Hobby is the frontend host and the existing Stockholm Supabase project remains the development backend. The approved approach reuses `pingpal-dev-eu` with fictional data; no separate `pingpal-demo-eu` project was created. This scope does not authorize unrestricted public production use.

**Accelerated-scope status (2026-12-04): Complete.** Vercel Authentication is enabled with Require Log In and All Deployments. Unauthenticated production requests redirect to Vercel SSO. This completion status excludes the deferred validation and policy items below and is not public-production approval.

**Implementation progress:** route-level lazy loading reduced the largest JavaScript chunk from 599.96 kB (177.73 kB gzip) to 545.83 kB (159.67 kB gzip), but Vite's 500 kB advisory remains. Three-run Lighthouse medians meet targets for the indexable landing route on mobile and desktop; discovery and authenticated routes have not been measured. The deployed Vercel host returns the configured SPA fallback, security headers, and `X-Robots-Tag: noindex, nofollow` on player/auth routes. GitHub Actions run 47212225599 succeeded on the deployed commit `e72dd48`.

**Accelerated M5 verification:** the two approved ACL corrections are applied to `pingpal-dev-eu` in Stockholm (`eu-north-1`); remote migration history and focused permission probes confirm the change. The project is reused for fictional demonstration data, as designated by the developer; the previously recorded aggregate-only inspection found one verified Auth account and one profile. No separate demo project or London change occurred. Vercel Hobby project `pingpal` is deployed at `https://pingpal-nine.vercel.app` from commit `e72dd48`. Vercel Authentication is enabled for All Deployments with Require Log In; unauthenticated production requests return HTTP 302 to Vercel SSO. An authenticated Vercel team-member session loaded discovery data from Stockholm and rendered `/login`. The Stockholm Auth redirect allow-list includes the Vercel origin without changing the Site URL, and email confirmation remains enabled. PingPal sign-in remains unverified. The live landing page still has stale copy describing M3/M4 features as unavailable. Further Lighthouse/bundle work, SMTP, usability, penetration testing, and comprehensive legal-policy review are deferred.

## Gate report requirements

At the end of each independently reviewed stage, report:

1. Stage identifier, approved scope, and status.
2. Every created/modified file and a concise description.
3. Requirement/story/task/test traceability coverage and any uncovered items.
4. Exact validation commands/checks run and actual results; distinguish passed, failed, blocked, and not run.
5. Copilot-assisted review prompts/findings, human decisions, corrections, and retests only when those activities actually occurred.
6. Risks, unresolved questions, scope changes, and approved exceptions.
7. Git status/diff summary and confirmation that no commit/push/deployment occurred unless separately approved.
8. The specific decision requested for the next stage. A gate report is not an implicit authorization to proceed.

## Documentation integrity

Keep `docs/LEARNINGS.md` and records in `docs/sessions/` current with actual dates, prompts, decisions, tasks, problems, solutions, validation, lessons, and next steps. No backdating or fabricated participants, feedback, findings, tests, or contributions. The original metrics stay labelled estimates until supported by real evidence. Document work as planned/pending until performed.

## Current status

M1.1 — Documentation and Governance, M1.2 — UX and Architecture, and M1.3 — Technical Foundation were approved on 2026-11-30; Milestone 1 is complete. M2–M4 were approved on 2026-12-02. M5 is in progress for controlled academic demonstration readiness. Automated local tests, hosted probes, developer-reported manual tests, and unperformed email/SMTP, security, Lighthouse, policy, usability, and deployment checks remain explicitly distinguished.
