# PingPal policy review drafts

**Status: draft options for human and appropriate legal/privacy review. These are not approved policies, legal advice, or promises to users. No retention period, response time, moderation outcome, or compliance claim is established here.**

The canonical product and privacy requirements are in [PRODUCT.md](./PRODUCT.md) and [REQUIREMENTS.md](./REQUIREMENTS.md). The application currently supports deletion requests and restricted report review, but operational and legal decisions remain open.

## Privacy notice topics to resolve

The final notice should identify the responsible data controller and contact channel; explain the service purpose; identify the data collected for account, profile, discovery, messaging, blocking, reporting, and security; describe the Supabase and any email-provider processing locations; state the actual lawful basis and user-rights process after review; describe retention/deletion; and explain how to contact the responsible team.

Existing product constraints to preserve:

- Registration email and private authentication data are not public profile fields.
- Phone, Instagram, and Telegram contact information is private unless the owner explicitly opts in per method.
- Conversations and reports are restricted to their authorized participants/administrators.
- No date of birth is collected; the current 18+ check is self-declaration, not age verification.
- Development, usability, and test fixtures use fictional data.

Decisions still needed include the controller/contact identity, applicable jurisdiction and legal review, provider/subprocessor disclosure, operational logs/telemetry, user-rights request handling, and whether any stronger age-assurance method is required. Do not represent a draft or an EU hosting region as proof of legal compliance.

## Retention and account-deletion options

The application records an account-deletion request; submitting it is not immediate deletion and does not establish a processing deadline. Before real-user use, decide and document a separate treatment for:

| Data area | Decision required |
|---|---|
| Account and profile | Verification of requester, access restriction while pending, deletion/anonymization action, completion notice, and handling of backups |
| Messages | Whether and how conversation history is retained, anonymized, or deleted when either account is removed |
| Reports and evidence | Whether an open safety case or resolved report changes deletion handling; who can authorize an exception and how it is documented |
| Security/operational records | Which logs are necessary, access controls, retention, and deletion/anonymization |
| Research notes | Separate consent, storage, anonymization, and destruction process for usability sessions |

No durations are proposed here. Obtain appropriate legal/privacy review and approve a minimal, purpose-based schedule before making user-facing retention claims.

## Moderation categories and workflow options

The following are candidate categories for human review only: harassment or abusive conduct; unwanted contact; spam or scams; impersonation; privacy or contact-data concern; inaccurate/misleading profile; other. These are not yet selectable categories or an approved policy.

The existing system supports a neutral report receipt, restricted administrator access, exact-subject unresolved-report deduplication, case review, and recorded resolution. Before real-user use, decide:

- the final categories and any explanatory prompts;
- who may become a moderator, how access is approved/revoked, and what audit evidence is retained;
- review priorities, escalation and urgent-risk handling;
- allowed resolution states/actions, reporter updates, appeals, and when a case may be reopened;
- whether report submission needs its own rate limit and how abuse of reporting is handled;
- evidence access, retention, deletion exceptions, staffing, and any response-time commitment.

Do not promise a response time or outcome until capacity and policy are approved. Do not name or provision real moderators in this draft.

## Release decision checklist

- [ ] Responsible controller, applicable jurisdiction, user-rights contact, and legal/privacy review approved.
- [ ] Privacy notice and service-provider disclosures reviewed against the actual deployment configuration.
- [ ] Per-data retention and deletion process approved and operationally tested.
- [ ] Moderation categories, access provisioning, escalation, outcomes, and operational capacity approved.
- [ ] Age-assurance decision recorded; self-declaration is not described as verified age.
- [ ] The user-facing academic demonstration has fictional data and is clearly distinguished from unrestricted public production.

These items remain pending until an authorized human decision and evidence are recorded.
