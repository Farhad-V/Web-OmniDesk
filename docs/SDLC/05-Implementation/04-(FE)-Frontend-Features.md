# Frontend Features (FE)

**Status:** implemented user journeys reflected in source and historical verification. Demo interactions are separate.

| Experience | Source and behavior |
| --- | --- |
| Auth screens | register/login, verification and logout with status/retry feedback |
| Gmail workspace | connect/disconnect, synchronization, inbox search/filter/pagination and conversation details |
| Telegram workspace | per-user connection steps, search, older history, media display and clear read-only behavior |
| Visual states | responsive light/dark, reduced motion, telemetry for loaded view, loading/error/empty states |
| Demo | fictional sign-in, provider authorization and record browsing without network/provider requests |

The React source is authoritative for runtime behavior. Sending is unavailable; not every backlog-proposed navigation or settings view has been implemented.

## Source evidence and traceability

- [App source](../../../frontend/src/App.tsx)
- [Login verification](../../../frontend/src/components/LoginVerification.tsx)
- [Gmail connection](../../../frontend/src/components/GmailConnectionPanel.tsx)
- [Workspace](../../../frontend/src/components/Workspace.tsx)
- [Telegram media](../../../frontend/src/components/TelegramMedia.tsx)
- [Historical release](../07-Deployment-Release/Release-History/v1.0.0-mvp.2.md)
