# Frontend Features (FE)

> **Working baseline:** repository `9b61465e9b20` (`main`), verified January 1, 2027. Source catalogs and historic outcomes retain their original status. This document does not approve production deployment.

**Status:** implemented user journeys reflected in source and historical verification. Demo interactions are separate.

| Experience | Source and behavior |
| --- | --- |
| Auth screens | register/login, verification and logout with status/retry feedback |
| Gmail workspace | connect/disconnect, synchronization, inbox search/filter/pagination and conversation details |
| Telegram workspace | per-user connection steps, search, older history, media display and clear read-only behavior |
| Visual states | responsive light/dark, reduced motion, telemetry for loaded view, loading/error/empty states |
| Demo | fictional sign-in, provider authorization and record browsing without network/provider requests |

The React source is authoritative for runtime behavior. Sending is unavailable; not every backlog-proposed navigation or settings view has been implemented.

## UI feature work products and coverage

| User journey | Core components | Specific source verification / expected observable state |
| --- | --- | --- |
| Register/Login | App, LoginVerification, GoogleCaptcha | App.test registration/login/CAPTCHA recreation; api.test no token until OTP verification for password login; service failure visible |
| Session/logout | App, lib/api.ts | local token/UI cleared on logout request failure, 401 invalidation, non-auth error retains token |
| Gmail onboarding and consent | GmailConnectionPanel, App, API | disconnected, starts authorization redirect, connected account, classified callback error including mismatch, disconnect warning and reload |
| Inbox list/search/detail | Workspace, API | read/status/label filters, search by scope, stale result ignored, >50 message pages rendered |
| Lazy Gmail paging | App/Workspace | connected initial sync and additional provider page only when local pagination exhausted |
| Telegram account and history | Workspace, API | phone/code flow, error beside code form, selected chat history loading after chat discovery; failure not presented as empty |
| Media | TelegramMedia, API | auth headers, image bytes, user-requested video/voice, retry, object URL cleared on unmount, no autoplay |
| Visual system | HudGraphics, CSS tokens | telemetry/diagram render, motion per preference; representative responsive states historically checked |
| Read-only guard | route/source and UI scope | no send endpoint or send behavior; unsupported actions explicit |

## Interaction and acceptance details

- Changing search/filter or selected conversation starts a new logical request. Ignore stale response so selection and details remain consistent; sort local ordered messages by sent time and load later pages. Distinguish unavailable data vs empty state.
- Provider disconnection should update connection status and reload conversation state; warning if external revocation fails after local cleanup. Telegram refresh or older history must maintain owner connection and show partial/timeout failure safely.
- Media downloaded only under authenticated owner request and rendered/exposed as controlled object URL; release resource when component unmounts. Email HTML rendering constrained by sandbox and sanitized link behavior; systematic remote-content review pending.
- Read/unread presentation, provider badges and filters do not implement user-managed local mutations or dedicated starred/tags/settings views; do not claim proposed PB items delivered.

## Prototype vs application evidence

[![Populated static workspace — opens live demo](../../prototype/gmail-light.webp)](https://farhad-v.github.io/Web-OmniDesk/)

Offline browser fixture exercises simulated account and provider flows, pagination/filter/detail, read-only history/media, theme, reduced motion and narrow screens, with no external requests. Historical #162 validated these behaviors and published Pages. Source-backed component tests and CI remain separate from that demo; actual live provider/account integration was only historically exercised in local pre-release. No feature or UI code changed here.

![Implementation and verification workflow](Diagrams/change-delivery.svg)

## Source evidence and traceability

- [App source](../../../frontend/src/App.tsx)
- [Login verification](../../../frontend/src/components/LoginVerification.tsx)
- [Gmail connection](../../../frontend/src/components/GmailConnectionPanel.tsx)
- [Workspace](../../../frontend/src/components/Workspace.tsx)
- [Telegram media](../../../frontend/src/components/TelegramMedia.tsx)
- [Historical release](../07-Deployment-Release/Release-History/v1.0.0-mvp.2.md)

## Dark-mode UML views

### OmniDesk • user-facing navigation and feedback states

[View OmniDesk • user-facing navigation and feedback states](../04-System-Design/Diagrams/ui-navigation-state-dark.svg) · [Diagram context](../04-System-Design/03-%28UX%29-User-Experience-Design.md)

*Current runtime plus fixture journey; no send state in V1.* [Editable PlantUML source](../04-System-Design/Diagrams/ui-navigation-state-dark.puml).

### OmniDesk • frontend modules and interaction boundaries

[View OmniDesk • frontend modules and interaction boundaries](Diagrams/frontend-modules-dark.svg) · [Diagram context](03-%28UIF%29-UI-Foundation.md)

*Source-backed React modules; static prototype does not call application API.* [Editable PlantUML source](Diagrams/frontend-modules-dark.puml).
