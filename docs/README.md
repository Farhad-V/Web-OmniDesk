# Engineering documentation

[**Open live Interactive Prototype / Demo**](https://farhad-v.github.io/Web-OmniDesk/)

[![OmniDesk populated workspace — click to launch the live prototype](prototype/gmail-light.webp)](https://farhad-v.github.io/Web-OmniDesk/)

Click the preview or link to open the demo. Choose a sample account; the displayed verification code is `246810`. [Demo walkthrough](prototype/README.md).

OmniDesk is a modular-monolith Laravel REST application with React/TypeScript frontend and PostgreSQL, integrating Gmail and read-only Telegram through separate provider boundaries. The eight SDLC areas organize decisions, deliverables and evidence rather than a fictional sequence of sprints.

| Phase | Main engineering output |
| --- | --- |
| [01 Project planning](SDLC/01-Project-Planning/README.md) | Charter, scope/WBS, schedule/budget, risk/quality/communication |
| [02 Requirements engineering](SDLC/02-Requirements-Engineering/README.md) | BRS, StRS, SyRS, SRS, RTM, product backlog |
| [03 System analysis](SDLC/03-System-Analysis/README.md) | Feasibility, current system, process/data models, system proposal |
| [04 System design](SDLC/04-System-Design/README.md) | High-level/low-level design, UX, UI |
| [05 Implementation](SDLC/05-Implementation/README.md) | Backend foundation/features, UI foundation/frontend features |
| [06 Testing](SDLC/06-Testing/README.md) | Planning/integration, system/acceptance, performance/security, user experience |
| [07 Deployment and release](SDLC/07-Deployment-Release/README.md) | Production preparation, release planning, production release, go-live/handover |
| [08 Maintenance and evolution](SDLC/08-Maintenance-Evolution/README.md) | Monitoring/reliability, corrective/preventive, support/incidents, adaptive improvements |

**Start here:** [SDLC deliverables](SDLC/DELIVERABLES.md) · [Development setup](../backend/README.md) · [Diagram catalogue](diagram-guide.md) · [Live interactive prototype](https://farhad-v.github.io/Web-OmniDesk/).

## Evidence preservation and migration

The original project definition and management records are preserved in [planning evidence](SDLC/01-Project-Planning/Evidence/); all original lifecycle documents and earlier summaries under their corresponding phase `Evidence/`, sprint history under [implementation evidence](SDLC/05-Implementation/Evidence/Sprints/), and pre-releases under [Release-History](SDLC/07-Deployment-Release/Release-History/). Existing architecture visuals and editable sources moved to [design diagrams](SDLC/04-System-Design/Diagrams/). Canonical numbered deliverables point to the source records; original IDs and historical dates/status remain authoritative.

The application code remains in `backend/`, `frontend/`, and `spikes/telegram-tdlib/`. CI is in `.github/`. The static demo uses fictional content and does not connect to any provider or authenticate real users; it is not the deployed application. Requirements describe intended behavior; implementation claims rely on source and verification claims require recorded evidence. Keep user messages, credentials, provider IDs and sensitive records out of documentation.
