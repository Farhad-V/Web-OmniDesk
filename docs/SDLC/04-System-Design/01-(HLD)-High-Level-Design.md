# High-Level Design (HLD)

**Status:** source-backed architecture and draft production topology; formal UML descriptions retained.

| Layer | Responsibility |
| --- | --- |
| Browser | React/TypeScript auth/workspace, REST client, responsive light/dark UI |
| Application/API | Laravel modular monolith, user/auth/conversation and provider controllers/services |
| Persistence | PostgreSQL, owner-scoped user/provider/conversation/message records and migrations |
| External boundary | Gmail OAuth/API, per-user Python/TDLib runtime; neither provider is hosted inside OmniDesk |
| Operations | optional Redis/worker where justified, CI, secrets and deployment plan; not an established production stack |

Architecture rationale focuses on modularity, provider isolation and simpler deployment. Formal UML deployment, component and sequence in `Diagrams/` express actual development/runtime boundaries and design intent; database and interfaces evolve only through controlled changes.

## Source evidence and traceability

- [System architecture](Evidence/system-architecture-diagram.md)
- [Component design](Evidence/component-diagram.md)
- [Deployment architecture](Evidence/deployment-architecture.md)
- [Technology trade-offs](Evidence/technology-decisions-summary.md)
- [Formal UML deployment](Diagrams/uml-deployment-dark.svg)
- [Formal UML component](Diagrams/uml-component-dark.svg)
- [Formal UML Gmail sequence](Diagrams/uml-gmail-sequence-dark.svg)
