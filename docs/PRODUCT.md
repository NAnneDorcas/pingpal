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

- Register, log in, and log out. Registration requires an explicit 18+ self-declaration and successful email verification before account-only access. Self-declaration is not age verification; no date of birth is collected.
- Passwords contain at least 12 Unicode code points; password text is not trimmed or normalized before authentication.
- Create and edit a player profile containing a display name, one primary city, one or more supported sports with one skill level per selected sport, an optional biography of at most 300 Unicode code points, optional contact methods, and the last profile-update date.
- Player avatars are generated from display-name initials. Profile-image upload and image storage are out of scope for the MVP.
- Discover public player profiles by display-name search and city, sport, and skill-level filters.
- Optional public contact methods are phone, Instagram, and Telegram. Each is hidden by default and requires explicit opt-in before appearing publicly. Registration email, dates of birth, precise home addresses, and private authentication information are never public.
- Display the last profile-update date; if unavailable, display **“Not available”**.
- Exchange private, one-to-one, text-only in-app messages and view conversation history. Only verified, authenticated, 18+-eligible users may initiate conversations; no separate acceptance request is required for the MVP. Users cannot message themselves, and only one conversation may exist per pair of users.
- Messages are at most 2,000 Unicode code points. Empty and Unicode-whitespace-only messages are rejected; valid message text is otherwise preserved without trimming or normalization.
- See unread-message indicators.
- Blocking prevents new messages in both directions. Existing conversation history remains accessible to its authorized participants after blocking, but sending is disabled. A user may remove their own block; this does not remove a block independently created by the other participant.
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

- A display-name search may be combined with the city, sport, and skill filters. Trim leading and trailing Unicode `White_Space` characters from the query; an empty result does not restrict results.
- Normalize display names and queries to `NFC(CaseFold(NFC(value)))` using locale-independent Unicode default full case folding, then use substring matching over the resulting code-point sequence. Trim only leading/trailing Unicode `White_Space`; do not remove diacritics, transliterate, or collapse internal whitespace. Pin the Unicode data version for the client/server implementation and test identical behavior at both boundaries.
- Selected city, sport, and skill-level categories combine with AND.
- Multiple selected values within one category combine with OR.
- A selected sport and skill level must match the same player-sport record.
- An unselected category does not restrict results.
- Reset restores the unfiltered discovery view.
- No matching players produces an informative empty state with a reset option.

## Safety and report review

Players can submit a report about a specific profile or a specific message. A reporter may have only one unresolved report per exact subject; separate messages, including messages from the same player, and a profile report are separate subjects. Different reporters may report the same subject. A new report may be submitted after the previous report is resolved. Concurrent duplicate submissions must produce one unresolved record and the same neutral, privacy-preserving receipt. Report evidence preservation and deletion follow the retention policy to be approved before real-user release.

The proposed review workflow is: (1) submit a report and show the reporter a neutral receipt; (2) store it in a restricted queue accessible only to authorized administrators; (3) an authorized administrator reviews the report and relevant context under a documented access policy; (4) record a resolution and any permitted action; and (5) restrict report access to authorized administrators throughout. The receipt confirms submission only; it does not reveal other reporters, case details, outcomes, or response times.

This workflow is a proposed operational design for documentation. Administrator roles, report categories, retention periods, appeal/notification policy, and legal/privacy obligations remain release-gate decisions.

## Open decisions before implementation or real-user release

- Stronger age-assurance methods beyond the approved registration self-declaration, if required, must be selected without unnecessary data collection; self-declaration is not verified age assurance.
- Numeric message/report rate limits and abuse response thresholds must be selected and tested before real-user release.
- Report categories, administrator authorization and staffing, retention periods, deletion processing, and applicable legal/privacy obligations remain pending.
- Prefer an EU-based Supabase hosting region; confirm the available region and residency implications before real-user release.

## Success measures and validation status

The primary intended outcome is partner discovery in under five minutes during usability evaluation. Approved validation targets are Lighthouse performance ≥90, Lighthouse accessibility ≥95, and zero serious or critical axe-core violations. These are targets, not measured results. The supplied baseline estimates are not validated. Measurement definition, consent, privacy safeguards, and usability evaluation are planned work; no success or user feedback is claimed yet.

## Text and identity conventions

- Count password, biography, and message lengths as Unicode code points (Unicode scalar values), not UTF-16 code units, grapheme clusters, bytes, or visual glyphs. Biography text is counted after NFC normalization; password and message text are counted exactly as entered and are not normalized.
- Password validation requires at least 12 code points and adds no other password composition rule in this product decision.
- For messages, reject empty input and input consisting solely of Unicode `White_Space` characters. Preserve all other message text exactly.
- Generate a text avatar from the display-name initials; no profile-image upload or image storage is used. Select and test the exact initial-extraction convention for multi-token, non-ASCII, and emoji names before implementation.
- Search uses `NFC(CaseFold(NFC(value)))` with locale-independent Unicode default full case folding, followed by code-point substring matching. Trim only leading/trailing Unicode `White_Space`; do not remove accents, transliterate, or collapse internal whitespace. Pin the Unicode data version and ensure client/server parity before implementation.
