# Software design description (SDD)

> Engineering deliverable summary; existing linked records remain authoritative.

The system design uses a Laravel modular monolith, React/TypeScript client and PostgreSQL. REST/JSON separates client and application. Provider adapters separate Gmail OAuth/API and read-only Telegram TDLib/Python from core responsibilities.

- DD-001: one deployable application boundary rather than premature microservices.
- DD-004: relational ownership, indexes and transaction integrity.
- DD-005: Redis remains optional; local queue/cache use the database.
- DD-006: stable REST resource boundary.
- DD-007/008: provider adapter and normalized core model.

The detailed design remains authoritative; production deployment topology is unresolved.

## Source evidence

- [system-architecture-diagram.md](../../system-architecture-diagram.md)
- [technology-decisions-summary.md](../../technology-decisions-summary.md)
