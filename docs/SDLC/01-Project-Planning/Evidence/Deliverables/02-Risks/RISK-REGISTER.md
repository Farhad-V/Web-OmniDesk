# Risk register

> Engineering deliverable summary; existing linked records remain authoritative.

| Risk | Existing response |
| --- | --- |
| R-01 Provider policy changes | Isolate connectors and monitor official APIs. |
| R-02 OAuth or token handling | Secure OAuth, backend authorization and security checks. |
| R-03 Provider outages/rate limits | Retry/backoff and visible sync state. |
| R-04 Duplicate synchronization | Provider/account identifiers and idempotent processing. |
| R-05 Telegram limitations | TDLib validation and graceful partial results. |
| R-08 Scope growth | Prioritize MVP and defer providers. |
| R-09 Architecture complexity | Modular monolith first. |
| R-10 Insufficient tests | Critical workflow and regression coverage. |

These are existing initial risks and responses, not a new approval or residual risk assessment.

## Source evidence

- [project-risks.md](../../Project-Definition/project-risks.md)
- [requirements-traceability-matrix.md](../../../../02-Requirements-Engineering/Evidence/requirements-traceability-matrix.md)
