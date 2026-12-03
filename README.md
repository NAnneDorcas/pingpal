# PingPal

PingPal helps recreational racket-sport players find compatible playing partners. The initial audience is students and young adults aged 18–35 in Tallinn, Riga, Vilnius, and Helsinki.

## Product scope

Players must explicitly self-declare that they are 18 or older and verify their email before account-only access; self-declaration is not age verification. They can create a profile with a display name, one primary city, one or more sports and one skill level per selected sport, optional short bio, optional contacts, and a last-update date. Discovery supports display-name search and city, sport, and skill filters. Supported sports are Table Tennis, Tennis, Badminton, Padel, and Pickleball; supported skill levels are Beginner, Intermediate, and Advanced. No date of birth is collected.

Optional phone, Instagram, and Telegram contact details are hidden by default and explicitly opt-in. Registration email, dates of birth, precise home addresses, and private authentication information are never public.

Messaging is private, one-to-one, and text-only. Only verified, authenticated users with a recorded 18+ self-declaration may initiate conversations; no separate acceptance request is required for the MVP. Self-messaging and duplicate conversations are prohibited. Conversation history and unread indicators are in scope. Blocking prevents sending in both directions while authorized history remains accessible; a user may remove only their own block. Users can report profiles and individual messages; authorized administrators alone can access report details. Rate limits and abuse prevention must be enforced server-side.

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

M1.1 — Documentation and Governance, M1.2 — UX and Architecture, and M1.3 — Technical Foundation are implemented, reviewed, and approved (2026-11-30). Milestone 1 is complete. M2 — Authentication and Player Profiles, M3 — Player Discovery and Filtering, and M4 — Private Messaging and Safety were implemented and approved on 2026-12-02.

M5's accelerated controlled-demonstration scope was completed on 2026-12-04. The Vercel Hobby project is named `pingpal`; the assigned production URL is [pingpal-nine.vercel.app](https://pingpal-nine.vercel.app). It serves commit `e72dd48`, whose latest GitHub Actions run, [47212225599](https://github.com/NAnneDorcas/pingpal/actions/runs/47212225599), succeeded. The existing Stockholm Supabase project remains the backend; the two approved ACL migrations are applied, and the production Auth redirect allow-list includes the Vercel origin. Mandatory email confirmation remains enabled.

Before completing M5, Vercel Authentication was enabled for **All Deployments** with **Require Log In**. Unauthenticated requests to the production root and `/players` now redirect to Vercel SSO; users need an authorized Vercel account with project/team access. This is a controlled demonstration, not a publicly accessible site, and it does not replace PingPal or Supabase authorization. In the authenticated Vercel session, player discovery loaded one profile from Stockholm and the login route rendered. The existing verified account/profile was previously declared fictional by the developer and found by aggregate-only inspection; no identity or private message/contact content was independently verified. Supabase email-confirmation remains enabled, but a successful PingPal sign-in was not independently tested.

The application is complete for the accelerated academic demonstration scope only, not unrestricted public production. The landing page still contains outdated copy claiming discovery, accounts, and messaging are not available; correct that copy before presenting the landing page as a current feature summary. The production bundle-size advisory remains. Additional Lighthouse and bundle work, comprehensive penetration testing, SMTP delivery, usability studies, and legal-policy review are deferred. Automated, hosted, and developer-reported evidence remain distinct in [VALIDATION.md](./docs/VALIDATION.md).

The five milestones are M1 Foundation and governance (M1.1 Documentation and governance, M1.2 UX and architecture, M1.3 Technical foundation), M2 Authentication and profiles, M3 Player discovery, M4 Messaging and safety, and M5 Release readiness. Each stage requires its own human review and approval.

M1.3 introduced the technical foundation and landing experience; M2–M4 later implemented authentication/profiles, discovery, and messaging/safety. Validation targets are not measured results. Historical M1.3 check outcomes are recorded in the [session report](./docs/sessions/2026-11-30-m1.3-technical-foundation.md); later evidence is in [VALIDATION.md](./docs/VALIDATION.md).

## Documentation

- The canonical product definition is [docs/PRODUCT.md](./docs/PRODUCT.md).
- [Development plan](./docs/DEVELOPMENT_PLAN.md), [project plan](./PROJECT_PLAN.md), and [roadmap](./roadmap.md)
- [Problem definition](./docs/PROBLEM_DEFINITION.md) and [requirements](./docs/REQUIREMENTS.md)
- [UX specification](./docs/UX.md), [wireframe gallery](./docs/wireframes/README.md), and [architecture](./docs/ARCHITECTURE.md)
- [Validation strategy](./docs/VALIDATION.md), [test plan](./docs/TESTPLAN.md), and [usability protocols](./docs/USABILITY_TEST_PLAN.md)
- [Academic completion report](./docs/ACADEMIC_COMPLETION_REPORT.md)
- [Draft policy options for human/legal review](./docs/POLICY_REVIEW_DRAFTS.md)
- [Local setup](./docs/SETUP.md)
- [Decisions](./docs/DECISIONS.md), [contribution rules](./docs/CONTRIBUTIONS.md), and [learning record](./docs/LEARNINGS.md)
- [Agent workflow](./AGENTS.md) and [Copilot instructions](./.github/copilot-instructions.md)
- [Session records](./docs/sessions/README.md) and [correspondence policy](./docs/letters/README.md)

Milestone 1 is approved. M1.3 setup instructions are documented in [docs/SETUP.md](./docs/SETUP.md); its implementation, validation, and approval are recorded in [the M1.3 session record](./docs/sessions/2026-11-30-m1.3-technical-foundation.md).
