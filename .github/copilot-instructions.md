# GitHub Copilot instructions for PingPal

## Approval workflow

- The human developer makes all decisions. Before each task, propose the scope, affected files, alternatives, and validation plan; wait for explicit approval before changing repository files.
- Implement only the approved stage/task. Do not infer permission for a later stage from approval of an earlier one.
- Run relevant checks and report actual commands, results, and unresolved issues. Do not claim unrun checks passed.
- Never commit, push, or deploy without separate explicit approval.
- If the task requires extra files or scope beyond approval, stop and request approval.
- If significant architectural, security, database/schema, dependency, or product-scope changes become necessary during an approved task, pause and obtain renewed explicit human approval before proceeding.

## Product and privacy context

- PingPal is a new implementation. Do not reuse previous-project source code and do not use Lovable.
- Preserve the original product, audience aged 18–35, target cities (Tallinn, Riga, Vilnius, Helsinki), five supported racket sports, three skill levels, and supplied baseline estimates. Private in-app messaging is the major scope addition.
- Treat [`docs/PRODUCT.md`](../docs/PRODUCT.md) as the canonical product definition; summaries elsewhere must link to it and must not conflict.
- The original team is Kishor Sapkota, Anne Dorcas Nguewouo Njamen, and Leon Vabishtshevitsh. Preserve this identity without unsupported attribution of individual work.
- Never expose registration emails. Public contact information is opt-in. Use fictional development/test data; never commit secrets.
- Private messages, conversations, and reports must be restricted to authorized users; client-side checks alone do not provide authorization.

## Quality and records

- Follow `AGENTS.md` and the canonical requirements, decisions, contribution, and session documentation.
- Keep requirements-to-story-to-task-to-test traceability current.
- Distinguish proposed plans from completed work. Do not fabricate usability findings, code-review findings, test results, session history, or team contributions.
- For actual Copilot-assisted reviews, preserve the prompt, findings, human disposition, any correction, and retest evidence. Copilot output is advisory and does not replace human review or automated tests.
- Prefer precise, small changes following the existing project structure. Explain trade-offs and surface errors instead of hiding them.
