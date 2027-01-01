# Technology decisions

A concise summary of the documented V1 design rationale, with current implementation evidence. The [full design decisions and trade-offs](design-decisions-and-trade-offs.md) remain the source for considered alternatives. The [release evidence](../../07-Deployment-Release/Release-History/v1.0.0-mvp.2.md) describes the verified pre-release, not production readiness.

| Decision | Why | Trade-off / current evidence |
| --- | --- | --- |
| Modular monolith (DD-001) | Keep a single operational unit while separating core modules. | Simpler local development and transactions; independent scaling is limited. [Architecture](system-architecture-diagram.md) |
| Laravel / PHP (DD-002) | Mature routing, validation, authentication, ORM and testing; fit the project's PHP direction. | Framework conventions and upgrades require maintenance. [Composer manifest](../../../../backend/composer.json) |
| React + TypeScript (DD-003) | Interactive search/filtering, reusable UI and typed client code. | A frontend build and client-state synchronization must be maintained. [Frontend manifest](../../../../frontend/package.json) |
| PostgreSQL (DD-004) | Relational ownership, transaction integrity, indexes and synchronization constraints. | Requires schema/migration management; database is exercised in CI. [Data model](data-model-and-erd.md) |
| Redis optional (DD-005) | Reserve caching, queues and temporary state for workloads that justify them. | PostgreSQL remains the durable store; default local queue/cache use the database. [Configuration example](../../../../backend/.env.example) |
| REST/JSON (DD-006) | Resource-oriented client/server boundary, straightforward testing and evolution. | Multiple requests may be needed for complex screens. [API design](api-design.md) |
| Provider adapters + normalized model (DD-007/008) | Isolate Gmail OAuth/API and read-only Telegram TDLib/Python behavior; retain external identifiers for traceability and duplicate prevention. | Mapping and provider-specific failure handling add complexity. [Integration design](provider-integration-design.md) |
| Automated quality checks | Verify ownership, provider boundaries and UI regressions without relying solely on live external accounts. | Local and CI tests supplement, not replace, live integration verification. [STLC](../../06-Testing/Evidence/testing-overview.md) · [CI workflow](../../../../.github/workflows/ci.yml) |

**Supporting tooling:** Vite and ESLint for frontend build/lint; PHPUnit and Laravel Pint on the backend; Vitest and Testing Library for the client; Python unittest for the Telegram adapter; Playwright for offline prototype smoke checks; GitHub Actions for repeatable CI.
