# System and Acceptance

> **Working baseline:** repository `9b61465e9b20` (`main`), verified January 1, 2027. Source catalogs and historic outcomes retain their original status. This document does not approve production deployment.

**Status:** Historical pre-release checks recorded; complete fresh-account and production acceptance pending.

| Acceptance journey | Expected output | Verification / limitation |
| --- | --- | --- |
| Register; sign in; verify email code; logout | user-scoped session only | API and UI suites; fresh-account browser journey needs separate evidence |
| Connect Gmail and synchronize | selected account, read-only conversations, safe failures | mocked provider workflows in tests; development integration recorded |
| Search/filter/open messages | matching list, read/unread view, paging, safe rendering | frontend and backend tests |
| Connect Telegram phone/code/password, browse history/media | only owner session and read-only content | adapter and feature tests; historical loaded chats |
| Disconnect providers | connection revoked/cleared with handled failures | API/provider tests; live revocation procedure requires dedicated evidence |

Use [acceptance criteria](../02-Requirements-Engineering/Evidence/acceptance-criteria.md) and the [historical report](Evidence/Deliverables/02-Results/TEST-REPORT.md). No send operation is in V1. Exercise empty/loading/error and disconnected cases; verify across browser, backend, database and controlled provider test account. Acceptance owner signs off only on actual candidate/environment and retained evidence. Prototype checks do not substitute for production authentication or real provider acceptance.

## System acceptance cases — active source criteria and current status

The active acceptance catalog is reproduced with exact AC IDs in the SRS. The matrix below specifies realistic inputs and expected results, current evidence classification and what remains. No production acceptance is approved by a test suite. Use synthetic data or explicitly authorized sandbox provider accounts, not production personal messages.

| AC | Scenario / input | Expected outcome | Evidence / remaining acceptance |
| --- | --- | --- | --- |
| AC-001 | unique valid new account, confirmed password | account created; duplicate/invalid rejected | RegistrationTest passes; email ownership/recovery separate |
| AC-002 | existing account valid password/security check, correct OTP then invalid/expired/replayed variants | authenticated workspace after verification; invalid rejected, logout clears | AuthenticationTest/App/api.test; real target mail and fresh account journey pending |
| AC-003 | owner completes Google OAuth approval or cancels | connected status/identity or safe failure; no cross-user scope | GmailAuthorization/Callback and connection UI tests; historical developer Gmail; target callback consent review pending |
| AC-004 | owner authorizes Telegram phone/code/password, incorrect code, disconnect/reconnect | own runtime status and read-only content; invalid or disconnected denied | TelegramIntegrationTest + Python; historical 120 chat discovery; production client/runtime pending |
| AC-005 | owner disconnects Gmail/Telegram, simulated revoke failure/interruption | only owned connection/data cleanup, disclose warning or retry cleanup | GmailIntegrationTest, TelegramIntegrationTest; retention and backup policy separately pending |
| AC-006 | at least one authorized provider with fixture conversations | consistent workspace/provider tabs with data or meaningful empty state | ConversationApiTest, App/Workspace; historical dev; not universal persistence |
| AC-007 | select communication item from each provider | source provider visible | current UI and metadata tests; live fresh candidate receipt pending |
| AC-008 | search term matching subject/provider or loaded Telegram title | matching owned results; no full-text claim | ConversationApiTest and App/Workspace tests |
| AC-009 | apply status/read/label filter | matching owned list, stale requests ignored | ConversationApiTest and UI tests; custom tags not implemented |
| AC-010 | select conversation with later messages beyond first page | ordered messages, next page and old async response discarded | ConversationApiTest/Workspace/lib API tests |
| AC-015 | user A requests user B conversation/messages or provider/media ID | auth/owner denial; no B data | backend owner-scoping and media tests; expand comprehensive SEC-007 matrix |
| AC-017 | induce provider failure/modify integration seam | unrelated source and previous data unaffected where possible | fake provider and adapter tests; target failure isolation/operational review pending |
| AC-018 | run core suite with fake provider dependencies | passes without live provider account | CI passed (121 backend + 22 adapter + 57 frontend) |
| AC-019 | synchronize same fixture twice with history pagination | no duplicate records, correct cursor | Gmail full/incremental/regression tests passed; not Telegram universal sync |
| AC-020 | fail mid-sync then retry | safe error, retain existing data/cursor and resume | GmailIncrementalSync/GmailSyncRegression tests passed; provider outage acceptance separately pending |

Historical omitted AC-011/012/013/014/016 are not active criteria and not reintroduced. Provider sending remains out of V1. AC cases map to acceptance criteria, not invented test counts. See [exact CI evidence](01-%28PI%29-Planning-and-Integration.md) and [RTM](../02-Requirements-Engineering/05-%28RTM%29-Requirements-Traceability-Matrix.md) for item-level current status.

## Proposed target-level end-to-end acceptance protocol (not yet executed)

1. Record approved target, candidate SHA, configuration revision, test users A/B and rollback authorization; prepare sanitized test records and mail transport.
2. Register test identity, verify password login with actual delivery, invalid/reused/expired code, logout and denied access. Separate registration ownership lifecycle pending SEC-005.
3. Connect authorized Gmail test account with least read scope; verify list/metadata/order/page, sync repeat/delete and simulated safe failure/recovery. Revoke/disconnect only authorized test account.
4. Connect authorized Telegram account, verify scoped history/media, partial/failed discovery, refresh and disconnect cleanup. Induce failure only in isolated controlled test runtime; never stop unrelated provider sessions.
5. Cross-user attempts across all supported endpoints and media path guard; verify no content in error/logs. Check both themes/mobile and assistive technology; measure approved performance targets separately.
6. Record expected vs actual, screenshots sanitized, defect IDs, disposition and sign-off owner/date. Block release on unresolved required security/privacy or failed acceptance. A static demo cannot complete these steps.

## Dark-mode UML views

### OmniDesk • password sign-in / OTP sequence

[View OmniDesk • password sign-in / OTP sequence](../04-System-Design/Diagrams/password-otp-sequence-dark.svg) · [Diagram context](../04-System-Design/02-%28LLD%29-Low-Level-Design.md)

*Current login path: registration currently issues direct token; SEC-005 lifecycle remains separate.* [Editable PlantUML source](../04-System-Design/Diagrams/password-otp-sequence-dark.puml).

### OmniDesk • STLC integration and release acceptance

[View OmniDesk • STLC integration and release acceptance](Diagrams/stlc-evidence-gates-dark.svg) · [Diagram context](01-%28PI%29-Planning-and-Integration.md)

*Exact CI evidence is separate from pending production acceptance.* [Editable PlantUML source](Diagrams/stlc-evidence-gates-dark.puml).

### OmniDesk • negative owner isolation test design

[View OmniDesk • negative owner isolation test design](Diagrams/authorization-negative-sequence-dark.svg) · [Diagram context](03-%28PS%29-Performance-and-Security.md)

*Existing ConversationApiTest and media/provider cases plus broader proposed matrix.* [Editable PlantUML source](Diagrams/authorization-negative-sequence-dark.puml).
