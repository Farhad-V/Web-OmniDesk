# System Proposal (SP)

**Status:** recommended architectural direction grounded in the original analysis and current implemented modular-monolith baseline.

- Keep Laravel backend and React/TypeScript client behind explicit REST/JSON boundary; PostgreSQL for owned durable data.
- Separate provider-specific OAuth/API/TDLib work from normalized core model; per-user runtime and safe errors prevent cross-account leakage.
- Favor local-first developer setup and small iterative increments over unsupported microservices or unverified production claims.
- Use acceptance criteria and risk register to decide what belongs in release hardening; leave unsupported additional providers, message sending and advanced views as explicit future scope.
- Maintain unresolved questions and require performance, privacy, recovery and operational evidence before production.

Alternative decisions and tradeoffs belong in system design; do not interpret a proposal as sign-off.

## Source evidence and traceability

- [Analysis decisions](Evidence/analysis-decisions-and-open-questions.md)
- [Business rules](Evidence/business-rules-catalog.md)
- [System analysis](Evidence/system-analysis-overview.md)
- [Technology design decisions](../04-System-Design/Evidence/technology-decisions-summary.md)
