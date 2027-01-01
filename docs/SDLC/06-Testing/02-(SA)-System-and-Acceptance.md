# System and Acceptance

**Status:** Historical pre-release checks recorded; complete fresh-account and production acceptance pending.

| Acceptance journey | Expected output | Verification / limitation |
| --- | --- | --- |
| Register; sign in; verify email code; logout | user-scoped session only | API and UI suites; fresh-account browser journey needs separate evidence |
| Connect Gmail and synchronize | selected account, read-only conversations, safe failures | mocked provider workflows in tests; development integration recorded |
| Search/filter/open messages | matching list, read/unread view, paging, safe rendering | frontend and backend tests |
| Connect Telegram phone/code/password, browse history/media | only owner session and read-only content | adapter and feature tests; historical loaded chats |
| Disconnect providers | connection revoked/cleared with handled failures | API/provider tests; live revocation procedure requires dedicated evidence |

Use [acceptance criteria](../02-Requirements-Engineering/Evidence/acceptance-criteria.md) and the [historical report](Evidence/Deliverables/02-Results/TEST-REPORT.md). No send operation is in V1. Exercise empty/loading/error and disconnected cases; verify across browser, backend, database and controlled provider test account. Acceptance owner signs off only on actual candidate/environment and retained evidence. Prototype checks do not substitute for production authentication or real provider acceptance.
