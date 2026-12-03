# PingPal test plan

The canonical requirements and case catalogue are in [REQUIREMENTS.md](./REQUIREMENTS.md). UX behavior is in [UX.md](./UX.md), proposed security boundaries in [ARCHITECTURE.md](./ARCHITECTURE.md), and validation targets in [VALIDATION.md](./VALIDATION.md).

## Status and scope

This document is the test catalogue; it does not itself claim any case passed. The M1–M4 application, local migrations, fictional fixtures, and test harness exist. M5 execution evidence is recorded separately in [VALIDATION.md](./VALIDATION.md). Use fictional data only, and do not mark a case passed without recorded successful execution.

M1.2 design task IDs:

- `M1.2-UX-01`: personas, journeys, navigation, screens, states, accessibility and design system.
- `M1.2-WF-01`: paired desktop/mobile wireframes and trace index.
- `M1.2-ARCH-01`: system architecture, schema, security boundaries and diagrams.
- `M1.2-TEST-01`: validation and usability protocols.
- `M1.2-TRACE-01`: requirement/story/screen/schema/test crosswalk and review.

These are documentation task references, not implementation authorization. Application implementation tasks remain in the later M2–M5 plans.

M3 player discovery was implemented and validated on 2026-12-02. Automated coverage includes Unicode 15.1.0 case folding, trim behavior, combined filters, same-row sport/skill matching, pagination, public RPC allowlists and anonymous write denial. Developer usability, Lighthouse and broader hosted security validation remain outstanding.

M4 private messaging and safety was implemented and validated locally on 2026-12-02. Automated database coverage includes 113 M2/M3/M4 pgTAP assertions plus the independent-connection suite in `scripts/test-db-concurrency.mjs`. The latter concurrently tests conversation creation, the sender-wide rolling limit across conversations, message sequence allocation, send/block serialization, and exact/near-boundary event expiry. The developer reported successful authenticated hosted browser checks listed in VALIDATION.md; automated hosted authenticated and Realtime checks remain unperformed.

M5 added local-only ACL regressions: internal `SECURITY DEFINER` helpers must be owner-executable only while approved wrappers retain their grants, and Unicode lookup tables must use RLS with API-role SELECT-only access. The corrected database suite passes 184 pgTAP assertions; details and scope limits are in [VALIDATION.md](./VALIDATION.md).

## Requirements-to-design-to-test traceability

All case IDs are planned and link to the detailed catalogue in [REQUIREMENTS.md](./REQUIREMENTS.md).

| Requirement | Story | UX screen(s) | Architecture entity/control | Planned case(s) |
|---|---|---|---|---|
| FR-01, NFR-05 | US-01 | S-02, S-03 | `eligibility_declarations`; Auth verification | TC-AUTH-SELF-DECLARE, TC-AUTH-VERIFY, TC-AGE-DATA, TC-PASSWORD-LENGTH |
| FR-02 | US-02 | S-04 | Supabase Auth/session | TC-AUTH-LOGIN, TC-AUTH-LOGOUT |
| FR-03, NFR-02, NFR-16 | US-03 | S-07–S-09 | `player_profiles`, owner RLS, safe projection, derived initials | TC-PROFILE-OWNER, TC-PROFILE-FIELDS, TC-PROFILE-BIO-UNICODE, TC-AVATAR-INITIALS, TC-RLS-PROFILE, TC-PUBLIC-VIEW-COLUMNS |
| FR-04, NFR-11, NFR-14 | US-04 | S-05, S-06 | `player_profiles`, `player_sports`, Unicode search semantics | TC-DISC-NAME, TC-DISC-UNICODE, TC-DISC-AND, TC-DISC-OR, TC-DISC-SAME-RECORD, TC-DISC-UNSELECTED, TC-DISC-RESET, TC-DISC-EMPTY, TC-USABILITY-DISCOVERY |
| FR-05, NFR-01, NFR-03, NFR-16 | US-05 | S-07, S-08, S-09, S-12 | `profile_contacts`; opted-in public projection | TC-CONTACT-DEFAULT, TC-CONTACT-OPT-IN, TC-EMAIL-PRIVATE, TC-PUBLIC-VIEW-COLUMNS |
| FR-06 | US-06 | S-05, S-07, S-09 | `player_profiles.updated_at`; date-only projection | TC-PROFILE-DATE, TC-PROFILE-DATE-FALLBACK |
| FR-07, FR-08, NFR-02, NFR-17 | US-07, US-08 | S-02, S-03, S-07, S-10, S-11 | `conversations` canonical two-user pair; protected create RPC | TC-MSG-INIT-AUTH, TC-MSG-INIT-UNVERIFIED, TC-MSG-SELF, TC-MSG-UNIQUE, TC-MSG-TWO-PARTICIPANTS |
| FR-08–FR-10, FR-17, NFR-02, NFR-12, NFR-17, NFR-18 | US-08, US-09 | S-10, S-11 | Sequenced `messages`, `conversation_read_state`, atomic rate state, RLS/RPC/Realtime | TC-MSG-TEXT-ONLY, TC-MSG-LIMIT, TC-MSG-SEQUENCE, TC-MSG-REALTIME, TC-MSG-SENDER, TC-MSG-HISTORY-AUTH, TC-MSG-UNREAD, TC-MSG-UNREAD-ORDER, TC-MSG-RATE-LIMIT, TC-MSG-CONCURRENT-RATE, TC-MSG-CONCURRENT-BLOCK, TC-REALTIME-UNAUTH, TC-DIRECT-WRITE-RATE |
| FR-09, FR-11, FR-19, NFR-18 | US-10 | S-11, S-13 | Directional `blocks`; canonical pair lock and both-direction send check | TC-BLOCK-BIDIRECTIONAL, TC-BLOCK-HISTORY, TC-BLOCK-UNBLOCK, TC-MSG-CONCURRENT-BLOCK |
| FR-12, FR-14, NFR-04 | US-11, US-13 | S-13, S-15 | `report_cases`, restricted RPC and moderator role | TC-REPORT-PROFILE, TC-REPORT-WORKFLOW, TC-REPORT-ACCESS |
| FR-13, FR-14, NFR-04 | US-12, US-13 | S-11, S-13, S-15 | Report message subject FK and admin-only case | TC-REPORT-MESSAGE, TC-REPORT-WORKFLOW, TC-REPORT-ACCESS |
| FR-14, NFR-02, NFR-04, NFR-13, NFR-18 | US-13 | S-13, S-15 | `report_actions`, restricted role grant and retention decision | TC-REPORT-WORKFLOW, TC-REPORT-ACCESS, TC-RETENTION-REVIEW, TC-DB-FUNCTION-PRIVS, TC-MODERATOR-NO-SELF-GRANT |
| FR-15 | US-14 | S-13, S-15 | Partial unique indexes per reporter and exact unresolved profile/message subject | TC-REPORT-DUPLICATE, TC-REPORT-DUPLICATE-CONCURRENT, TC-REPORT-NEUTRAL |
| FR-16, NFR-13 | US-15 | S-12, S-14 | `account_deletion_requests`; pending retention policy | TC-DELETE-REQUEST, TC-RETENTION-REVIEW |
| FR-18, NFR-08–NFR-10, NFR-14, NFR-15 | US-16 | S-01–S-14 | Responsive shell, accessible controls, English UI | TC-RESPONSIVE, TC-A11Y-AXE, TC-A11Y-LIGHTHOUSE, TC-A11Y-MANUAL, TC-PERF-LIGHTHOUSE, TC-UX-STATES, TC-LANGUAGE |
| NFR-06 | All stories | All screens | Fictional fixtures; public-key-only client config | TC-TEST-DATA, TC-SECRET-SCAN, TC-SERVICE-ROLE-PRIVATE |
| NFR-07 | Cross-cutting | No standalone screen | Supabase region and residency review | TC-REGION-REVIEW |
| NFR-13 | US-11–US-15 | S-13–S-15 | Reports, deletion requests and retention policy | TC-RETENTION-REVIEW, TC-DELETE-REQUEST |
| NFR-16 | US-03, US-05 | S-07–S-09 | Explicit public views; no private fields or RLS bypass | TC-PUBLIC-VIEW-COLUMNS, TC-EMAIL-PRIVATE, TC-CONTACT-DEFAULT |
| NFR-17 | US-07–US-10 | S-10, S-11 | Two participant FKs, pair uniqueness, sender validation, Realtime authorization | TC-MSG-UNIQUE, TC-MSG-TWO-PARTICIPANTS, TC-MSG-SENDER, TC-REALTIME-UNAUTH |
| NFR-18 | US-08, US-10, US-13 | S-11, S-13, S-15 | Narrow hardened RPC, no direct message write, directional block, restricted role grant | TC-DIRECT-WRITE-RATE, TC-BLOCK-BIDIRECTIONAL, TC-DB-FUNCTION-PRIVS, TC-MODERATOR-NO-SELF-GRANT |
| NFR-19 | US-16 | M5-DEPLOY-01 | Vercel SPA fallback, security headers, and crawler directives | TC-SEO-NOINDEX, TC-SECURITY-HEADERS, TC-SPA-REWRITE |

## Planned test suites

### Unit tests

- Filter query construction: AND between selected categories and OR within a category.
- Sport/skill fixture matching must use the same `player_sports` record.
- Empty and whitespace-only display-name query does not restrict results.
- Non-empty display-name matching uses the approved NFC/full-case-fold/substring semantics and pinned Unicode version.
- Reset returns a state with no query or filters.
- Eligibility checkbox is unchecked by default and blocks submission until selected.
- Contact visibility defaults false and public projection respects the toggle.
- Block state is effective if either directional block exists; removing one direction preserves the other.
- Unread state is computed independently for each user.
- Error and empty-state view models do not use success-shaped fallback content.

### Integration and database/RLS tests

Run against an approved local/test Supabase/PostgreSQL environment with synthetic accounts:

1. Anonymous visitor can select only safe public profile fields and opted-in contacts.
2. Owner may create/update own profile and contacts; anonymous and other-user writes fail.
3. Profile constraints reject invalid city, sport, skill, missing skill for selected sport, and duplicate sport rows.
4. Auth verification plus 18+ attestation are required for account-only operations.
5. Public views preserve intended RLS and never include private email or auth columns.
6. Conversation creation rejects self, returns one canonical existing conversation, and creates exactly two distinct user IDs under concurrent calls.
7. Race `send_message` against block/unblock for the same canonical pair using separate transactions. Verify that pair advisory locks serialize operations: a send may commit before a subsequently committed block, but any send ordered after that block rechecks and fails. Existing authorized history remains readable.
8. Run parallel sends by one user across one and multiple conversations with a test-only rate threshold. Verify atomic per-sender rolling-window updates, accepted count never exceeds threshold, rejected sends create no message, direct table writes fail, and rollback removes any reserved event/sequence.
9. Message insert through direct table access fails; the authorized RPC enforces participant, sender, verification, eligibility, bilateral block, body length/content, sequence allocation, and configured rate checks in one transaction.
10. Read state is visible and mutable only for the corresponding conversation participant; direct updates fail.
11. Realtime events are denied to anonymous/nonparticipants and delivered to the two authorized participants.
12. Block owner may list/remove their own directional row; other users cannot inspect it.
13. Reports are not readable by submitter or reported user; authorized moderator can read/review/resolve. Admin roles cannot be self-created.
14. Concurrent same-reporter/same-exact-subject report submissions produce one unresolved row using partial unique indexes; both responses are neutral. Verify separate message subjects, profile vs. message, different reporters, and a new submission after resolution.
15. Deletion request status is visible only to the requesting user and approved processing role.
16. Internal helper functions are not directly executable by `PUBLIC`, `anon`, `authenticated`, or `service_role`; owner execution remains available, and wrapper RPCs retain only their intended grants.
17. Unicode lookup tables have RLS enabled, are readable through explicit policies for required API roles, deny API-role writes and public-schema object creation, and remain maintainable by the migration owner.

### Ordering and unread-state concurrency tests

- Insert two messages with equal timestamps and verify sequence defines display/history order.
- Submit multiple messages concurrently to one conversation; sequences are unique and monotonically allocated without relying on timestamps.
- Deliver Realtime events out of order; client sorts by sequence, fetches gaps, and advances read state only through the highest contiguous visible sequence.
- Apply a newer read acknowledgement before an older delayed acknowledgement; persisted `last_read_sequence` remains at the newer value.
- Attempt read-state modification by a nonparticipant and direct table update; both are denied.

Negative cases are first-class acceptance cases, not optional coverage. Use direct SQL/API attempts in addition to the UI.

### End-to-end tests

Playwright scenarios, after an application exists:

- Registration → explicit 18+ self-declaration → verification state → profile creation.
- Login/logout and protected-route recovery.
- Public discovery: name query, each filter, category combination, same-record rule, reset, no match.
- Public profile: approved fields, date fallback, contact hidden/opted-in.
- Profile creation/editing: each of the five sports can be selected with its own skill; all editable profile fields persist; 300-code-point biography, avatar initials, and independent contact visibility behave as specified.
- Search uses the pinned Unicode normalization/case-fold version and returns the expected partial matches without diacritic stripping or internal-whitespace collapsing.
- Existing conversation open vs. first initiation; reject self and duplicate creation.
- Message content rejects empty/whitespace-only and over-2,000-code-point bodies; accepts boundary length.
- Message persistence/reconnect/unread; nonparticipant route denied.
- Block, retained history, disabled send, own unblock, other-direction block still active.
- Profile/message report, neutral receipt, moderator-only review/resolution.
- Deletion request submission and safe status.
- Mobile and desktop layouts at the agreed viewports.

### Accessibility, performance, dependency and AI review

Use the exact target and recording conditions in [VALIDATION.md](./VALIDATION.md). Run `npm audit` and inspect dependency findings only after an approved manifest/lockfile exists. Copilot review is captured with its actual prompt and findings; reviewers must not invent results or replace test execution.

### Hosting and indexing checks

The controlled-demo Vercel configuration is separate from application authorization. Test the actual deployed host for SPA fallback on direct navigation/refresh, expected response security headers, `noindex, nofollow` on discovery/profile/authenticated routes, and the approved landing-page indexing behavior. A JSON parse, local preview, or frontend route guard is not proof that the hosted rules work; noindex is never an access-control mechanism.

### Usability

Use the distinct protocols in [USABILITY_TEST_PLAN.md](./USABILITY_TEST_PLAN.md): two-person hallway evaluation for interface/navigation and 3–5 prospective client validation for product usefulness and target outcomes. Neither has been conducted.

## Test-data policy

Use fictional identities, synthetic supported-city profiles, synthetic sport/skill combinations, and invented text messages. Never use real registration emails, phone numbers, Instagram/Telegram handles, private conversations, report details, or credentials. Admin/report fixtures must be synthetic and segregated from ordinary player fixtures.

## Execution record

This catalogue defines expected cases and does not itself claim any case passed. M2–M4 application work is implemented and approved; local M5 validation, including the ACL regressions above, is recorded in [VALIDATION.md](./VALIDATION.md). Hosted, human, and policy-gated cases remain unperformed unless explicitly reported there.
