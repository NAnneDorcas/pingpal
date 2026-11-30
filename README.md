# PingPal

PingPal helps recreational racket-sport players find compatible playing partners. The initial audience is students and young adults aged 18–35 in Tallinn, Riga, Vilnius, and Helsinki.

## Product scope

Players aged 18 or older will be able to register; product access requires successful email verification. They can create a profile and discover players by city, sport, and skill level. Supported sports are Table Tennis, Tennis, Badminton, Padel, and Pickleball; supported skill levels are Beginner, Intermediate, and Advanced. Public contact details are hidden by default and strictly opt-in.

Messaging is private, one-to-one, and text-only. Only verified, authenticated users may initiate conversations; no separate acceptance request is required for the MVP. Conversation history, unread indicators, bidirectional blocking, and reports for profiles or individual messages are in scope. Authorized administrators alone can access reports; rate limits and abuse prevention must be enforced server-side.

The supplied baseline estimates are 24–72 hours to find a partner, about 40% of games involving mismatched skill levels, and 3–5 messages exchanged across different channels. These are estimates, not validated research findings. The product target is to reduce partner discovery to under five minutes during usability evaluation.

Out of scope: coaching, court bookings, payments/subscriptions, push notifications, other sports, group chats, voice calls, and video calls.

## Project identity and team

The original PingPal team is:

- Kishor Sapkota
- Anne Dorcas Nguewouo Njamen
- Leon Vabishtshevitsh

This repository is a new implementation and rework. The names above preserve the original team identity; this README does not assign individual authorship or claim who completed particular past or current work. No source code from the previous project is to be reused, and Lovable is not used.

The initial repository README described a human-controlled workflow using Claude Code. For this rework, the developer selected GitHub Copilot as the AI development assistant. This records the current workflow and does not attribute new contributions to the original team.

## Development status

M1.1 — Documentation and Governance is implemented, reviewed, and approved (2026-11-30). M1.2 and M1.3 have not started and require separate explicit approval.

The five milestones are M1 Foundation and governance (M1.1 Documentation and governance, M1.2 UX and architecture, M1.3 Technical foundation), M2 Authentication and profiles, M3 Player discovery, M4 Messaging and safety, and M5 Release readiness. Each stage requires its own human review and approval.

No application code or product-test results are claimed. Validation targets are not measured results; checks are marked planned until actually run.

## Documentation

- The canonical product definition is [docs/PRODUCT.md](./docs/PRODUCT.md).
- [Development plan](./docs/DEVELOPMENT_PLAN.md), [project plan](./PROJECT_PLAN.md), and [roadmap](./roadmap.md)
- [Problem definition](./docs/PROBLEM_DEFINITION.md) and [requirements](./docs/REQUIREMENTS.md)
- [Decisions](./docs/DECISIONS.md), [contribution rules](./docs/CONTRIBUTIONS.md), and [learning record](./docs/LEARNINGS.md)
- [Agent workflow](./AGENTS.md) and [Copilot instructions](./.github/copilot-instructions.md)
- [Session records](./docs/sessions/README.md) and [correspondence policy](./docs/letters/README.md)

Technical setup instructions will be added after the stack foundation is approved and implemented.
