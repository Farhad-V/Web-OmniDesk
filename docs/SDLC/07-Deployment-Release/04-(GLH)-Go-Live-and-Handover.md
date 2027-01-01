# Go-Live and Handover

**Status:** production handover pending.

| Gate | Expected handover evidence |
| --- | --- |
| Service | domain/TLS, health response, version/candidate SHA, reviewed migration status |
| Function | authorized test login, email verification, provider connect/disconnect and read-only workspace smoke |
| Security | access roles, private TDLib storage, secret locations (never values), error/log redaction |
| Recovery | backup retention, restore test, rollback artifact and runbook |
| Operations | owner/contact route, monitoring and incident escalation, known limitations |

Document date, owner, environment and sign-off. Verify access narrowly; provide sanitized support information and escalation boundaries without copying messages or live credentials. Transfer operational responsibility only after accepted results. The [maintenance overview](../08-Maintenance-Evolution/Evidence/maintenance-overview.md) and [known limitations](../08-Maintenance-Evolution/Evidence/Deliverables/02-Risks/KNOWN-LIMITATIONS.md) describe pending controls. A prototype on GitHub Pages is a showcase, not a go-live record for the application.
