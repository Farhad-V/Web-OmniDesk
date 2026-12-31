# OmniDesk

| Gmail workspace (light) | Telegram conversation (dark) |
| --- | --- |
| [![Fictional Gmail conversation workspace](docs/prototype/gmail-light.webp)](docs/prototype/gmail-light.webp) | [![Fictional read-only Telegram conversation](docs/prototype/telegram-dark.webp)](docs/prototype/telegram-dark.webp) |

## Interactive prototype

**OmniDesk V1 implements real Gmail integration and read-only Telegram integration through a local TDLib adapter.** Both integrations were exercised in the development workspace; see the [V1 release evidence](docs/Releases/v1/v1.0.0-mvp.2.md).

The **offline interactive prototype** below showcases the application's interface and representative workflows using fictional records, actual application CSS and the bundled typeface. It is a standalone demonstration, not a connected account or a new product release. Synchronization is simulated; no provider authentication, API calls or account changes occur.

**[Prototype entry point](docs/prototype/index.html) · [Run instructions and verification](docs/prototype/README.md)**

[Responsive mobile view](docs/prototype/mobile-dark.webp). Explore providers, search/filter, select conversations, simulate synchronization and load older fictional messages. Sending remains unavailable. Open the entry point from a local checkout (GitHub displays source, not a hosted application).

## Design system

![OmniDesk source-derived light and dark palette, typography and status states](docs/prototype/design-system.svg)

The HUD design uses Space Grotesk, sharp outlines, labeled semantic states, teal accent and lime primary actions. The [canonical design guide](DESIGN.md) and [application tokens](frontend/src/index.css) remain authoritative. The illustration samples actual light/dark colors.

OmniDesk is a unified communication workspace for managing supported communication providers in one application.

## V1 Scope

The current V1 baseline includes:

- Gmail integration
- Read-only Telegram integration through the local TDLib adapter
- A unified communication workspace
- Search, filtering, and message organization
- Secure synchronization, authentication, testing, and deployment preparation

Provider message sending is outside the current MVP scope.

The current released milestone is [`v1.0.0-mvp.2`](./docs/Releases/v1/v1.0.0-mvp.2.md), released on 2026-10-12. It is a pre-release and does not claim production readiness.

Additional communication providers and advanced capabilities are future-scope ideas and are **not** part of V1 unless the authoritative scope is explicitly changed.

## Engineering Baseline

- **Backend:** Laravel
- **Frontend:** React + TypeScript
- **Database:** PostgreSQL
- **Caching / Queue:** Redis
- **API style:** REST / JSON where appropriate
- **Architecture style:** Modular Monolith
- **Integration approach:** provider connector / adapter abstractions
- **Development approach:** Agile, iterative, incremental, with a lightweight Scrum-style workflow

## SDLC and STLC traceability

| Lifecycle stage | Project evidence |
| --- | --- |
| Planning and requirements | [Planning](docs/SDLC/01-project-planning/project-planning-overview.md), [functional requirements](docs/SDLC/02-requirements-engineering/functional-requirements.md), [traceability matrix](docs/SDLC/02-requirements-engineering/requirements-traceability-matrix.md) |
| Analysis and architecture | [Provider connection states](docs/SDLC/03-system-analysis/provider-connection-state-diagram.md), [data flow](docs/SDLC/03-system-analysis/data-flow-diagram.md), [system architecture](docs/SDLC/04-system-design/system-architecture-diagram.md) |
| Implementation | [Implementation overview](docs/SDLC/05-implementation/implementation-overview.md), [backend](backend), [frontend](frontend) |
| Testing and quality | [Test overview](docs/SDLC/06-testing/testing-overview.md), [workspace tests](frontend/src/components/Workspace.test.tsx), [Gmail sync tests](backend/tests/Feature/GmailSyncTest.php), [Telegram integration tests](backend/tests/Feature/TelegramIntegrationTest.php) |
| Delivery and maintenance | [Deployment](docs/SDLC/07-deployment/deployment-overview.md), [maintenance](docs/SDLC/08-maintenance/maintenance-overview.md), [release evidence](docs/Releases/v1/v1.0.0-mvp.2.md) |

**STLC:** trace requirements and security risks to scenarios; design positive, empty-state, provider-boundary and regression cases; execute component/feature and prototype smoke checks; record defects, retest changes and consult release evidence. This documentation change adds a verified offline browser smoke suite only. It does not claim a new product release, live provider verification or a fresh full application test run.

## Documentation

Start with the [Documentation Map](./docs/README.md).

Key areas:

- [Project Definition](./docs/Project-Definition/)
- [SDLC](./docs/SDLC/)
- [Project Management](./docs/Project-Management/)
- [Sprints](./docs/Sprints/)
- [Releases](./docs/Releases/)

The repository documentation is organized to demonstrate the project's engineering lifecycle, decision-making, implementation, verification, delivery, and evolution without treating the folder structure as an industry-mandated standard.

## License

OmniDesk is proprietary software. Copyright (c) 2026 Farhad Valizadegan.
All rights reserved. No permission to use, copy, modify, distribute,
sublicense, or sell the copyright holder's code or documentation is granted
without prior written authorization, except where applicable law permits.
See [LICENSE](./LICENSE).

Third-party components remain under their respective licenses. This notice
does not revoke permissions previously granted for copies distributed under MIT.
