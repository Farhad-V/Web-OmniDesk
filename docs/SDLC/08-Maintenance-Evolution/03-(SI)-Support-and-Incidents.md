# Support and Incidents

> **Working baseline:** repository `9b61465e9b20` (`main`), verified January 1, 2027. Source catalogs and historic outcomes retain their original status. This document does not approve production deployment.

**Status:** incident workflow proposal; no production incident register.

| Step | Action |
| --- | --- |
| Intake | collect time, version, symptom and sanitized correlation identifier; no message copies or secrets |
| Triage | distinguish outage, provider limitation, user/session issue and suspected exposure; set severity and owner |
| Containment | restrict affected functionality, preserve safe evidence, stop only project-specific bad workers, escalate security concerns |
| Recovery | follow approved rollback/reconnect/restore steps, confirm scoped access and service health |
| Closure | record root cause, actual impact, action, verification and preventive backlog item |

Use [error-handling design](../04-System-Design/Evidence/error-handling-design.md), [threat model](../03-System-Analysis/Evidence/security-threat-model-and-risk-register.md) and [known limitations](Evidence/Deliverables/02-Risks/KNOWN-LIMITATIONS.md). Establish escalation and privacy-safe retention before public go-live. Do not send communications or access a real provider account without authorization.

## Incident handling and proposed severity criteria

![Proposed incident triage and containment workflow](diagrams/incident-triage.svg)

| Severity label (proposal) | Example condition | Initial containment / escalation |
| --- | --- | --- |
| Critical | suspected cross-user data or token exposure, unauthorized account effect or unrecoverable corruption | stop affected operation, restrict access, protect sanitized evidence and escalate authorized owner/security; do not share private content or alter unrelated accounts |
| High | persistent workspace/API outage, failed release gate or unavailable auth/mail preventing expected access | identify candidate/target, invoke approved rollback/recovery, notify incident owner |
| Moderate | provider timeout, partial Telegram discovery, delayed Gmail sync but previous data available | communicate known limitation, bounded retry/monitor and investigate provider state; preserve cursor/runtime |
| Low | cosmetic/UI issue or safe documentation defect | log reproducible issue and prioritize backlog |

These roles/severities are proposed, not a staffed on-call SLA or policy claim. Actual support channels, response times, retention and incident commander must be approved before public production. Avoid unauthorized communications or processing unrelated provider data.

## Illustrative incident walkthroughs — not actual recorded incidents

| Hypothetical report | Initial investigation | Recovery/acceptance boundary |
| --- | --- | --- |
| Telegram reader holds runtime lock after timeout | confirm owner connection only; inspect bounded reader/lock status, partial timestamp and candidate; avoid dumping private runtime | use approved scoped cleanup/restart, verify own history/status and other owner unaffected; document synthetic/authorized checks |
| Gmail incremental sync cursor stalls | classify OAuth expiry/temporary limit; compare safe cursor/page status and existing owned snapshot | retry authorized page or reauthorize with user consent; ensure no duplicates/cursor advancement on failed response |
| Suspected foreign conversation returned | preserve minimal sanitized request/ID evidence; restrict affected endpoint and escalate | fix scope/owner guard, add two-owner negative regression; verify no disclosure and follow approved data/incident obligations |
| Login OTP delivery fails | check mail transport/configuration and contextual errors; do not switch to insecure logging bypass | restore approved mail service, use authorized test account and verify one-time code lifecycle; keep CAPTCHA/OTP controls |

## Incident record and review outputs (template)

Incident ID, opened time/target/version, reporter and role, symptom, severity, evidence (sanitized), suspected/confirmed impact, containment/decision owner, recovery/rollback and tested outcome, root cause, preventive item, closure review. Do not infer impact from missing logs; do not store personal messages, token/OTP, phone, password or local session contents. Review monitoring/redaction and regression needs after closure; actual incidents must be dated and evidenced. Existing release notes document local development corrective changes, not production incident history.

## Dark-mode UML views

### OmniDesk • incident classification and recovery

![OmniDesk • incident classification and recovery](diagrams/incident-response-workflow-dark.svg)

*Proposed process; illustrative scenarios are not real production incidents.* [Editable PlantUML source](diagrams/incident-response-workflow-dark.puml).
