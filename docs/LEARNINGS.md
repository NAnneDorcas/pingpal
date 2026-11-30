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

## Future entries

For each later session, add the actual date, session identifier, evidence source, observation, lesson, and follow-up. If no new lesson is supported by evidence, record that none was identified rather than filling the record with speculation.
