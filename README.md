# OmniDesk

## Interactive Prototype / Demo

[**Open live Interactive Prototype / Demo**](https://farhad-v.github.io/Web-OmniDesk/)

[![OmniDesk interactive demo — populated Gmail workspace](docs/prototype/gmail-light.webp)](https://farhad-v.github.io/Web-OmniDesk/)

*Click the preview above to open the live interactive prototype.* Select the sample account, tick the simulated security check and enter the displayed verification code (`246810`).

[![OmniDesk interactive demo — sign-in screen](docs/prototype/login-light.webp)](https://farhad-v.github.io/Web-OmniDesk/)

[Telegram screenshot](docs/prototype/telegram-dark.webp) · [Mobile screenshot](docs/prototype/mobile-dark.webp) · [Prototype walkthrough](docs/prototype/README.md)

The browser-only demo uses the application's actual CSS and bundled font, fictional messages, and generated sample avatars. Explore login, registration, Gmail and Telegram connection states, search/filter, message detail/history and logout without accessing real accounts. It is not production deployment.

![Technologies: PHP, Laravel, React, TypeScript, PostgreSQL, REST API, OAuth 2.0, Gmail API, Telegram TDLib, Python, CSS, Vite, PHPUnit, Vitest, GitHub Actions](docs/prototype/technology-badges.svg)

OmniDesk is a unified communication workspace integrating Gmail and Telegram in a single interface.

## V1 features

- Gmail connection, synchronization, search and message organization.
- Read-only Telegram integration through a local TDLib adapter.
- Unified workspace with conversation views, filters, read/unread overview and responsive light/dark themes.

**Release:** [v1.0.0-mvp.2](docs/SDLC/07-Deployment-Release/Release-History/v1.0.0-mvp.2.md) (pre-release, 12 October 2026). Both provider integrations were exercised in the development workspace. Message sending is outside the current MVP.

## UML architecture

[View UML deployment diagram: development host, execution environments, artifacts and external services](docs/SDLC/04-System-Design/Diagrams/uml-deployment-dark.svg) · [Diagram context](docs/SDLC/04-System-Design/01-%28HLD%29-High-Level-Design.md)

[Editable PlantUML](docs/SDLC/04-System-Design/Diagrams/uml-deployment.puml) · [Deployment design](docs/SDLC/04-System-Design/Evidence/deployment-architecture.md) · [Development setup](backend/README.md)

[Earlier formal UML model: UML component diagram: React, REST interface, Laravel controllers, persistence and adapters](docs/SDLC/04-System-Design/Diagrams/uml-component-dark.svg) · [Current design view](docs/SDLC/04-System-Design/01-%28HLD%29-High-Level-Design.md)

[Editable PlantUML](docs/SDLC/04-System-Design/Diagrams/uml-component.puml) · [Component design](docs/SDLC/04-System-Design/Evidence/component-diagram.md) · [API routes](backend/routes/api.php)

[Earlier formal UML model: UML sequence diagram: authenticated Gmail page synchronization with loop and alternatives](docs/SDLC/04-System-Design/Diagrams/uml-gmail-sequence-dark.svg) · [Current design view](docs/SDLC/04-System-Design/02-%28LLD%29-Low-Level-Design.md)

[Editable PlantUML](docs/SDLC/04-System-Design/Diagrams/uml-gmail-sequence.puml) · [Synchronization service](backend/app/Services/GmailMessageSyncService.php) · [Pre-release evidence](docs/SDLC/07-Deployment-Release/Release-History/v1.0.0-mvp.2.md)

Each formal UML visual links to its specialized engineering context and editable PlantUML source. Earlier formal views remain available for historical comparison. [Previous architecture overview illustrations](docs/SDLC/04-System-Design/Diagrams/) remain available.


## Design system

[View OmniDesk light/dark palette, typography and status states](docs/prototype/design-system.svg) · [Diagram context](docs/SDLC/04-System-Design/04-%28UI%29-User-Interface-Design.md)

[Design guide](DESIGN.md) · [Application design tokens](frontend/src/index.css)

## Technology decisions

- **Modular monolith + Laravel:** clear module boundaries, simpler operation and mature API/authentication tooling.
- **React + TypeScript:** reusable, typed interactive workspace; **PostgreSQL:** relational integrity and transactional synchronization.
- **REST/JSON + provider adapters:** stable client boundary; isolate Gmail OAuth/API and Telegram TDLib integration from core logic.

[Technology choices and trade-offs](docs/SDLC/04-System-Design/Evidence/technology-decisions-summary.md) · [Architecture](docs/SDLC/04-System-Design/Evidence/system-architecture-diagram.md)

## Engineering and quality

[34 core SDLC deliverables by phase](docs/SDLC/DELIVERABLES.md) · [Diagram catalogue](docs/diagram-guide.md)

- **SDLC:** [Planning](docs/SDLC/01-Project-Planning/README.md) · [Requirements](docs/SDLC/02-Requirements-Engineering/README.md) · [Architecture](docs/SDLC/04-System-Design/README.md) · [Implementation](docs/SDLC/05-Implementation/README.md)
- **STLC:** [Testing phase and evidence](docs/SDLC/06-Testing/README.md) · [Traceability](docs/SDLC/02-Requirements-Engineering/05-%28RTM%29-Requirements-Traceability-Matrix.md) · [Prototype verification](docs/prototype/README.md)
- **Release verification:** 120 backend, 57 frontend and 22 Telegram adapter tests passed for v1.0.0-mvp.2 ([release evidence](docs/SDLC/07-Deployment-Release/Release-History/v1.0.0-mvp.2.md)). The offline prototype has separate browser smoke checks.

[Documentation map](docs/README.md) · [Deployment](docs/SDLC/07-Deployment-Release/README.md) · [Maintenance](docs/SDLC/08-Maintenance-Evolution/README.md)

## License

OmniDesk's original software and documentation are licensed under the [MIT License](LICENSE).
Copyright (c) 2026 Farhad Valizadegan.

Third-party components and materials remain under their respective licenses and notices, including the bundled [Space Grotesk font](frontend/public/fonts/OFL.txt) under SIL OFL 1.1. Preserve all applicable third-party attributions and license notices.
