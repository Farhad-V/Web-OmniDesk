# User Interface Design (UI)

> **Working baseline:** repository `9b61465e9b20` (`main`), verified January 1, 2027. Source catalogs and historic outcomes retain their original status. This document does not approve production deployment.

**Status:** source-backed visual system, not a new redesign.

- Neo-brutalist surfaces and sci-fi HUD instrumentation; Space Grotesk, readable message typography, contrast-aware light/dark palettes.
- Shared semantic tokens and UI classes across authentication, provider panels, list/details, status indicators, telemetry and mobile controls.
- Interactive prototype imports actual application CSS and local font. Generated sample portraits and screenshots are fictional. No live credentials or provider data in public preview.
- Theme, contrast, keyboard access and motion are evaluated separately from real runtime authentication/provider integration.

Use the canonical CSS and design system rather than inventing new visual variants; retain screenshots for login, Gmail light, Telegram dark and mobile.

## Visual tokens from actual CSS (not a new mock-up)

| Token / role | Light | Dark | Intended use |
| --- | --- | --- | --- |
| page | `#e8e9df` | `#080f15` | body surface |
| surface-color | `#fbfcf5` | `#101e27` | panel background |
| surface-raised | `#ffffff` | `#172832` | raised message/control |
| text-primary | `#102d32` | `#e8f6f1` | main content |
| text-muted | `#496064` | `#a6bfc6` | metadata |
| border-color | `#65736e` | `#4e737e` | panel/control border |
| accent-color | `#00636e` | `#64e6e6` | active link/focus |
| action / action-ink | `#cafd47` / `#182900` | same | primary action |
| success-text | `#176348` | `#99eec4` | success status |
| error-text | `#9c252d` | `#ffb5b8` | error status |

Typography is local Space Grotesk (300–700, bundled font license) with system fallback. Root/body min-width 320px; consistent box sizing, visible three-pixel focus outline and reduced-motion support. Semantic token use should preserve readability, not promise a conformance grade. Use actual CSS classes (`hero-authentication`, `gmail-panel`, `conversation-list`, `telegram-layout`, `inbox-telemetry`) rather than unrelated style libraries.

## Component visual contract

| Surface | Required state variants | Layout/accessibility guidance |
| --- | --- | --- |
| Authentication card | login/register, verification, pending/error, CAPTCHA status | visible field labels and contextual failure; no real passwords in demo |
| Provider panel | disconnected, connecting, connected, busy, error, disconnect warning | label provider/scope and show actionable control |
| Conversation list / detail | selection, read/unread, archive, empty, loading/error | expose selected state, metadata, ordered body and safe attachment info |
| Telegram chat and media | history pending/loading, partial failure, photo/video/voice controls, unsupported/read-only | no auto-send or autoplay; preserve accessible labels |
| Telemetry/filter | loaded/unread counts, filter collapsed/expanded, theme/motion | counts correspond only to current loaded view; avoid color-only distinction |

![Actual design-system illustration](../../prototype/design-system.svg)

[![Live demo login light](../../prototype/login-light.webp)](https://farhad-v.github.io/Web-OmniDesk/)

[![Live demo Telegram dark](../../prototype/telegram-dark.webp)](https://farhad-v.github.io/Web-OmniDesk/)

## Visual review criteria

Verify 320/390px and desktop with both themes; text wrapping, labels, contrast, keyboard focus, media controls, provider status semantics and reduced-motion behavior. Screenshot previews are synthetic captures, not runtime provider or accessibility certification. Any design change should be checked against `frontend/src/index.css`, `App.css` and actual app component tests; regenerate demo captures only if demo changes.

## Source evidence and traceability

- [Product design guide](../../../DESIGN.md)
- [Design tokens](../../../frontend/src/index.css)
- [Application styles](../../../frontend/src/App.css)
- [Design-system illustration](../../prototype/design-system.svg)
- [Login preview](../../prototype/login-light.webp)
- [Gmail workspace](../../prototype/gmail-light.webp)
- [Telegram workspace](../../prototype/telegram-dark.webp)

## Dark-mode UML views

### OmniDesk • user-facing navigation and feedback states

[View OmniDesk • user-facing navigation and feedback states](Diagrams/ui-navigation-state-dark.svg) · [Diagram context](03-%28UX%29-User-Experience-Design.md)

*Current runtime plus fixture journey; no send state in V1.* [Editable PlantUML source](Diagrams/ui-navigation-state-dark.puml).
