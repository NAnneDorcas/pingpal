# Requirements and traceability

The canonical product definition is [PRODUCT.md](./PRODUCT.md). This document translates it into verifiable requirements; product changes must be reconciled with that source before implementation.

## Status and conventions

Requirements, tasks, and test cases below define the expected behavior and traceability; execution status is recorded separately in [VALIDATION.md](./VALIDATION.md) and dated session records.

M1.2 UX and Architecture was approved on 2026-11-30. M1.3 technical foundation and M2 authentication/player profiles, M3 player discovery/filtering, and M4 private messaging/safety were approved and implemented. M5 is in progress for a controlled academic demonstration. M5 evidence distinguishes local automated checks, hosted probes, developer-reported manual checks, unperformed security/email/usability work, and deployment gates in [VALIDATION.md](./VALIDATION.md).

- Functional IDs: `FR-xx`; non-functional IDs: `NFR-xx`.
- User stories: `US-xx`.
- Task IDs are proposed roadmap implementation tasks, not authorization to begin them.
- `TC-*` identifiers reserve test coverage for a future test plan.
- `M1.1-DOC` covers documentation and governance only, not application behavior.

## Functional requirements

| ID | Requirement | Story | Planned task | Planned test case |
|---|---|---|---|---|
| FR-01 | Registration requires an explicit 18+ self-declaration, a password of at least 12 Unicode code points, and successful email verification before account-only access. Self-declaration is not age verification; stronger age assurance remains pending. Do not request date of birth. | US-01 | M2-AUTH-01 | TC-AUTH-SELF-DECLARE, TC-AUTH-VERIFY, TC-AGE-DATA, TC-PASSWORD-LENGTH |
| FR-02 | Verified users can log in and log out. | US-02 | M2-AUTH-02 | TC-AUTH-LOGIN, TC-AUTH-LOGOUT |
| FR-03 | A user can create/edit their own profile with a display name, one primary city, one or more supported sports, one skill level per selected sport, optional biography of at most 300 Unicode code points after NFC normalization, optional public contact methods, and a profile-update date; another user cannot change it. Player avatars derive from display-name initials; image upload/storage is not required. | US-03 | M2-PROFILE-01 | TC-PROFILE-OWNER, TC-PROFILE-FIELDS, TC-PROFILE-BIO-UNICODE, TC-AVATAR-INITIALS |
| FR-04 | Discovery supports display-name search and city, sport, and skill filters: AND across selected categories, OR among selected values inside a category, and sport/skill must match the same player-sport record. Trim leading/trailing Unicode White_Space from search; empty query and unselected categories do not restrict results. Match display names using `NFC(CaseFold(NFC(value)))` with locale-independent Unicode default full case folding, then code-point substring matching; do not strip diacritics, transliterate, or collapse internal whitespace. Reset restores unfiltered results. No matches show an informative empty state with a reset option. Pin the Unicode data version and ensure client/server parity before implementation. | US-04 | M3-DISCOVERY-01 | TC-DISC-NAME, TC-DISC-UNICODE, TC-DISC-AND, TC-DISC-OR, TC-DISC-SAME-RECORD, TC-DISC-UNSELECTED, TC-DISC-RESET, TC-DISC-EMPTY |
| FR-05 | Optional phone, Instagram, and Telegram contact information is hidden by default and appears only after explicit opt-in; registration email is never public. | US-05 | M2-PROFILE-02, M2-PRIVACY-01 | TC-CONTACT-DEFAULT, TC-CONTACT-OPT-IN, TC-EMAIL-PRIVATE |
| FR-06 | Profiles show the last profile-update date; if unavailable, the exact text “Not available” is shown. | US-06 | M3-DISCOVERY-02 | TC-PROFILE-DATE, TC-PROFILE-DATE-FALLBACK |
| FR-07 | Only verified, authenticated users with a recorded 18+ self-declaration may initiate private one-to-one conversations. Users cannot message themselves. A conversation is unique per unordered pair; an existing pair opens the existing conversation. The MVP has no separate message-acceptance request. | US-07 | M4-MSG-01 | TC-MSG-INIT-AUTH, TC-MSG-INIT-UNVERIFIED, TC-MSG-SELF, TC-MSG-UNIQUE |
| FR-08 | Conversations are private, one-to-one, and text-only; exactly two distinct participants and one conversation per pair are enforced server-side. Messages contain 1–2,000 Unicode code points; empty and Unicode White_Space-only bodies are rejected. Valid message text is preserved as entered. Participants can exchange persisted, monotonically sequenced messages with realtime updates. | US-08 | M4-MSG-02 | TC-MSG-TEXT-ONLY, TC-MSG-LIMIT, TC-MSG-REALTIME, TC-MSG-UNIQUE, TC-MSG-TWO-PARTICIPANTS, TC-MSG-SEQUENCE |
| FR-09 | Only authorized conversation participants can access history. History remains accessible to those participants after a block, but sending is disabled in both directions. | US-08, US-10 | M4-MSG-02, M4-SAFETY-01 | TC-MSG-HISTORY-AUTH, TC-BLOCK-HISTORY, TC-REALTIME-UNAUTH |
| FR-10 | Each participant can see unread message indicators and monotonically advance their own last-read message sequence by viewing the conversation. Unread messages have sequence numbers greater than that participant's last-read sequence. | US-09 | M4-MSG-03 | TC-MSG-UNREAD, TC-MSG-UNREAD-ORDER |
| FR-11 | Blocking prevents either party from sending new messages. A user may remove only the block they created; an independent block by the other user continues to prevent sending. | US-10 | M4-SAFETY-01 | TC-BLOCK-BIDIRECTIONAL, TC-BLOCK-UNBLOCK |
| FR-12 | A user can report a player profile. | US-11 | M4-SAFETY-02 | TC-REPORT-PROFILE |
| FR-13 | A user can report an individual message. | US-12 | M4-SAFETY-02 | TC-REPORT-MESSAGE |
| FR-14 | Report submission, authorized administrator review, resolution, and restricted access are supported; reported users cannot access confidential reporter information. | US-13 | M4-SAFETY-03 | TC-REPORT-WORKFLOW, TC-REPORT-ACCESS |
| FR-15 | A reporter may have only one unresolved report per exact subject (a specific profile or specific message). Different message subjects and profile/message subjects are separate; different reporters may report the same subject. A new report may be submitted after resolution. Database uniqueness prevents concurrent duplicates; duplicate responses are neutral and privacy-preserving. Evidence retention/deletion follows the approved retention policy. | US-14 | M4-SAFETY-03 | TC-REPORT-DUPLICATE, TC-REPORT-DUPLICATE-CONCURRENT, TC-REPORT-NEUTRAL |
| FR-16 | Users can request account and public-profile deletion. | US-15 | M2-ACCOUNT-01, M5-PRIVACY-01 | TC-DELETE-REQUEST |
| FR-17 | Messaging is subject to server-enforced rate limits and abuse prevention; client-side limits alone are insufficient. | US-08, US-10 | M4-ABUSE-01 | TC-MSG-RATE-LIMIT |
| FR-18 | Core screens and journeys work responsively on mobile and desktop. | US-16 | M1.3-APP-01, M5-RESPONSIVE-01 | TC-RESPONSIVE |
| FR-19 | Users can unblock a player they blocked. Removing one user's block does not remove a separate block created by the other participant. | US-10 | M4-SAFETY-01 | TC-BLOCK-UNBLOCK |

## Non-functional requirements

| ID | Requirement / measurable acceptance | Story coverage | Planned task | Planned test |
|---|---|---|---|---|
| NFR-01 | Registration email is excluded from all public profile/discovery responses, irrespective of contact opt-in. | US-01, US-05 | M2-PRIVACY-01, M5-PRIVACY-01 | TC-EMAIL-PRIVATE |
| NFR-02 | Profile writes, conversation/message reads and writes, realtime subscriptions, report access, and privileged database functions are authorized at the server/database boundary; explicit checks and restricted execution permissions prevent frontend-only authorization. Verify allowed and denied roles. | US-03, US-07, US-08, US-11–US-14 | M2-RLS-01, M4-RLS-01, M5-PRIVACY-01 | TC-RLS-PROFILE, TC-RLS-MESSAGE, TC-RLS-REPORT, TC-DB-FUNCTION-PRIVS |
| NFR-03 | Public contact is private by default and public only after explicit opt-in; disabling opt-in removes it from subsequent public reads. | US-05 | M2-PROFILE-02 | TC-CONTACT-DEFAULT, TC-CONTACT-OPT-IN |
| NFR-04 | Only authorized administrators can access report records; neither the reporter nor the reported user can read report contents or reporter identity after submission. A reporter receives only a neutral receipt. | US-11–US-14 | M4-SAFETY-03, M5-PRIVACY-01 | TC-REPORT-ACCESS |
| NFR-05 | Require and record an explicit 18+ self-declaration without requesting or exposing date of birth. Self-declaration is not verified age assurance; any stronger method and its minimum-data/retention design require approval before implementation. | US-01 | M2-AUTH-01, M2-PRIVACY-01 | TC-AUTH-SELF-DECLARE, TC-AGE-DATA |
| NFR-06 | Use fictional development/test data only; commit no credentials or secrets and never bundle or expose a Supabase service-role credential to frontend code. | All | M1.3-CONFIG-01, M5-SECURITY-01 | TC-TEST-DATA, TC-SECRET-SCAN, TC-SERVICE-ROLE-PRIVATE |
| NFR-07 | Prefer an EU-based Supabase hosting region; confirm the selected region and residency implications before real-user release. | Cross-cutting | M1.2-ARCH-01, M5-PRIVACY-01 | TC-REGION-REVIEW |
| NFR-08 | At 360 CSS px mobile and 1280 CSS px desktop viewport widths, core screens have no horizontal overflow. | US-16 | M1.3-APP-01, M5-RESPONSIVE-01 | TC-RESPONSIVE |
| NFR-09 | Target WCAG 2.2 AA for core journeys; Lighthouse accessibility score is at least 95 and axe-core reports zero serious or critical violations. Automated checks are supplemented by keyboard/manual review. | US-16 | M1.2-UX-01, M5-A11Y-01 | TC-A11Y-AXE, TC-A11Y-LIGHTHOUSE, TC-A11Y-MANUAL |
| NFR-10 | Lighthouse performance score is at least 90 for each agreed core route and device mode. Use a production build, documented preview, 360×800 mobile and 1280×800 desktop viewports, cold cache, default documented Lighthouse throttling, pinned/recorded tool and browser versions, and three runs per route/mode; record every score and the median. | US-16 | M1.2-VALIDATION-01, M5-PERF-01 | TC-PERF-LIGHTHOUSE |
| NFR-11 | In usability evaluation, the median time to find and open a player matching an assigned city/sport/skill is under 300 seconds. Start at task instruction and stop when the matching profile opens; report participant count, individual times, completion rate, and failures. Use consenting participants aged 18+. | US-04, US-16 | M5-USABILITY-01 | TC-USABILITY-DISCOVERY |
| NFR-12 | Message rate limits and abuse prevention execute server-side in an atomic per-sender transaction-safe window; concurrent requests cannot exceed the configured limit. Numeric production thresholds and operational response must be set before real-user release; controlled tests demonstrate boundary and concurrent enforcement. | US-08 | M4-ABUSE-01, M5-SECURITY-01 | TC-MSG-RATE-LIMIT, TC-MSG-CONCURRENT-RATE |
| NFR-13 | Define data retention, deletion processing, and applicable legal/privacy obligations before real-user release. Exact periods and obligations remain pending decisions; do not imply compliance before review. | US-11–US-15 | M1.2-ARCH-01, M5-PRIVACY-01 | TC-RETENTION-REVIEW, TC-DELETE-REQUEST |
| NFR-14 | Core journeys provide explicit loading, empty, success, and error states; a failed action must not appear successful. | US-01, US-04, US-07–US-16 | M1.2-UX-01, M2-AUTH-01, M3-DISCOVERY-01, M4-MSG-01, M4-SAFETY-02 | TC-UX-STATES |
| NFR-15 | English is the initial interface language; adding localization requires a separate product-scope approval. | Cross-cutting | M1.3-APP-01 | TC-LANGUAGE |
| NFR-16 | Public profile views return only explicitly approved profile fields and opted-in contacts. They exclude auth/private columns, do not bypass intended RLS, and are tested against anonymous and authenticated roles. | US-03, US-05 | M2-PRIVACY-01, M2-RLS-01, M5-PRIVACY-01 | TC-PUBLIC-VIEW-COLUMNS, TC-EMAIL-PRIVATE, TC-CONTACT-DEFAULT |
| NFR-17 | Database constraints and authorized server-side operations enforce two distinct participants, one conversation per unordered pair, valid conversation membership for messages, unique monotonically increasing per-conversation message sequences, participant-specific monotonic read sequences, and participant-only realtime delivery. | US-07–US-10 | M4-MSG-01, M4-MSG-02, M4-RLS-01 | TC-MSG-UNIQUE, TC-MSG-TWO-PARTICIPANTS, TC-MSG-SENDER, TC-MSG-SEQUENCE, TC-MSG-UNREAD-ORDER, TC-REALTIME-UNAUTH |
| NFR-18 | Message creation cannot bypass server-enforced rate limits or bilateral block checks through direct table writes. Send, block, and unblock for the same canonical pair use a shared transaction-level serialization mechanism and recheck authorization after acquiring it. Functions use safe privileges, explicit authorization checks, controlled execution grants, and least privilege; moderator privileges cannot be self-assigned. | US-08, US-10, US-13 | M4-ABUSE-01, M4-RLS-01, M5-SECURITY-01 | TC-DIRECT-WRITE-RATE, TC-BLOCK-BIDIRECTIONAL, TC-MSG-CONCURRENT-BLOCK, TC-MSG-CONCURRENT-RATE, TC-DB-FUNCTION-PRIVS, TC-MODERATOR-NO-SELF-GRANT |
| NFR-19 | For the controlled academic demonstration, the landing page may be indexed when appropriate; player discovery/profile and authenticated routes carry `noindex, nofollow`. Security headers and SPA fallback are configured for hosting. Crawler directives are not authorization and do not replace RLS or authentication. | US-16 | M5-DEPLOY-01 | TC-SEO-NOINDEX, TC-SECURITY-HEADERS, TC-SPA-REWRITE |

## User stories and acceptance criteria

### US-01 — Register as an eligible player

**As a** new player, **I want** to confirm that I am at least 18 and verify my email, **so that** account access requires an explicit eligibility declaration and verified address.

1. Registration presents an unchecked-by-default confirmation, “I confirm that I am 18 or older”; continuing without selecting it is rejected.
2. The system records the self-declaration without requesting a date of birth. Self-declaration is not represented as verified age assurance.
3. Registration does not grant account-only access until email verification succeeds and the 18+ declaration exists.
4. No date of birth or registration email appears in public profile/discovery results.
5. Invalid, duplicate, or unverified registration states show a clear, non-sensitive outcome.
6. Registration rejects passwords shorter than 12 Unicode code points; it does not trim or normalize password text or impose additional composition rules.

### US-02 — Log in and out

**As a** verified player, **I want** to log in and log out, **so that** I can use and securely end my account session.

1. A verified account can authenticate with its registered email/password.
2. Invalid credentials do not authenticate and produce a non-sensitive error.
3. Logout ends the active session; a later protected action requires authentication.
4. Authentication errors do not reveal whether an unrelated email belongs to an account.

### US-03 — Manage my own profile

**As a** player, **I want** to create and edit my profile, **so that** discovery reflects my display name, primary city, sports, skill levels, and optional biography.

1. The profile has one non-empty display name, exactly one primary supported city, at least one supported sport, and exactly one supported skill level for each selected sport; users can edit every field.
2. The profile may include an optional short biography of at most 300 Unicode code points after NFC normalization; the UI and server enforce the same limit.
3. The owner can create/update the profile using only supported product values; a successful update is visible on the next authorized read.
4. Another authenticated user and an anonymous visitor cannot modify it; server authorization rejects both.
5. Invalid or missing required values are rejected with visible field-level validation.
6. The avatar is derived from display-name initials; profile-image upload/storage is not offered.

### US-04 — Discover using combined filters

**As a** player, **I want** to search display names and filter profiles by city, sport, and skill, **so that** I can find a compatible partner.

1. Leading/trailing Unicode White_Space is trimmed from the query; an empty result leaves results unrestricted by name.
2. Search normalizes names and queries using `NFC(CaseFold(NFC(value)))` with locale-independent Unicode default full case folding, then performs code-point substring matching; it does not strip diacritics, transliterate, or collapse internal whitespace.
3. City, sport, and skill categories combine with AND; multiple selections within one category combine with OR.
4. If sport and skill are both selected, they match the same player-sport record.
5. An unselected category does not restrict results.
6. Reset removes the name query and all selected filters and restores the unfiltered discovery view.
7. No results show an informative empty state and a reset option; no fake player is shown.
8. Every returned player matches every selected category and the specified search behavior; implementation pins a Unicode data version and client/server parity.

### US-05 — Control public contact details

**As a** player, **I want** to choose whether my phone, Instagram, or Telegram contact details are public, **so that** I control how other players reach me.

1. Phone, Instagram, and Telegram are optional; every newly added method is private by default.
2. A contact method appears in public responses only after explicit opt-in for that method.
3. Turning a method's opt-in off removes it from subsequent public responses.
4. Registration email remains private regardless of contact settings and is not a selectable public contact value.

### US-06 — See profile-update date

**As a** visitor, **I want** to see when a profile was last updated, **so that** I can judge whether its details may be current.

1. A profile with a known update date displays that date in the documented format.
2. A profile without an update date displays exactly “Not available”.
3. The displayed date changes after the relevant profile update.
4. No online/presence information or unnecessary timestamp precision is exposed.

### US-07 — Start a private conversation

**As a** verified eligible player, **I want** to start a conversation with another player, **so that** we can coordinate a game in PingPal.

1. Only a verified, authenticated user with a recorded 18+ self-declaration can initiate.
2. A user cannot initiate a conversation with themselves.
3. Initiation opens the existing private conversation for the unordered user pair or creates exactly one if none exists; repeated requests do not create duplicates.
4. The conversation has exactly two distinct participants, enforced server-side, without a separate acceptance request.
5. An unauthenticated, unverified, ineligible, or blocked actor cannot initiate/send; server authorization rejects the attempt.

### US-08 — Send and retrieve text messages

**As a** conversation participant, **I want** to exchange text messages and retrieve history, **so that** I can coordinate without switching channels.

1. A message contains text only; attachments and non-text message types are not accepted.
2. A message contains 1–2,000 Unicode code points; empty and Unicode White_Space-only content is rejected. Valid body text is stored without trimming or normalization.
3. A message belongs to an existing conversation and is sent by one of its two participants; the database/server rejects mismatched conversation/sender values.
4. The server allocates a unique, monotonically increasing sequence within the conversation atomically; history is ordered by sequence, not timestamp.
5. The message is persisted and delivered only to the conversation participants; realtime delivery does not replace history.
6. Authorized participants can retrieve history in stable sequence order after refresh/reconnection.
7. Nonparticipants cannot read, subscribe to, or send messages; server authorization denies access.
8. Direct table writes cannot bypass server-side rate limits or block enforcement; concurrent sends at/above the configured limit are rejected atomically.

### US-09 — Identify unread messages

**As a** player, **I want** an unread indicator, **so that** I can tell which conversations need attention.

1. A conversation is marked unread when it contains a message whose sequence is greater than that player's last-read sequence.
2. Viewing it monotonically advances only that user's last-read sequence and clears messages up to that position from their unread count.
3. My read action does not change the other participant's unread state.
4. Unread state is not exposed publicly.
5. History and out-of-order Realtime events are displayed by server-assigned sequence; a read acknowledgement cannot move the marker backward.

### US-10 — Block a player

**As a** player, **I want** to block another player, **so that** neither party can send new messages to the other.

1. Either participant can block; repeated block actions do not create duplicate block records.
2. After blocking, new messages are rejected in both directions by server authorization.
3. Both authorized participants retain access to existing conversation history.
4. Sending controls are disabled for both parties while either user's block applies.
5. A user can remove only their own block. If the other participant independently blocked them, messaging remains disabled.
6. Send and block/unblock operations for the same user pair serialize server-side; after a block commits, a waiting or later send is rejected. Any send that commits before the block is ordered before the block.

### US-11 — Report a profile

**As a** player, **I want** to report a profile, **so that** an authorized administrator can review a concern.

1. A signed-in player can submit a report about a profile and receive only a neutral receipt: “Your report was submitted. Thank you for helping keep PingPal safe.”
2. The report enters restricted review access for authorized administrators.
3. The reported user cannot read report content or reporter identity.
4. The report supports a recorded review and resolution without promising an unapproved response time or outcome.

### US-12 — Report an individual message

**As a** player, **I want** to report a specific message, **so that** an administrator can review the relevant content.

1. The submission identifies the selected message as its subject and confirms receipt only with the approved neutral wording.
2. Only authorized administrators can read report details; reported users cannot see confidential reporter data.
3. The report workflow records review and resolution.

### US-13 — Review reports with restricted access

**As an** authorized administrator, **I want** to review and resolve submitted reports, **so that** safety concerns are handled through a controlled process.

1. Report submission creates a restricted case accessible only to authorized administrators.
2. An authorized administrator can review relevant report context and record resolution.
3. Unauthorized users, including the reported user, cannot read report records or reporter details.
4. Access is limited to the approved administrator role and audited according to the policy selected before real-user release.

### US-14 — Avoid duplicate report cases

**As an** authorized administrator, **I want** duplicate report submissions to be safely deduplicated, **so that** one reporter cannot create multiple unresolved reports for the same subject.

1. A report subject is one specific profile or one specific message. One reporter cannot have multiple unresolved reports for the same exact subject.
2. Different messages, including messages by the same player, and that player's profile are separate subjects and may each be reported.
3. Different reporters may report the same subject.
4. After a report is resolved, the same reporter may submit a new report about that subject.
5. Concurrent duplicate submissions produce at most one unresolved record through database uniqueness; duplicate and new submissions receive the same neutral receipt, without exposing case state or other reporters.
6. Evidence preservation/deletion follows the retention policy approved before real-user release; no retention period is implied here.

### US-15 — Request account and public-profile deletion

**As a** player, **I want** to request deletion of my account and public profile, **so that** I can ask for my personal information to be removed.

1. An authenticated user can submit a deletion request and receive a clear receipt.
2. The request is processed under an approved deletion/retention policy before real-user release.
3. Public profile removal and treatment of messages/reports are documented; no retention or deletion promise is made before policy approval.

### US-16 — Use PingPal across devices and access needs

**As a** player, **I want** core flows to work on a phone or desktop and with keyboard/assistive technology, **so that** I can discover and contact a partner accessibly.

1. Core screens show no horizontal overflow at 360 CSS px and 1280 CSS px.
2. Keyboard users can reach and operate interactive controls and see focus.
3. Core journey controls/status/errors have meaningful labels and announcements.
4. Lighthouse accessibility reaches 95+, with zero serious/critical axe-core violations, before release approval.
5. Lighthouse performance reaches 90+ using the documented production-build conditions for each core route/device mode.
6. In usability evaluation, median task time to find and open a matching profile is under 300 seconds; participant count, individual times, completion rate, and failures are reported.

## Requirements-to-stories-to-tasks-to-tests traceability

The test cases below are planned only. A mapping is considered covered when a future implementation task and at least one test case are both identified.

| Requirement(s) | Story | Planned task(s) | Planned test case(s) |
|---|---|---|---|
| FR-01, NFR-01, NFR-05 | US-01 | M2-AUTH-01, M2-PRIVACY-01 | TC-AUTH-SELF-DECLARE, TC-AUTH-VERIFY, TC-AGE-DATA, TC-EMAIL-PRIVATE, TC-PASSWORD-LENGTH |
| FR-02 | US-02 | M2-AUTH-02 | TC-AUTH-LOGIN, TC-AUTH-LOGOUT |
| FR-03, NFR-02, NFR-16 | US-03 | M2-PROFILE-01, M2-RLS-01, M2-PRIVACY-01 | TC-PROFILE-OWNER, TC-PROFILE-FIELDS, TC-PROFILE-BIO-UNICODE, TC-AVATAR-INITIALS, TC-RLS-PROFILE, TC-PUBLIC-VIEW-COLUMNS |
| FR-04, NFR-11, NFR-14 | US-04 | M3-DISCOVERY-01, M5-USABILITY-01 | TC-DISC-NAME, TC-DISC-UNICODE, TC-DISC-AND, TC-DISC-OR, TC-DISC-SAME-RECORD, TC-DISC-UNSELECTED, TC-DISC-RESET, TC-DISC-EMPTY, TC-USABILITY-DISCOVERY |
| FR-05, NFR-01, NFR-03 | US-05 | M2-PROFILE-02, M2-PRIVACY-01 | TC-CONTACT-DEFAULT, TC-CONTACT-OPT-IN, TC-EMAIL-PRIVATE |
| FR-06 | US-06 | M3-DISCOVERY-02 | TC-PROFILE-DATE, TC-PROFILE-DATE-FALLBACK |
| FR-07, FR-08, NFR-02, NFR-17 | US-07, US-08 | M4-MSG-01, M4-MSG-02, M4-RLS-01 | TC-MSG-INIT-AUTH, TC-MSG-INIT-UNVERIFIED, TC-MSG-SELF, TC-MSG-UNIQUE, TC-MSG-TWO-PARTICIPANTS, TC-RLS-MESSAGE |
| FR-08, FR-09, FR-17, NFR-02, NFR-12, NFR-14, NFR-17, NFR-18 | US-08 | M4-MSG-02, M4-ABUSE-01, M4-RLS-01 | TC-MSG-TEXT-ONLY, TC-MSG-LIMIT, TC-MSG-SEQUENCE, TC-MSG-CONCURRENT-BLOCK, TC-MSG-CONCURRENT-RATE, TC-MSG-REALTIME, TC-MSG-SENDER, TC-MSG-HISTORY-AUTH, TC-MSG-RATE-LIMIT, TC-REALTIME-UNAUTH, TC-DIRECT-WRITE-RATE |
| FR-10 | US-09 | M4-MSG-03 | TC-MSG-UNREAD, TC-MSG-UNREAD-ORDER |
| FR-09, FR-11, FR-19, NFR-18 | US-10 | M4-SAFETY-01, M4-RLS-01 | TC-BLOCK-BIDIRECTIONAL, TC-BLOCK-HISTORY, TC-BLOCK-UNBLOCK, TC-MSG-CONCURRENT-BLOCK |
| FR-12, FR-14, NFR-04 | US-11, US-13 | M4-SAFETY-02, M4-SAFETY-03 | TC-REPORT-PROFILE, TC-REPORT-WORKFLOW, TC-REPORT-ACCESS |
| FR-13, FR-14, NFR-04 | US-12, US-13 | M4-SAFETY-02, M4-SAFETY-03 | TC-REPORT-MESSAGE, TC-REPORT-WORKFLOW, TC-REPORT-ACCESS |
| FR-14, NFR-02, NFR-04, NFR-13 | US-13 | M4-SAFETY-03, M5-PRIVACY-01 | TC-REPORT-WORKFLOW, TC-REPORT-ACCESS, TC-RETENTION-REVIEW |
| FR-15, NFR-04 | US-14 | M4-SAFETY-03 | TC-REPORT-DUPLICATE, TC-REPORT-DUPLICATE-CONCURRENT, TC-REPORT-NEUTRAL |
| FR-16, NFR-13 | US-15 | M2-ACCOUNT-01, M5-PRIVACY-01 | TC-DELETE-REQUEST, TC-RETENTION-REVIEW |
| FR-18, NFR-08–NFR-10, NFR-14 | US-16 | M1.2-UX-01, M1.3-APP-01, M5-RESPONSIVE-01, M5-A11Y-01, M5-PERF-01 | TC-RESPONSIVE, TC-A11Y-AXE, TC-A11Y-LIGHTHOUSE, TC-A11Y-MANUAL, TC-PERF-LIGHTHOUSE, TC-UX-STATES |
| NFR-06 | All stories (cross-cutting) | M1.3-CONFIG-01, M5-SECURITY-01 | TC-TEST-DATA, TC-SECRET-SCAN |
| NFR-07 | Cross-cutting | M1.2-ARCH-01, M5-PRIVACY-01 | TC-REGION-REVIEW |
| NFR-16 | US-03, US-05 | M1.2-ARCH-01, M2-PRIVACY-01 | TC-PUBLIC-VIEW-COLUMNS, TC-EMAIL-PRIVATE, TC-CONTACT-DEFAULT |
| NFR-17 | US-07–US-10 | M1.2-ARCH-01, M4-MSG-01, M4-MSG-02, M4-RLS-01 | TC-MSG-UNIQUE, TC-MSG-TWO-PARTICIPANTS, TC-MSG-SENDER, TC-REALTIME-UNAUTH |
| NFR-18 | US-08, US-10, US-13 | M1.2-ARCH-01, M4-ABUSE-01, M4-RLS-01, M5-SECURITY-01 | TC-DIRECT-WRITE-RATE, TC-BLOCK-BIDIRECTIONAL, TC-DB-FUNCTION-PRIVS, TC-MODERATOR-NO-SELF-GRANT |
| NFR-19 | US-16 | M5-DEPLOY-01 | TC-SEO-NOINDEX, TC-SECURITY-HEADERS, TC-SPA-REWRITE |
| NFR-13 | US-11–US-15 | M1.2-ARCH-01, M5-PRIVACY-01 | TC-RETENTION-REVIEW, TC-DELETE-REQUEST |
| NFR-15 | Cross-cutting | M1.3-APP-01 | TC-LANGUAGE |

## Planned test-case catalogue

| ID | Verification intent |
|---|---|
| TC-AUTH-SELF-DECLARE | The registration form defaults the 18+ confirmation to unchecked and refuses submission unless explicitly selected; no date of birth is collected. This proves self-attestation flow, not actual age. |
| TC-AUTH-VERIFY | Account-only features are inaccessible until email verification completes. |
| TC-AUTH-LOGIN / TC-AUTH-LOGOUT | Valid/invalid login and session termination behave as specified. |
| TC-PASSWORD-LENGTH | Registration rejects fewer than 12 Unicode code points and accepts 12; count Unicode scalar values consistently, including supplementary-plane characters. Do not trim or normalize password text. |
| TC-AGE-DATA | Age assurance does not expose age/DOB publicly and follows the approved minimum-data policy. |
| TC-EMAIL-PRIVATE | Public profile/discovery API responses never include registration email. |
| TC-PROFILE-OWNER | Owner can update; anonymous and other-user writes are denied server-side. |
| TC-PROFILE-FIELDS | Reject blank display name, missing/unsupported primary city, zero sports, or a selected sport without exactly one supported skill; accept optional biography within the approved maximum. |
| TC-PROFILE-BIO-UNICODE | Count biography length as Unicode code points after NFC normalization on client and server; accept 300 and reject 301, including combining sequences and supplementary-plane characters. |
| TC-AVATAR-INITIALS | Verify the avatar is text derived from the display name and no image upload/storage path exists; select and test the exact tokenization and Unicode grapheme convention before implementation. |
| TC-DISC-NAME | Trim leading/trailing Unicode White_Space; an empty result imposes no name restriction; test case-insensitive partial matching. |
| TC-DISC-UNICODE | Verify NFC-equivalent strings match, Unicode default full case-fold behavior is locale-independent, diacritics are not removed, internal whitespace is not collapsed, and the pinned Unicode version behaves identically client/server. |
| TC-DISC-AND / TC-DISC-OR | Filter conjunction across categories and disjunction within categories return exact expected fictional fixtures. |
| TC-DISC-SAME-RECORD | A sport from one player-sport record cannot combine with a skill value from another record to create a false match. |
| TC-DISC-UNSELECTED | An unselected category does not constrain the result set. |
| TC-DISC-RESET | Reset clears all filters and restores unfiltered discovery. |
| TC-DISC-EMPTY | No match displays informative empty content and a working reset option. |
| TC-CONTACT-DEFAULT / TC-CONTACT-OPT-IN | Contact is hidden by default, visible only after opt-in, and removed after opt-out. |
| TC-PROFILE-DATE / TC-PROFILE-DATE-FALLBACK | Date updates after profile edit; missing value displays “Not available”. |
| TC-MSG-INIT-AUTH / TC-MSG-INIT-UNVERIFIED | Only verified authenticated users with a recorded 18+ self-declaration can initiate a one-to-one conversation, without acceptance flow. |
| TC-MSG-SELF | Attempt to start a conversation with the current user is rejected server-side. |
| TC-MSG-UNIQUE / TC-MSG-TWO-PARTICIPANTS | Concurrent/repeated initiation for a user pair returns one conversation; self-pairs and a third participant are rejected by database/server constraints. |
| TC-MSG-TEXT-ONLY / TC-MSG-REALTIME | Text-only messages persist and update only authorized participants in realtime. |
| TC-MSG-LIMIT | Reject empty and Unicode White_Space-only bodies; accept exactly 2,000 Unicode code points and reject 2,001; preserve accepted body text without trimming/normalization. |
| TC-MSG-SEQUENCE | Concurrent messages receive unique increasing sequence values per conversation; stable history order is by sequence regardless of equal timestamps. |
| TC-MSG-SENDER | A message with a sender who is not one of the conversation's two participants is rejected by the database/server boundary. |
| TC-REALTIME-UNAUTH | Anonymous and nonparticipant clients cannot subscribe to or receive message events for a conversation. |
| TC-MSG-HISTORY-AUTH | Participants can retrieve history; a nonparticipant cannot read or subscribe. |
| TC-MSG-UNREAD | Each user's read action independently updates their unread indicator using message sequence, not timestamps. |
| TC-MSG-UNREAD-ORDER | Test equal timestamps, concurrent messages, out-of-order Realtime delivery, older acknowledgement after newer acknowledgement, and rejection of unauthorized read-state modification. Sort by sequence; only advance read state over the highest contiguous visible sequence. |
| TC-BLOCK-BIDIRECTIONAL / TC-BLOCK-HISTORY | Blocking prevents both parties sending while both authorized participants retain history. |
| TC-MSG-CONCURRENT-BLOCK | Race send against block/unblock for the same canonical pair: if send serializes first it may commit before the block; if block commits first, the waiting send rechecks and is rejected. No send succeeds after the block transaction commits. History remains readable. |
| TC-BLOCK-UNBLOCK | Removing A's block leaves B's independent block effective; messaging remains disabled until no directional block exists. |
| TC-REPORT-PROFILE / TC-REPORT-MESSAGE | Profile and individual-message report submission create the correct restricted subject. |
| TC-REPORT-WORKFLOW | Authorized administrator can review and resolve; state is recorded. |
| TC-REPORT-ACCESS | Administrator-only report-record access; reporter and reported user receive no report contents/reporter identity, and other unauthorized roles are denied. |
| TC-REPORT-DUPLICATE | Same reporter + exact profile/message subject permits one unresolved case; different messages/profile are separate, different reporters remain separate, and a resolved subject may be reported again. |
| TC-REPORT-DUPLICATE-CONCURRENT | Submit same reporter/subject concurrently; partial unique index permits one unresolved row and duplicate conflict returns the same neutral response. Test profile and message subject indexes independently and resubmission after resolution. |
| TC-REPORT-NEUTRAL | New and duplicate report submissions show only the same neutral receipt; response reveals no other reporter, report contents, or case status. |
| TC-DELETE-REQUEST | Authenticated deletion request is recorded and handled according to the approved policy. |
| TC-MSG-RATE-LIMIT | Server rejects message attempts over a controlled configured threshold and records no success-shaped response. |
| TC-MSG-CONCURRENT-RATE | With a test-only configured threshold, run parallel sends by one sender at and above the limit, including distinct conversations; accepted count never exceeds the limit, rejected sends create no message, direct writes fail, and rollback of a failed message insert also rolls back its reserved counter/sequence. |
| TC-RLS-PROFILE / TC-RLS-MESSAGE / TC-RLS-REPORT | Positive and negative database/RLS access paths cover owner, participant, nonparticipant, administrator, reported user, and anonymous roles. |
| TC-PUBLIC-VIEW-COLUMNS | Anonymous and authenticated public profile queries return only the explicitly approved public fields and opted-in contacts; private/auth columns are absent and view behavior preserves intended RLS. |
| TC-DB-FUNCTION-PRIVS | Inspect function ownership, search path, security mode, execute grants, and explicit caller authorization; untrusted roles cannot invoke privileged paths or self-assign moderator access. |
| TC-DIRECT-WRITE-RATE | Attempt direct message table insert and alternate RPC paths to verify no write can bypass the configured server-side rate limit or bilateral block check. |
| TC-MODERATOR-NO-SELF-GRANT | Ordinary users cannot create/change moderator roles; only the approved privileged operator path can grant them. |
| TC-RESPONSIVE | At 360×800 and 1280×800, core screens have no horizontal overflow. |
| TC-A11Y-AXE / TC-A11Y-LIGHTHOUSE / TC-A11Y-MANUAL | Verify axe zero serious/critical, Lighthouse accessibility ≥95, keyboard and manual checks; record versions and states. |
| TC-PERF-LIGHTHOUSE | On a production build, run three cold-cache Lighthouse checks per core route/device mode; record settings and median, target ≥90. |
| TC-USABILITY-DISCOVERY | With consenting adults and the fixed matching task, record individual timing, median, completion rate, and failures; target median <300 seconds. |
| TC-TEST-DATA / TC-SECRET-SCAN | Verify fictional fixtures and scan for committed/exposed secrets. |
| TC-REGION-REVIEW / TC-RETENTION-REVIEW | Record approved EU region, data-residency review, retention, deletion, and applicable legal/privacy review before release. |
| TC-SEO-NOINDEX | Verify on the deployed host that discovery/profile and authenticated routes return the approved noindex directive while the landing page is indexable only when approved; do not treat this as access control. |
| TC-SECURITY-HEADERS | Verify deployed response headers and ensure the production browser still loads the app and connects only to approved Supabase origins. A local JSON syntax check is not deployment evidence. |
| TC-SPA-REWRITE | Directly load and refresh approved SPA routes on the deployed host; verify the fallback returns the app without bypassing server/database authorization. |
| TC-UX-STATES | Exercise loading, empty, success, and error states; failures are not represented as success. |
| TC-LANGUAGE | Verify English is the initial interface language and added localization is not introduced without approval. |

## Pending decisions and release gates

Registration continues to require email verification and an explicit 18+ self-declaration; the latter is not age verification. Stronger age assurance remains deferred. The approved 20-per-rolling-60-second message limit and existing authorization controls remain in force. On 2026-12-03, the two ACL corrective migrations were applied to the verified Stockholm project after explicit approval and confirmed in remote migration history; focused remote authorization probes passed. The full local database suite passes 184 assertions. Broader hosted authorization/Realtime coverage and penetration testing are deferred, not passed. The existing project is reused for a controlled fictional-data demonstration; aggregate checks found one verified Auth account and one profile, without exposing identity fields. Vercel project `pingpal` is deployed at `https://pingpal-nine.vercel.app`; its production SPA routes and response headers were checked. The Vercel Auth redirect is allow-listed and email confirmation remains enabled, but authenticated sign-in was not independently verified. SMTP, additional Lighthouse/bundle work, consent-based usability studies, comprehensive policy/legal review, and unrestricted production readiness are deferred.
