# PingPal validation strategy

The canonical requirements and planned case IDs are in [REQUIREMENTS.md](./REQUIREMENTS.md); execution detail is in [TESTPLAN.md](./TESTPLAN.md), and research protocols are in [USABILITY_TEST_PLAN.md](./USABILITY_TEST_PLAN.md).

## Status

This document records the approved validation strategy established in M1.2 and actual evidence through M5, which is currently in progress for a controlled academic demonstration. M1.1–M4 are approved; M5 has no final human approval. Evidence categories are kept separate: automated local tests, hosted probes, developer-reported manual checks, security review, performance results, and unperformed/human-gated checks. Approval does not convert unperformed validation into passed results.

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

The historical run 46932361425 remains failed. The correction was subsequently exercised in GitHub Actions run [46963588322](https://github.com/NAnneDorcas/pingpal/actions/runs/46963588322), which succeeded through database reset/tests, concurrency tests, lint, type-check, unit tests, production build, and browser/accessibility smoke tests. This is GitHub-hosted confirmation of the correction, not a result for the later uncommitted M5 changes.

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

The M3 GitHub Actions correction is implemented, locally validated, and confirmed by successful GitHub Actions run 46963588322. The Playwright server gets deterministic fake Supabase public configuration, auth is mocked, and discovery axe tests wait for populated fictional results. Local Playwright passed 14/14. No push was performed in this M5 session.

The production build passes but warns that the JavaScript chunk is 599.96 kB, above Vite's 500 kB advisory threshold. Preserve bundle/code-splitting optimization as an M5 performance task.

## M2 final human approval — 2026-12-02

The developer approved M2 — Authentication and Player Profiles on 2026-12-02.

Approval applies to the implementation and the recorded validation evidence only. It does not convert developer-reported manual browser validation into automated test execution, or convert pending email-delivery/SMTP, broader security and usability checks into passed checks.

## M5 implementation and validation — 2026-12-02

At this point in the 2026-12-02 pre-deployment validation, M5 had been accelerated to a controlled academic demonstration, not unrestricted public production. Vercel Hobby was preferred; the existing Stockholm Supabase development project was reused. The two ACL migrations were applied to that project after explicit approval. No separate `pingpal-demo-eu` project was created. Vercel project/environment state was not yet verified because dashboard authentication and deployment had not occurred; the later 2026-12-03 deployment evidence is recorded below.

### Automated local results

| Command/check | Outcome |
|---|---|
| `npm run lint` | Passed on the final source changes |
| `npm run typecheck` | Passed on the final source changes |
| `npm run test:unit` | Passed: 43 tests across 10 files |
| `npm run test:e2e` | Passed: 14 Playwright tests, including populated fictional discovery, M2/M3/M4 regressions, mobile/desktop checks, and the corrected mobile keyboard-navigation assertion |
| `npx supabase test db` | Passed after both local ACL corrections: 184 pgTAP assertions across seven SQL files, including 36 internal-helper ACL assertions and 35 Unicode lookup-table ACL assertions. |
| `npm run supabase:test:concurrency` | Passed after the local ACL correction: 12 independent-connection conversation creates yielded one pair; 30 sender-wide concurrent sends across two conversations yielded 20 accepted; 18 concurrent messages received sequences 1–18; rolling expiry/boundary checks passed; send waiting behind a block was rejected. |
| `npm audit --audit-level=high` | Passed: zero vulnerabilities in the current locked PingPal dependency tree |
| `npm run build` | Passed: Vite 8.4.0; largest JavaScript chunk is 545.83 kB (159.67 kB gzip), down from 599.96 kB (177.73 kB gzip). Vite's 500 kB advisory remains. |
| `vercel.json` structural check | Passed local JSON parse and presence checks for 10 header rules; no Vercel platform/deployment validation |

These are local results. The E2E suite's Supabase endpoint/key are fixed non-secret mock values in Playwright configuration, independent of `.env.local` and hosted credentials. The production preview used empty Supabase configuration; discovery data and authenticated behaviors were not represented in Lighthouse by a live or seeded backend.

### Lighthouse production-preview results

Lighthouse 13.6.0 ran against the production preview at `http://127.0.0.1:4173/`, with simulated throttling and the requested 360×800 mobile / 1280×800 desktop viewports. Each cell below contains three independent process runs and the median.

| Route / viewport | Performance runs (median) | Accessibility runs (median) | Best Practices runs (median) | SEO runs (median) |
|---|---:|---:|---:|---:|
| Landing `/`, mobile 360×800 | 92, 90, 96 (**92**) | 100, 100, 100 (**100**) | 96, 96, 96 (**96**) | 91, 91, 91 (**91**) |
| Landing `/`, desktop 1280×800 | 100, 100, 100 (**100**) | 100, 100, 100 (**100**) | 96, 96, 96 (**96**) | 91, 91, 91 (**91**) |

The approved Lighthouse median thresholds are met for the indexable landing route in both tested viewport modes. These results do not establish scores for discovery, player profiles, or authenticated routes. The preview had no Supabase configuration or populated backend, so those route states were not represented in Lighthouse; populated fictional discovery and axe checks were instead exercised in Playwright. No Vercel-hosted headers or deployment behavior were tested.

### GitHub Actions

At the time this earlier validation was recorded, workflow run [46963588322](https://github.com/NAnneDorcas/pingpal/actions/runs/46963588322), run #5 on `main`, was the latest and concluded `success`. Its job steps for database reset, database/RLS tests, independent-connection concurrency, lint, type-check, unit tests, build, and browser/accessibility smoke tests all succeeded. The later M5 commit and CI evidence are recorded in the Vercel deployment section below.

### Stockholm hosted configuration — 2026-12-03

- Authenticated `supabase projects list` verified `pingpal-dev-eu`, project ref `bmkyrrglpkvudzkcckha`, region `eu-north-1` (Stockholm), active/healthy. The London project was not targeted.
- Before applying changes, remote migration history showed only `20261203000002_m5_internal_helper_execute_acl.sql` and `20261203000003_m5_unicode_lookup_table_acl.sql` pending. `npx supabase db push --linked --dry-run` listed exactly those two migrations. Following the developer's explicit approval, `npx supabase db push --linked --yes` applied exactly that pair. A subsequent `npx supabase migration list --linked` showed both IDs present remotely and locally.
- Read-only remote probes confirmed: anonymous direct execution of `pingpal_is_verified_eligible(uuid)` is false; authenticated direct execution of `pingpal_pair_lock(uuid,uuid)` is false; authenticated `send_message(uuid,text)` execution remains true; RLS is enabled on `unicode15_casefold_mappings`; anonymous INSERT on that lookup table is false. The complete role/function/table matrix is covered by local pgTAP tests; this is a focused hosted probe, not a full hosted authorization suite.
- Aggregate-only privacy check returned one Auth account, all account email-verification timestamps present, and one player profile. No email, profile, contact, message, or report values were queried. The developer specified the existing account is fictional for demonstration; its identity was not independently inspected. Reconsider using the project if this assumption changes.
- Local `.env.local` metadata inspection returned only `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY`; the URL host matches Stockholm, the key uses the publishable prefix, and no service-role/secret/password variable name is present. Values were not printed.

### Vercel setup status

- `vercel.json` parsed successfully and contains one SPA rewrite and ten header rules, including security headers and route-specific noindex headers.
- With explicit developer approval, Vercel Hobby project `pingpal` was created and deployed to Production at `https://pingpal-nine.vercel.app` from commit `e72dd48`. The generated hostname has a `-nine` suffix; the Vercel project itself is named `pingpal`.
- GitHub Actions run [47212225599](https://github.com/NAnneDorcas/pingpal/actions/runs/47212225599), run #6 on `main`, completed with `success` on the deployed commit. Database/RLS, independent-connection concurrency, lint, type-check, unit tests, production build, and browser/accessibility smoke-test steps all succeeded.
- The deployment uses only `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` in Production and Preview. The local `.env.local` remains ignored and untracked; no service-role, database-password, SMTP, or other private credential was configured in the frontend.
- Live `curl` probes returned HTTP 200 for `/`, `/players`, `/players/demo`, `/login`, and `/inbox`; the browser rendered the landing page, the fictional discovery result, and the login form. Unauthenticated navigation to `/inbox` redirected to `/login`.
- Live responses included `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: DENY`, `Permissions-Policy: camera=(), microphone=(), geolocation=()`, and `Strict-Transport-Security: max-age=31536000`. The landing route was not noindexed; `/players`, `/players/*`, `/login`, and `/inbox` returned `X-Robots-Tag: noindex, nofollow`.
- With explicit developer approval, `https://pingpal-nine.vercel.app/**` was added to the Stockholm Auth redirect allow-list. The Supabase Site URL remained `http://localhost:3000`; the dashboard still showed Confirm email enabled. The developer indicated sign-in was completed, but the browser session inspected after that report remained logged out and redirected `/inbox` to `/login`; authenticated sign-in is not independently verified. No email was sent or inspected during this check.
- The deployed landing page still states that discovery, accounts, and private messaging are unavailable/planned, while `/players` and `/login` render implemented features. This stale copy should be corrected before presenting the landing page as a current feature summary.

### Bundle optimization

Route-level lazy loading is implemented in `src/app/routePages.tsx`, with an accessible loading status in the shared shell. Compared with the recorded M4 baseline:

| Measurement | Before | After | Change |
|---|---:|---:|---:|
| Largest JS chunk, minified | 599.96 kB | 545.83 kB | −54.13 kB (−9.0%) |
| Largest JS chunk, gzip | 177.73 kB | 159.67 kB | −18.06 kB (−10.2%) |

The 500 kB advisory still appears, so optimization is partial rather than complete. No user-perceived performance claim is made from bundle size alone.

### Security and credential exposure

- `npm audit` found zero dependency vulnerabilities.
- `git check-ignore -v .env.local` confirmed `.env.local` is ignored; the tracked-file check listed only `.env.example`, not private environment files. No credential value was printed or entered into chat.
- A high-confidence credential-pattern scan of the non-ignored working tree and Git history diffs found no matches; the only sensitive-looking historical path was `.env.example`. The scan did not expose values. This is a targeted pattern scan, not proof that every possible secret format is absent.
- A prior local privilege inspection found that the internal `SECURITY DEFINER` helpers `pingpal_is_verified_eligible(uuid)`, `pingpal_pair_lock(uuid, uuid)`, and `pingpal_is_moderator(uuid)` lacked explicit restrictions on client/API-role execution. Corrective migration `20261203000002_m5_internal_helper_execute_acl.sql` revoked execution from `PUBLIC`, `anon`, `authenticated`, and `service_role` while retaining owner execution.
- The pre-correction helper exposure was triaged as high severity: arbitrary UUID calls could disclose eligibility/moderator predicates and the pair-lock helper could be abused for transaction contention. A separate local catalog inspection found both Unicode lookup tables had RLS disabled and writable API-role grants; this was triaged as medium severity because it allowed clients to alter shared normalization/search behavior. Both issues were corrected locally without editing previously applied migrations.
- Follow-up local catalog inspection found that `unicode15_casefold_mappings` and `unicode15_whitespace_codepoints` had RLS disabled and broad writable API-role grants. A separate corrective migration, `20261203000003_m5_unicode_lookup_table_acl.sql`, enables RLS, revokes broad grants, and gives `anon`, `authenticated`, and `service_role` SELECT-only access through explicit policies. The migration owner retains maintenance rights. Its 35 focused assertions passed.
- Both ACL migrations were applied to the isolated local database and then to the verified Stockholm project after explicit approval. They have not been applied to London or any other hosted project.
- A focused read-only M5 source security review covered the two corrective migrations and tests, related `SECURITY DEFINER` wrappers and grants, RLS/Realtime policies, and application authentication, messaging, and report authorization paths. It reported no actionable findings in the reviewed scope. This review did not access hosted projects or execute tests; its source findings are complemented by the independent local test runs recorded here.
- No penetration test, full hosted authorization matrix, authenticated hosted messaging/Realtime regression, or email-delivery test was completed. These remain distinct from the scoped source review, focused remote probes, and local automated tests.

### Hosting, privacy, and human validation

- The developer changed the accelerated M5 direction to reuse `pingpal-dev-eu` for a controlled fictional-data demonstration; no `pingpal-demo-eu` project was created. Aggregate-only checks found one verified Auth account and one profile. No identity data was inspected; the developer specified the account is fictional. London was not modified.
- Resend is preferred by the approved plan, but no provider account, sender domain, SMTP credential, email delivery, or SMTP robustness check was configured/run. No purchase was made.
- Consent materials and draft privacy/retention/account-deletion/moderation options are prepared in [USABILITY_TEST_PLAN.md](./USABILITY_TEST_PLAN.md) and [POLICY_REVIEW_DRAFTS.md](./POLICY_REVIEW_DRAFTS.md). No participant was recruited; neither the two-person hallway study nor the separate 3–5 player study was conducted.
- Hosted M2/M4 checks previously reported by the developer are retained as developer-reported manual evidence. No new authenticated hosted regression, browser Realtime test, hosted authorization matrix, email verification/SMTP test, or policy operation test was performed during M5.
- Vercel SPA fallback, security headers, and noindex rules were verified on the live Vercel host. `noindex` is not access control. The inspected browser session remained unauthenticated, so the authenticated application and email-verification flow are not claimed as tested.
- Privacy, retention, account-deletion processing, legal obligations, report categories, moderator staffing/escalation, and research-note retention remain unapproved.

### Final controlled-access verification — 2026-12-04

- The Vercel project settings showed **Require Log In** enabled for Vercel Authentication. The deployment scope had previously been **Standard Protection**, which leaves production domains public. Changed the scope to **All Deployments** and saved it; Vercel confirmed “Vercel Authentication updated.” This is available on Hobby and did not require a paid upgrade.
- Exact unauthenticated probes:
  - `curl.exe -sS -o NUL -w 'root HTTP %{http_code}; redirect=%{redirect_url}\n' 'https://pingpal-nine.vercel.app/'` — HTTP 302 to Vercel SSO.
  - `curl.exe -sS -o NUL -w 'players HTTP %{http_code}; redirect=%{redirect_url}\n' 'https://pingpal-nine.vercel.app/players'` — HTTP 302 to Vercel SSO.
- In the authenticated Vercel team-member browser session, `/players` loaded one profile from the Stockholm Supabase backend and `/login` rendered the PingPal email/password form. This confirms the protected frontend routes and discovery-to-Supabase read path; it does not verify PingPal sign-in.
- The previously recorded aggregate-only Stockholm inspection found one verified Auth account and one profile. The developer designated the account/profile as fictional. This session did not inspect identity or private account, contact, message, or report contents. The fictionality conclusion relies on that developer attestation, not independent identity verification.
- Vercel Authentication gates the Vercel-hosted frontend. It does not replace Supabase RLS or prevent direct access to data intentionally public through the discovery API; use fictional data only. No active shareable links were listed in the project settings.
- The Stockholm Auth redirect allow-list includes `https://pingpal-nine.vercel.app/**`; the Site URL remains `http://localhost:3000`, and email confirmation remains enabled. No PingPal credentials were submitted; successful authenticated app sign-in and email delivery remain unverified.

### Release-readiness status

**Complete for the accelerated controlled academic-demo scope only; not ready for unrestricted public production.** The production deployment is now gated behind Vercel Authentication for all deployment URLs, and the two approved ACL migrations are applied to Stockholm and confirmed by migration history and focused remote probes. Additional Lighthouse and bundle work, comprehensive security/penetration testing, hallway/prospective-player studies, custom SMTP, authenticated PingPal sign-in, and comprehensive legal-policy review are explicitly deferred or unverified. These are known limits, not passed checks.

## Release-gate dependencies

Before real users: decide age assurance if stronger than self-declaration; define report-submission abuse controls; approve report categories, moderator authorization and operational workflow; define account/message/report and research-note retention/deletion; review applicable legal/privacy obligations and data-residency/backup locations; verify hosting response headers and indexing; complete hosted authenticated testing; and conduct consented usability evaluation. Record decisions and evidence before claiming any release readiness.
