# PingPal product definition

This is the canonical product definition for PingPal. Other project documents may summarize it but must link here and must not introduce conflicting product specifications.

## Product statement

PingPal is a racket-sport partner discovery platform for recreational players, particularly students and young adults aged 18–35. It helps people find compatible players locally instead of relying on fragmented WhatsApp, Telegram, and Facebook groups. The product aims to reduce partner discovery to under five minutes.

## Audience and launch geography

- Recreational players, especially students and young adults aged 18–35.
- Initial target cities: Tallinn, Riga, Vilnius, and Helsinki.
- Initial interface language: English. Localization is not included in the first MVP scope and should be revisited before a broader market launch.

## Supported play

| Category | Supported values |
|---|---|
| Sports | Table Tennis, Tennis, Badminton, Padel, Pickleball |
| Skill levels | Beginner, Intermediate, Advanced |

These are the only sports and skill labels in the current product scope.

## User problem and supplied estimates

Players currently use WhatsApp, Telegram, and Facebook groups to find partners. The owner supplied these baseline estimates:

- Partner discovery takes 24–72 hours.
- Approximately 40% of games involve mismatched skill levels.
- A player exchanges 3–5 messages across different channels when looking for partners.

These values are planning estimates, not independently verified research. Keep them labelled as estimates until a documented method and actual evidence validate them.

## Core product capabilities

- Register, log in, and log out. Users must be at least 18 years old; registration requires successful email verification before account-only access.
- Create and edit a player profile.
- Discover public player profiles and filter by city, sport, and skill level.
- Public contact information is hidden by default and strictly opt-in. Registration email is never public.
- Display the last profile-update date; if unavailable, display **“Not available”**.
- Exchange private, one-to-one, text-only in-app messages and view conversation history. Only verified, authenticated users may initiate conversations; no separate acceptance request is required for the MVP.
- See unread-message indicators.
- Blocking prevents new messages in both directions. Existing conversation history remains accessible to its authorized participants after blocking, but sending is disabled.
- Report profiles and individual messages. Reports are accessible only to authorized administrators; reported users cannot access confidential reporter information.
- Request account and public-profile deletion.
- Apply server-enforced message rate limits and abuse prevention.
- Use the interface on mobile and desktop.

Private in-app messaging, conversation history, and unread indicators are the major addition to the original partner-discovery scope. Blocking/reporting support safe interaction in that messaging context.

## Out of scope

Coaching, court bookings, payments/subscriptions, push notifications, sports outside the five listed, group chats, voice calls, and video calls.

## Product principles

1. Make finding a relevant player direct: discovery filters should reflect city, sport, and skill.
2. Keep registration email private; public contact is hidden by default and opt-in.
3. Keep private communication private and enforce participant authorization beyond the client UI.
4. Make empty results and safety controls clear rather than presenting fake players or implying verified skill.
5. Use fictional development data and evidence-based claims.
6. Collect and retain only the personal data needed for an approved purpose; resolve retention, deletion, and applicable legal/privacy obligations before real-user release.

## Discovery filter semantics

- Selected city, sport, and skill-level categories combine with AND.
- Multiple selected values within one category combine with OR.
- A selected sport and skill level must match the same player-sport record.
- An unselected category does not restrict results.
- Reset restores the unfiltered discovery view.
- No matching players produces an informative empty state with a reset option.

## Safety and report review

Players can submit a report about a profile or an individual message. The reported person cannot access the report or confidential reporter information. The proposed review workflow is: (1) submit a report and show the reporter a neutral receipt; (2) store it in a restricted queue accessible only to authorized administrators; (3) an authorized administrator reviews the report and relevant context under a documented access policy; (4) record a resolution and any permitted action; and (5) restrict report access to authorized administrators throughout. Do not promise response times or outcomes until approved. Duplicate submissions by the same reporter about the same report subject while an earlier report is open or under review should be linked to the existing case; independent reports from different reporters remain separate and confidential.

This workflow is a proposed operational design for documentation. Administrator roles, report categories, retention periods, appeal/notification policy, and legal/privacy obligations remain release-gate decisions.

## Open decisions before implementation or real-user release

- The age-assurance method must enforce the 18+ eligibility rule while minimizing retained personal data; the method is not yet selected.
- Numeric message/report rate limits and abuse response thresholds must be selected and tested before real-user release.
- Report categories, administrator authorization and staffing, retention periods, deletion processing, and applicable legal/privacy obligations remain pending.
- Prefer an EU-based Supabase hosting region; confirm the available region and residency implications before real-user release.

## Success measures and validation status

The primary intended outcome is partner discovery in under five minutes during usability evaluation. Approved validation targets are Lighthouse performance ≥90, Lighthouse accessibility ≥95, and zero serious or critical axe-core violations. These are targets, not measured results. The supplied baseline estimates are not validated. Measurement definition, consent, privacy safeguards, and usability evaluation are planned work; no success or user feedback is claimed yet.
