# Problem definition

For authoritative product scope, audience, and constraints, see the canonical [PingPal product definition](./PRODUCT.md).

## Problem statement

Recreational racket-sport players in Tallinn, Riga, Vilnius, and Helsinki lack a focused way to find nearby partners who play the same sport at a compatible skill level. Today they search across fragmented WhatsApp, Telegram, and Facebook groups, with no unified player profile or structured city/sport/skill filters. Once a potential partner is found, the conversation is also split across channels.

PingPal's intended outcome is to make compatible-player discovery take under five minutes while keeping personal contact details optional and private in-app messages accessible only to their participants.

## Target users and context

The intended audience is recreational players, particularly students and young adults aged 18–35. The canonical product definition lists the supported cities, sports, and skill levels.

The product is initially intended for Tallinn, Riga, Vilnius, and Helsinki. The initial interface decision is English-only; whether this serves local communities well remains a question for real usability research.

## Baseline estimates and evidence limits

The project owner supplied the following estimates:

| Measure | Supplied estimate | Evidence status |
|---|---:|---|
| Time to discover a partner | 24–72 hours | Owner-provided estimate; validation method and sample not supplied |
| Games with mismatched skill levels | About 40% | Owner-provided estimate; validation method and sample not supplied |
| Messages across channels while seeking a partner | 3–5 | Owner-provided estimate; validation method and sample not supplied |

Do not treat these values as survey findings or verified product research. Any future validation must record the method, actual participants/data where permitted, date, limitations, and consent/privacy handling. Do not invent participant feedback.

## Current-state journey (problem hypothesis)

1. A player decides they want to play a racket sport.
2. They search one or more city, university, sport, or social groups.
3. They post or reply and wait for someone to respond.
4. They exchange several messages to establish location, sport, availability, and skill compatibility.
5. They may discover a mismatch or continue the conversation in another channel.

This sequence is a problem model based on the product brief, not an observed or user-tested journey.

## Initial event-storming model (desk-based hypothesis)

This is a documentation exercise derived from the product brief. It is **not** a facilitated event-storming workshop, a user-research finding, an approved domain model, or a database schema. Domain behavior and moderation policies require review before implementation.

### Actors

| Actor | Intent / boundary |
|---|---|
| Visitor | Browse public player discovery; cannot access private messages or edit a player profile |
| Registered player | Manage own profile, discover other players, communicate privately, block, report a profile or message, and request deletion |
| Authorized administrator | Review restricted reports and record a resolution; staffing and detailed authority remain pending |

### Commands and candidate domain events

| Actor | Command (intent) | Candidate domain event (fact after success) |
|---|---|---|
| Visitor | Register account | AccountRegistered |
| Registered player | Verify email | EmailVerified |
| Registered player | Confirm 18+ eligibility using the method approved before implementation | AdultEligibilityConfirmed |
| Registered player | Create profile | PlayerProfileCreated |
| Registered player | Update own profile | PlayerProfileUpdated |
| Visitor / registered player | Search players | PlayerSearchPerformed (candidate; may remain a query/analytics event rather than a domain event) |
| Verified registered player | Start one-to-one conversation (no separate acceptance request in MVP) | ConversationStarted |
| Conversation participant | Send message | MessageSent |
| Conversation participant | Mark conversation read | ConversationRead |
| Registered player | Block another player | PlayerBlocked |
| Registered player | Report a profile or individual message | ReportSubmitted |
| Authorized administrator | Review and resolve a report | ReportReviewed / ReportResolved |
| Registered player | Request account and public-profile deletion | AccountDeletionRequested |

Commands can be rejected by validation, authorization, privacy, or blocking rules; a rejected command must not be recorded as a successful domain event.

### External systems and context

| System | Role in the hypothesis | Boundary / caution |
|---|---|---|
| Browser and mobile/desktop devices | PingPal client | Untrusted client; UI checks do not authorize data access |
| Supabase Auth | Account identity, email verification, session handling | Registration email is private and not part of public profile queries |
| Supabase PostgreSQL | Candidate persistent store for profiles, conversations, messages, blocks, and reports | Any exposed data requires reviewed Row Level Security policies |
| Supabase Realtime | Candidate transport for authorized conversation updates | Realtime does not replace persisted message history |
| Email delivery service used by Supabase Auth | Verification and account email flow | No provider/configuration selected or configured in this stage |
| WhatsApp, Telegram, Facebook groups | Existing discovery context/problem channels | Not integrations in PingPal's current scope |

### Questions for later approval

- What age-assurance method enforces 18+ eligibility while minimizing personal-data collection?
- What numeric server-side rate limits and abuse-response thresholds should be used?
- What report categories, administrator staffing/access controls, retention period, and legal/privacy obligations apply?
- Which EU-based Supabase hosting region is available and appropriate?
- What account-deletion processing and data-retention schedule is required before real users?

## Problem response and exclusions

PingPal will organize public player profiles and discovery by city, sport, and skill, with private one-to-one messaging and basic safety controls. It will not provide coaching, court booking, payments, push notifications, unsupported sports, group chat, voice, or video.
