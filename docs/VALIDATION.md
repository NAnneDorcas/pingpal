# PingPal validation strategy

The canonical requirements and planned case IDs are in [REQUIREMENTS.md](./REQUIREMENTS.md); execution detail is in [TESTPLAN.md](./TESTPLAN.md), and research protocols are in [USABILITY_TEST_PLAN.md](./USABILITY_TEST_PLAN.md).

## Status

This document records the approved validation strategy established in M1.2 and actual technical-foundation checks completed in M1.3. The developer approved M1.3 on 2026-11-30, completing Milestone 1. M1.2 evidence is limited to the documentation/design checks reported in its session record. M1.3 application evidence is recorded below; database, product-feature, and usability testing are not claimed. Approval does not convert unperformed validation into passed results.

## Quality layers and gates

| Layer | Planned method | Acceptance / evidence |
|---|---|---|
| Static quality | ESLint and TypeScript checks | Exact commands, tool versions, exit status, and diagnostics reported. Planned for technical foundation. |
| Production build | Vite production build | Successful build against approved code; not run in M1.2. |
| Unit | Vitest | Filter combination, same-record matching, approved Unicode search normalization, eligibility form, and block-state decisions. |
| Integration | Local Supabase/PostgreSQL and RLS roles | Positive and negative queries/functions for each role; no production data. |
| End-to-end | Playwright | Registration/verification, profile, discovery, inbox/conversation, block/unblock, report, and deletion-request journeys. |
| Accessibility | axe-core, Lighthouse, keyboard/manual inspection | Zero serious/critical axe findings; Lighthouse accessibility ≥95; WCAG 2.2 AA target with manual keyboard review. |
| Performance | Lighthouse on production build | Performance ≥90 per agreed core route and device mode; detailed conditions below. |
| Dependency security | npm audit and approved dependency review once a lockfile exists | Record exact package/tool versions, findings, disposition, and retest. No dependency installation/audit in M1.2. |
| Privacy/security | RLS, RPC privilege, auth, messaging and report access tests | All unauthorized paths denied, public email excluded, rate/block checks non-bypassable, moderator roles non-self-grantable. |
| Usability | Separate hallway and prospective-client protocols | Actual consented participants, dates, tasks, timings, sample limits, and anonymized feedback only. No sessions in M1.2. |
| AI-assisted review | GitHub Copilot-assisted review plus developer disposition | Preserve actual prompt, returned findings, human decision, corrections, and retest. Copilot is supplementary, not a test oracle. |

## Approved product targets

These are targets, not measured results:

- Partner discovery median time **under 300 seconds**.
- Lighthouse performance **at least 90**.
- Lighthouse accessibility **at least 95**.
- **Zero serious or critical axe-core violations**.
- Core responsive layouts without horizontal overflow at 360 CSS px and 1280 CSS px.

## Reproducible accessibility and performance conditions

### Lighthouse

After an application and production preview exist:

1. Build the production bundle; record commit/revision, Node, package manager, browser, Lighthouse version, and build command.
2. Test the agreed core routes at 360×800 mobile and 1280×800 desktop.
3. Use cold cache and the documented default Lighthouse throttling; record any deviations and all settings.
4. Run three independent checks for each route/device mode; report every score and the median per route/mode.
5. Performance median must be ≥90 and accessibility median ≥95 for each agreed route/device mode. Do not average away a failed route or device mode.
6. Preserve reports without personal data; do not claim a target met until the actual run succeeds.

### axe-core and manual accessibility

- Record axe-core version, page route, viewport, state, and impact for each finding.
- Check the core registration, discovery/filter, profile, inbox/conversation, report, and deletion flows.
- Acceptance is zero serious/critical findings. Remediate and rerun after changes.
- Add keyboard-only checks for focus order/visibility, dialog focus, labels, error association, live regions, reduced motion, and responsive reflow.
- Contrast must be checked for actual foreground/background pairs and meaningful controls, not inferred from token names. Record computed WCAG ratios and the required threshold: 4.5:1 normal text; 3:1 large text and meaningful controls/graphics.

### M1.2 palette contrast verification

The approved palette was calculated using WCAG 2.x relative luminance (sRGB channel linearization and `(Llighter + 0.05) / (Ldarker + 0.05)`). These are computed color-pair results, not a Lighthouse/axe application test.

| Foreground on background | Computed contrast | WCAG AA use |
|---|---:|---|
| `#172033` on `#FFFFFF` | 16.27:1 | Normal text — passes 4.5:1 |
| `#172033` on `#F8FAFC` | 15.55:1 | Normal text — passes 4.5:1 |
| `#475569` on `#FFFFFF` | 7.58:1 | Normal text — passes 4.5:1 |
| `#475569` on `#F8FAFC` | 7.24:1 | Normal text — passes 4.5:1 |
| `#FFFFFF` on `#0F766E` | 5.47:1 | Button text — passes 4.5:1 |
| `#FFFFFF` on `#115E59` | 7.58:1 | Hover button text — passes 4.5:1 |
| `#1D4ED8` on `#FFFFFF` | 6.70:1 | Link/focus text — passes 4.5:1 |
| `#B42318` on `#FFFFFF` | 6.57:1 | Error text — passes 4.5:1 |
| `#166534` on `#FFFFFF` | 7.13:1 | Success text — passes 4.5:1 |
| `#854D0E` on `#FFFFFF` | 6.85:1 | Warning text — passes 4.5:1 |
| `#172033` on `#E8A15B` | 7.50:1 | Accent text pairing — passes 4.5:1 |
| `#64748B` on `#FFFFFF` | 4.76:1 | Essential control outline — passes 3:1 |
| `#64748B` on `#F8FAFC` | 4.55:1 | Essential control outline — passes 3:1 |
| `#CBD5E1` on `#FFFFFF` | 1.48:1 | Fails as essential control outline; use for decorative dividers only |
| `#94A3B8` on `#FFFFFF` | 2.56:1 | Fails 3:1 control-outline target; replaced by `#64748B` in wireframes |

The wireframe input/select borders use `#64748B`; `#CBD5E1` remains for non-essential card/divider outlines. Color-only status is not used. Recompute the final rendered palette if tokens change.

## Privacy and security validation matrix

Use only fictional records and a local/test Supabase project approved for testing. At minimum test:

- Anonymous public read returns explicit profile fields and opted-in contact fields only; no auth email, DOB, home address, private notes, report data, or service credentials.
- Profile owner can update own data; anonymous and other-user writes fail at the database boundary.
- Verified + 18+ attested users can initiate; unverified, non-attested, anonymous, self-target, and blocked initiation attempts fail.
- Concurrent/repeated creation for a canonical user pair results in one two-person conversation; third participant and self-pair fail.
- Participant reads/writes work; nonparticipants cannot query history, send messages, or subscribe to Realtime.
- Direct message table inserts cannot bypass rate limits or either-direction block checks.
- Blocking preserves existing authorized history but prevents sending both ways; unblocking one directional row leaves an opposite-direction block effective.
- Reporter and reported player cannot read report cases or reporter identity; authorized admin can review/resolve; ordinary users cannot self-grant moderator status.
- Duplicate-report handling enforces one unresolved report per reporter and exact subject without disclosing case state or other reporters.
- Deletion request does not imply immediate deletion; retention/deletion policy is a pre-release gate.

## GitHub Copilot-assisted review protocol

When code exists, use a task-bounded prompt such as:

> Review only the approved PingPal diff for authorization and privacy defects affecting [specific requirement IDs]. Do not make changes. Trace each finding to the exact changed line and relevant requirement; distinguish exploitable defects from suggestions; state assumptions and tests needed. Do not infer that a test passed.

Record the exact prompt actually used, actual response/findings, human disposition, any approved correction, and retest command/result. Do not pre-populate hypothetical findings as actual. Copilot reviews must not send repository code or credentials to an unapproved external system.

## M1.2 evidence register

No application or product tests are executed in M1.2. The completion report/session record will list only actual documentation, link, SVG/XML, and contrast checks, including command/output status. Lighthouse, axe-core against an application, unit/integration/E2E, dependency audits, RLS tests, auth/messaging privacy tests, and participant studies remain **not run** until their dependencies and approvals exist.

## M1.3 technical-foundation evidence — 2026-11-30

After the focused M1.3 code review and the authorized corrections, these local checks were run:

| Command/check | Outcome |
|---|---|
| `npm run lint` | Passed |
| `npm run typecheck` | Passed |
| `npm run test:unit` | Passed: 3 test files, 8 tests |
| `npm run build` | Passed: Vite 8.4.0 transformed 99 modules |
| `npm run test:e2e` | Passed: 5 Playwright tests |
| axe-core at 1280×800 | No serious or critical violations on the landing state |
| axe-core at 360×800, navigation closed and open | No serious or critical violations in either state |
| Mobile closed-menu keyboard focus check | Passed: Tab from the menu button skips the hidden navigation links and focuses the first landing-page action |

The mobile checks also verify that `aria-controls` resolves to the mounted navigation element, `aria-expanded` matches the closed/open state, and the navigation links are hidden or visible as expected. The hidden state uses the native `hidden` attribute, removing its links from sequential keyboard focus.

The CI workflow now selects `ubuntu-24.04` instead of the rolling `ubuntu-latest` label. This improves runner-version reproducibility, but GitHub-hosted images continue to receive updates and are not immutable. Action SHA pinning is deferred to M5. No hosted CI run was triggered; this evidence is from local checks only.

No Supabase project, credentials, database/RLS tests, authentication/profile/discovery/messaging/moderation tests, Lighthouse run, dedicated dependency-security review, or usability study was performed. These results validate only the M1.3 technical foundation and do not establish product, backend-security, or release readiness.

## M2 implementation evidence — 2026-12-01

| Command/check | Outcome |
|---|---|
| `npm ci` | Passed: 261 packages installed; zero npm vulnerabilities reported |
| `npm run lint` | Passed |
| `npm run typecheck` | Passed |
| `npm run test:unit` | Passed: 6 test files, 24 tests |
| `npm run build` | Passed |
| `npm run test:e2e` | Passed: 8 Playwright tests |
| `git diff --check` | Passed |
| `npx supabase --version` | Passed: CLI 3.5.0 |
| Docker Desktop/Linux engine verification | Passed for database-only startup after disabling broken optional services. Host and Docker engine are `linux/amd64`/`x86_64`; no `DOCKER_DEFAULT_PLATFORM` was initially set. `storage-api:v1.103.0` was found to contain a zero-byte `/usr/local/bin/docker-entrypoint.sh`; pg-meta and Studio also reproduced `exec format error` in this environment |
| `npx supabase db reset` | Passed: migration `20261201000000_m2_auth_profiles.sql` applied to PostgreSQL 17.12 |
| `npx supabase test db` | Passed: 2 SQL test files, 38 assertions |
| Direct PostgreSQL verification | Passed: `postgresql://postgres:postgres@127.0.0.1:54322/postgres`; database container was healthy and reported PostgreSQL 17.12 |
| Stockholm project identity | Passed: `pingpal-dev-eu` / `bmkyrrglpkvudzkcckha` / `eu-north-1`; London project was not linked or modified |
| Hosted migration | Passed: `20261201000000_m2_auth_profiles.sql` applied and listed locally/remotely |
| Hosted publishable-key verification | Passed: CLI API-key list identified the configured key as publishable for the Stockholm project |
| Hosted public profile RPC | Passed: anonymous HTTP 200, empty list with no profile fixtures |
| Hosted anonymous profile-write denial | Passed: HTTP 401 / `42501` permission denied |
| Hosted manual browser account/profile checks | Passed as developer-reported manual validation: fictional registration/email verification, login/logout/session restoration, profile creation/editing, contact visibility/profile ownership and deletion-request submission |
| Hosted limitation | Email SMTP/delivery robustness and fully automated hosted E2E evidence remain pending controlled email-provider setup; the manual test used an existing fictional verified account |

## M3 implementation evidence — 2026-12-02

| Command/check | Outcome |
|---|---|
| `npm run lint` | Passed after M3 source corrections |
| `npm run typecheck` | Passed |
| `npm run test:unit` | Passed: 34 tests across 8 test files |
| `npm run build` | Passed: Vite production build; emitted a 599.96 kB JavaScript chunk warning above the 500 kB advisory threshold; track bundle optimization for M5 |
| `npm run test:e2e` | Passed: 11 Playwright tests, including 3 M3 discovery/profile/axe checks |
| `npx supabase db reset` | Passed with M2 and M3 migrations |
| `npx supabase test db` | Passed: 61 pgTAP assertions across M2/M3 database suites |
| Hosted migration | Passed: `20261202000000_m3_player_discovery.sql` applied to `pingpal-dev-eu` only |
| Hosted migration parity | Passed: local and remote migration lists both include `20261201000000` and `20261202000000` |
| Hosted public discovery | Passed: anonymous HTTP 200 with fictional existing profile and no private fields |
| Hosted combined filter test | Passed: partial name + Tallinn + Tennis + Beginner returned one profile |
| Hosted same-row mismatch test | Passed: Tallinn + Tennis + Advanced returned no profile |
| Hosted profile detail | Passed: anonymous HTTP 200 with allowlisted profile/sport/contact fields only |
| Hosted privacy | No registration email or private contact was returned; no automated hosted RLS table probes outside the public RPCs were claimed |

M3 final human approval was granted on 2026-12-02. Remaining M3 release gates: hosted usability, broader security review, Lighthouse/performance, real consented usability, email-delivery/SMTP robustness and any future manual visual validation.

### M3 GitHub Actions failure and correction status

GitHub Actions run [46932361425](https://github.com/NAnneDorcas/pingpal/actions/runs/46932361425), for commit `9cebe11019db35fb80c95893c9df37a90ec84b26`, completed with 9 Playwright tests passed and 2 M3 discovery tests failed. Both failures timed out waiting for the fictional “Mira Kask” result/profile. Earlier workflow stages (database reset/tests, lint, type-check, unit tests and production build) succeeded.

The workflow started local Supabase but did not pass `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` to the Vite server used by Playwright. `getSupabaseClient()` returns `null` when those variables are absent, so the discovery API throws before the browser reaches the RPC requests intercepted by the E2E mocks. This diagnosis is based on the Actions job log, workflow configuration, client implementation and E2E mock setup.

Correction: Playwright now supplies a fixed, non-secret `.invalid` Supabase URL and test-only `sb_publishable_...` key to its Vite server, independent of `.env.local` and hosted credentials. The login E2E test stubs the Auth rejection; discovery RPC mocks supply fictional data. Populated discovery content is awaited before desktop/mobile axe scans. Local `npm run test:e2e` passed all 14 tests, including populated discovery accessibility checks. The workflow also now runs the independent-connection database suite.

The historical Actions run remains failed. A new GitHub-hosted run has not been triggered; verifying the workflow change on GitHub requires a future authorized push. Local Playwright and database checks passed with the same checked-in configuration and scripts.

## M4 implementation evidence — 2026-12-02

| Command/check | Outcome |
|---|---|
| `npm run lint` | Passed |
| `npm run typecheck` | Passed |
| `npm run test:unit` | Passed: 42 tests across 10 test files |
| `npm run build` | Passed: Vite production build |
| `npm run test:e2e` | Passed: 14 Playwright tests across M2/M3/M4 |
| `npx supabase db reset` | Passed with M2, M3 and M4 migrations |
| `npx supabase test db` | Passed: 113 pgTAP assertions across M2/M3/M4 suites, including the rolling-window correction |
| `npm run supabase:test:concurrency` | Passed against the isolated local database using independent `psql` backends; scenarios and measured outcomes below |
| Hosted M4 migration | Passed: `20261203000000_m4_messaging_safety.sql` applied only to `pingpal-dev-eu` |
| Hosted rolling corrective migration | Passed: `20261203000001_m4_rolling_rate_limit.sql` applied only to `pingpal-dev-eu` |
| Hosted migration parity | Passed: local and remote migration lists include M2/M3/M4 migrations |
| Hosted anonymous inbox probe | Passed: HTTP 401 / `42501` permission denied |
| Hosted anonymous send probe | Passed: HTTP 401 / `42501` permission denied |
| Hosted anonymous moderator-list probe | Passed: HTTP 401 / `42501` permission denied |

### Independent-connection database concurrency results

The test harness launches separate `psql` processes inside the local `supabase_db_pingpal` container and asserts distinct PostgreSQL backend PIDs for concurrent operation batches.

- Conversation creation: 12 concurrent connections returned one canonical conversation ID and left exactly one pair row.
- Sender-wide rate limit: 30 concurrent sends from one sender across two conversations yielded exactly 20 accepted messages/events and 10 explicit rate-limit rejections; rejected sends created no rows.
- Message sequencing: 18 concurrent sends received and persisted the contiguous sequence `1..18`.
- Rolling-window expiry: 20 events exactly 60 seconds old and 1 microsecond beyond expiry were cleaned and allowed a send; events 1 microsecond inside the window were retained and rejected the send.
- UTC-minute boundary: 20 events at the previous UTC minute's final microsecond remained in the rolling window and caused rejection.
- Send/block race: an independent send connection was observed waiting on the pair advisory lock while a block transaction held it; after block commit, the send was rejected and no message was inserted.

## M4 targeted developer-reported hosted validation — 2026-12-02

The developer reported successful browser validation using three fictional accounts:

- Private conversation creation and two-party messaging.
- Realtime delivery and reconnection.
- Sequence-ordered messages, unread counts and monotonic read markers.
- An unrelated third account could not read, send to or subscribe to the conversation.
- Bilateral blocking, unblocking and existing history behavior.
- Profile and message report submission.
- Duplicate unresolved profile/message report prevention.
- Moderator review and resolution.
- Ordinary accounts denied moderator access.

These are actual developer-reported manual observations, not automated Playwright or hosted database test execution. The developer did not provide private passwords or credentials.

Remaining M4 gates:
- Automated authenticated hosted flows and automated hosted Realtime delivery/reconnection tests.
- Comprehensive security review/penetration testing, Lighthouse/performance and real-user usability validation.

The developer-reported manual participant-isolation, Realtime, block/report and moderator checks above are successful reports, but are not independent or automated evidence. The hosted anonymous HTTP probes do not substitute for those authenticated checks.

## M4 final human approval — 2026-12-02

The developer approved M4 — Private Messaging and Safety on 2026-12-02. Approval accepts the milestone and the evidence recorded here; it does not convert developer-reported hosted browser observations into automated results or mark unperformed hosted authenticated/Realtime, broader security, performance, usability, SMTP, moderation-operations, retention/deletion or legal checks as passed.

The M3 GitHub Actions correction is implemented and locally validated: the Playwright server gets deterministic fake Supabase public configuration, auth is mocked, and discovery axe tests wait for populated fictional results. Local Playwright passed 14/14. A successful GitHub-hosted run remains pending; no push was performed.

The production build passes but warns that the JavaScript chunk is 599.96 kB, above Vite's 500 kB advisory threshold. Preserve bundle/code-splitting optimization as an M5 performance task.

## M2 final human approval — 2026-12-02

The developer approved M2 — Authentication and Player Profiles on 2026-12-02.

Approval applies to the implementation and the recorded validation evidence only. It does not convert developer-reported manual browser validation into automated test execution, or convert pending email-delivery/SMTP, broader security and usability checks into passed checks.

## Release-gate dependencies

Before real users: select age-assurance method if stronger than self-declaration; approve rate thresholds/abuse operations; report categories, moderator authorization and operational workflow; account/message/report retention and deletion; applicable legal/privacy obligations; and an EU hosting region. Record these as decisions before configuring services or claiming release readiness.
