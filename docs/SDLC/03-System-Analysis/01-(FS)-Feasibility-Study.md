# Feasibility Study (FS)

> **Working baseline:** repository `9b61465e9b20` (`main`), verified January 1, 2027. Source catalogs and historic outcomes retain their original status. This document does not approve production deployment.

**Status:** retrospective feasibility assessment based on documented local development evidence, not production capacity or budget approval.

| Dimension | Finding / uncertainty |
| --- | --- |
| Technical | Laravel, PostgreSQL and React offer mature primitives; adapters isolate Gmail OAuth/API and Python/TDLib. Historical development release exercised both providers. |
| Operational | provider deadlines, partial discovery and lock cleanup addressed locally; production deployment/runtime supervision, restore, monitoring and capacity unresolved. |
| Security/privacy | owner boundaries and credential protections are essential; independently evaluate remaining SEC controls, consent/scopes and trusted infra model. |
| Economic/schedule | modular monolith reduces initial infrastructure and delivery complexity; cost/time budget depends on selected deployment and provider usage. |
| Legal/policy | provider API/authorization constraints and retained communication data require access, retention and deletion review; no formal compliance conclusion asserted. |

Recommendation: keep read-only V1 and staged validation, with go/no-go gates before any production commitment.

## Alternatives evaluation and decision criteria

| Option | Benefits | Trade-off and decision |
| --- | --- | --- |
| Native providers separately | Avoid integrating sensitive communication data | High context switching; product motivation remains |
| Unified read-only modular monolith | Consistent interaction, source isolation, modest operations | Credentials/private data and provider quotas require control; chosen V1 direction |
| Multiple independent provider services | Independent deployments/scaling | More authentication, state/network and monitoring complexity before demand proven; not chosen |
| Browser-only static demo | Easy and safe portfolio review | Cannot perform real auth, sync or provider integration; supplementary only |

## Constraints and open feasibility gates

| Gate | Existing evidence | Required before production |
| --- | --- | --- |
| Gmail authorization/normalization | Development release and fake provider tests | Approved OAuth app, exact redirect, policy/scopes and authorized account acceptance |
| Telegram runtime | PB-023 and SEC-019 dev validation, tests for scoped private runtime and partial discovery | Target operating system/library support, supervised worker, private storage/cleanup, load/failure acceptance |
| Account protection | OTP password login and ownership checks tested | Email ownership/recovery, browser session risk, mail delivery/TLS and rate-limit target review |
| Data lifecycle | Initial classification/deletion model, disconnect tests | Retention duration, storage/backup access, secure restore and provider policy |
| Economic | Engineering artifacts already exist; deployment target unselected | Measure expected volume/concurrency, resource quote and approved budget |

Feasibility is conditional on these gates; no legal compliance assessment or paid resource commitment is asserted. Recommend retaining the verified local MVP and no send scope pending validated target. Re-evaluate if provider access policies, runtime support or privacy requirements change.

## Source evidence and traceability

- [Assumptions](../01-Project-Planning/Evidence/Project-Definition/assumptions-and-constraints.md)
- [Analysis decisions](Evidence/analysis-decisions-and-open-questions.md)
- [Threat model](Evidence/security-threat-model-and-risk-register.md)
- [Development release](../07-Deployment-Release/Release-History/v1.0.0-mvp.2.md)

## Dark-mode UML views

### Feasibility review decision gates

![Feasibility review decision gates](Diagrams/feasibility-go-no-go-dark.svg)

*Analysis decision aid; production feasibility remains conditional and unapproved.* [Editable PlantUML source](Diagrams/feasibility-go-no-go-dark.puml).
