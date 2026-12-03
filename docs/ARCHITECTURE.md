# PingPal system and database architecture

The canonical product and privacy requirements are [PRODUCT.md](./PRODUCT.md) and [REQUIREMENTS.md](./REQUIREMENTS.md). M1.3 and M2–M4 are implemented and approved. M5 is preparing a controlled academic demonstration, not unrestricted public production. M5 approval does not imply completion of authenticated hosted automation, broader security review, performance, usability, SMTP, or unresolved moderation/legal policy validation.

## Status and decisions

- Approved stack direction: React, TypeScript, Vite, React Router, Tailwind CSS, Supabase Auth, PostgreSQL, and Realtime.
- Approved initial authorization approach: PostgreSQL RPC plus Row Level Security (RLS). Supabase Edge Functions are not in the approved baseline; use would require separate human approval.
- The approved development Supabase project `pingpal-dev-eu` is in Stockholm (`eu-north-1`). Data-residency, backup-location, and legal review remain pending before real-user release.
- Age gate is an explicit 18+ self-declaration, not age verification. No date of birth is collected. Stronger age assurance remains a pending decision.
- The sender-wide limit of 20 accepted messages per rolling 60-second window is approved. Report-submission limits/operations, categories, data retention, deletion processing, applicable legal/privacy obligations, and moderator staffing remain pending.
- Approved text policies: registration passwords are at least 12 Unicode code points; biographies are at most 300 code points after NFC normalization; messages are at most 2,000 code points and cannot be empty/Unicode-whitespace-only. Unicode search uses trimmed NFC + locale-independent full case folding + substring matching using the implemented Unicode 15.1.0 data.
- M4 implementation is recorded in migration `20261203000000_m4_messaging_safety.sql`; moderation operations, report categories, retention/deletion and legal obligations remain pending decisions.

## System context and components

See [system-context.svg](./diagrams/system-context.svg), [component-architecture.svg](./diagrams/component-architecture.svg), and [deployment-architecture.svg](./diagrams/deployment-architecture.svg).

```text
Browser (React SPA)
  ├─ React Router and accessible feature screens
  ├─ Supabase Auth client (publishable key only)
  └─ typed feature data-access boundary
       ├─ public profile/search reads
       ├─ owner-only profile writes under RLS
       ├─ narrow authenticated PostgreSQL RPCs for protected writes
       └─ participant-authorized Realtime subscriptions
               ↓ HTTPS / WebSocket
Supabase Auth + PostgreSQL/RLS + Realtime
```

### Frontend component architecture

- `app/`: router, top-level providers, route error boundary, global layout.
- `features/auth/`: registration, 18+ self-declaration UI, verification, login/logout.
- `features/profiles/`: profile form, public profile, private-by-default contact settings.
- `features/discovery/`: search, filter controls, result cards, loading/empty/error states.
- `features/messaging/`: inbox, conversation, unread state, text composer, realtime lifecycle.
- `features/safety/`: block/unblock and report interaction.
- `features/account/`: privacy settings and deletion request.
- `features/admin/`: report-review interface, available only to authorized moderator accounts.
- `components/`: shared accessible controls and feedback patterns.
- `lib/supabase/`: client initialized from public URL and publishable key; no service-role key.
- `lib/data/`: typed query/RPC wrappers. UI components do not construct authorization rules ad hoc.

Route guards are a UX convenience only. Every protected read/write, realtime subscription, and privileged action is re-authorized at the server/database boundary.

## Authentication and eligibility flow

See [authentication-flow.svg](./diagrams/authentication-flow.svg).

1. Registration presents a visibly unchecked confirmation: “I confirm that I am 18 or older.” No date-of-birth field is collected.
2. The registration process records the self-declaration and its timestamp without representing it as verified age.
3. Supabase Auth sends verification email. The address remains private to Auth and is not copied into public profile tables or views.
4. Verification callback establishes the authenticated session. Account-only operations require both trusted verified-email status and the recorded self-declaration.
5. A frontend route guard may guide the user but cannot grant access. Each protected RPC/RLS policy checks caller identity, verified status, eligibility, ownership, participant membership, or moderator role as appropriate.
6. Stronger age assurance, if required, is a separate approved decision; no birth date or identity document is part of this design.

The self-declaration records an explicit attestation; it does not prove a user's age. The release gate must resolve whether stronger age assurance is required and applicable privacy/legal obligations.

## Routing and data flow

Proposed client routes:

| Route | Access |
|---|---|
| `/` | Public |
| `/register`, `/verify-email`, `/login` | Public auth flow |
| `/players`, `/players/:profileId` | Public, safe profile fields only |
| `/profile/new`, `/profile/edit` | Verified authenticated user with 18+ declaration |
| `/inbox`, `/inbox/:conversationId` | Verified eligible participant only |
| `/settings/privacy`, `/settings/blocked`, `/settings/delete-account` | Owner only |
| `/admin/reports`, `/admin/reports/:reportId` | Authorized moderator only; database-enforced |

### Discovery

- Client sends display-name query and city/sport/skill selections to a safe public read boundary.
- Search is never allowed to read `auth.users` or email fields.
- AND applies across selected categories; OR applies within a category.
- Sport/skill constraints are evaluated on the same `player_sports` row.
- Trim leading/trailing Unicode `White_Space` from query; an empty result is no name restriction.
- Normalize names and queries as `NFC(CaseFold(NFC(value)))` with locale-independent Unicode default full case folding, then code-point substring matching. Do not remove diacritics, transliterate, or collapse internal whitespace. Pin the Unicode data version; client and server must produce the same normalized keys/results. Choose a database normalization/index implementation compatible with the selected Supabase/PostgreSQL version before implementation.
- Biography limits count Unicode code points after NFC normalization. Password limits count the exact submitted Unicode code points without trimming/normalization. Message limits count exact-body Unicode code points; reject empty or Unicode `White_Space`-only bodies and preserve all other text as entered.
- Player avatars are text initials derived from the display name; no image upload or persisted avatar image is required. The exact tokenization, casing, and grapheme-extraction convention remains an implementation design choice to select and test before implementation.
- Results include public profile fields and opted-in contact values only. Recency is a date, not presence/activity.

### Conversation and message flow

1. `create_or_get_conversation(target_user_id)` canonicalizes the unordered user pair and acquires its transaction-level pair advisory lock before rechecking the caller, eligibility, self-target, and both-direction block state. A unique pair constraint remains the final defense against duplicate conversations.
2. `send_message(conversation_id, body)` derives the pair from the conversation, acquires the same transaction-level pair lock used by block/unblock, then re-reads/locks the conversation and rechecks caller authorization, membership, eligibility, and both block directions. It next atomically reserves the sender's rate-window count, allocates a conversation sequence, and inserts the message. Any rejection is explicit; a failed transaction commits neither message, sequence allocation, nor rate reservation.
3. Pair-lock keys are deterministically derived from the sorted pair of UUIDs. Hash collisions may serialize unrelated pairs (a performance cost only); they cannot grant access. Every operation acquires locks in the same order: canonical pair lock, conversation row if applicable, then sender's rate-state row. No operation acquires these in reverse order.
4. Blocking and unblocking acquire the same pair lock before changing the caller's directional block row. Thus operations for one pair serialize: a send that commits before a block is ordered before it; a send waiting behind a committed block rechecks and is rejected. Unblock removes only the caller's row; an opposing block remains effective. Existing authorized history is never removed by blocking.
5. The rolling rate counter is owned by the sending user, not the conversation. A private sender event table stores accepted-send timestamps. The RPC deletes events older than 60 seconds, counts events in the preceding 60-second window, and rejects the send at 20 events. A sender-wide transaction advisory lock serializes parallel sends from that sender across conversations. This is a rolling 60-second window, not a fixed UTC-minute window.
6. If the configured limit is already reached, the RPC returns a rate-limit error and inserts no message or increment. Direct client writes to messages or rate state are denied. If later validation/insertion fails, the transaction rolls back both the counter reservation and sequence update. Rate-limit checks and message insertion remain in one database transaction.
7. `conversations.last_message_sequence` is the authoritative per-conversation sequence counter. Under the conversation row lock, the RPC increments it and inserts that value into `messages.sequence`; unique `(conversation_id, sequence)` prevents duplicates. Ordering uses sequence, not timestamps. `created_at` is informational.
8. `conversation_read_state.last_read_sequence` is private per participant and starts at zero. `mark_conversation_read` checks membership and that the requested sequence is not ahead of the conversation; it stores `GREATEST(existing, requested)`. Unread count is persisted messages from the other participant with sequence greater than this value. Clients sort Realtime/history by sequence and advance only through the highest contiguous visible sequence; older acknowledgements cannot move read state backward.
9. Direct client `INSERT` into messages and direct read-state/rate-state mutations are denied. Realtime events remain restricted to the same two participants; filters supplied by the browser are not authorization.

See [application-data-flow.svg](./diagrams/application-data-flow.svg).

## Normalized database proposal

Use UUID primary keys and `timestamptz` UTC timestamps unless noted. Supabase `auth.users` remains the identity source; never expose or copy its email to a public table/view. Constraint values for city, sport, and skill should use database `CHECK` constraints or equivalent controlled reference tables.

| Table | Columns and types | Keys, constraints, purpose |
|---|---|---|
| `eligibility_declarations` | `user_id uuid`, `declared_18_plus boolean`, `declared_at timestamptz`, `policy_version text` | PK/FK `user_id → auth.users.id`; check declaration is true; private; no DOB. Insert only through approved registration flow/RPC. |
| `player_profiles` | `user_id uuid`, `display_name text`, `display_name_search_key text`, `primary_city text`, `short_bio text null`, `created_at timestamptz`, `updated_at timestamptz null` | PK/FK `user_id → auth.users.id`; display name non-empty; server-maintained search key is `NFC(CaseFold(NFC(value)))` with locale-independent Unicode default full case folding and is not client-writable; city in Tallinn/Riga/Vilnius/Helsinki; bio optional, NFC-normalized and at most 300 Unicode code points (`char_length`-equivalent); only public-intended profile attributes stored here. Public projection excludes the search key. |
| `player_sports` | `id uuid`, `user_id uuid`, `sport text`, `skill_level text` | PK `id`; FK to profile owner; unique `(user_id, sport)`; sport in the five approved values; level in Beginner/Intermediate/Advanced. |
| `profile_contacts` | `id uuid`, `user_id uuid`, `kind text`, `value text`, `is_public boolean`, `created_at timestamptz`, `updated_at timestamptz` | PK `id`; FK to profile owner; `kind` restricted to phone/Instagram/Telegram; unique `(user_id, kind)`; `is_public NOT NULL DEFAULT false`; never contains registration email. |
| `conversations` | `id uuid`, `participant_low_id uuid`, `participant_high_id uuid`, `created_by uuid`, `last_message_sequence bigint NOT NULL DEFAULT 0`, `created_at timestamptz` | PK `id`; all user FKs; check low ID < high ID and creator is one participant; unique `(participant_low_id, participant_high_id)`. Two non-null distinct columns enforce exactly two people; unique unordered pair prevents duplicate conversations. Sequence counter is server-maintained under a row lock. |
| `messages` | `id uuid`, `conversation_id uuid`, `sequence bigint`, `sender_id uuid`, `body text`, `created_at timestamptz` | PK `id`; FK to conversation and sender; unique `(conversation_id,sequence)`; body has 1–2,000 Unicode code points and is not Unicode `White_Space`-only under the pinned Unicode rules; sequence is allocated only by the protected transaction. Sender must be one of the two participants. |
| `conversation_read_state` | `conversation_id uuid`, `user_id uuid`, `last_read_sequence bigint NOT NULL DEFAULT 0` | Composite PK `(conversation_id,user_id)`; participant membership checked in RLS/RPC; private marker is monotonic, no greater than the conversation's latest sequence. |
| `blocks` | `blocker_id uuid`, `blocked_id uuid`, `created_at timestamptz` | Composite PK `(blocker_id,blocked_id)`; both FK to Auth; check IDs differ. Stored directionally; send/create checks either direction. |
| `report_cases` | `id uuid`, `reporter_id uuid`, `subject_profile_id uuid null`, `subject_message_id uuid null`, `category text`, `status text`, `created_at timestamptz`, `updated_at timestamptz` | PK `id`; reporter and subjects are FKs; exactly one subject check. Partial unique indexes on `(reporter_id,subject_profile_id)` when profile subject is non-null and status is unresolved, and separately `(reporter_id,subject_message_id)` when message subject is non-null and unresolved. Proposed unresolved statuses are `open` and `in_review`; resolved records do not participate, allowing resubmission. |
| `report_submissions` (proposed) | `id uuid`, `case_id uuid`, `reporter_id uuid`, `details text null`, `submitted_at timestamptz` | PK `id`; FKs to case/reporter; restricted. Whether duplicate submissions preserve further evidence is not authorized by the approved policy; evidence retention/deletion remains subject to the pending retention decision. |
| `report_actions` | `id uuid`, `case_id uuid`, `admin_user_id uuid`, `action text`, `resolution_note text null`, `created_at timestamptz` | PK `id`; FKs to case and moderator identity; administrator-only. Access and retention policy pending. |
| `moderation_roles` | `user_id uuid`, `role text`, `granted_by uuid`, `granted_at timestamptz` | PK `(user_id,role)`; FK to Auth; private. No user-facing insert/update/delete; grants through separately controlled privileged operator path. |
| `account_deletion_requests` | `id uuid`, `user_id uuid`, `status text`, `requested_at timestamptz`, `processed_at timestamptz null` | PK `id`; FK to Auth; owner may request/read their own limited status; processing and message/report retention remain pending. |
| `message_rate_state` | `user_id uuid`, `window_started_at timestamptz`, `accepted_count integer`, `updated_at timestamptz` | PK `user_id` (one private row per sender); atomically updated by the send RPC with the message in the same transaction. Fixed-window duration and maximum remain pending. No client read/write. |

### Relationships and indexes

- `auth.users 1:1 eligibility_declarations`, `auth.users 1:1 player_profiles`.
- `player_profiles 1:N player_sports` and `player_profiles 1:N profile_contacts`.
- `conversations` contains exactly two user FKs; `messages` and `conversation_read_state` reference the conversation.
- Directional `blocks` connect two distinct users.
- `report_cases` references one reporter and exactly one profile or message subject; actions and linked submissions reference a case.
- `account_deletion_requests` and `message_rate_state` are private user-associated records.
- Index `player_profiles(primary_city)`, a deterministic Unicode-normalized/case-fold search key with a substring-compatible index, `player_sports(sport,skill_level,user_id)`, `profile_contacts(user_id,kind)`, messages `(conversation_id,sequence)` unique, conversations `(participant_low_id,participant_high_id)` unique, blocks `(blocker_id,blocked_id)` and reverse `(blocked_id,blocker_id)`, reports `(status,created_at)`, and report subjects/reporter IDs.
- Create separate partial unique indexes for unresolved profile and message subjects: `(reporter_id,subject_profile_id)` where profile subject is non-null and status is `open`/`in_review`; `(reporter_id,subject_message_id)` where message subject is non-null and status is `open`/`in_review`. They allow different messages, profile-vs-message reports, and different reporters while preventing same-reporter duplicates under concurrency. A resolved case is outside both indexes; transitions back to unresolved must handle uniqueness conflicts transactionally.
- Keep public profile projection separated from private contact/account data. Do not add email, DOB, home address, private notes, report identity, or service credentials to public views.

### Public read boundary

Proposed public relations: `public_player_profiles` (display name, primary city, short bio, update date), `public_player_sports` (sport and skill), and `public_opted_in_contacts` (only phone/Instagram/Telegram values with `is_public=true`). Explicitly enumerate output columns; never use `SELECT *`. Prefer security-invoker views with RLS preserved where supported by the selected Supabase/PostgreSQL version. If that cannot be guaranteed, use a reviewed read RPC with explicit caller rules. Verify view owner, execution context, grants, and anonymous/authenticated behavior. No public view references `auth.users`.

M3 implements the public read boundary through `search_public_players` and `get_public_player_profile` security-definer RPCs with fixed search paths, explicit allowlisted output and execute grants for `anon` and `authenticated`. The RPCs do not expose Auth identity, email or private profile/contact base rows. Search uses a server-maintained Unicode 15.1.0 case-fold key and the browser uses the same pinned generated mapping.

## RLS and authorization matrix

Policies below are design requirements, not implemented policies. Every `allow` must have a matching negative test.

| Data/action | Anonymous | Verified eligible owner/participant | Other player | Authorized admin |
|---|---|---|---|---|
| Public profile projection | Read approved fields only | Same | Same | Same |
| Private profile/contact base rows | Deny | Own rows only; writes constrained to own profile | Deny | No broad access needed |
| Eligibility declaration | Deny | Own limited status; no DOB exists | Deny | Restricted operational need only |
| Conversation/history/read state | Deny | Only if one of two conversation IDs | Deny | Deny absent separately approved moderation need |
| Message insert | Deny | Direct table write denied; use send RPC | Deny | Deny |
| Realtime messages | Deny | Only the two participants | Deny | Deny absent separately approved purpose |
| Blocks | Deny | Read/create/delete own directional block | Cannot read another user's block | No broad access |
| Reports/submissions/actions | Deny | Submit through protected RPC; no case/detail read | No access, including reported player | Restricted review and resolution |
| Moderator role | Deny | Cannot view/grant self | Cannot view/grant | Only controlled grant operator; admin review access per role |
| Deletion request | Deny | Submit/read own limited status | Deny | Process only through approved operational role |
| Rate-limit state | Deny | No direct read/write | Deny | No client access |

RLS alone does not solve all authorization: safe function privileges, explicit caller checks, realtime policy evaluation, and grants must be reviewed together. A moderator must not gain access to all private messages by virtue of report-review authority; report context access should be limited to relevant, approved data.

## PostgreSQL RPC security requirements

- Use narrow operations such as `register_self_declaration`, `create_or_get_conversation`, `send_message`, `mark_conversation_read`, `submit_report`, `set_block`, `remove_own_block`, and `request_account_deletion`.
- Derive caller identity from trusted `auth.uid()`; do not accept caller ID as authority from request parameters.
- Verify email confirmation, 18+ declaration, ownership, participant membership, report subject, bidirectional blocks, and rate state inside the transaction.
- Revoke default function execution from `PUBLIC`/`anon`; grant only required authenticated roles. Keep write tables inaccessible for direct client inserts/updates where RPC is the enforced path.
- Prefer invoker rights. If a narrowly scoped function requires definer rights, use a non-login least-privilege owner, fixed safe `search_path`, schema-qualified objects, no dynamic SQL, explicit identity/authorization checks, and tightly controlled `EXECUTE` grants. Review function behavior with RLS and `row_security` settings.
- Ensure conversation pair uniqueness and self-target rejection are database constraints, not just UI or pre-insert checks. Concurrent calls must resolve through the unique constraint and a safe existing-row return.
- Do not expose service-role keys or use them from the browser. Privileged operator workflows are outside client APIs.
- Deny direct message inserts so a caller cannot bypass block/rate checks with table access. Ensure RPC failure is an error, never a successful-looking response.
- Avoid logging message bodies, contact values, email, reporter identity, or sensitive report details.

The approved password minimum is configured at registration and enforced by Auth plus the form using 12 exact Unicode code points; never alter password bytes/text before handing them to Auth. Biography validation uses NFC then Unicode code-point length on both UI and server. Message validation counts code points on the exact body and uses the pinned Unicode White_Space property to reject whitespace-only input; any helper enforcing this must be the same versioned rule on RPC and client.

### Pair serialization, rate-limit atomicity, and message order

- Use one narrow helper to derive a deterministic advisory-lock key from the lexicographically sorted UUID pair. `create_or_get_conversation`, `send_message`, block, and unblock acquire the same transaction-level `pg_advisory_xact_lock` key for that pair. The lock lasts through commit/rollback. A hash collision can only cause extra serialization, not grant authorization.
- For `send_message`, first obtain only the candidate participant IDs needed to derive the canonical pair key, acquire the pair lock, then reload/lock the conversation row and recheck verified eligibility, caller membership, sender/conversation identity, message content, and both directional block records. No client-supplied user ID is trusted as the caller.
- After pair authorization/block checks, atomically reserve rolling-window rate capacity for the authenticated sender. A sender-wide advisory lock serializes parallel sends across different conversations. The RPC removes expired send events, counts events from the preceding 60 seconds, and rejects at 20 accepted sends. Window duration is 60 seconds and maximum is 20, both implemented server-side.
- Rejection at/above the threshold returns an explicit rate-limit failure, creates no message, and does not increment the accepted-message counter. Direct table writes to messages and rate state are denied. A later validation/insert failure rolls back the rate reservation as well as message and sequence changes. The rate update and message insert are in one transaction.
- With the conversation row locked, increment `last_message_sequence` and insert the returned sequence in the same transaction. Unique `(conversation_id,sequence)` is a backstop. Any later failure rolls the sequence update back. `created_at` is for display/audit only; sequence defines order.
- Block/unblock obtains the pair lock before changing the caller's directional block row. All operations use lock order: canonical pair advisory lock, conversation row (when applicable), then sender rate-state row. No block/unblock RPC obtains a conversation or rate lock before the pair lock. This prevents a lock cycle in the approved paths.
- Serialization gives a clear race outcome: a send that obtains/commits under the lock before a block is ordered before that block; a send waiting behind a committed block rechecks and fails. Once the block transaction commits, no later send for that pair can pass. Unblock removes only the caller's block; the opposite direction is checked again.
- `mark_conversation_read` validates participant membership and `0 <= requested_sequence <= last_message_sequence`; the update is `GREATEST(existing, requested)`. The client sends the highest contiguous sequence actually loaded/visible, never merely the largest out-of-order Realtime sequence received. The inbox unread count is messages from the other participant with sequence above this marker.
- Send-message errors are explicit and non-success-shaped. Error detail must not reveal private account, block-owner, report, or other participant state beyond the approved generic block/send denial.

## Blocking, reports, and account deletion

- Blocking is directional data; send checks test both `(A,B)` and `(B,A)`. Unblocking deletes only the current user's own row. Message history remains participant-readable.
- Initiation is idempotent per canonical pair. Users cannot target their own ID. Existing pair returns existing conversation. Creation uses the pair serialization lock and unique constraint.
- Report profile/message subject uses an XOR constraint. Report case and evidence reads are administrator-only, including for the reporter; response is neutral.
- Same-reporter/same-exact-subject duplicates are prevented only while the subject has an unresolved report. Use two partial unique indexes: `(reporter_id,subject_profile_id)` where profile subject is non-null and status is `open` or `in_review`; and `(reporter_id,subject_message_id)` where message subject is non-null and status is `open` or `in_review`. Different messages, profile-vs-message, and different reporters are distinct. A resolved case leaves the partial unique predicate and can be reported again.
- Concurrent duplicate submissions use these unique indexes as the database serialization authority. The RPC catches only the expected uniqueness conflict and returns the same neutral receipt as a newly accepted report; it does not expose a case ID/status or link additional evidence without an approved policy. Evidence preservation/deletion follows the future retention decision.
- Administrator assignment is not self-service. Provisioning method, staff, categories, escalation, audit retention, and legal duties remain pending.
- Deletion is a request, not immediate deletion. Account/profile/message/report handling and retention periods must be approved before real-user release; do not imply cascading deletion policy yet.

## Error handling and observability

- UI data access returns typed success/failure states; handle auth expiry, permission denial, validation, network failure, conflict, and unavailable service distinctly.
- Preserve safe form input on recoverable errors; do not reveal whether a private email/account or report exists.
- Realtime disconnects show reconnecting/retry status; persisted history is reloaded after reconnect.
- Operational logs use request/correlation IDs and redacted error categories only. No raw message body, contact, email, or reporter details in client analytics/logs.
- Report, deletion, and message success states are emitted only after the transaction succeeds.

## Deployment and environment proposal

See [deployment-architecture.svg](./diagrams/deployment-architecture.svg).

- Vercel Hobby is the developer-approved frontend platform for the controlled academic demonstration. Project `pingpal` is deployed at `https://pingpal-nine.vercel.app` from commit `e72dd48`; Vercel routing and response headers in `vercel.json` were verified on the live host.
- Retain the existing Stockholm Supabase development project for the controlled demo with fictional data. No separate `pingpal-demo-eu` project was created.
- SPA route fallback returns `index.html`; security response headers are configured for Vercel. Player discovery/profile and account/auth routes receive `X-Robots-Tag: noindex, nofollow`; this is crawler guidance only and never an authorization control.
- Separate local/test/demo/production Supabase projects and credentials if later approved; use fictional fixtures in non-production.
- Browser runtime receives only Supabase project URL and publishable/anon key through public environment variables. These are not secrets, but all access still relies on RLS.
- Service-role and database owner credentials remain server/operator-only and are never placed in Vite `VITE_*` variables, static assets, CI logs, or repository files.
- GitHub Actions run 47212225599 passed all workflow steps, including database/concurrency, lint, type-check, unit tests, build, and browser/accessibility smoke tests, on the deployed commit.
- Hosted M5 migrations were separately approved and applied to Stockholm. The production Auth redirect allow-list includes the Vercel origin; the Site URL remains unchanged and email confirmation is enabled. No London or paid resource was used.

### Route loading and SEO boundaries

The shared application shell and auth provider stay eager; feature pages are React-lazy-loaded through `src/app/routePages.tsx` and rendered with an accessible status fallback. This reduces route code loaded with the initial shell without treating client-side route guards as security boundaries.

The landing page may be indexed when suitable. Discovery pages, public player profiles, profile management, messaging, moderator routes, and account/auth routes are marked `noindex, nofollow` by deployed response headers. Search-engine directives do not hide data or replace RLS, authentication, or access control. The live root, player, login, and inbox routes returned HTTP 200; authenticated `/inbox` content was not tested because the inspected browser session remained logged out.

### M5 security review status

A local privilege review found that `pingpal_is_verified_eligible(uuid)`, `pingpal_pair_lock(uuid, uuid)`, and `pingpal_is_moderator(uuid)` lacked explicit restrictions on direct API-role execution. With developer approval, migration `20261203000002_m5_internal_helper_execute_acl.sql` revoked execution from `PUBLIC`, `anon`, `authenticated`, and `service_role` on the isolated local database while retaining owner execution. The helpers and legitimate wrapper RPCs are owned by `postgres`, are `SECURITY DEFINER`, and set `search_path` to `pg_catalog, public`. Anonymous callers cannot execute the wrappers; authenticated and `service_role` grants remain on the approved wrappers, which invoke the helpers under their owner context.

A separate local catalog review found that `unicode15_casefold_mappings` and `unicode15_whitespace_codepoints` had RLS disabled and broad API-role table grants. The follow-up migration `20261203000003_m5_unicode_lookup_table_acl.sql` enables RLS, revokes broad grants, and gives `anon`, `authenticated`, and `service_role` explicit read-only access through SELECT policies. Lookup values are static normalization data, not personal data. The migration owner retains maintenance rights; API roles cannot write the tables or create objects in `public`.

Both corrections were first applied and tested locally; with explicit approval, they were applied to `pingpal-dev-eu` in Stockholm (`eu-north-1`) on 2026-12-03. The remote migration history records both IDs. Remote read-only probes confirmed anonymous execution is denied for an internal helper, authenticated execution is denied for the internal pair-lock helper, the authenticated `send_message` wrapper remains executable, Unicode casefold-table RLS is enabled, and anonymous table inserts are denied. The full role matrix and owner/wrapper behavior passed the 184-assertion local pgTAP suite. No London resource was touched. This scoped validation does not constitute penetration testing, a complete hosted authorization matrix, or unrestricted production readiness.

The existing Stockholm development project is being reused as the controlled demo backend. Aggregate-only queries found one email-verified Auth account and one profile; no email or profile values were retrieved. The developer specified that the existing verified account is fictional. This is not a separate demo project, so remove/disable any real user data before public access if that assumption changes.

## Diagram inventory

- [System context](./diagrams/system-context.svg)
- [Component architecture](./diagrams/component-architecture.svg)
- [Authentication flow](./diagrams/authentication-flow.svg)
- [Application data flow](./diagrams/application-data-flow.svg)
- [Deployment architecture](./diagrams/deployment-architecture.svg)
- [Entity-relationship diagram](./diagrams/entity-relationship.svg)

The diagrams are explanatory design artifacts, not deployed infrastructure. Schema/RLS test cases are specified in [TESTPLAN.md](./TESTPLAN.md); none has been run.

### System context
![PingPal system context](./diagrams/system-context.svg)

### Component architecture
![PingPal component architecture](./diagrams/component-architecture.svg)

### Authentication flow
![PingPal authentication and eligibility flow](./diagrams/authentication-flow.svg)

### Application data flow
![PingPal protected data flows](./diagrams/application-data-flow.svg)

### Deployment boundary
![PingPal proposed deployment boundary](./diagrams/deployment-architecture.svg)

### Entity relationship diagram
![PingPal proposed normalized entity relationship diagram](./diagrams/entity-relationship.svg)
