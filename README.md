# OmniDesk

| Gmail workspace (light) | Telegram conversation (dark) |
| --- | --- |
| [![Fictional Gmail conversation workspace](docs/prototype/gmail-light.webp)](docs/prototype/gmail-light.webp) | [![Fictional read-only Telegram conversation](docs/prototype/telegram-dark.webp)](docs/prototype/telegram-dark.webp) |

![Technologies: PHP, Laravel, React, TypeScript, PostgreSQL, REST API, OAuth 2.0, Gmail API, Telegram TDLib, Python, CSS, Vite, PHPUnit, Vitest, GitHub Actions](docs/prototype/technology-badges.svg)

OmniDesk is a unified communication workspace integrating Gmail and Telegram in a single interface.

## V1 features

- Gmail connection, synchronization, search and message organization.
- Read-only Telegram integration through a local TDLib adapter.
- Unified workspace with conversation views, filters, read/unread overview and responsive light/dark themes.

**Release:** [v1.0.0-mvp.2](docs/Releases/v1/v1.0.0-mvp.2.md) (pre-release, 12 October 2026). Both provider integrations were exercised in the development workspace. Message sending is outside the current MVP.

## Interactive prototype

[Open locally](docs/prototype/index.html) · [Run instructions](docs/prototype/README.md) · [Mobile preview](docs/prototype/mobile-dark.webp)

The offline prototype uses the application's actual CSS and bundled font with fictional records and simulated synchronization. It demonstrates the real workspace without accessing accounts or contacting providers. GitHub displays the HTML source; open it in a browser from a local checkout.

## Design system

![OmniDesk light/dark palette, typography and status states](docs/prototype/design-system.svg)

[Design guide](DESIGN.md) · [Application design tokens](frontend/src/index.css)

## Technology decisions

- **Modular monolith + Laravel:** clear module boundaries, simpler operation and mature API/authentication tooling.
- **React + TypeScript:** reusable, typed interactive workspace; **PostgreSQL:** relational integrity and transactional synchronization.
- **REST/JSON + provider adapters:** stable client boundary; isolate Gmail OAuth/API and Telegram TDLib integration from core logic.

[Technology choices and trade-offs](docs/SDLC/04-system-design/technology-decisions-summary.md) · [Architecture](docs/SDLC/04-system-design/system-architecture-diagram.md)

## Engineering and quality

[Core SDLC deliverables by phase](docs/SDLC/DELIVERABLES.md)

- **SDLC:** [Planning](docs/SDLC/01-project-planning/project-planning-overview.md) · [Requirements](docs/SDLC/02-requirements-engineering/functional-requirements.md) · [Architecture](docs/SDLC/04-system-design/system-architecture-diagram.md) · [Implementation](docs/SDLC/05-implementation/implementation-overview.md)
- **STLC:** [Test strategy and evidence](docs/SDLC/06-testing/testing-overview.md) · [Traceability](docs/SDLC/02-requirements-engineering/requirements-traceability-matrix.md) · [Prototype verification](docs/prototype/README.md)
- **Release verification:** 120 backend, 57 frontend and 22 Telegram adapter tests passed for v1.0.0-mvp.2 ([release evidence](docs/Releases/v1/v1.0.0-mvp.2.md)). The offline prototype has separate browser smoke checks.

[Documentation map](docs/README.md) · [Deployment](docs/SDLC/07-deployment/deployment-overview.md) · [Maintenance](docs/SDLC/08-maintenance/maintenance-overview.md)

## License

OmniDesk is proprietary software. Copyright (c) 2026 Farhad Valizadegan.
All rights reserved. No permission to use, copy, modify, distribute,
sublicense, or sell the copyright holder's code or documentation is granted
without prior written authorization, except where applicable law permits.
See [LICENSE](./LICENSE).

Third-party components remain under their respective licenses. This notice
does not revoke permissions previously granted for copies distributed under MIT.
