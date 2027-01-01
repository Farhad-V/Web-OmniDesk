# Adaptive and Improvements

> **Working baseline:** repository `9b61465e9b20` (`main`), verified January 1, 2027. Source catalogs and historic outcomes retain their original status. This document does not approve production deployment.

**Status:** future controlled improvement plan; no new feature acceptance implied.

Review changes to Gmail scopes/OAuth policy, Telegram/TDLib compatibility and supported platform versions. Assess requirements, privacy impact, architectural decision and integration/acceptance tests before changing provider behavior or adding features. Reassess known limitations (partial chat discovery, media availability and read-only scope) with actual usage evidence.

Use the [backlog](../01-Project-Planning/Evidence/Project-Management/product-backlog.md), [RTM](../02-Requirements-Engineering/Evidence/requirements-traceability-matrix.md) and [design decisions](../04-System-Design/Evidence/design-decisions-and-trade-offs.md) to trace proposals. Prioritize usability/accessibility, resilience and performance improvements with measured impact. Provider sending and additional providers need explicit scope approval. Record decisions, version/release notes and validation; do not equate a demo with implementation.

## Adaptive change triggers and assessment

| Trigger | Assessment | Decision and verification path |
| --- | --- | --- |
| Provider API/auth policy or rate limit changes | capability scope, account consent, failure handling and compatibility | revisit IR/SPR and adapter contract; approved test accounts; no scope expansion without decision |
| Telegram/TDLib runtime/library/platform changes | ABI/runtime compatibility, private lock/directory, deadlines, media path | validate Python adapter and owner-scoped integration in isolated target; preserve old artifact/recovery |
| PHP/Node/PostgreSQL/React dependency evolution | lockfile security/support, schema/build and UI regression | scoped dependency PR, migrations/rollback, exact CI, source acceptance review |
| Privacy/security risk or regulatory need | actual data flow, retention/deletion, secrets, audit/redaction and incident impact | SEC backlog and owner risk assessment; no unverified compliance claim |
| UX/performance feedback | task completion and error symptoms, resource/latency measurements, accessibility | define requirement/AC and measurable baseline; test changed journey, not only demo |
| New provider or write/send capability | new permission/consent, threat model, architecture/data and explicit user approval requirements | outside current V1; proposal reviewed before backlog/scope change, never silently implement |

## Improvement backlog and prioritization method

1. Preserve existing PB and SEC item IDs/recorded status. New proposal contains issue, user/business outcome, affected requirements, dependency, severity/risk, cost/schedule impact and acceptance.
2. Security and owner/data integrity blockers precede nice-to-have UI. PB-014 custom labels, PB-039/040/041 deferred views and PB-042 placeholder removal remain as recorded. PB-024/025/026 still in-progress source; do not declare complete based on docs.
3. Choose smallest meaningful release increment and record owner decision. Measure actual outcome against baseline; if no evidence, record pending rather than invent performance or adoption KPI. Use appropriate isolated and target-level tests.
4. Revisit architecture/operating plan on meaningful measured change; modular monolith and read-only scope remain default until approved trade-off. Record test/CI, version and release notes; preserve historical evidence and explicit exclusions.

## Maintenance feedback and technical debt review

Track recurring defects, provider failures, test gaps, outdated documentation, dependency/runtime risk and user experience. Evaluate severity and measurable outcome, avoid adding infrastructure prematurely. Record verification status and date only for actual completed work; proposed improvements and hypothetical incidents are not history. Production deployment, monitoring/backup policy, named operators and availability targets remain unresolved. Static demo is not real provider or release evidence.

## Dark-mode UML views

### OmniDesk • controlled change and improvement states

![OmniDesk • controlled change and improvement states](diagrams/adaptive-improvement-lifecycle-dark.svg)

*Proposed improvement governance; original PB/SEC status remains authoritative.* [Editable PlantUML source](diagrams/adaptive-improvement-lifecycle-dark.puml).
