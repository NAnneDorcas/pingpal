# Project learnings

This file is maintained throughout development. Add dated observations only when they are supported by actual repository work, review, or testing. Separate observed facts from interpretations and proposed follow-up. Do not manufacture lessons or user feedback.
For product facts and approved scope, use the canonical [PingPal product definition](./PRODUCT.md).
Each dated entry records the state at that time; later entries supersede earlier next-step notes.

## 2026-11-30 — M1.1 documentation and governance

### Verified observations

- The target repository was `NAnneDorcas/pingpal`, at its initial commit with only `.gitignore` and `README.md` tracked before M1.1. No application or test setup was present.
- The initial README described a Claude Code workflow. The developer selected GitHub Copilot for the new rework, so the README now distinguishes the prior statement from the current workflow.
- The product baseline numbers are estimates supplied in the product brief; no measurement method or participant evidence was supplied.

### Lessons and follow-up

- Confirming the exact repository before edits prevented accidental work in the unrelated active workspace.
- Split foundation work into separately approved documentation, UX/architecture, and technical stages so product decisions can be reviewed before code is introduced.
- Keep the event-storming model explicitly hypothetical until validated with the team; it must not be presented as user research or a completed workshop.
- Next: obtain developer review of M1.1, then wait for separate approval before M1.2.

## 2026-11-30 — M1.1 documentation review and corrections

### Verified observations

- The separate documentation review identified that the approved planning artifact was not yet preserved in the repository, milestone status wording had become inconsistent, and the documentation did not fully reflect the approved privacy, reporting, filtering, and validation decisions.
- The developer approved a documentation-only correction scope and explicitly kept M1.2/M1.3, application initialization, commits, pushes, and deployment out of scope.
- `docs/PRODUCT.md` is now designated as the canonical product definition. The requirements baseline contains 18 functional requirements, 15 non-functional requirements, and 16 user stories; each is linked to planned implementation tasks and test cases.
- Validation findings for this correction are recorded in the accompanying session record. No product tests, usability sessions, application build, or feature implementation were performed.

### Lessons and follow-up

- A canonical product source and consistent status statements reduce drift between planning, roadmap, and feature requirements.
- A privacy/security decision that is not fully specified should be separated into an approved product requirement and a clearly marked pending implementation/release decision—for example, the 18+ rule is fixed while its age-assurance method remains pending.
- Report access, duplicate handling, retention, deletion, and rate limits must distinguish approved constraints from proposed operational details.
- Next: present the completed documentation corrections and validation report; wait for final M1.1 approval. Do not start M1.2 or M1.3 without separate approval.

## 2026-11-30 — Final M1.1 approval

### Verified observations

- The developer reviewed the M1.1 correction report and approved M1.1 — Documentation and Governance.
- Remaining policy and operational decisions were accepted as pending, subject to resolution before their respective implementation or release gates.
- This approval does not authorize M1.2, M1.3, a commit, or a push. No application tests or usability studies were performed as part of recording the approval.

### Follow-up

- Update milestone status and decision/session records to reflect approval.
- Perform the final documentation consistency and Git status checks, then provide the commit-ready file list.
- Wait for separate approval before beginning M1.2 or M1.3.

## 2026-11-30 — M1.2 UX and architecture design

### Verified observations

- The developer authorized M1.2 documentation/design only and explicitly prohibited application initialization, migrations, live Supabase configuration, commit, push, and deployment.
- The approved refinements include 18+ self-declaration (not age verification), no DOB collection, specified profile fields and contact methods, display-name search, unique two-person conversations, self-message rejection, directional unblocking, report privacy/neutral confirmation, and PostgreSQL RPC plus RLS.
- M1.2 documentation now includes UX, architecture/schema/security, validation and test plans, separate hallway and prospective-client protocols, fourteen paired player-flow SVG wireframes, one supplementary restricted moderator wireframe, and six architectural SVG diagrams.
- Palette contrast calculations found that `#94A3B8` on white is 2.56:1; control outlines were changed to `#64748B`, which computes to 4.76:1 on white and 4.55:1 on the page canvas. Decorative `#CBD5E1` on white is 1.48:1 and is not specified as an essential control outline.
- Browser previews rendered the player-discovery wireframe and ERD. No participant study, application test, RLS policy, migration, or Supabase project was created.

### Lessons and follow-up

- Keep self-declaration distinct from age verification in registration language and server-side requirements; do not collect DOB as a substitute.
- Public views and optional contacts need separate, explicit field boundaries; frontend route guards cannot authorize database or Realtime access.
- Contrast must be checked for control boundaries as well as text; a palette divider color should not be reused as an essential input outline without measuring it.
- Search normalization, short-bio length, contact-toggle granularity, and report extra-context/resolved-case handling remain design proposals requiring review before implementation.
- M1.2 is prepared but not finally approved; wait for developer review. M1.3 and all application implementation remain out of scope.

## 2026-11-30 — M1.2 correction pass after independent review

### Verified observations

- The developer authorized the targeted design corrections and kept application initialization, migrations, live Supabase configuration, M1.3, commits, pushes, and deployment out of scope.
- The approved search, text-length, password, contact-visibility, and initials-avatar decisions are now reflected in the product and requirements. The earlier proposals recorded above were resolved; Unicode data-version parity and the exact initials-extraction convention remain implementation prerequisites.
- The design specifies canonical user-pair transaction locks shared by send/block/unblock/conversation creation, atomic per-sender rate-window reservation, monotonically increasing per-conversation message sequences, participant-specific monotonic read markers, and exact-subject report deduplication through separate partial unique indexes.
- In the integrated browser, all 13 SVGs changed in this correction pass plus `login.svg` rendered and were visually inspected. This included the five previously partial files; profile creation and editing were inspected in detailed desktop and mobile crops. Other seven unchanged SVGs were not re-rendered in this pass; their prior review status is retained rather than represented as new inspection.
- Python's standard-library XML parser accepted all 21 wireframe and diagram SVGs. A bounded reference check found no external SVG resources or unresolved internal references.
- A bounded Markdown check covered 21 Markdown files and 138 local link targets; no missing paths or trailing-whitespace lines were found. `git diff --check` passed.
- Manual traceability review confirmed all 19 functional requirements, 18 non-functional requirements, and 16 user stories have planned screen, architecture/control, or test-plan coverage. This is documentation review, not application test execution.

### Lessons and follow-up

- A full-SVG overview can hide mobile-panel clipping when the integrated browser viewport is narrower than the SVG. Inspecting separate viewBox crops made the profile desktop and mobile controls, validation, and status states legible.
- Distinguish exact-subject report deduplication from case-linking or evidence aggregation; the latter remains unspecified under the approved retention policy.
- XML validity and a successful browser render are separate checks. Both were recorded, alongside explicit file lists and limitations.
- Final M1.2 human approval remains pending. Stronger age assurance, numeric rate thresholds, moderation operations, retention/deletion processing, legal/privacy obligations, and the exact EU hosting region remain pending at their specified gates.
- No application, database migration, Supabase project, participant study, or product test was created or run.

## 2026-11-30 — M1.2 final approval

### Verified observations

- The developer approved M1.2 — UX and Architecture after reviewing the reported corrections and design validation.
- This approval closes the M1.2 design/documentation review gate only. M1.3 remains unstarted, and application, security, and usability testing has not been performed.
- Stronger age assurance, numerical messaging rate limits, moderation operations, data retention and account-deletion processing, legal/privacy obligations, and the exact EU hosting region remain pending for their respective implementation or release gates.

### Lessons and follow-up

- Keep milestone approval distinct from implementation and test completion; an approved design does not establish that its controls or product behavior have been built or tested.
- Next: await separate authorization before starting M1.3.

## 2026-11-30 — M1.3 technical foundation implementation

### Verified observations

- The developer authorized M1.3 implementation with Node.js 24.15.0 and npm 11.13.0, required reproducible `npm ci`, the approved teal/navy S-01 landing page, optional Supabase setup, unit/E2E/accessibility/CI checks, and explicitly excluded M2 functionality, live Supabase configuration, commit, push, and deployment.
- On 2026-11-30, the developer approved M1.3 after accepting the targeted review corrections and validation report; M1.1, M1.2, and M1.3 are now approved, completing Milestone 1. M2 remains unstarted.
- The application foundation, responsive landing page, accessible navigation, honest deferred routes, optional lazy Supabase client, test setup, npm lockfile, CI workflow, and local setup guide were implemented. No authentication, migrations, functional profiles/discovery, messaging, or moderation were added.
- `npm ci` succeeded with 253 packages added and npm reported zero vulnerabilities. The first final `npm ci` attempt failed with Windows `EPERM` while unlinking the Lightning CSS native module because the Vite development server was still running; stopping Vite released the file and the retry succeeded.
- `npm run lint`, `npm run typecheck`, `npm run test:unit` (3 files, 8 tests), `npm run build`, and `npm run test:e2e` (4 Playwright tests) all passed on the final implementation.
- The Playwright suite verified approved content, mobile-menu navigation to an honest deferred page, no horizontal overflow at 360×800 and 1280×800, and no serious or critical axe-core violations on the landing state.
- The running page was visually inspected from browser screenshots captured at 360×800 and 1280×800. The mobile page stacks the calls to action and content card; desktop shows horizontal navigation, a two-column hero, and a three-card sports section. Neither viewport had horizontal overflow.
- The browser was started without Supabase credentials and rendered the landing page. This validates startup without credentials, not connectivity or authorization against a Supabase project.
- GitHub Actions CI configuration was added but no hosted workflow run was triggered or observed. Lighthouse, a separate dependency audit, security/RLS tests, real-user usability testing, and M2 feature tests were not run.
- A focused code review identified that the Supabase client passed all of `import.meta.env`, the collapsed mobile menu pointed `aria-controls` at an unmounted element, the axe smoke test covered only the default desktop viewport, and CI used the rolling `ubuntu-latest` label.
- The authorized correction now projects only the approved Supabase URL and publishable-key variables, keeps the mobile navigation mounted with the native `hidden` state, tests axe in mobile open/closed states and verifies hidden links are skipped by keyboard focus, and selects `ubuntu-24.04`. The latter improves reproducibility but does not freeze the hosted image; action SHA pinning remains deferred to M5.
- After these corrections, `npm run lint`, `npm run typecheck`, `npm run test:unit` (3 files, 8 tests), `npm run build` (99 modules), and `npm run test:e2e` (5 tests) all passed. Mobile axe scans found no serious or critical violations with navigation both closed and open.

### Lessons and follow-up

- On Windows, a running Vite process can hold a native dependency file and prevent `npm ci` from replacing it; stop local processes before performing a clean reinstall.
- `npm ci` provides a reproducibility check against the committed lockfile; record the successful result separately from an earlier failed attempt and its cause.
- Automated responsive overflow checks complement, but do not replace, visual inspection at the approved viewport sizes.
- Test accessibility in the actual responsive states: a desktop scan will not exercise controls hidden at desktop breakpoints.
- Passing only the explicitly approved environment values to configuration code reduces the impact of future accidental `VITE_` variables.
- M1.3 was approved on 2026-11-30, completing Milestone 1. Hosted CI, Lighthouse, security/RLS, usability, and other unperformed checks remain unrun; milestone approval does not satisfy those release gates. Do not start M2 or commit, push, or deploy without separate authorization.

## 2026-12-01 — M2 implementation and Docker engine recovery

### Verified observations

- Docker Desktop was restarted, WSL's `docker-desktop` distribution remained running, and both Docker named pipes existed. Docker Desktop and the Linux engine were not fully initialized: `_ping` continued to return HTTP 500 and the init control API did not respond.
- Supabase CLI 3.5.0 was pinned, local configuration was initialized, migrations and database tests were prepared, and Supabase startup was attempted repeatedly. No migration, RLS policy, or database test was executed successfully.
- React/TypeScript UI, auth, profile, migration, and test changes were implemented and passed lint, type-check, unit, production-build, and Playwright validation.
- The initials implementation uses `Intl.Segmenter` grapheme boundaries when available and a code-point fallback, applies NFC normalization, trims/collapses token whitespace, preserves scripts, and uses a generic fallback. It is exposed through one reusable avatar component for future profile/discovery/messaging surfaces.

## 2026-12-02 — Hosted Stockholm M2 validation

### Verified observations

- Supabase CLI identified `pingpal-dev-eu` (`bmkyrrglpkvudzkcckha`) as active and healthy in `eu-north-1`.
- The London `pingpal-dev` project was not modified or linked.
- Migration `20261201000000_m2_auth_profiles.sql` was applied to the Stockholm project.
- The public `get_public_player_profiles` RPC returned HTTP 200 and `[]` anonymously.
- Anonymous `save_player_profile` returned HTTP 401 with permission denial `42501`.
- The publishable key was verified by the authenticated CLI API-key list and accepted by hosted registration.
- Developer-controlled browser validation confirmed fictional registration/email-verification, login/logout/session restoration, profile creation/editing, contact privacy/ownership and deletion-request submission.
- The developer reported a minor save-feedback limitation: profile save success was not immediately clear enough.

### Follow-up

- Keep private credentials outside source control and chat.
- Update save feedback immediately and set the local update timestamp after a successful RPC response.
- Retain hosted Auth/SMTP configuration, real email delivery and usability conclusions as operational evidence rather than inferred application success.
- The hosted region choice was resolved to Stockholm (`eu-north-1`) for the future hosted development project. No hosted project or credentials were configured.

### Lessons and follow-up

- Docker UI/process availability does not prove that the Linux engine API is healthy. `/ping`, container inspection, and Supabase status must be verified before database work is reported as started.
- Keep migration and RLS test results separate from application/unit/E2E results; prepared SQL tests are not evidence of database execution.
- Retry database startup only after Docker's init control API and `_ping` respond successfully. Do not interpret this infrastructure failure as a migration defect.
- On Windows/x86-64, Docker and the Supabase CLI must be used with amd64 Linux image variants. A zero-byte entrypoint in `storage-api:v1.103.0` and broken pg-meta/Studio entrypoints were reproducible image defects in this environment. The database-only stack became usable after disabling Storage/Vector/Analytics and excluding optional broken UI/meta/edge services; this does not establish those services' compatibility.

## 2026-12-02 — M2 final human approval

### Verified observations

- The developer approved M2 — Authentication and Player Profiles on 2026-12-02.
- Automated local and hosted checks are recorded separately from developer-reported manual browser validation.
- Email-delivery/SMTP robustness, broader security testing and real usability evaluation remain outstanding and are not converted into passed results by milestone approval.
- M3, commit, push and public deployment remain unstarted or separately controlled.

### Lessons and follow-up

- Approval can close implementation scope while preserving separate release and operational gates.
- A milestone status should distinguish implementation acceptance, automated evidence, and manual validation to prevent unsupported completeness claims.

## 2026-12-02 — M4 private messaging implementation

### Verified observations

- M4 migration creation and database reset passed locally.
- The complete M2/M3/M4 pgTAP suite passed 113 assertions after the rolling-window corrective migration.
- Unit tests passed 42 tests and Playwright passed 14 tests.
- Migration `20261203000000_m4_messaging_safety.sql` was applied only to `pingpal-dev-eu` in Stockholm.
- Corrective migration `20261203000001_m4_rolling_rate_limit.sql` was applied only to that same approved project after separate approval. It replaces the fixed UTC-minute rule with a sender-wide rolling 60-second window.
- Hosted anonymous inbox, send and moderator-list RPC probes returned HTTP 401/`42501`, confirming anonymous execute denial.
- The pgTAP suite passed 113 assertions. A separate local concurrency harness used independent `psql` sessions and passed concurrent pair creation (12 backends), sender-wide rate enforcement across conversations (30 sends; exactly 20 accepted), sequencing (18 sends; 1..18), exact/near rolling expiry, previous-minute boundary, and a send/block advisory-lock race.
- The developer reported successful authenticated hosted browser checks with three fictional accounts for conversation creation/messaging, Realtime delivery/reconnection, ordering/unread/read markers, unrelated-account isolation, blocking/history, reports/deduplication, moderator review/resolution and ordinary-user moderator denial. These are manual reports, not automated test results.
- GitHub Actions run 46932361425 failed two discovery tests because its Playwright server lacked Supabase environment values, leaving the client uninitialized before RPC mocks. Playwright now supplies a fixed non-secret mock URL/key, mocks Auth, and waits for populated discovery data before accessibility scans. Local E2E passed all 14 tests; a GitHub-hosted rerun was not triggered.

### Lessons and follow-up

- Conversation pair and send/block operations must share one canonical advisory lock and approved lock order.
- Message ordering and unread state should rely on sequence, never timestamps.
- Direct table grants and direct writes must remain denied while narrow RPCs enforce eligibility, membership, blocks and rate limits.
- A fixed UTC-minute bucket does not satisfy a rolling rate-limit requirement. Use timestamped sender events with sender-wide serialization, then prove serialization with independent connections and an observed lock wait.
- Keep developer-reported hosted observations, anonymous API probes, local automated tests and unperformed hosted automation in distinct evidence categories.
- CI mocks of backend RPCs still require the application client to initialize; deterministic test-only configuration fixes local/CI reproducibility without `.env.local` or hosted credentials. The GitHub-hosted correction remains unverified until a future run.

## 2026-12-02 — M3 player discovery implementation

### Verified observations

- Unicode 15.1.0 C/F mappings were generated from the official Unicode data and used in both browser search keys and PostgreSQL mapping.
- Local migration reset and 61 pgTAP assertions across M2/M3 passed.
- Unit tests passed 34 tests across 8 files.
- Playwright passed 11 tests, including M3 desktop/mobile, profile and axe checks.
- The M3 migration was applied only to `pingpal-dev-eu` in Stockholm after explicit human approval.
- Anonymous hosted discovery and profile-detail RPC probes returned allowlisted public fields. An unmatched sport/skill pair returned no rows.

### Lessons and follow-up

- A server-maintained search key and a separately tested browser mapping are needed for parity; `lower()`/`ILIKE` alone is not sufficient for the approved full case-fold behavior.
- Public discovery should use narrow RPCs with explicit output rather than direct public base-table reads.
- Final M3 approval remains separate from Lighthouse, usability, broader security and email-delivery testing.

## 2026-12-02 — M4 final approval

### Verified observations

- The developer granted final human approval to M4 — Private Messaging and Safety on 2026-12-02.
- Approval preserves the evidence categories: automated local suites, hosted anonymous authorization probes, developer-reported authenticated manual checks, and unperformed hosted/security/performance/usability/email checks.
- The M3 Actions configuration correction is implemented and locally validated by the 14-test Playwright run, including populated discovery accessibility checks. A successful GitHub-hosted run remains pending.
- The production build passed with a 599.96 kB JavaScript chunk above Vite's 500 kB advisory threshold; record code-splitting/bundle optimization for M5.

### Follow-up

- Do not infer GitHub Actions success until a new authorized push triggers and passes the workflow.
- Treat the chunk warning as a performance optimization task, not a build failure.
- M5 remains unstarted; no commit, push or deployment was authorized.

## 2026-12-02 — M5 controlled-demonstration preparation

### Verified observations

- The developer approved a controlled academic demonstration rather than unrestricted public production, preferred Vercel Hobby, retained Stockholm Supabase, and conditioned a separate fictional-only demo project on verified free-project capacity and separate approval.
- Route-level lazy loading and an accessible page-loading status reduced the largest production JavaScript chunk from 599.96 kB (177.73 kB gzip) to 544.82 kB (159.43 kB gzip). The Vite 500 kB advisory remains, so this is a measured partial improvement rather than complete optimization.
- At the time this preparation entry was recorded, `vercel.json` parsed successfully and no Vercel deployment existed yet. The later 2026-12-03 live-host verification is recorded below.
- Local M5 regression passed: 42 unit tests, 14 Playwright tests, 113 pgTAP assertions, the independent-connection concurrency suite, lint, type-check, production build, and `npm audit` with zero vulnerabilities.
- GitHub Actions run 46963588322 subsequently passed all CI steps, including the M3 populated-discovery tests. It predates the uncommitted M5 modifications.
- One exploratory Lighthouse mobile landing performance-only run scored 96. This is not the approved 3-run, four-category, route/device median validation; full Lighthouse measurements remain pending.
- A local privilege inspection found a database execute-grant concern for internal definer functions. No correction was applied; security changes need renewed approval before migration work.
- The organization billing plan was not available from the Supabase CLI. The Stockholm and London projects were listed active; the demo project was not created and London was not modified.
- Draft policy options and facilitator/anonymous evidence materials were prepared. No participant recruitment, session, feedback, email-provider setup, or real-user study result is claimed.

### Lessons and follow-up

- Reducing an entry chunk is not enough to claim the product meets a performance target; preserve the advisory warning and use route/device Lighthouse medians plus production-host observations.
- SPA fallback and crawler directives should be tested on the actual platform. `noindex` is not authorization and cannot replace server-side access controls.
- Static mocks support deterministic browser regression without `.env.local`, but they do not prove hosted authenticated behavior.
- Keep third-party project capacity, SMTP/domain setup, security fixes, user studies, policy approval, and deployment as explicit human gates. Do not infer consent, legal policy, paid-plan availability, or production readiness.

## 2026-12-02 — M5 final local validation

### Verified observations

- The final source checks passed: lint, TypeScript, 43 unit tests, and all 14 Playwright tests. The first final attempt exposed a malformed nested test and an overly specific focus assertion; correcting test structure and asserting keyboard movement into the opened mobile menu restored a clean run.
- The final production build's largest JavaScript chunk is 545.83 kB (159.67 kB gzip), 54.13 kB smaller than the M4 baseline; Vite's 500 kB advisory remains.
- Three independent Lighthouse 13.6.0 runs on the production-preview landing route yielded mobile medians of 92 Performance, 100 Accessibility, 96 Best Practices, and 91 SEO; desktop medians were 100, 100, 96, and 91. This meets approved category thresholds for the indexable landing route only. Discovery and authenticated routes were not measured in Lighthouse because the preview had no configured Supabase backend.
- A non-disclosing high-confidence credential-pattern scan found no matches in the non-ignored working tree or Git history diffs. `.env.local` remained ignored and untracked; the history path-name scan found only `.env.example`.
- The latest GitHub Actions run remains successful run 46963588322 on the already-pushed M4 commit; it predates the local, uncommitted M5 changes. There is no GitHub Actions result for this M5 work.
- After developer authorization for local-only hardening, inspection of the three internal definer helpers exposed a separate issue: the Unicode casefold and whitespace lookup tables also had RLS disabled and writable API grants. A new corrective migration preserved the applied helper migration, enabled RLS, and restricted API roles to SELECT. Both migrations remain local-only; the current focused tests and 184-assertion database suite pass.
- The developer confirmed one free project slot and separately approved `pingpal-demo-eu` creation. It has not yet been created because secure database-password entry/setup still needs a safe local interaction.
- A focused read-only source security review of the ACL migrations/tests, related definer wrappers, RLS/Realtime and application authorization paths reported no actionable findings. The review did not access hosted projects or run tests, and it does not replace penetration testing or hosted authorization validation.
- The local 113-assertion pgTAP suite and independent-connection concurrency suite had passed earlier in M5 and were not rerun after final UI/test-only changes.

### Lessons and follow-up

- A test that checks tab order should assert the intended visible navigation flow, not assume a particular hidden/closed-menu focus destination without verifying it.
- Lighthouse medians are meaningful only for the routes and data state actually measured. A landing-page pass cannot stand in for discovery, authenticated-route, or hosted-platform performance.
- A clean secret-pattern scan and ignored environment file reduce exposure risk but do not replace review of application authorization, environment handling, and hosted configuration.
- Keep comprehensive security review, hosted authorization/email, policy decisions, participant studies, and deployment as gates before unrestricted production or real-user research. For the controlled academic demonstration, document explicitly which checks are deferred; do not imply they passed.
- For an approved hosted migration, verify the project reference/region and exact pending migration list, dry-run, then apply only the approved pair. Confirm remote migration history and focused authorization properties without retrieving account or profile content.
- A controlled academic demonstration may defer extensive performance, penetration, usability, SMTP, and legal-policy work, but those items must remain labeled deferred and must not be presented as passed or as unrestricted production readiness.

## 2026-12-03 — Controlled Vercel deployment

### Verified observations

- The developer confirmed commit `e72dd48` was pushed. GitHub Actions run 47212225599 completed successfully on that exact commit, including local database/RLS and concurrency tests, lint, type-check, unit tests, production build, and Playwright/accessibility smoke tests.
- With explicit developer approval, Vercel Hobby project `pingpal` was created and deployed to Production at `https://pingpal-nine.vercel.app`. The generated domain has a `-nine` suffix; the account-level workspace display name was not changed.
- The deployed root and direct SPA routes returned HTTP 200. The browser rendered the fictional public player discovery result. Unauthenticated `/inbox` redirected to `/login`.
- Vercel response headers were observed on the live host: `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: DENY`, the configured `Permissions-Policy`, and HSTS. Player/auth routes returned `X-Robots-Tag: noindex, nofollow`; the landing page did not receive that crawler restriction.
- With explicit developer approval, only `https://pingpal-nine.vercel.app/**` was added to the Stockholm Auth redirect allow-list. The existing Site URL (`http://localhost:3000`) was left unchanged and Supabase's Confirm email setting remained enabled.
- The available PingPal browser session still showed `/login` and redirected `/inbox` to `/login` after the developer indicated sign-in was completed. Therefore, authenticated sign-in was not independently verified. Do not equate that developer report with an observed authenticated session.
- The live landing page contains stale copy saying discovery, accounts, and messaging are not yet available even though `/players` and `/login` render implemented features. Correct the copy before using the landing page as a current feature summary.

### Lessons and follow-up

- Verify the exact pushed commit's CI status before deployment, then smoke-test the live host rather than treating local `vercel.json` validation as deployment evidence.
- The Vercel project name can be `pingpal` while the personal workspace label remains the account holder's name. A platform-generated domain suffix may differ from the project name.
- Add only the required Auth redirect allow-list entry; do not change the default Site URL or email-confirmation control as a shortcut.
- A user-reported sign-in and an inspected browser session are different evidence sources. Record the mismatch and leave authenticated validation open until the session is observable.

## Future entries

For each later session, add the actual date, session identifier, evidence source, observation, lesson, and follow-up. If no new lesson is supported by evidence, record that none was identified rather than filling the record with speculation.
