# Decision log

The canonical product definition is [PRODUCT.md](./PRODUCT.md). This log separates confirmed developer decisions from proposed implementation details and unresolved release gates. A proposal is not permission to implement it.

Dates below are the recorded decision/session date. Do not treat entries as evidence of an activity that did not occur.

| ID | Date | Decision or proposal | Status |
|---|---|---|---|
| D-001 | 2026-11-30 | The application and repository identity are PingPal / `NAnneDorcas/pingpal`. This is a new implementation; do not reuse previous-project source code or use Lovable. | Confirmed |
| D-002 | 2026-11-30 | Preserve the original team identity: Kishor Sapkota, Anne Dorcas Nguewouo Njamen, and Leon Vabishtshevitsh. Distinguish the rework from past work and do not infer individual contributions. | Confirmed |
| D-003 | 2026-11-30 | GitHub Copilot is the selected AI development assistant. The human developer approves each task and controls repository changes, commits, pushes, and deployment. | Confirmed |
| D-004 | 2026-11-30 | The initial UI language is English. Authentication uses email/password and requires successful email verification before account-only access. | Confirmed |
| D-005 | 2026-11-30 | Milestone 1 is split into independent review stages: M1.1 Documentation and governance, M1.2 UX and architecture, and M1.3 Technical foundation. | Confirmed |
| D-006 | 2026-11-30 | M1.3 is to use React, TypeScript, Vite, React Router, Tailwind CSS, npm with `package-lock.json`, Supabase, ESLint, TypeScript checks, Vitest, Playwright, axe-core, Lighthouse, and GitHub Actions. M1.1 does not authorize implementation of this toolchain. | Confirmed for M1.3 |
| D-007 | 2026-11-30 | Prefer a Vite client application over a full-stack framework unless server-rendered/SEO requirements emerge; use React Router rather than hand-written route state. | Confirmed direction; revisit only if requirements change |
| D-008 | 2026-11-30 | Use Supabase Auth, PostgreSQL, and Realtime rather than building a custom API with separately hosted identity/data/realtime services. Enforce access with reviewed RLS policies; realtime is not the message store. | Confirmed direction; schema/policies require later approval |
| D-009 | 2026-11-30 | The supplied baseline metrics (24–72 hours, approximately 40% mismatch, 3–5 messages) are estimates until validated. | Confirmed |
| D-010 | 2026-11-30 | The event-storming content in M1.1 is a desk-based hypothesis, not a workshop result, research finding, approved domain model, or database schema. | Confirmed |
| D-011 | 2026-11-30 | `docs/PRODUCT.md` is the canonical product definition. Other project documents may summarize it but must link to it and must not conflict. | Confirmed |
| D-012 | 2026-11-30 | Users must be at least 18. Registration requires successful email verification, and registration emails are never exposed publicly. | Confirmed requirement; age-assurance method is pending |
| D-013 | 2026-11-30 | Public contact information is hidden by default and strictly opt-in. Show the last profile-update date; if unavailable, show exactly “Not available”. | Confirmed |
| D-014 | 2026-11-30 | Messaging is private, one-to-one, text-only; only verified, authenticated users may initiate; the MVP does not require a separate acceptance request. | Confirmed |
| D-015 | 2026-11-30 | Blocking prevents new messages in both directions. Existing conversation history remains accessible to authorized participants after a block, but sending is disabled. | Confirmed |
| D-016 | 2026-11-30 | Users can report profiles and individual messages. Reports are accessible only to authorized administrators; reported users cannot access confidential reporter information. | Confirmed |
| D-017 | 2026-11-30 | Proposed report workflow: submission gives a neutral receipt; an administrator-only queue supports authorized review and recorded resolution; no unapproved response time/outcome is promised. Proposed duplicate behavior links an equivalent open/in-review report from the same reporter and subject, while keeping different reporters' reports separate. | Workflow/duplicate semantics are proposed for M1.2/M4 approval before implementation |
| D-018 | 2026-11-30 | Messaging requires server-enforced rate limits and abuse prevention. | Confirmed; numeric limits and response thresholds pending before real-user release |
| D-019 | 2026-11-30 | Users can request account and public-profile deletion. | Confirmed requirement; processing/retention rules pending before real-user release |
| D-020 | 2026-11-30 | Prefer an EU-based Supabase hosting region. | Confirmed preference; exact region and residency review pending |
| D-021 | 2026-11-30 | Discovery filters use AND between city/sport/skill categories, OR among selected values within a category, and sport/skill must match the same player-sport record. Unselected categories do not restrict; reset restores unfiltered discovery; no results show informative empty state with reset. | Confirmed |
| D-022 | 2026-11-30 | Validation targets are Lighthouse performance ≥90, Lighthouse accessibility ≥95, zero serious/critical axe-core violations, and median partner discovery under five minutes in usability evaluation. | Confirmed targets; no results measured. Proposed repeatable test conditions are specified in REQUIREMENTS.md |
| D-023 | 2026-11-30 | M1.1 was implemented and reviewed; corrective documentation changes were completed and submitted for final human approval. | Superseded by D-024 |
| D-024 | 2026-11-30 | The developer approved M1.1 — Documentation and Governance after reviewing the correction report. Remaining policy and operational decisions remain pending for their respective implementation/release gates. This approval does not authorize M1.2, M1.3, a commit, or a push. | Confirmed |

## Pending decisions and release gates

- Select and approve an age-assurance method that enforces the 18+ rule while minimizing collected/retained personal data; do this before authentication implementation.
- Approve numeric message/report rate limits, abuse-response process, and any operational telemetry before real-user release.
- Approve report categories, administrator access/staffing, detailed review/resolution policy, duplicate semantics, retention, and any reporter notification/appeal policy before implementation or real-user release as applicable.
- Define account, profile, message, and report deletion/retention handling and applicable legal/privacy obligations before real-user release.
- Confirm an available EU-based Supabase region and data-residency implications before service setup/real-user release.
- Select Tailwind and Node versions, Supabase local-development setup, hosting, and deployment details during the separately approved technical-foundation stage.
- Agree final Lighthouse/axe/usability test conditions in UX/validation documentation before measurement. Targets remain targets until actual runs are recorded.

Record a new decision with its context, alternatives considered, developer choice, date, and consequences. Do not silently convert a pending proposal into a decision.
