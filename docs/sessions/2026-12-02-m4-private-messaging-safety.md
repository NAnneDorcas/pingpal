# 2026-12-02 - M4 Private Messaging and Safety

## Objective

Implement the approved M4 private messaging and safety milestone using the M2/M3 foundation and Stockholm hosted project.

## Implementation

- Added canonical pair, message, read-state, block, rate-state, moderation and report tables.
- Added send, conversation, inbox, history, read-state, block, report and moderator RPCs.
- Added sender-wide 20-message-per-rolling-60-second rate limiting, with timestamped events and serialization.
- Added 50-message history and 20-conversation inbox pagination.
- Added RLS for participant isolation and direct-write denial.
- Added Supabase Realtime publication for messages.
- Added inbox, conversation, composer, block/report and restricted admin routes.
- Replaced the public-profile deferred messaging action with conversation creation.

## Hosted migrations

The developer separately approved both hosted migration applications.

- Project: `pingpal-dev-eu`
- Reference: `bmkyrrglpkvudzkcckha`
- Region: `eu-north-1`
- M4 migration: `20261203000000_m4_messaging_safety.sql`
- Corrective migration: `20261203000001_m4_rolling_rate_limit.sql`
- London project: unchanged

The corrective migration was required because the initial fixed UTC-minute implementation did not meet the approved rolling 60-second limit. PostgreSQL also rejected replacing the function in place when its OUT parameter return shape changed; the corrective migration drops and recreates only `send_message(uuid,text)`.

## Automated validation

- `npm run lint`: passed.
- `npm run typecheck`: passed.
- `npm run test:unit`: 42 tests passed across 10 files.
- `npm run build`: passed.
- `npm run test:e2e`: 14 tests passed.
- `npx supabase db reset`: passed with M2/M3/M4 migrations.
- `npx supabase test db`: 113 assertions passed across M2/M3/M4 suites, including rolling-window threshold and expiry fixtures.
- `npm run supabase:test:concurrency`: passed using independent `psql` processes and distinct backend PIDs against the local `supabase_db_pingpal` container.
- Hosted migration parity: M2, M3 and M4 migrations match local/remote.
- Hosted anonymous inbox probe: HTTP 401 / `42501`.
- Hosted anonymous send probe: HTTP 401 / `42501`.
- Hosted anonymous moderator-list probe: HTTP 401 / `42501`.

Independent-connection suite results:

- 12 concurrent conversation creations returned one canonical pair.
- 30 simultaneous sends by one sender across two conversations yielded 20 accepted and 10 rate-limited; rejected sends created no rows.
- 18 concurrent sends persisted contiguous sequence values 1 through 18.
- Events exactly 60 seconds old and 60 seconds plus one microsecond expired; an event one microsecond inside the rolling window and events on the previous UTC minute boundary remained countable.
- In the send/block race, the sender connection was observed waiting on the advisory lock held by a separate block connection. After the block committed, the send was rejected without inserting a message.

Boundary timestamps were seeded relative to the same transaction-stable database clock used by `send_message`; these tests exercise the RPC boundary without waiting a real 60 seconds.

## Developer-reported authenticated hosted validation

The developer reported successful manual browser checks with three fictional accounts:

- Conversation creation and private messaging between participants.
- Realtime message delivery and reconnection.
- Server ordering, unread counts and read-marker behavior.
- An unrelated third account denied conversation access and Realtime subscription/data access.
- Bilateral blocking, unblocking and preservation of existing history.
- Profile and individual-message reports, including duplicate unresolved report prevention.
- Moderator review/resolution and denial of moderator access to ordinary users.

These are developer-reported manual results, not independently observed browser sessions or automated hosted tests. Automated hosted authenticated scenarios and automated hosted Realtime tests were not run.

## Related M3 CI finding

GitHub Actions run [46932361425](https://github.com/NAnneDorcas/pingpal/actions/runs/46932361425) failed in two M3 discovery Playwright tests because the expected fictional profile was not rendered. The workflow did not supply Supabase environment values to the Playwright server, so the client returned null before the RPC mocks were reached. Playwright now supplies deterministic fake public configuration; login is mocked and discovery accessibility checks wait for populated fictional results. Local E2E passed 14/14. No GitHub-hosted rerun was triggered, so the historical run remains failed and this correction is not yet verified by a new Actions run.

## Remaining limitations

- Final M4 human approval is recorded separately in [2026-12-02-m4-final-approval.md](./2026-12-02-m4-final-approval.md).
- Automated authenticated hosted/Realtime checks remain unperformed. The M3 Actions correction passed locally, but no GitHub-hosted run has verified it because no push was authorized.
- Comprehensive security review/penetration testing, Lighthouse/performance and real-user usability remain unperformed.
- SMTP/email-delivery robustness and account deletion/retention, legal and report-category/moderation-operation decisions remain unresolved.
- M5, commit, push and public deployment remain unstarted or separately controlled.
