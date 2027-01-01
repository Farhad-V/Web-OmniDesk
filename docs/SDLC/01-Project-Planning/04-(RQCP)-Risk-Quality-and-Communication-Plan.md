# Risk, Quality and Communication Plan (RQCP)

> **Working baseline:** repository `9b61465e9b20` (`main`), verified January 1, 2027. Source catalogs and historic outcomes retain their original status. This document does not approve production deployment.

**Status:** planning synthesis; residual risk decisions and production owners not newly approved.

| Risk | Mitigation / quality gate |
| --- | --- |
| Provider policy/rate limits/outages | adapter isolation, failure classification, timeouts, retries and visible status |
| Credentials or private message exposure | strict ownership, encrypted sensitive fields, minimal scopes, sanitized logs, private TDLib runtime |
| Duplicate or inconsistent synchronization | provider identifiers, database constraints, bounded retry/idempotency and tests |
| Scope expansion/architecture complexity | approved V1 scope, modular monolith, backlog refinement |
| Regression or incomplete acceptance | exact PR and main CI, focused regression evidence, separate live/provider acceptance |

Owner reviews backlog, design changes and release/incident evidence. Communicate via PRs, sprint records, documentation and release notes; stop and escalate any security or privacy risk before external action. No production service-level agreement or communication rota is established. Use the original risk and quality artifacts and keep review dates/owners with actual decisions.

## Project risk register — original identified risks and ratings

| ID | Risk | Potential Impact | Likelihood | Initial Response |
|---|---|---|---|---|
| R-01 | External API capabilities or policies change | Required integrations may become limited or unavailable | Medium | Use official APIs, isolate connector code, and monitor provider documentation |
| R-02 | OAuth or token-handling failure | Unauthorized access or exposure of user data | Medium | Apply secure OAuth flows, encryption, server-side authorization, and security testing |
| R-03 | Provider rate limits or outages | Synchronization may be delayed or temporarily unavailable | High | Use queues, retry policies, backoff, and visible synchronization status |
| R-04 | Duplicate or inconsistent synchronization | Incorrect or duplicated messages in the unified workspace | Medium | Use provider/account identifiers, idempotent processing, and database constraints |
| R-05 | Telegram integration limitations | Provider-specific limits or unavailable source media can still affect the read-only workspace | Low | TDLib/MTProto personal-account flow validated; retain graceful fallbacks and provider error reporting |
| R-08 | Excessive project scope | Delayed delivery and incomplete core functionality | High | Prioritize the MVP and defer additional providers and advanced features |
| R-09 | Architecture becomes unnecessarily complex | Slower development and increased maintenance effort | Medium | Start with a modular monolith and introduce complexity only when justified |
| R-10 | Insufficient automated testing | Regressions and unreliable core workflows | Medium | Define critical workflows and test them continuously |
| R-11 | Deployment or infrastructure problems | Difficulty running or demonstrating the application | Medium | Document setup, containerize where useful, and validate deployment incrementally |
| R-12 | Provider-specific concepts do not map cleanly to the normalized model | Loss of important information or inconsistent behavior | Medium | Preserve source identifiers and selected provider metadata, and document mapping decisions |

The preceding likelihood ratings are historical initial assessments. A fresh residual-risk acceptance has not occurred. Security-specific risks RISK-001–019 are retained in the threat model; do not confuse these IDs with R-01–12. For example OTP now mitigates part of RISK-002 in password login, but registration email ownership/recovery lifecycle and production mail remain separately gated. TDLib local isolation is evidenced but production storage/operational hardening remains unverified.

## Quality management and escalation

| Quality objective | Entry/exit control | Decision / source |
| --- | --- | --- |
| Requirement correctness | ID, priority, acceptance and RTM impact | Requirements owner reviews backlog and source catalogs |
| Data integrity | Owned queries, idempotency, cursor and delete regressions | Conversation/Gmail backend suite |
| Security/privacy | Cross-user and provider/session checks; no credentials/log exposures | Threat model, SEC backlog, formal review before production |
| Build and review | Locked dependencies; formatting, backend/PostgreSQL and adapter tests; frontend tests/lint/build; exact PR and final-main CI | GitHub Actions |
| User experience | Authentication, empty/error, pagination, read-only and mobile/theme scenarios | UI tests; separate static prototype smoke |
| Release | Approved target, load/restore, recovery/rollback and operational responsibility | Release plan and M5 gate; currently unresolved |

## Communication plan

| Event | Information shared | Audience / channel | Escalation |
| --- | --- | --- | --- |
| Scope/requirement change | Rationale, ID, impact, decision | Owner, project backlog | Stop implementation if ambiguity changes scope |
| Proposed code/document change | Change scope, tests, limitations | PR review and CI status | No merge on failed checks or unreviewed safety issue |
| Sprint review | Completed outcome and reproducible evidence | Owner, sprint record | Separate planned from implemented |
| Security risk | Sanitized scenario, severity, affected boundary | Maintainer/owner; no public secrets | Restrict access, coordinate escalation |
| Release candidate | SHA, migration/backup gates, acceptance and rollback | Authorized release owner | No go-live without actual approval/evidence |

Update risk registers when likelihood/impact/control evidence changes; retain history. Do not record user private messages, provider tokens, OTPs, or database secrets in tickets. Owners are role assignments, not evidence of staffed production on-call. Review at refinement/release and after incident or dependency/policy change.

## Source evidence and traceability

- [Original risk register](Evidence/Project-Definition/project-risks.md)
- [Security threat model](../03-System-Analysis/Evidence/security-threat-model-and-risk-register.md)
- [Risk summary](Evidence/Deliverables/02-Risks/RISK-REGISTER.md)
- [Sprint workflow](Evidence/Project-Management/sprint-workflow.md)

## Dark-mode UML views

### OmniDesk • milestone and release gates

[View OmniDesk • milestone and release gates](Diagrams/milestone-gates-dark.svg) · [Diagram context](03-%28SBP%29-Schedule-and-Budget-Plan.md)

*Milestones are outcomes, not fixed dates or a waterfall.* [Editable PlantUML source](Diagrams/milestone-gates-dark.puml).
