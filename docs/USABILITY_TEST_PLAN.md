# PingPal usability and client-validation protocols

These are planned study procedures, not reports of completed research. The personas and screens are design hypotheses. No participants have been recruited, no session has been run, and no feedback or results are claimed.

The canonical product and validation target are in [PRODUCT.md](./PRODUCT.md) and [REQUIREMENTS.md](./REQUIREMENTS.md). Screen details are in [UX.md](./UX.md); technical test planning is in [TESTPLAN.md](./TESTPLAN.md).

## Shared research safeguards

- Obtain informed consent before any task or note taking. Explain purpose, voluntary participation, ability to stop, what will be recorded, and how findings will be anonymized.
- Do not recruit anyone under 18. Screen for participant age 18–35 by self-report; do not collect full date of birth or identity documents.
- Use a local prototype or fictional test accounts, profiles, and messages. Never ask participants to disclose real registration email, phone number, social handle, password, or private-message content.
- Assign participant codes such as `H01` or `C01`; keep consent records separate from anonymized notes. Store/restrict/delete research records only under a separately approved privacy/retention procedure.
- Notes only by default. Audio/video capture requires separate explicit consent and approved storage/retention; it is not required by either protocol.
- Do not coach participants through the interface. Use neutral prompts and distinguish observed behavior from researcher interpretation.
- Do not attribute comments to a real name or claim that a small sample represents all PingPal users.
- Do not reuse hallway participants in prospective client validation; keep the two studies separate.

Before any real recruitment, the developer must approve the protocol, participant information/consent materials, data-handling location, and research-note retention. Applicable legal/privacy obligations remain pending.

## Protocol A — Hallway interface and navigation test

### Purpose and sample

Formatively assess interface clarity, navigation, and discoverability of core controls. Recruit **two participants** from the intended 18–35 recreational-player audience if feasible. This is not a market study and cannot validate the product outcome statistically.

### Duration and method

Approximately **15 minutes per participant**, using think-aloud observation. A suggested schedule:

| Minutes | Activity |
|---:|---|
| 0–2 | Consent, explain prototype and think-aloud; clarify that the interface is being tested, not the participant. |
| 2–5 | Task 1 |
| 5–8 | Task 2 |
| 8–11 | Task 3 |
| 11–15 | Short debrief and confidence/ease ratings |

If a task runs long, record its actual duration and do not pressure the participant to finish.

### Tasks

1. **Create a player profile:** starting after a simulated email-verification state, enter fictional display name, primary city, one sport/skill pair, and optional short bio. Think aloud about required fields and privacy. Do not use actual participant contact information.
2. **Find a compatible player:** find a fictional profile matching an assigned supported city, sport, and skill. Start timing when the task is read; stop when the participant opens a profile matching all assigned criteria. Observe filter use, reset comprehension, and whether sport/skill appear connected.
3. **Explore private messaging and safety:** open the fictional conversation, locate report and block actions, describe what happens to existing history after blocking, and find the unblock control. Do not send a real message or file a real report.

### Measures and debrief

- Record task success/failure, elapsed time, filter/action path, navigation detours, requests for help, and observed hesitation.
- For task 2, record actual individual time and whether all three assigned criteria match. The under-300-second target is a product evaluation target, not a pass/fail claim from two participants.
- Use short 1–5 ratings for clarity of profile setup, discovery controls, and safety controls, plus open-ended “What was confusing?” and “What would you change?”
- Summarize anonymized observations with sample count and limitations. Do not state that the results are representative.

## Protocol B — Prospective client usability validation

### Purpose and sample

Evaluate whether PingPal appears useful to prospective users and whether discovery, messaging, privacy, and safety flows support the approved product proposition. Recruit **3–5 actual recreational racket-sport players aged 18–35**, preferably students or young adults in Tallinn, Riga, Vilnius, or Helsinki. Participants should not be the same people used in Protocol A.

This is a small qualitative validation, not a representative survey or proof of market demand. Recruitment and actual use of a prototype require separate approval.

### Suggested session length and method

Suggested **25–35 minutes per participant**: 3–5 minutes consent/context, 12–18 minutes tasks, and 8–12 minutes interview/ratings. Use think-aloud for tasks, then ask open questions. Prototype data must be fictional.

### Tasks

1. **Join and set up:** complete the 18+ self-declaration and simulated email verification, then create a fictional profile with one primary city, a sport/skill, and optional bio. Discuss whether the privacy choices are clear.
2. **Find a partner:** using an assigned city/sport/skill combination, search and open a matching profile. Start the timer at task instruction and stop when the matching profile opens. The intended target is under 300 seconds; record actual completion and time, including failures.
3. **Coordinate safely:** initiate or return to a one-to-one fictional conversation; identify unread state, contact visibility, block/unblock behavior, and profile/message report action. Discuss whether the user understands what each action does.

### Product-usefulness interview and ratings

Ask neutrally:

- How does this compare with how you currently find a recreational partner (for example, WhatsApp, Telegram, or Facebook groups)?
- Which part seems useful or not useful, and why?
- Was the displayed sport/skill information enough to judge compatibility?
- Did you understand that skill is self-described?
- Did you understand that phone/Instagram/Telegram details are private unless opted in?
- Did you feel able to control or report an uncomfortable interaction?
- What, if anything, would make you more or less likely to use PingPal?

Collect a 1–5 rating (1 = not at all, 5 = very much) for:

1. Ease of finding a compatible player.
2. Confidence that the profile looked relevant.
3. Ease of starting a private conversation.
4. Confidence in registration-email and optional-contact privacy.
5. Confidence in blocking/reporting controls.
6. Perceived usefulness compared with current group-based methods.
7. Likelihood of trying PingPal for a future game.

These ratings are descriptive only; no satisfaction threshold is approved. Report the actual participant count, individual discovery completion/time, completion rate, anonymized themes, contradictory feedback, and limitations. Do not omit failures or turn a qualitative comment into a general claim.

## Reporting template for a future completed study

A completed study report should include actual date, protocol version, approved recruitment description, participant count and anonymized codes, consent procedure, prototype/build tested, task wording, actual task results/times, ratings, anonymized observations, analysis method, limitations, data handling, and decisions made from evidence. Until a study occurs, leave results unreported rather than filling this section with hypothetical findings.
