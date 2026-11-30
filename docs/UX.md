# PingPal UX specification

The canonical product and privacy scope is [PRODUCT.md](./PRODUCT.md); numbered requirements and story IDs are in [REQUIREMENTS.md](./REQUIREMENTS.md). This document specifies a design proposal for M1.2. It is not evidence of user research or usability testing.

## Status and evidence

- M1.2 UX and Architecture was approved by the developer on 2026-11-30. The specifications below remain design requirements, not evidence that product features are implemented.
- Personas, journeys, and content examples below are hypotheses derived from the approved product brief.
- All player names and profile content in wireframes are fictional.
- No interviews, usability sessions, participant feedback, product implementation, or measured UX results are claimed.
- Search matching is approved as specified below; the Unicode implementation/data version must be pinned before implementation.

## Design goals

1. Let a player reach a relevant local profile with a small number of understandable steps.
2. Make sport and self-described skill compatibility legible without implying verified rankings.
3. Keep registration email, date of birth, precise home address, and authentication information out of public profile surfaces.
4. Make optional public contact visibly off until the player opts in.
5. Keep private conversation, blocking, reporting, and deletion controls understandable and recoverable.
6. Present honest empty, loading, error, success, blocked, and restricted-access states.

## Hypothetical personas

These are **design hypotheses, not researched personas**.

| Persona | Context and pain hypothesis | Needs | Design implication |
|---|---|---|---|
| Recreational beginner, 18–22 | A student wants low-pressure play but is unsure how to describe skill and relies on group chats. | Plain-language skill descriptions, a small profile form, and a clear way to find an appropriate local player. | Explain that skill is self-described; avoid ranking language or jargon. |
| Regular recreational player, 23–35 | A player can name a sport and city but loses time among fragmented social groups. | Direct city/sport/skill filters, readable profile freshness, and in-app coordination. | Keep discovery filters visible and preserve search state when opening a profile. |
| Experienced casual player, 18–35 | A player wants a compatible recreational challenge without formal ratings or public phone exposure. | Sport-specific skill choice, privacy controls, and private one-to-one messaging. | Show one skill per selected sport; separate public profile data from optional contacts. |

### Shared needs and pain points

- Find players in Tallinn, Riga, Vilnius, or Helsinki without cross-posting to multiple groups.
- Determine whether a player shares the intended sport and self-described level.
- Coordinate privately without exposing registration email.
- Choose whether phone, Instagram, or Telegram details appear publicly.
- Understand when a conversation is blocked, a report is submitted, or a request fails.

The 24–72-hour, approximately 40%, and 3–5-message baselines remain owner-supplied estimates from [PRODUCT.md](./PRODUCT.md), not observed persona evidence.

## Information architecture and navigation

```text
Public
├── Landing
├── Discover players
│   ├── Search by display name
│   ├── Filters: city / sport / skill
│   └── Public player profile
├── Register → 18+ self-declaration → email verification
└── Log in

Verified, authenticated, self-declared 18+ player
├── Create/edit own profile
├── Discover / public profile
├── Inbox
│   └── One-to-one conversation
│       ├── Block / unblock
│       └── Report profile or message
├── Privacy and account settings
│   └── Account/public-profile deletion request
└── Restricted administrator workspace
    └── Report review and resolution
```

### Navigation behavior

- Desktop: persistent PingPal wordmark, Discover, Inbox, and profile menu; auth actions appear when signed out.
- Mobile: compact header with wordmark and account access; bottom navigation for Discover, Inbox, and Profile when signed in. Settings are within Profile.
- Public visitors may discover profiles. Initiating a conversation routes to registration/login while preserving the intended destination without exposing private data in the URL.
- Email verification completion returns the user to the profile setup or original allowed destination.
- Admin report review is a distinct, role-restricted route, never linked as a player feature.
- Current route and selected filters have visible labels; browser back navigation should not silently discard unsaved profile edits.

## User journeys

### Journey A — Public discovery to a compatible profile

1. Open Discover.
2. Enter a display-name query if desired; choose city, sport, and skill filters.
3. Review cards showing display name, primary city, selected sport/skill pairs, short bio when present, and last profile-update date.
4. Open a public profile; contact methods appear only if individually opted in.
5. Choose Message; if not signed in, complete registration, explicit 18+ self-declaration, and email verification first.
6. If a conversation already exists for the pair, return to that conversation rather than creating another.

### Journey B — Registration and profile setup

1. Enter email/password (minimum 12 Unicode code points) and explicitly check “I confirm that I am 18 or older.” The checkbox is unchecked by default; no date of birth is requested.
2. Submit registration; show a neutral verification instruction.
3. Open the verification link and return to PingPal.
4. Enter display name, one primary city, at least one supported sport and one skill level per selected sport; optionally add a short bio of up to 300 Unicode code points.
5. Optionally add phone, Instagram, or Telegram details. Each contact control begins private; a separate explicit opt-in previews which details will be public.
6. Save and see a success state with a link to public profile and discovery.

### Journey C — Private message and blocking

1. A verified, authenticated, eligible player opens another player’s profile and selects Message.
2. The database-backed operation rejects self-messaging and checks bilateral block state.
3. A unique conversation is opened or created; only the two participants see history and unread state.
4. If either party has blocked the other, history remains available to both participants and both send controls are disabled.
5. A user may remove only the block they created. If the other participant independently blocked them, sending remains disabled.

### Journey D — Report a profile or message

1. Open the contextual Report action and confirm the profile or message subject.
2. Submit a reason and optional details (specific categories remain pending).
3. Show only: “Your report was submitted. Thank you for helping keep PingPal safe.”
4. Store the report in a restricted administrator queue; do not reveal reporter identity or report contents to the reported player.
5. An authorized administrator reviews relevant context, records a resolution, and retains restricted access. No response-time or outcome promise is displayed.

### Journey E — Request account deletion

1. Open Privacy and account settings.
2. Review a plain-language explanation that a request is submitted and that processing/retention details are not yet finalized.
3. Confirm the request deliberately; do not describe it as immediate deletion.
4. Show a neutral request receipt and current request status, if available.

## Skill-level descriptions

These are self-selected descriptions, not official ratings:

- **Beginner:** learning the basics and prefers a relaxed pace.
- **Intermediate:** comfortable with recreational play and can sustain rallies.
- **Advanced:** experienced with consistent technique and seeks more challenging play.

Use the same descriptions in profile creation, editing, filters, and profile display. Do not imply skills are verified or comparable across sports.

## Screen specifications

The corresponding paired desktop/mobile SVGs are in [wireframes/README.md](./wireframes/README.md). IDs link screens to requirements and stories.

| Screen | Purpose and essential content | Primary states | Traceability |
|---|---|---|---|
| S-01 Landing | Product promise, supported sports/cities, Discover and Register actions; no unsupported metric claim. | Initial, signed-in, error on failed discovery navigation. | US-16, NFR-14 |
| S-02 Registration | Email/password (minimum 12 Unicode code points), explicit unchecked 18+ self-declaration, clear privacy text. No DOB field. | Validation, submitting, success/verification instruction, duplicate/invalid error. | FR-01, US-01, NFR-05 |
| S-03 Email verification | Explain verification and provide resend/back-to-login actions. | Waiting, verified success, expired/failed link error, resend feedback. | FR-01, US-01 |
| S-04 Login | Email/password and recovery guidance; neutral auth errors. | Loading, success, invalid credentials, unverified account guidance. | FR-02, US-02 |
| S-05 Player discovery | Search, visible selected filters, result cards with display-name initials avatar, reset, profile update date. | Loading skeleton, results, no results, query/filter error, reset success. | FR-04, FR-06, US-04, US-06 |
| S-06 Search and filters | Display-name query plus city/sport/skill selectors and clear/reset actions. | Unfiltered, applied, no matches, load/error, reset. | FR-04, US-04 |
| S-07 Public player profile | Fictional display name with initials avatar, primary city, biography (≤300 code points), sport/skill pairs, update date, opted-in contacts only, Message and report actions. | Loading, available, missing optional date, unavailable profile, signed-out message prompt. | FR-03–FR-07, US-03–US-07 |
| S-08 Profile creation | Required display name/city and selection of any of five sports, each selected sport with its own skill; optional biography (≤300 code points) and contacts hidden by default. | Empty form, validation errors, per-field sport skills, saving, success, save failure. | FR-03, FR-05, US-03, US-05 |
| S-09 Profile editing | Editable display name, primary city, selected sports and per-sport skills, optional biography (≤300 code points), optional contacts with independent hidden-by-default visibility controls, public preview, Save Changes and Cancel. | Loading, dirty/unsaved, field validation, saving, success, recoverable error with retained values, cancel confirmation if dirty. | FR-03, FR-05, FR-06, US-03, US-05, US-06 |
| S-10 Messaging inbox | Conversation list, participant display names, preview, unread count. | Loading, populated, empty, network error, restricted access. | FR-08–FR-10, US-08, US-09 |
| S-11 Private conversation | One-to-one identity with initials avatar, sequence-ordered history, text composer capped at 2,000 Unicode code points, unread/read state, contextual report/block controls. Empty and Unicode-whitespace-only messages are rejected. | Loading, empty history, send success/error, length validation, reconnecting/out-of-order event recovery, blocked, restricted nonparticipant. | FR-07–FR-11, FR-17, US-07–US-10 |
| S-12 Privacy/account settings | Public-contact controls, privacy summary, account deletion entry; no email display in public preview. | Loading, saved, save failure, deletion confirmation. | FR-05, FR-16, US-05, US-15 |
| S-13 Blocking/reporting | Block list with unblock action; contextual profile/message report form and neutral confirmation. Same reporter can have one unresolved report per exact subject. | Empty block list, blocked, unblock confirmation, report submit/error, duplicate-neutral receipt, resubmission after resolution, restricted report access. | FR-11–FR-15, US-10–US-14 |
| S-14 Account deletion request | Consequences, pending policy caveat, explicit confirm and receipt. | Initial, confirming, submitted, error, prior request/status. | FR-16, US-15, NFR-13 |
| S-15 Admin report review (supplementary) | Restricted queue, exact profile/message subject, authorized admin resolution controls; one unresolved case per reporter and exact subject, while different message subjects remain separate. | Loading, empty queue, open case, resolved case, concurrent duplicate prevented by database uniqueness, unauthorized access denied. | FR-14–FR-15, US-11–US-14, NFR-02, NFR-04 |

### State and messaging rules

- Loading uses stable skeletons with accessible status text; never display fictional result data as a loading fallback.
- Empty states explain why there are no results and offer the relevant action (reset filters, create profile, or return to discovery).
- Errors identify the failed action, preserve safe form input when possible, and offer retry/back navigation. Never turn a failed write into a success state.
- Success messages are short, non-sensitive, and tied to the completed action.
- Blocked state explains that sending is disabled while history remains accessible. Do not reveal who set the other participant’s independent block.
- Restricted-access state does not expose whether confidential reports exist.
- Message actions are per-message and do not expose report details after submission.
- The same participant can read old history after blocking; a nonparticipant cannot.
- Unblocking removes only the current user’s block record; the effective block remains if the other user’s block exists.
- Message history is ordered by the server-assigned per-conversation sequence; timestamps are display metadata, not ordering keys. Sort out-of-order Realtime events by sequence and reload gaps before advancing read state.
- Read state is participant-specific and monotonic. The client acknowledges only the highest contiguous sequence loaded and visible; a delayed older acknowledgement must not restore an unread indicator already cleared by a newer acknowledgement.

## Visual design system

### Identity and tokens

The selected direction is **court-side calm**: composed teal/navy, warm sport accent, and clear high-contrast surfaces. The palette below is the approved direction; exact contrast results are in [VALIDATION.md](./VALIDATION.md).

| Token | Value | Usage |
|---|---|---|
| `canvas` | `#F8FAFC` | App/page background |
| `surface` | `#FFFFFF` | Cards, forms, dialogs |
| `ink` | `#172033` | Primary text |
| `muted-ink` | `#475569` | Secondary text |
| `divider` | `#CBD5E1` | Decorative/structural dividers only |
| `control-border` | `#64748B` | Input, checkbox, and switch outlines requiring non-text contrast |
| `primary` | `#0F766E` | Primary action, selected state |
| `primary-hover` | `#115E59` | Hover/pressed primary action |
| `focus-link` | `#1D4ED8` | Link and focus accent |
| `warm-accent` | `#E8A15B` | Decorative highlight; dark text only |
| `error` | `#B42318` | Error text and icon |
| `success` | `#166534` | Success text and icon |
| `warning` | `#854D0E` | Warning text and icon |

### Typography, components, and layout

- Use a system UI stack (`system-ui`, `Segoe UI`, Arial, sans-serif); no remote font dependency.
- Base body text 16px/1.5; secondary/helper text at least 14px; headings use a clear 1.25 scale.
- Spacing follows a 4px base grid; primary content max width 1200px.
- Inputs are full-width on mobile, visibly labelled, at least 44px tall, with persistent error text and no placeholder-only labels.
- Buttons have distinct primary, secondary, destructive, and text variants; minimum 44px touch height and clear disabled/loading states.
- Player cards show identity, city, sport/skill pairs, and update date as text; no color-only meaning.
- Player avatars are text initials derived from the display name, with no uploaded or stored image. Confirm and test the exact tokenization and Unicode grapheme behavior before implementation.
- Use inline SVG for simple sport/navigation icons, with accessible labels or decorative hiding; no icon package or external resource.
- Proposed breakpoints: mobile 0–639px, tablet 640–1023px, desktop ≥1024px. Keep content usable at 360px and 1280px widths.
- Desktop discovery uses a filter sidebar and card grid/list; mobile uses a compact filter sheet and single-column cards.
- Every focus indicator must remain visible against the surrounding surface. Color is never the sole state signal.

## Accessibility requirements

- Target WCAG 2.2 AA for core journeys.
- Semantic landmarks, one clear page heading, correctly associated labels, keyboard-operable controls, visible focus, and logical focus order.
- Announce async completion/errors and unread changes using appropriate live regions without repeatedly interrupting.
- Respect reduced-motion preferences; motion is not required to understand state.
- Provide text alternatives for meaningful icons; hide decorative SVGs from assistive technology.
- Ensure contrast ratios meet WCAG AA: at least 4.5:1 for normal text and 3:1 for large text and meaningful controls/graphics.
- Contrast was computed for the approved palette using the WCAG relative-luminance formula. Text pairs all exceed 4.5:1; white on primary teal is 5.47:1. The decorative divider `#CBD5E1` on white is 1.48:1 and is not used as the sole boundary for an essential control; controls use `#64748B` (4.76:1 on white, 4.55:1 on canvas).
- At 200% zoom and narrow viewport, content reflows without loss of function or two-dimensional scrolling except inherently tabular content.
- Accessibility targets are Lighthouse ≥95 and zero serious/critical axe-core findings; automated results do not replace keyboard/manual review.

## Usability scenarios and measures

The separate protocols and safeguards are specified in [USABILITY_TEST_PLAN.md](./USABILITY_TEST_PLAN.md). No sessions have been performed.

1. Create a profile after registration and email verification (verification may be simulated in a prototype).
2. Search by display name and find a player using a city, sport, and matching skill combination.
3. Open the profile and identify whether contact information is public.
4. Start or return to a private conversation and identify the unread state.
5. Block and unblock a fictional player; explain whether sending should be enabled if the other player also blocked them.
6. Report a profile or message and explain what the neutral confirmation means.
7. Locate the deletion request control and explain what is and is not promised.

Record task completion, elapsed time for discovery (start at task instruction; stop when the matching profile opens), navigation errors, observed points of hesitation, and participant feedback only with consent. The product target is a median below 300 seconds; small studies must be reported with their actual sample and limitations.

## Design decisions and unresolved items

Approved direction: court-side calm identity; system typography; mobile-first layouts; profile fields/cities/five sports/per-sport skills; derived display-name initials with no image upload; Unicode search and length rules below; independent private-by-default contact toggles; 18+ self-declaration; one-to-one messaging; sequence-based history/unread state; serialized block/send behavior; and exact-subject report deduplication.

### Approved Unicode and text behavior

- Search trims leading/trailing Unicode `White_Space`; empty-after-trim imposes no name restriction. Normalize display names and queries as `NFC(CaseFold(NFC(value)))` with locale-independent Unicode default full case folding, then substring-match over code points. Do not remove diacritics, transliterate, or collapse internal whitespace. Pin Unicode data version and ensure client/server parity before implementation.
- Count passwords as entered in Unicode code points (Unicode scalar values), without trimming or normalization; minimum is 12. Do not invent extra password composition rules.
- Count biography length after NFC normalization as Unicode code points; maximum is 300. Client and server enforce the same rule.
- Count message length as entered in Unicode code points; maximum is 2,000. Reject empty and Unicode `White_Space`-only messages. Preserve other message text without trimming or normalization.
- Do not use UTF-16 code-unit count, byte count, grapheme count, or rendered glyph count for password, biography, and message limits. Pin the Unicode implementation/data version used for grapheme-derived initials and search.

### Report subject semantics

- A report subject is either one specific profile or one individual message. Same-reporter unresolved deduplication applies to the exact subject only; different messages by one player and that player's profile are separate.
- Different reporters may report the same subject. After resolution, the same reporter may submit a new report. Concurrent duplicates yield one unresolved record and the same neutral receipt.
- Evidence preservation/deletion follows the retention policy pending approval; do not imply that duplicate evidence is retained or deleted on a specific schedule.

No product or implementation test has been run for this UX specification.
