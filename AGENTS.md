# Agent and contributor working agreement

## Human control and approval

The human developer is the decision-maker and owner of repository changes. For every task:

1. Inspect relevant existing files and state the task scope.
2. Present an implementation plan, exact anticipated files, technical decisions, and reasonable alternatives.
3. Wait for explicit approval before creating, modifying, or deleting repository files.
4. Implement only the approved task and stop at its agreed boundary.
5. Run relevant checks and report exact commands, actual results, and remaining problems. Never present a planned or unrun check as passing.
6. Wait for separate explicit approval before committing or pushing. Never deploy without explicit approval.

Approval of one stage does not approve later stages. If implementation reveals a need to expand scope or change the approved file list, stop and request approval first.

Renewed explicit human approval is required before proceeding with any significant architectural, security, database/schema, dependency, or product-scope change discovered during an approved task—even if it appears related to that task. Do not treat a general task approval as consent to such a change.

## PingPal-specific rules

- Treat this as a new implementation. Do not copy source code from the previous project and do not use Lovable.
- GitHub Copilot is the selected AI development assistant. AI suggestions are not authoritative and do not replace developer decisions, code review, or tests.
- Preserve the original product, target audience, target cities, sports, skill levels, scope, and supplied baseline estimates. Call the baseline figures estimates until validated.
- Treat [docs/PRODUCT.md](docs/PRODUCT.md) as the canonical product definition; other documents may summarize it but must link to it and must not conflict.
- Acknowledge the original team in project documentation: Kishor Sapkota, Anne Dorcas Nguewouo Njamen, and Leon Vabishtshevitsh. Do not infer individual historical or current contributions without evidence.
- Keep registration email private, make public contact information opt-in, and use fictional data for development and tests. Never commit credentials or secrets.
- Treat authorization as a server/database responsibility, not a client-side filtering feature. Do not expose private conversations or reports to unauthorized users.
- Do not invent user research, participant feedback, contribution history, session records, AI findings, or test results. Mark work as planned, pending, or blocked when appropriate.

## Documentation and validation

- Keep requirements, decisions, learning, session, and validation records aligned with actual work.
- Use stable IDs to trace each requirement to stories, implementation tasks, and tests.
- For Copilot-assisted review, record the actual prompt, findings, developer decision, correction (if any), and retest result. Copilot review is supplementary.
- Add only project-specific documentation with a clear purpose; avoid empty templates and unexplained placeholders.
- Follow `docs/CONTRIBUTIONS.md`, `docs/REQUIREMENTS.md`, and the session-recording rules in `docs/sessions/README.md`.
