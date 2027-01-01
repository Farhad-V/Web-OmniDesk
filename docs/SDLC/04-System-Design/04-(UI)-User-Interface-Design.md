# User Interface Design (UI)

**Status:** source-backed visual system, not a new redesign.

- Neo-brutalist surfaces and sci-fi HUD instrumentation; Space Grotesk, readable message typography, contrast-aware light/dark palettes.
- Shared semantic tokens and UI classes across authentication, provider panels, list/details, status indicators, telemetry and mobile controls.
- Interactive prototype imports actual application CSS and local font. Generated sample portraits and screenshots are fictional. No live credentials or provider data in public preview.
- Theme, contrast, keyboard access and motion are evaluated separately from real runtime authentication/provider integration.

Use the canonical CSS and design system rather than inventing new visual variants; retain screenshots for login, Gmail light, Telegram dark and mobile.

## Source evidence and traceability

- [Product design guide](../../../DESIGN.md)
- [Design tokens](../../../frontend/src/index.css)
- [Application styles](../../../frontend/src/App.css)
- [Design-system illustration](../../prototype/design-system.svg)
- [Login preview](../../prototype/login-light.webp)
- [Gmail workspace](../../prototype/gmail-light.webp)
- [Telegram workspace](../../prototype/telegram-dark.webp)
