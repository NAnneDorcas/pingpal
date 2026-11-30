# Requirements and traceability

The canonical product definition is [PRODUCT.md](./PRODUCT.md). This document translates it into verifiable requirements; product changes must be reconciled with that source before implementation.

## Status and conventions

All requirements, tasks, and test cases below are planned specifications. No product behavior is claimed implemented and no listed test is claimed executed.

- Functional IDs: `FR-xx`; non-functional IDs: `NFR-xx`.
- User stories: `US-xx`.
- Task IDs are proposed roadmap implementation tasks, not authorization to begin them.
- `TC-*` identifiers reserve test coverage for a future test plan.
- `M1.1-DOC` covers documentation and governance only, not application behavior.

## Functional requirements

| ID | Requirement | Story | Planned task | Planned test case |
|---|---|---|---|---|
| FR-01 | Registration is limited to people aged 18 or older under an age-assurance method approved before implementation. Account-only access is enabled only after successful email verification. | US-01 | M2-AUTH-01 | TC-AUTH-AGE, TC-AUTH-VERIFY |
| FR-02 | Verified users can log in and log out. | US-02 | M2-AUTH-02 | TC-AUTH-LOGIN, TC-AUTH-LOGOUT |
| FR-03 | A user can create/edit their own profile; another user cannot change it. | US-03 | M2-PROFILE-01 | TC-PROFILE-OWNER |
| FR-04 | Discovery supports city, sport, and skill filters: AND across categories, OR among selected values inside a category, and sport/skill must match the same player-sport record. Unselected categories do not restrict results. Reset restores unfiltered results. No matches show an informative empty state with a reset option. | US-04 | M3-DISCOVERY-01 | TC-DISC-AND, TC-DISC-OR, TC-DISC-SAME-RECORD, TC-DISC-UNSELECTED, TC-DISC-RESET, TC-DISC-EMPTY |
| FR-05 | Public contact information is hidden by default and appears only after explicit opt-in; registration email is never public. | US-05 | M2-PROFILE-02, M2-PRIVACY-01 | TC-CONTACT-DEFAULT, TC-CONTACT-OPT-IN, TC-EMAIL-PRIVATE |
| FR-06 | Profiles show the last profile-update date; if unavailable, the exact text “Not available” is shown. | US-06 | M3-DISCOVERY-02 | TC-PROFILE-DATE, TC-PROFILE-DATE-FALLBACK |
| FR-07 | Only verified, authenticated users may initiate private one-to-one conversations. The MVP has no separate message-acceptance request. | US-07 | M4-MSG-01 | TC-MSG-INIT-AUTH, TC-MSG-INIT-UNVERIFIED |
| FR-08 | Conversations are private, one-to-one, and text-only; participants can exchange persisted messages with realtime updates. | US-08 | M4-MSG-02 | TC-MSG-TEXT-ONLY, TC-MSG-REALTIME |
| FR-09 | Only authorized conversation participants can access history. History remains accessible to those participants after a block, but sending is disabled in both directions. | US-08, US-10 | M4-MSG-02, M4-SAFETY-01 | TC-MSG-HISTORY-AUTH, TC-BLOCK-HISTORY |
| FR-10 | Each participant can see unread message indicators and clear their own unread state by viewing the conversation. | US-09 | M4-MSG-03 | TC-MSG-UNREAD |
| FR-11 | Blocking prevents either party from sending new messages to the other. | US-10 | M4-SAFETY-01 | TC-BLOCK-BIDIRECTIONAL |
| FR-12 | A user can report a player profile. | US-11 | M4-SAFETY-02 | TC-REPORT-PROFILE |
| FR-13 | A user can report an individual message. | US-12 | M4-SAFETY-02 | TC-REPORT-MESSAGE |
| FR-14 | Report submission, authorized administrator review, resolution, and restricted access are supported; reported users cannot access confidential reporter information. | US-13 | M4-SAFETY-03 | TC-REPORT-WORKFLOW, TC-REPORT-ACCESS |
| FR-15 | Duplicate reports from the same reporter about the same subject while an equivalent report is open/in review are linked to that case; independent reports from different reporters remain separate. | US-14 | M4-SAFETY-03 | TC-REPORT-DUPLICATE |
| FR-16 | Users can request account and public-profile deletion. | US-15 | M2-ACCOUNT-01, M5-PRIVACY-01 | TC-DELETE-REQUEST |
| FR-17 | Messaging is subject to server-enforced rate limits and abuse prevention; client-side limits alone are insufficient. | US-08, US-10 | M4-ABUSE-01 | TC-MSG-RATE-LIMIT |
| FR-18 | Core screens and journeys work responsively on mobile and desktop. | US-16 | M1.3-APP-01, M5-RESPONSIVE-01 | TC-RESPONSIVE |

## Non-functional requirements

| ID | Requirement / measurable acceptance | Story coverage | Planned task | Planned test |
|---|---|---|---|---|
| NFR-01 | Registration email is excluded from all public profile/discovery responses, irrespective of contact opt-in. | US-01, US-05 | M2-PRIVACY-01, M5-PRIVACY-01 | TC-EMAIL-PRIVATE |
| NFR-02 | Profile writes, conversation/message reads and writes, realtime subscriptions, and report access are authorized at the server/database boundary; verify allowed and denied roles. | US-03, US-07, US-08, US-11–US-14 | M2-RLS-01, M4-RLS-01, M5-PRIVACY-01 | TC-RLS-PROFILE, TC-RLS-MESSAGE, TC-RLS-REPORT |
| NFR-03 | Public contact is private by default and public only after explicit opt-in; disabling opt-in removes it from subsequent public reads. | US-05 | M2-PROFILE-02 | TC-CONTACT-DEFAULT, TC-CONTACT-OPT-IN |
| NFR-04 | Only authorized administrators can access report records; neither the reporter nor the reported user can read report contents or reporter identity after submission. A reporter receives only a neutral receipt. | US-11–US-14 | M4-SAFETY-03, M5-PRIVACY-01 | TC-REPORT-ACCESS |
| NFR-05 | Enforce the 18+ rule without exposing age/DOB publicly. The age-assurance method and minimum-data/retention design must be approved before implementation. | US-01 | M2-AUTH-01, M2-PRIVACY-01 | TC-AUTH-AGE, TC-AGE-DATA |
| NFR-06 | Use fictional development/test data only; commit no credentials or secrets and bundle no Supabase service-role credential in browser code. | All | M1.3-CONFIG-01, M5-SECURITY-01 | TC-TEST-DATA, TC-SECRET-SCAN |
| NFR-07 | Prefer an EU-based Supabase hosting region; confirm the selected region and residency implications before real-user release. | Cross-cutting | M1.2-ARCH-01, M5-PRIVACY-01 | TC-REGION-REVIEW |
| NFR-08 | At 360 CSS px mobile and 1280 CSS px desktop viewport widths, core screens have no horizontal overflow. | US-16 | M1.3-APP-01, M5-RESPONSIVE-01 | TC-RESPONSIVE |
| NFR-09 | Target WCAG 2.2 AA for core journeys; Lighthouse accessibility score is at least 95 and axe-core reports zero serious or critical violations. Automated checks are supplemented by keyboard/manual review. | US-16 | M1.2-UX-01, M5-A11Y-01 | TC-A11Y-AXE, TC-A11Y-LIGHTHOUSE, TC-A11Y-MANUAL |
| NFR-10 | Lighthouse performance score is at least 90 for each agreed core route and device mode. Use a production build, documented preview, 360×800 mobile and 1280×800 desktop viewports, cold cache, default documented Lighthouse throttling, pinned/recorded tool and browser versions, and three runs per route/mode; record every score and the median. | US-16 | M1.2-VALIDATION-01, M5-PERF-01 | TC-PERF-LIGHTHOUSE |
| NFR-11 | In usability evaluation, the median time to find and open a player matching an assigned city/sport/skill is under 300 seconds. Start at task instruction and stop when the matching profile opens; report participant count, individual times, completion rate, and failures. Use consenting participants aged 18+. | US-04, US-16 | M5-USABILITY-01 | TC-USABILITY-DISCOVERY |
| NFR-12 | Message rate limits and abuse prevention execute server-side. Numeric production thresholds and operational response must be set before real-user release; a controlled test must demonstrate that a configured limit is enforced. | US-08 | M4-ABUSE-01, M5-SECURITY-01 | TC-MSG-RATE-LIMIT |
| NFR-13 | Define data retention, deletion processing, and applicable legal/privacy obligations before real-user release. Exact periods and obligations remain pending decisions; do not imply compliance before review. | US-11–US-15 | M1.2-ARCH-01, M5-PRIVACY-01 | TC-RETENTION-REVIEW, TC-DELETE-REQUEST |
| NFR-14 | Core journeys provide explicit loading, empty, success, and error states; a failed action must not appear successful. | US-01, US-04, US-07–US-16 | M1.2-UX-01, M2-AUTH-01, M3-DISCOVERY-01, M4-MSG-01, M4-SAFETY-02 | TC-UX-STATES |
| NFR-15 | English is the initial interface language; adding localization requires a separate product-scope approval. | Cross-cutting | M1.3-APP-01 | TC-LANGUAGE |

## User stories and acceptance criteria

### US-01 — Register as an eligible player

**As a** new player, **I want** to register only if I am at least 18 and verify my email, **so that** account access is limited to eligible users with verified addresses.

1. Registration rejects an applicant below 18 under the age-assurance method approved before implementation.
2. Registration does not grant account-only access until email verification succeeds.
3. Age/DOB is not exposed in public profiles; the age-data method and retention are approved before implementation.
4. Registration email never appears in public profile/discovery results.
5. Invalid, duplicate, or unverified registration states show a clear, non-sensitive outcome.

### US-02 — Log in and out

**As a** verified player, **I want** to log in and log out, **so that** I can use and securely end my account session.

1. A verified account can authenticate with its registered email/password.
2. Invalid credentials do not authenticate and produce a non-sensitive error.
3. Logout ends the active session; a later protected action requires authentication.
4. Authentication errors do not reveal whether an unrelated email belongs to an account.

### US-03 — Manage my own profile

**As a** player, **I want** to create and edit my profile, **so that** discovery reflects my current city, sports, and skill levels.

1. The owner can create/update their profile using only supported product values.
2. A successful owner update is visible on the next authorized read.
3. Another authenticated user and an anonymous visitor cannot modify it; server authorization rejects both.
4. Invalid values are rejected with visible validation feedback.

### US-04 — Discover using combined filters

**As a** player, **I want** to filter profiles by city, sport, and skill, **so that** I can find a compatible partner.

1. City, sport, and skill categories combine with AND; multiple selections within one category combine with OR.
2. If sport and skill are both selected, they match the same player-sport record.
3. An unselected category does not restrict results.
4. Reset removes all selected filters and restores the unfiltered discovery view.
5. No results show an informative empty state and a reset option; no fake player is shown.
6. Every returned player matches every selected category.

### US-05 — Control public contact details

**As a** player, **I want** to choose whether my contact details are public, **so that** I control how other players reach me.

1. Public-contact opt-in is off for a new profile.
2. Contact appears in public responses only after explicit opt-in.
3. Turning opt-in off removes contact data from subsequent public responses.
4. Registration email remains private regardless of contact settings.

### US-06 — See profile-update date

**As a** visitor, **I want** to see when a profile was last updated, **so that** I can judge whether its details may be current.

1. A profile with a known update date displays that date in the documented format.
2. A profile without an update date displays exactly “Not available”.
3. The displayed date changes after the relevant profile update.
4. No online/presence information or unnecessary timestamp precision is exposed.

### US-07 — Start a private conversation

**As a** verified player, **I want** to start a conversation with another eligible player, **so that** we can coordinate a game in PingPal.

1. Only a verified, authenticated user can initiate.
2. Initiation creates a private one-to-one conversation without a separate acceptance request.
3. An unauthenticated or unverified actor cannot initiate; server authorization rejects the attempt.
4. Either party being blocked prevents new conversation messaging.

### US-08 — Send and retrieve text messages

**As a** conversation participant, **I want** to exchange text messages and retrieve history, **so that** I can coordinate without switching channels.

1. A message contains text only; attachments and non-text message types are not accepted.
2. The message is persisted and delivered to the conversation participants; realtime delivery does not replace history.
3. Authorized participants can retrieve history in stable chronological order after refresh/reconnection.
4. Nonparticipants cannot read, subscribe to, or send messages; server authorization denies access.
5. Server-side rate limits/abuse controls apply; repeated sends exceeding a configured test limit are rejected.

### US-09 — Identify unread messages

**As a** player, **I want** an unread indicator, **so that** I can tell which conversations need attention.

1. A conversation is marked unread when it contains a message newer than that player's last-read position.
2. Viewing it advances only that user's read position and clears their unread indicator.
3. My read action does not change the other participant's unread state.
4. Unread state is not exposed publicly.

### US-10 — Block a player

**As a** player, **I want** to block another player, **so that** neither party can send new messages to the other.

1. Either participant can block; repeated block actions do not create duplicate block records.
2. After blocking, new messages are rejected in both directions by server authorization.
3. Both authorized participants retain access to existing conversation history.
4. Sending controls are disabled for both parties while the block applies.

### US-11 — Report a profile

**As a** player, **I want** to report a profile, **so that** an authorized administrator can review a concern.

1. A signed-in player can submit a report about a profile and receive a neutral receipt.
2. The report enters restricted review access for authorized administrators.
3. The reported user cannot read report content or reporter identity.
4. The report supports a recorded review and resolution without promising an unapproved response time or outcome.

### US-12 — Report an individual message

**As a** player, **I want** to report a specific message, **so that** an administrator can review the relevant content.

1. The submission identifies the selected message as its subject and confirms receipt neutrally.
2. Only authorized administrators can read report details; reported users cannot see confidential reporter data.
3. The report workflow records review and resolution.

### US-13 — Review reports with restricted access

**As an** authorized administrator, **I want** to review and resolve submitted reports, **so that** safety concerns are handled through a controlled process.

1. Report submission creates a restricted case accessible only to authorized administrators.
2. An authorized administrator can review relevant report context and record resolution.
3. Unauthorized users, including the reported user, cannot read report records or reporter details.
4. Access is limited to the approved administrator role and audited according to the policy selected before real-user release.

### US-14 — Avoid duplicate report cases

**As an** authorized administrator, **I want** equivalent repeated reports from one reporter to be linked, **so that** duplicate submissions do not create duplicate open cases.

1. Same reporter + same report subject/object + existing open/in-review equivalent report links to that case.
2. The reporter receives a neutral confirmation that does not reveal other reporters or confidential case state.
3. Reports from different reporters remain distinct.
4. Different message objects remain separately reportable.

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
| FR-01, NFR-01, NFR-05 | US-01 | M2-AUTH-01, M2-PRIVACY-01 | TC-AUTH-AGE, TC-AUTH-VERIFY, TC-AGE-DATA, TC-EMAIL-PRIVATE |
| FR-02 | US-02 | M2-AUTH-02 | TC-AUTH-LOGIN, TC-AUTH-LOGOUT |
| FR-03, NFR-02 | US-03 | M2-PROFILE-01, M2-RLS-01 | TC-PROFILE-OWNER, TC-RLS-PROFILE |
| FR-04, NFR-11, NFR-14 | US-04 | M3-DISCOVERY-01, M5-USABILITY-01 | TC-DISC-AND, TC-DISC-OR, TC-DISC-SAME-RECORD, TC-DISC-UNSELECTED, TC-DISC-RESET, TC-DISC-EMPTY, TC-USABILITY-DISCOVERY |
| FR-05, NFR-01, NFR-03 | US-05 | M2-PROFILE-02, M2-PRIVACY-01 | TC-CONTACT-DEFAULT, TC-CONTACT-OPT-IN, TC-EMAIL-PRIVATE |
| FR-06 | US-06 | M3-DISCOVERY-02 | TC-PROFILE-DATE, TC-PROFILE-DATE-FALLBACK |
| FR-07, NFR-02 | US-07 | M4-MSG-01, M4-RLS-01 | TC-MSG-INIT-AUTH, TC-MSG-INIT-UNVERIFIED, TC-RLS-MESSAGE |
| FR-08, FR-09, FR-17, NFR-02, NFR-12, NFR-14 | US-08 | M4-MSG-02, M4-ABUSE-01, M4-RLS-01 | TC-MSG-TEXT-ONLY, TC-MSG-REALTIME, TC-MSG-HISTORY-AUTH, TC-MSG-RATE-LIMIT |
| FR-10 | US-09 | M4-MSG-03 | TC-MSG-UNREAD |
| FR-09, FR-11 | US-10 | M4-SAFETY-01, M4-RLS-01 | TC-BLOCK-BIDIRECTIONAL, TC-BLOCK-HISTORY |
| FR-12, FR-14, NFR-04 | US-11, US-13 | M4-SAFETY-02, M4-SAFETY-03 | TC-REPORT-PROFILE, TC-REPORT-WORKFLOW, TC-REPORT-ACCESS |
| FR-13, FR-14, NFR-04 | US-12, US-13 | M4-SAFETY-02, M4-SAFETY-03 | TC-REPORT-MESSAGE, TC-REPORT-WORKFLOW, TC-REPORT-ACCESS |
| FR-14, NFR-02, NFR-04, NFR-13 | US-13 | M4-SAFETY-03, M5-PRIVACY-01 | TC-REPORT-WORKFLOW, TC-REPORT-ACCESS, TC-RETENTION-REVIEW |
| FR-15 | US-14 | M4-SAFETY-03 | TC-REPORT-DUPLICATE |
| FR-16, NFR-13 | US-15 | M2-ACCOUNT-01, M5-PRIVACY-01 | TC-DELETE-REQUEST, TC-RETENTION-REVIEW |
| FR-18, NFR-08–NFR-10, NFR-14 | US-16 | M1.2-UX-01, M1.3-APP-01, M5-RESPONSIVE-01, M5-A11Y-01, M5-PERF-01 | TC-RESPONSIVE, TC-A11Y-AXE, TC-A11Y-LIGHTHOUSE, TC-A11Y-MANUAL, TC-PERF-LIGHTHOUSE, TC-UX-STATES |
| NFR-06 | All stories (cross-cutting) | M1.3-CONFIG-01, M5-SECURITY-01 | TC-TEST-DATA, TC-SECRET-SCAN |
| NFR-07 | Cross-cutting | M1.2-ARCH-01, M5-PRIVACY-01 | TC-REGION-REVIEW |
| NFR-13 | US-11–US-15 | M1.2-ARCH-01, M5-PRIVACY-01 | TC-RETENTION-REVIEW, TC-DELETE-REQUEST |
| NFR-15 | Cross-cutting | M1.3-APP-01 | TC-LANGUAGE |

## Planned test-case catalogue

| ID | Verification intent |
|---|---|
| TC-AUTH-AGE | Under-18 registration is rejected by the approved age-assurance mechanism; eligible applicant can proceed. |
| TC-AUTH-VERIFY | Account-only features are inaccessible until email verification completes. |
| TC-AUTH-LOGIN / TC-AUTH-LOGOUT | Valid/invalid login and session termination behave as specified. |
| TC-AGE-DATA | Age assurance does not expose age/DOB publicly and follows the approved minimum-data policy. |
| TC-EMAIL-PRIVATE | Public profile/discovery API responses never include registration email. |
| TC-PROFILE-OWNER | Owner can update; anonymous and other-user writes are denied server-side. |
| TC-DISC-AND / TC-DISC-OR | Filter conjunction across categories and disjunction within categories return exact expected fictional fixtures. |
| TC-DISC-SAME-RECORD | A sport from one player-sport record cannot combine with a skill value from another record to create a false match. |
| TC-DISC-UNSELECTED | An unselected category does not constrain the result set. |
| TC-DISC-RESET | Reset clears all filters and restores unfiltered discovery. |
| TC-DISC-EMPTY | No match displays informative empty content and a working reset option. |
| TC-CONTACT-DEFAULT / TC-CONTACT-OPT-IN | Contact is hidden by default, visible only after opt-in, and removed after opt-out. |
| TC-PROFILE-DATE / TC-PROFILE-DATE-FALLBACK | Date updates after profile edit; missing value displays “Not available”. |
| TC-MSG-INIT-AUTH / TC-MSG-INIT-UNVERIFIED | Only verified authenticated users can initiate a one-to-one conversation, without acceptance flow. |
| TC-MSG-TEXT-ONLY / TC-MSG-REALTIME | Text-only messages persist and update participants in realtime. |
| TC-MSG-HISTORY-AUTH | Participants can retrieve history; a nonparticipant cannot read or subscribe. |
| TC-MSG-UNREAD | Each user's read action independently updates their unread indicator. |
| TC-BLOCK-BIDIRECTIONAL / TC-BLOCK-HISTORY | Blocking prevents both parties sending while both authorized participants retain history. |
| TC-REPORT-PROFILE / TC-REPORT-MESSAGE | Profile and individual-message report submission create the correct restricted subject. |
| TC-REPORT-WORKFLOW | Authorized administrator can review and resolve; state is recorded. |
| TC-REPORT-ACCESS | Administrator-only report-record access; reporter and reported user receive no report contents/reporter identity, and other unauthorized roles are denied. |
| TC-REPORT-DUPLICATE | Same reporter/subject duplicate while open links to existing case; independent reporters remain separate. |
| TC-DELETE-REQUEST | Authenticated deletion request is recorded and handled according to the approved policy. |
| TC-MSG-RATE-LIMIT | Server rejects message attempts over a controlled configured threshold and records no success-shaped response. |
| TC-RLS-PROFILE / TC-RLS-MESSAGE / TC-RLS-REPORT | Positive and negative database/RLS access paths cover owner, participant, nonparticipant, administrator, reported user, and anonymous roles. |
| TC-RESPONSIVE | At 360×800 and 1280×800, core screens have no horizontal overflow. |
| TC-A11Y-AXE / TC-A11Y-LIGHTHOUSE / TC-A11Y-MANUAL | Verify axe zero serious/critical, Lighthouse accessibility ≥95, keyboard and manual checks; record versions and states. |
| TC-PERF-LIGHTHOUSE | On a production build, run three cold-cache Lighthouse checks per core route/device mode; record settings and median, target ≥90. |
| TC-USABILITY-DISCOVERY | With consenting adults and the fixed matching task, record individual timing, median, completion rate, and failures; target median <300 seconds. |
| TC-TEST-DATA / TC-SECRET-SCAN | Verify fictional fixtures and scan for committed/exposed secrets. |
| TC-REGION-REVIEW / TC-RETENTION-REVIEW | Record approved EU region, data-residency review, retention, deletion, and applicable legal/privacy review before release. |
| TC-UX-STATES | Exercise loading, empty, success, and error states; failures are not represented as success. |
| TC-LANGUAGE | Verify English is the initial interface language and added localization is not introduced without approval. |

## Pending decisions and release gates

The age-assurance method and minimum-data design must be approved before authentication implementation. Numeric rate-limit thresholds and operational abuse controls, report categories/administrator staffing, retention periods, account/message/report deletion treatment, and applicable legal/privacy obligations must be resolved before real-user release. The exact EU Supabase region must be confirmed before service setup. These are explicit pending items, not assumptions that tests have passed.
