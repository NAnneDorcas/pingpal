# PingPal development plan

## Status and purpose

This is the sanitized, repository-preserved version of the approved development plan. It contains project decisions and stage gates, not machine-specific workspace details or credentials.

- Current status: M1.1 — Documentation and Governance was implemented, reviewed, and approved by the developer on 2026-11-30.
- M1.2 — UX and Architecture and M1.3 — Technical Foundation were implemented, reviewed, and approved by the developer on 2026-11-30. M1.1 is also approved; Milestone 1 is complete. M2 — Authentication and Player Profiles, M3 — Player Discovery and Filtering, and M4 — Private Messaging and Safety were implemented and approved on 2026-12-02. M5 — Final Validation and Deployment is in progress for a controlled academic demonstration, not unrestricted production.
- This is a new PingPal implementation. Do not reuse source code from the previous project or use Lovable.
- The original planning artifact outside the repository is preserved unchanged.

## Product identity and team

PingPal is a racket-sport partner discovery platform for recreational players aged 18–35, particularly students and young adults.

The original team members are:

- Kishor Sapkota
- Anne Dorcas Nguewouo Njamen
- Leon Vabishtshevitsh

This acknowledgement preserves the original team identity. Do not infer individual historical contributions or attribute current rework work to these members without evidence in actual session/review records.

## Canonical product definition

[PRODUCT.md](./PRODUCT.md) is the canonical source for PingPal’s product statement, audience, target cities, sports, skill levels, scope, and success targets. Other documents may summarize those facts but must link here and must not redefine them.

The product addresses fragmented discovery across WhatsApp, Telegram, and Facebook groups. Target cities are Tallinn, Riga, Vilnius, and Helsinki. Supported sports are Table Tennis, Tennis, Badminton, Padel, and Pickleball; skill levels are Beginner, Intermediate, and Advanced.

Supplied baseline estimates, not validated measurements:

- Partner discovery takes 24–72 hours.
- Approximately 40% of games involve mismatched skill levels.
- Players exchange 3–5 messages across different channels when looking for partners.

The intended partner-discovery outcome is under five minutes; usability measurement is required before claiming that outcome.

### Product scope

- Registration, login, and logout. Registration requires explicit 18+ self-declaration and email verification before account-only access; self-declaration is not age verification and no date of birth is collected.
- Create/edit a profile with display name, one primary city, one or more supported sports with one skill per sport, optional short bio, optional public contact methods, and profile-update date; request account/public-profile deletion.
- Public discovery supports display-name search and filtering by city, sport, and skill level.
- Optional phone, Instagram, and Telegram contact details are hidden by default and displayed only after explicit opt-in.
- Show the last profile-update date; use the exact fallback text **“Not available”** when no update date exists.
- Private, one-to-one, text-only in-app messaging between verified, authenticated users with a recorded 18+ self-declaration. Self-messaging and duplicate conversations are prohibited; no separate message-acceptance request is required for the MVP.
- Persist conversation history, show unread indicators, and enforce participant authorization.
- Blocking prevents new messages in both directions while authorized participants retain access to existing conversation history; sending is disabled.
- Report player profiles and individual messages. Reports are accessible only to authorized administrators, and reported users cannot access confidential reporter information.
- Allow users to request account and public-profile deletion.
- Provide responsive mobile and desktop experiences.

Out of scope: coaching, court bookings, payments/subscriptions, push notifications, sports beyond the five listed, group chats, voice calls, and video calls.

## Privacy and security constraints

- Keep registration email private in all public profile/discovery responses.
- Enforce verified email plus a server-checked 18+ self-declaration. Self-declaration is not age verification; approve any stronger age-assurance method and minimum-data design before implementation if required.
- Enforce profile ownership, conversation participation, administrator report access, and message rate limits at the server/database boundary; client checks are not authorization.
- Enforce abuse prevention and rate limiting on the server. Numeric thresholds remain a release gate.
- Keep report content and reporter identity confidential from the reported user.
- Use fictional development/test data. Never commit credentials or expose service-role credentials to browser code.
- Prefer an EU-based Supabase hosting region. Confirm available region, data-residency implications, and applicable legal/privacy obligations before real-user release.
- Define deletion handling, retention periods, and privacy obligations before real-user release.

## Proposed technology and alternatives

The selected direction is React, TypeScript, Vite, Tailwind CSS, React Router, npm with `package-lock.json`, Supabase Auth/PostgreSQL/Realtime, ESLint, TypeScript checks, Vitest, Playwright, axe-core, Lighthouse, dependency security audits, and GitHub Actions.

| Area | Selected direction | Alternative considered | Rationale and trade-off |
|---|---|---|---|
| Client framework | React + TypeScript + Vite | Next.js or another full-stack framework | A focused browser application with Supabase services does not currently require server rendering or server routes. Revisit only if a requirement emerges. |
| Routing | React Router | Hand-written route state | Standard routing fits the planned auth, profile, discovery, and conversation screens; custom routing is smaller initially but adds brittle navigation work. |
| Backend platform | Supabase Auth, PostgreSQL, Realtime | Custom API with separately hosted identity, database, and realtime services | Supabase reduces integration work for this project. It requires careful RLS, privacy, and provider-operation review. |
| Package manager | npm and `package-lock.json` | pnpm | npm is the selected conventional single-app workflow; commit one lockfile and document the runtime version. |
| Styling | Tailwind CSS | Handwritten CSS or a component library | Tailwind is selected; choose and document one major version before setup. No component library is selected. |
| Verification | ESLint, TypeScript, Vitest, Playwright, axe-core, Lighthouse and audits | One end-to-end suite | Layered checks cover code quality, unit behavior, user journeys, accessibility, and performance; each result must be reported separately. |

Supabase Realtime is delivery/subscription infrastructure, not message storage: persist messages and authorize every read/write/subscription. Use migrations as schema source of truth and generate database types. Select the Tailwind major version, Node version, local Supabase CLI setup, and hosting/deployment details in the technical-foundation stage. Do not configure production services or deploy without explicit approval.

## Proposed project structure

```text
.
├── .github/
│   ├── copilot-instructions.md
│   └── workflows/ci.yml
├── docs/
│   ├── sessions/
│   ├── letters/
│   └── project documentation
├── e2e/
├── public/
├── src/
│   ├── app/
│   ├── components/
│   ├── features/
│   │   ├── auth/
│   │   ├── profiles/
│   │   ├── discovery/
│   │   ├── messaging/
│   │   └── moderation/
│   ├── lib/
│   ├── styles/
│   └── test/
├── supabase/
│   ├── migrations/
│   └── seed.sql
├── .env.example
├── AGENTS.md
├── PROJECT_PLAN.md
├── README.md
├── roadmap.md
├── package.json
├── package-lock.json
├── tsconfig.json
└── vite.config.ts
```

This is a proposed future structure, not a claim that application files or directories have been implemented. Keep feature folders focused, generated database types marked as generated, and all sample records fictional.

## Documentation responsibilities

- [README.md](../README.md): overview, scope, team acknowledgement, current status, and links to canonical documentation.
- [AGENTS.md](../AGENTS.md) and [Copilot instructions](../.github/copilot-instructions.md): human approval workflow and project-specific safety/quality rules.
- [PROJECT_PLAN.md](../PROJECT_PLAN.md) and [roadmap.md](../roadmap.md): project charter, status, milestones, gates, and next-stage decisions.
- [PRODUCT.md](./PRODUCT.md): canonical product statement, audience, supported markets/sports/levels, scope, and success targets.
- [PROBLEM_DEFINITION.md](./PROBLEM_DEFINITION.md): problem statement, estimated baselines, evidence limits, and event-storming hypothesis.
- [REQUIREMENTS.md](./REQUIREMENTS.md): numbered requirements, measurable user stories, acceptance criteria, and requirement/story/task/test traceability.
- [UX.md](./UX.md): hypothetical personas, journeys, paired mobile/desktop wireframes, screen specifications, states, accessibility, usability scenarios, and messaging flows.
- [wireframe index](./wireframes/README.md): fourteen required paired SVG screens plus the supplementary restricted moderator review screen.
- [ARCHITECTURE.md](./ARCHITECTURE.md): system, data, RLS, realtime, deployment, and security boundaries, with six SVG diagrams.
- [DECISIONS.md](./DECISIONS.md): dated decisions, alternatives, consequences, and pending approvals.
- [LEARNINGS.md](./LEARNINGS.md): evidence-based lessons maintained throughout development.
- [VALIDATION.md](./VALIDATION.md), [TESTPLAN.md](./TESTPLAN.md), and [USABILITY_TEST_PLAN.md](./USABILITY_TEST_PLAN.md): planned test strategy, traceability, Copilot-assisted review process, and separate hallway/client study protocols. M1.3 foundation checks are reported in the [M1.3 session record](./sessions/2026-11-30-m1.3-technical-foundation.md); no product-feature or user tests are claimed as run.
- [SETUP.md](./SETUP.md): verified development setup, environment behavior, and commands.
- [CONTRIBUTIONS.md](./CONTRIBUTIONS.md): original team acknowledgement and evidence-based contribution rules.
- [Session records](./sessions/README.md) and [correspondence guidance](./letters/README.md): factual development history and privacy-conscious correspondence handling.

Documentation must be project-specific and internally consistent. Mark future activities as planned/pending; never invent session history, participants, feedback, findings, or validation results.

## Five-milestone roadmap and independent gates

### M1 — Foundation and governance

**M1.1 Documentation and governance**

Deliver product/problem definitions, numbered requirements, user stories and traceability, event-storming hypothesis, team acknowledgement, agent rules, five-milestone roadmap, gate-report requirements, and learning/session practices.

Acceptance: meaningful, linked documents; accurate product facts/estimates and scope; testable stories; traceability; no unsupported attribution or fabricated findings. M1.1 was implemented, reviewed, and approved by the developer on 2026-11-30.

**M1.2 UX and architecture**

Deliver hypothetical personas, complete journeys, actual mobile and desktop wireframes for all fourteen requested screens, navigation/states/messaging flows, accessibility requirements, usability scenarios and separate protocols, system architecture, proposed normalized schema/security boundaries, six architecture diagrams, and validation strategy.

Acceptance: concrete self-contained paired SVG wireframes viewable on GitHub, all core flows/states trace to requirements, sensitive-data/authorization boundaries documented, WCAG contrast ratios checked, and all unrun user research/tests labelled planned. Status: implemented, reviewed, and approved by the developer on 2026-11-30. Application, security, and usability tests not performed during M1.2 remain unrun.

**M1.3 Technical foundation**

Deliver React/TypeScript/Vite, React Router, Tailwind, npm lockfile, safe optional Supabase environment boundary, ESLint/type checks, Vitest, Playwright, axe-core, CI, an accessible responsive shell, and the S-01 landing page. Use honest placeholders for later-milestone routes; do not implement authentication, migrations, functional profiles/discovery, messaging, or moderation.

Acceptance: clean-checkout setup and required checks are reproducible; shell and S-01 landing page meet approved layout/accessibility checks; app starts without Supabase credentials; results have evidence and limitations. No feature-level test is called passed before execution. Status: implemented, locally validated, and approved by the developer on 2026-11-30. See [the M1.3 session record](./sessions/2026-11-30-m1.3-technical-foundation.md) for evidence and limitations.

M1.1, M1.2, and M1.3 are approved; Milestone 1 is complete. M2 — Authentication and Player Profiles, M3 — Player Discovery and Filtering, and M4 — Private Messaging and Safety were implemented and approved on 2026-12-02. The accelerated M5 controlled-demo deployment is live at `https://pingpal-nine.vercel.app`; both Stockholm ACL migrations and focused remote authorization probes are recorded. The existing dev project is reused with fictional verified account data per developer direction. Authenticated sign-in remains unverified in the inspected browser session. Extended Lighthouse, bundle, SMTP, usability, penetration testing and comprehensive legal-policy review are deferred. Evidence and limits are in [VALIDATION.md](./VALIDATION.md).

### M2 — Authentication and profiles

Implement the verified email/password registration, explicit 18+ self-declaration, login/logout, owner-only profile editing, supported city/sport/skill values, opt-in phone/Instagram/Telegram public contacts, profile update date, and account/profile deletion requests. **Status: implemented and approved on 2026-12-02.** Self-declaration is not age verification; stronger age-assurance, SMTP/email-delivery robustness, additional security testing and usability evaluation remain pending where separately specified.

### M3 — Player discovery

Implement public profiles without registration email, display-name search, city/sport/skill filtering, recency display, and responsive loading/empty/error/success states. Filter semantics: AND across city/sport/skill categories, OR among selected values within one category, and sport/skill must match the same player-sport record. **Status: implemented and approved on 2026-12-02.** Automated checks and hosted probes are recorded; performance, broader security, usability and email-delivery gates remain pending.

### M4 — Private messaging and safety

Implement verified-user one-to-one text conversations with unique participant pairs, persisted/realtime history, unread indicators, bidirectional blocking/unblocking, profile/message reports, administrator-only report access, duplicate-report handling, server-side rate limits, and abuse prevention. Gate: RLS, privacy, report-workflow, rate-limit, and messaging acceptance tests.

**Status: implemented, locally/hosted-validated, and approved on 2026-12-02.** Automated local database, unit, Playwright and independent-connection concurrency results are recorded separately from hosted anonymous authorization probes and developer-reported authenticated hosted browser checks. Automated authenticated hosted/Realtime checks, broader security and usability gates remain unperformed.

### M5 — Release readiness and validation

Accelerated M5 targets a controlled academic demonstration using existing `pingpal-dev-eu` in Stockholm and Vercel Hobby. Both approved ACL migrations are applied remotely; migration history and focused permission probes confirm the expected state. Local database tests pass 184 assertions. The project has one verified Auth account and one profile by aggregate count only; no personal fields were inspected, and the developer directed that existing verified accounts are fictional. Vercel Hobby project `pingpal` is deployed at `https://pingpal-nine.vercel.app` from commit `e72dd48`, and GitHub Actions run 47212225599 passed. Live SPA routing and headers were verified. The Vercel Auth redirect allow-list contains the deployed origin; the Site URL is unchanged and email confirmation remains enabled. The inspected browser session remained unauthenticated, so hosted sign-in is not claimed. The live landing page contains stale M3/M4 availability copy that should be corrected before it is used as a feature overview. Additional Lighthouse/bundle optimization, SMTP, usability studies, penetration testing and comprehensive legal-policy review are deferred. Full status is in [VALIDATION.md](./VALIDATION.md).

## Approved validation targets

Targets, not actual results:

- Lighthouse performance score: at least 90.
- Lighthouse accessibility score: at least 95.
- axe-core: zero serious or critical violations.
- Partner discovery: under five minutes in usability evaluation.

For Lighthouse, test a production build served by the documented preview. Record route, build, Lighthouse and browser versions, device mode, viewport, throttling/cache settings, each run, and median. Use three cold-cache runs per core route and device mode; each route's median must meet its threshold. Pin tool/browser versions in the technical test setup. The proposed viewport conditions are 360×800 mobile and 1280×800 desktop, with documented default Lighthouse throttling.

For axe-core, record tool version, route, interaction state, and impact level for every finding. For usability, use consenting participants aged 18+, a fixed task of finding and opening a player matching the assigned city/sport/skill, start timing at task instruction and stop when the matching profile opens, report completion rate and individual/median times, and label all results with the actual participant count. The target is a median below 300 seconds; do not claim a target met before evaluation.

Additional planned validation includes ESLint, TypeScript type checking, production build, Vitest, Playwright, dependency security audits, Supabase RLS tests, and auth/messaging privacy tests. Real usability testing requires developer approval and consenting participants.

## Gate reports and human-controlled workflow

For each task, the human developer must first receive the scope, affected files, technical choices/alternatives, and validation plan. Wait for explicit approval; implement only approved work; run relevant checks; report actual results and remaining issues. If a significant architectural, security, database, dependency, or product-scope change becomes necessary during approved work, pause and obtain renewed approval before proceeding. A stage approval does not authorize later stages.

Each gate report includes stage/scope/status, changed files, requirement/story/task/test coverage, exact validation evidence, pending/failed/blocked checks, risks, approved exceptions, Copilot review prompts/findings and human decisions when actually performed, Git status/diff, and the decision requested for the next stage.

No commit, push, or deployment without separate explicit approval.

## Principal risks and open release gates

- Enforce RLS for profile ownership, conversations, messages, blocks, reports, and realtime subscriptions; test allow/deny paths.
- Confirm the adult-age assurance method without collecting unnecessary personal data.
- Resolve numeric message/report rate limits, abuse controls, report-review authority, duplicate handling, retention, and deletion processing.
- Confirm EU hosting region and applicable legal/privacy obligations before real-user release.
- Keep registration email private and public contact off by default.
- Validate product discovery time with real consenting users; baseline metrics remain estimates.
- Avoid precise activity disclosure; the approved public recency field is the last profile update date.
- Design honest cold-start/empty states and do not create fake player data.
