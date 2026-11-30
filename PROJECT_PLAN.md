# PingPal project plan

The canonical product definition is [docs/PRODUCT.md](./docs/PRODUCT.md). This document records delivery, governance, and stage decisions; if a product summary differs, the canonical definition takes precedence.

## Purpose and identity

PingPal is a racket-sport partner discovery platform for recreational players, particularly students and young adults aged 18–35. It addresses the difficulty of finding a compatible playing partner through fragmented WhatsApp, Telegram, and Facebook groups. The target cities are Tallinn, Riga, Vilnius, and Helsinki.

This repository is a new implementation and rework of PingPal. No source code from the previous project is to be reused, and Lovable is not part of the workflow.

The original team members are Kishor Sapkota, Anne Dorcas Nguewouo Njamen, and Leon Vabishtshevitsh. They are acknowledged as the original team; this plan does not assert individual authorship or assign new work to them. New work will be attributed only when supported by actual session and review records.

## Product scope

Supported sports: Table Tennis, Tennis, Badminton, Padel, and Pickleball. Supported skill levels: Beginner, Intermediate, and Advanced.

Functional scope:

- Registration for users aged 18 or older; login and logout. Successful email verification is required before account-only access.
- Player profile creation, editing, and requests to delete the account/public profile.
- Public player discovery with approved city, sport, and skill filters.
- Public contact details are hidden by default and strictly opt-in. Show the last profile-update date, or “Not available” when unavailable.
- Private, one-to-one, text-only real-time messaging, conversation history, and unread indicators. Only verified, authenticated users may initiate; no separate acceptance request is required for the MVP.
- Blocking prevents new messages in both directions. Existing history remains accessible to authorized participants after blocking, but sending is disabled.
- Users can report profiles and individual messages. Reports are accessible only to authorized administrators; reported users cannot access confidential reporter information.
- Server-enforced messaging rate limits and abuse prevention.
- Responsive mobile and desktop interfaces.

Out of scope: coaching, court bookings, payments/subscriptions, push notifications, sports beyond the five listed, group chats, voice calls, and video calls.

## Problem and success measures

The owner supplied these estimated baselines: partner discovery takes 24–72 hours; approximately 40% of games involve mismatched skill levels; players exchange 3–5 messages across different channels when looking for partners. These are estimates, not measured research results. The intended product outcome is partner discovery in under five minutes. Validation methods and evidence must be documented before treating any figure as a measured result.

## Proposed technology

The selected direction is React, TypeScript, Vite, Tailwind CSS, Supabase (Auth, PostgreSQL, Realtime), Vitest, Playwright, axe-core, Lighthouse, and GitHub Actions. React Router and npm with `package-lock.json` are selected for the technical-foundation stage. Prefer an EU-based Supabase hosting region; exact region selection remains pending. Supabase is expected to use PostgreSQL Row Level Security as an authorization boundary; schema and policies require separate design and review before implementation.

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
- **M1.2 UX and architecture:** personas, full journeys, actual mobile/desktop wireframes, screens and states, navigation, accessibility, usability scenarios, messaging flows, system architecture, proposed schema/security boundaries, and validation strategy. Requires approval after M1.1.
- **M1.3 Technical foundation:** React/TypeScript/Vite, React Router, Tailwind, npm lockfile, safe Supabase environment boundary, ESLint/type checks, Vitest, Playwright, axe-core, CI, accessible responsive shell, and relevant validation. Requires approval after M1.2.

M1.2 and M1.3 have not started.

### M2 — Authentication and player profiles

Implement the approved 18+ eligibility gate and email/password registration with successful email verification, login/logout, protected routes, owner-only profile editing, supported city/sport/skill selections, opt-in public contact fields, and account/public-profile deletion requests. Approve the age-assurance method before implementation and resolve deletion/retention handling before real-user release.

### M3 — Player discovery

Implement public profiles without registration email, the approved city/sport/skill filter semantics, responsive profile/listing views, and clear loading, empty, success, and error states. Display the required last profile-update date or “Not available”; document its visual format in the UX stage.

### M4 — Private messaging and safety

Implement verified-user one-to-one text conversations, persisted/realtime history, unread indicators, bidirectional blocking with authorized history retained and sending disabled, profile/message reports, and server-side rate limits/abuse prevention. Before implementation, approve the remaining report categories/admin operations and numeric rate limits; resolve retention, deletion handling, and legal/privacy obligations before real-user release.

### M5 — Release readiness and validation

Complete end-to-end flows, accessibility/manual keyboard review, performance and responsive checks, dependency audit, Supabase RLS/auth/messaging privacy tests, real consent-based usability testing, privacy/operational review, and a release decision. Deployment remains separately approval-gated.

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

M1.1 — Documentation and Governance was approved on 2026-11-30. M1.2 and M1.3 have not started and require separate explicit approval. No product features are claimed as implemented by the documentation stage.
