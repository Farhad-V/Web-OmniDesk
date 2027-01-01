# User Experience Design (UX)

> **Working baseline:** repository `9b61465e9b20` (`main`), verified January 1, 2027. Source catalogs and historic outcomes retain their original status. This document does not approve production deployment.

**Status:** implemented interaction direction grounded in design and release evidence; production acceptance separate.

| Journey | UX outcome |
| --- | --- |
| Authentication | visible register/login, security check, email-code verification/retry, logout |
| Gmail | provider states, consent, synchronization and disconnection; searchable/pageable messages with selected detail |
| Telegram | phone/code/password connection, history loading, media availability, read-only sending boundary |
| Narrow viewport | reveal filter/overview controls, readable single-column interaction and reachable focus |
| State feedback | loading, error, empty and disconnected states; accessible labels; theme and reduced motion |

The offline prototype uses synthetic records and simulates these journeys, with local-only sample avatars. It cannot establish real account, accessibility or security sign-off. Production usability evidence should cover the real application and assistive technologies.

## Personas, needs and information architecture

Primary user wants to inspect existing Gmail/Telegram communication without context switching; reviewer wants to explore truthful portfolio functionality without provider credentials. Keep separate provider tabs, connection state and source labels; loaded-view telemetry is not a global unread count. Distinguish application account login vs Gmail OAuth vs Telegram authorization. Read-only must be explicit, not hidden behind an inert send control.

| Flow | Entry / actions | Success and error/empty states | Acceptance seam |
| --- | --- | --- | --- |
| Sign-in/registration | choose register/login; input validation and CAPTCHA; password login proceeds to OTP | correct code enters workspace; incorrect/expired/resend and service failures contextual; logout clears visible workspace | App.test, AuthenticationTest |
| Gmail | disconnected prompt → explicit OAuth → connected status → sync and view | consent cancelled, classified callback/revocation warning, spinner, empty and error states distinct | GmailConnectionPanel.test, provider API tests |
| Conversation navigation | filters search/status/read/label and page; select owned detail | list and ordered messages, stale response rejected on selection/filter changes | Workspace.test, ConversationApiTest |
| Telegram | phone/code/optional two-step password → connect; choose chat, older history, media | disconnected/retry, partial discovery, history error not empty chat, bounded refresh; sending disabled | Workspace/TelegramMedia tests |
| Narrow/mobile | collapse filters/telemetry where necessary, readable message detail | keyboard focus and no horizontal page overflow at supported viewport; responsive navigation | historical UI evidence and static smoke; real viewport review pending |

## Navigation and feedback design

- Unauthenticated → Register or Login. Password sign-in advances to one-time verification; back/error/resend recover without displaying private values. Connected workspace is gated by returned user/session in actual app. Demo shows only simulated selection and code.
- Gmail and Telegram represent different loading/connection/error states. Show explicit labels and actionable retry/reconnect instead of spinning indefinitely or claiming no data. Retain user context during asynchronous request transitions and ignore stale results.
- Use readable labels, accessible names, focus indicators, clear disabled states and reduced-motion preference. Theme changes should preserve content and control meaning. Test actual assistive technology and contrast on production candidate; don't infer WCAG compliance from design tokens.

## Prototype journey and evidence

[Open live interactive demo](https://farhad-v.github.io/Web-OmniDesk/). The fictional demo is separate from application routing and does not authenticate, send mail or call providers. It demonstrates simulated auth, consent, pagination/filtering, timeline/history, attachment metadata, themes/logout. Sample code is `246810`. Confirm visible account state, disabled sending and error/empty behavior with synthetic records; full runtime acceptance requires authorized provider test accounts and real mail delivery, not sample credentials.

[![Workspace preview — opens the interactive prototype](../../prototype/gmail-light.webp)](https://farhad-v.github.io/Web-OmniDesk/)

## Source evidence and traceability

- [Canonical design guide](../../../DESIGN.md)
- [Prototype walkthrough](../../prototype/README.md)
- [Workspace source](../../../frontend/src/components/Workspace.tsx)
- [Historical UX evidence](../07-Deployment-Release/Release-History/v1.0.0-mvp.2.md)

## Dark-mode UML views

### OmniDesk • user-facing navigation and feedback states

![OmniDesk • user-facing navigation and feedback states](Diagrams/ui-navigation-state-dark.svg)

*Current runtime plus fixture journey; no send state in V1.* [Editable PlantUML source](Diagrams/ui-navigation-state-dark.puml).
