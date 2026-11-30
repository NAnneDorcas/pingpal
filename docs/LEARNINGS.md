# Project learnings

This file is maintained throughout development. Add dated observations only when they are supported by actual repository work, review, or testing. Separate observed facts from interpretations and proposed follow-up. Do not manufacture lessons or user feedback.
For product facts and approved scope, use the canonical [PingPal product definition](./PRODUCT.md).
Each dated entry records the state at that time; later entries supersede earlier next-step notes.

## 2026-11-30 — M1.1 documentation and governance

### Verified observations

- The target repository was `NAnneDorcas/pingpal`, at its initial commit with only `.gitignore` and `README.md` tracked before M1.1. No application or test setup was present.
- The initial README described a Claude Code workflow. The developer selected GitHub Copilot for the new rework, so the README now distinguishes the prior statement from the current workflow.
- The product baseline numbers are estimates supplied in the product brief; no measurement method or participant evidence was supplied.

### Lessons and follow-up

- Confirming the exact repository before edits prevented accidental work in the unrelated active workspace.
- Split foundation work into separately approved documentation, UX/architecture, and technical stages so product decisions can be reviewed before code is introduced.
- Keep the event-storming model explicitly hypothetical until validated with the team; it must not be presented as user research or a completed workshop.
- Next: obtain developer review of M1.1, then wait for separate approval before M1.2.

## 2026-11-30 — M1.1 documentation review and corrections

### Verified observations

- The separate documentation review identified that the approved planning artifact was not yet preserved in the repository, milestone status wording had become inconsistent, and the documentation did not fully reflect the approved privacy, reporting, filtering, and validation decisions.
- The developer approved a documentation-only correction scope and explicitly kept M1.2/M1.3, application initialization, commits, pushes, and deployment out of scope.
- `docs/PRODUCT.md` is now designated as the canonical product definition. The requirements baseline contains 18 functional requirements, 15 non-functional requirements, and 16 user stories; each is linked to planned implementation tasks and test cases.
- Validation findings for this correction are recorded in the accompanying session record. No product tests, usability sessions, application build, or feature implementation were performed.

### Lessons and follow-up

- A canonical product source and consistent status statements reduce drift between planning, roadmap, and feature requirements.
- A privacy/security decision that is not fully specified should be separated into an approved product requirement and a clearly marked pending implementation/release decision—for example, the 18+ rule is fixed while its age-assurance method remains pending.
- Report access, duplicate handling, retention, deletion, and rate limits must distinguish approved constraints from proposed operational details.
- Next: present the completed documentation corrections and validation report; wait for final M1.1 approval. Do not start M1.2 or M1.3 without separate approval.

## 2026-11-30 — Final M1.1 approval

### Verified observations

- The developer reviewed the M1.1 correction report and approved M1.1 — Documentation and Governance.
- Remaining policy and operational decisions were accepted as pending, subject to resolution before their respective implementation or release gates.
- This approval does not authorize M1.2, M1.3, a commit, or a push. No application tests or usability studies were performed as part of recording the approval.

### Follow-up

- Update milestone status and decision/session records to reflect approval.
- Perform the final documentation consistency and Git status checks, then provide the commit-ready file list.
- Wait for separate approval before beginning M1.2 or M1.3.

## 2026-11-30 — M1.2 UX and architecture design

### Verified observations

- The developer authorized M1.2 documentation/design only and explicitly prohibited application initialization, migrations, live Supabase configuration, commit, push, and deployment.
- The approved refinements include 18+ self-declaration (not age verification), no DOB collection, specified profile fields and contact methods, display-name search, unique two-person conversations, self-message rejection, directional unblocking, report privacy/neutral confirmation, and PostgreSQL RPC plus RLS.
- M1.2 documentation now includes UX, architecture/schema/security, validation and test plans, separate hallway and prospective-client protocols, fourteen paired player-flow SVG wireframes, one supplementary restricted moderator wireframe, and six architectural SVG diagrams.
- Palette contrast calculations found that `#94A3B8` on white is 2.56:1; control outlines were changed to `#64748B`, which computes to 4.76:1 on white and 4.55:1 on the page canvas. Decorative `#CBD5E1` on white is 1.48:1 and is not specified as an essential control outline.
- Browser previews rendered the player-discovery wireframe and ERD. No participant study, application test, RLS policy, migration, or Supabase project was created.

### Lessons and follow-up

- Keep self-declaration distinct from age verification in registration language and server-side requirements; do not collect DOB as a substitute.
- Public views and optional contacts need separate, explicit field boundaries; frontend route guards cannot authorize database or Realtime access.
- Contrast must be checked for control boundaries as well as text; a palette divider color should not be reused as an essential input outline without measuring it.
- Search normalization, short-bio length, contact-toggle granularity, and report extra-context/resolved-case handling remain design proposals requiring review before implementation.
- M1.2 is prepared but not finally approved; wait for developer review. M1.3 and all application implementation remain out of scope.

## 2026-11-30 — M1.2 correction pass after independent review

### Verified observations

- The developer authorized the targeted design corrections and kept application initialization, migrations, live Supabase configuration, M1.3, commits, pushes, and deployment out of scope.
- The approved search, text-length, password, contact-visibility, and initials-avatar decisions are now reflected in the product and requirements. The earlier proposals recorded above were resolved; Unicode data-version parity and the exact initials-extraction convention remain implementation prerequisites.
- The design specifies canonical user-pair transaction locks shared by send/block/unblock/conversation creation, atomic per-sender rate-window reservation, monotonically increasing per-conversation message sequences, participant-specific monotonic read markers, and exact-subject report deduplication through separate partial unique indexes.
- In the integrated browser, all 13 SVGs changed in this correction pass plus `login.svg` rendered and were visually inspected. This included the five previously partial files; profile creation and editing were inspected in detailed desktop and mobile crops. Other seven unchanged SVGs were not re-rendered in this pass; their prior review status is retained rather than represented as new inspection.
- Python's standard-library XML parser accepted all 21 wireframe and diagram SVGs. A bounded reference check found no external SVG resources or unresolved internal references.
- A bounded Markdown check covered 21 Markdown files and 138 local link targets; no missing paths or trailing-whitespace lines were found. `git diff --check` passed.
- Manual traceability review confirmed all 19 functional requirements, 18 non-functional requirements, and 16 user stories have planned screen, architecture/control, or test-plan coverage. This is documentation review, not application test execution.

### Lessons and follow-up

- A full-SVG overview can hide mobile-panel clipping when the integrated browser viewport is narrower than the SVG. Inspecting separate viewBox crops made the profile desktop and mobile controls, validation, and status states legible.
- Distinguish exact-subject report deduplication from case-linking or evidence aggregation; the latter remains unspecified under the approved retention policy.
- XML validity and a successful browser render are separate checks. Both were recorded, alongside explicit file lists and limitations.
- Final M1.2 human approval remains pending. Stronger age assurance, numeric rate thresholds, moderation operations, retention/deletion processing, legal/privacy obligations, and the exact EU hosting region remain pending at their specified gates.
- No application, database migration, Supabase project, participant study, or product test was created or run.

## 2026-11-30 — M1.2 final approval

### Verified observations

- The developer approved M1.2 — UX and Architecture after reviewing the reported corrections and design validation.
- This approval closes the M1.2 design/documentation review gate only. M1.3 remains unstarted, and application, security, and usability testing has not been performed.
- Stronger age assurance, numerical messaging rate limits, moderation operations, data retention and account-deletion processing, legal/privacy obligations, and the exact EU hosting region remain pending for their respective implementation or release gates.

### Lessons and follow-up

- Keep milestone approval distinct from implementation and test completion; an approved design does not establish that its controls or product behavior have been built or tested.
- Next: await separate authorization before starting M1.3.

## Future entries

For each later session, add the actual date, session identifier, evidence source, observation, lesson, and follow-up. If no new lesson is supported by evidence, record that none was identified rather than filling the record with speculation.
