# Support and Incidents

**Status:** incident workflow proposal; no production incident register.

| Step | Action |
| --- | --- |
| Intake | collect time, version, symptom and sanitized correlation identifier; no message copies or secrets |
| Triage | distinguish outage, provider limitation, user/session issue and suspected exposure; set severity and owner |
| Containment | restrict affected functionality, preserve safe evidence, stop only project-specific bad workers, escalate security concerns |
| Recovery | follow approved rollback/reconnect/restore steps, confirm scoped access and service health |
| Closure | record root cause, actual impact, action, verification and preventive backlog item |

Use [error-handling design](../04-System-Design/Evidence/error-handling-design.md), [threat model](../03-System-Analysis/Evidence/security-threat-model-and-risk-register.md) and [known limitations](Evidence/Deliverables/02-Risks/KNOWN-LIMITATIONS.md). Establish escalation and privacy-safe retention before public go-live. Do not send communications or access a real provider account without authorization.
