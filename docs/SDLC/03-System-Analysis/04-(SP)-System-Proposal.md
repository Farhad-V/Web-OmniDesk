# System Proposal (SP)

> **Working baseline:** repository `9b61465e9b20` (`main`), verified January 1, 2027. Source catalogs and historic outcomes retain their original status. This document does not approve production deployment.

**Status:** recommended architectural direction grounded in the original analysis and current implemented modular-monolith baseline.

- Keep Laravel backend and React/TypeScript client behind explicit REST/JSON boundary; PostgreSQL for owned durable data.
- Separate provider-specific OAuth/API/TDLib work from normalized core model; per-user runtime and safe errors prevent cross-account leakage.
- Favor local-first developer setup and small iterative increments over unsupported microservices or unverified production claims.
- Use acceptance criteria and risk register to decide what belongs in release hardening; leave unsupported additional providers, message sending and advanced views as explicit future scope.
- Maintain unresolved questions and require performance, privacy, recovery and operational evidence before production.

Alternative decisions and tradeoffs belong in system design; do not interpret a proposal as sign-off.

## Original analysis decisions and open questions

| ID | Topic | Analysis Decision | Rationale |
|---|---|---|---|
| AD-002 | Provider integration | Gmail and Telegram are the initial supported providers. | Aligns with the current MVP scope. |
| AD-003 | Internal model | Provider-specific data must be mapped to provider-independent communication concepts. | Supports a consistent workspace and future extensibility. |
| AD-004 | Synchronization | Synchronization must preserve existing data when a provider failure occurs. | Prevents external failures from causing local data loss. |
| AD-005 | Duplicate prevention | Provider and account identifiers must be used to prevent duplicate local records. | Supports idempotent synchronization. |
| AD-008 | Failure isolation | A failure in one provider integration should not disable unrelated providers. | Improves reliability of the unified workspace. |
| AD-010 | Architecture boundary | Detailed implementation architecture is deferred to System Design. | Prevents premature technical decisions during analysis. |

| ID | Question | Impact | Responsible Phase |
|---|---|---|---|
| OQ-001 | Will the MVP support sending messages? | Affects requirements, integration scope, security controls, and testing. | Requirements Engineering and System Design |
| OQ-002 | Which Telegram integration mode will be used? | Resolved: Telegram API/MTProto through official TDLib behind a persistent, owner-scoped adapter worker. | PB-023 completed 2026-10-01 |
| OQ-004 | What communication data will be retained locally? | Affects storage, privacy, and deletion behavior. | System Design |
| OQ-005 | What synchronization frequency is appropriate? | Affects freshness, rate limits, and infrastructure design. | System Design |
| OQ-006 | How should provider-specific features that do not map cleanly be handled? | Affects data fidelity and user experience. | System Design |
| OQ-007 | What exact performance targets will be measured? | Affects performance testing and deployment capacity. | Testing and Deployment |
| OQ-008 | What is the required local-data deletion behavior after disconnection? | Affects privacy compliance and data lifecycle design. | Security and Privacy Design |

Current interpretation: OQ-001 sending remains outside V1. OQ-002 selected TDLib with historical validation; production runtime acceptance separate. OQ-004/005/006/007/008 retention, sync frequency, feature mapping, exact performance measurement and deletion policy require explicit design/operational decisions. Existing Gmail/Telegram behavior provides a concrete baseline, not universal provider parity.

## Proposed system evolution

![Proposed system evolution and decision boundaries](Diagrams/proposed-system-evolution-dark.svg)

*Current baseline feeds proposed policy and measured behavior decisions. The conditional hardening target requires verified controls and approval; no deployment or provider expansion is claimed.* [Editable PlantUML source](Diagrams/proposed-system-evolution-dark.puml).

## Proposed scope, architectural constraints and success

| Recommendation | Rationale | Acceptance / decision boundary |
| --- | --- | --- |
| Keep modular monolith and REST/JSON | Current source and project scale; avoid distributed complexity | HLD and route/source trace |
| Keep separate providers and own data boundary | Protect external accounts and allow provider-specific behavior | OAuth/TDLib, owner tests and permission review |
| Keep read-only V1 | Reduce risk of unauthorized write/send and broad permissions | No send endpoint or UI, deferred decisions visible |
| Prefer incremental Gmail synchronization | Avoid repeated full scans; preserve cursor consistency | Current integration tests and failure recovery |
| Stage production hardening | Sensitive data and operations demand approved target | M5 acceptance; TLS, secrets, monitoring, restore and release gates unresolved |

[View OmniDesk • provider connection state model](Diagrams/provider-connection-state-dark.svg) · [Diagram context](03-%28PDM%29-Process-and-Data-Models.md)

*Conceptual state abstraction; Gmail and Telegram use provider-specific actual states.* [Editable PlantUML source](Diagrams/provider-connection-state-dark.puml).

## Proposal validation and alternatives trigger

Validate with actual executable behaviors and historical release results. Revisit architecture if significant measured concurrency, provider diversity, privacy requirement or organizational constraints warrant; don't introduce queues/Redis/service separation without source and measured need. Confirm requirements, design and security impact before expanding. Capture decision record, owner and evidence, not speculative sign-off. A static prototype demonstrates interface only; never use it to imply working production authorization.

## Source evidence and traceability

- [Analysis decisions](Evidence/analysis-decisions-and-open-questions.md)
- [Business rules](Evidence/business-rules-catalog.md)
- [System analysis](Evidence/system-analysis-overview.md)
- [Technology design decisions](../04-System-Design/Evidence/technology-decisions-summary.md)
