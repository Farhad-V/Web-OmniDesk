# Go-Live and Handover

> **Working baseline:** repository `9b61465e9b20` (`main`), verified January 1, 2027. Source catalogs and historic outcomes retain their original status. This document does not approve production deployment.

**Status:** production handover pending.

| Gate | Expected handover evidence |
| --- | --- |
| Service | domain/TLS, health response, version/candidate SHA, reviewed migration status |
| Function | authorized test login, email verification, provider connect/disconnect and read-only workspace smoke |
| Security | access roles, private TDLib storage, secret locations (never values), error/log redaction |
| Recovery | backup retention, restore test, rollback artifact and runbook |
| Operations | owner/contact route, monitoring and incident escalation, known limitations |

Document date, owner, environment and sign-off. Verify access narrowly; provide sanitized support information and escalation boundaries without copying messages or live credentials. Transfer operational responsibility only after accepted results. The [maintenance overview](../08-Maintenance-Evolution/Evidence/maintenance-overview.md) and [known limitations](../08-Maintenance-Evolution/Evidence/Deliverables/02-Risks/KNOWN-LIMITATIONS.md) describe pending controls. A prototype on GitHub Pages is a showcase, not a go-live record for the application.

## Go-live readiness and handover package (proposed)

| Handover item | Detail owner must receive | Acceptance proof / current state |
| --- | --- | --- |
| Application/release | exact candidate/previous SHA, artifact/version, release notes, scope and excluded features | pre-release records exist; real deployment candidate unapproved |
| Infrastructure | approved hostname/domain/TLS, service topology, private DB/runtime/worker and config locations | target unselected; no live application host asserted |
| Operations and access | named maintainer/contact/incident severity path, least-privilege roles and secret store locations | no established production support; never share values in docs |
| Security/data | owner authorization, scopes, token/key policy, retention/deletion, log redaction and privacy review | source/test evidence partial; production SEC gates pending |
| Verification | health, actual sign-in delivery, authorized provider smoke, cross-user, load/accessibility and CI | current automated evidence only; target acceptance pending |
| Recovery | backup retention/storage/access, RPO/RTO, restore drill, rollback/restart and ownership | no approved backup/restore/SLA record |
| User guidance | read-only scope, connect/disconnect and error recovery, partial data/media, no send/custom views | current UX docs and historical release |

## Planned go-live checks and communication

Inform authorized owner of exact change scope, maintenance window, impact and rollback trigger. Review approved production candidate and incident contact. Validate startup/health, migration status, TLS/security headers, account ownership/email OTP, provider connect/read-only/cleanup on authorized test accounts, privacy-safe logs and actual operating thresholds. Record test evidence and residual risks, handle issue with explicit stop/rollback; deployment approval requires actual decision, not a text checkbox.

## Handover acceptance record (blank intentionally)

| Field | Record at actual controlled go-live |
| --- | --- |
| Candidate SHA / prior artifact / date | pending |
| Target and operational roles | pending |
| Backup/restore exercise and metrics baseline | pending |
| Verified acceptance, failure and residual risks | pending |
| Decision and named owner authorization | pending, no sign-off |
| Maintenance follow-up and next review | pending |

An offline demo on GitHub Pages is a showcase with fictional identity and no API. It is not evidence of production application deployment, availability commitments or account access. No real deployment or handover executed by documentation work.

## Dark-mode UML views

### OmniDesk • proposed production deployment

[View OmniDesk • proposed production deployment](diagrams/proposed-deployment-uml-dark.svg) · [Diagram context](01-%28PP%29-Production-Preparation.md)

*Proposed only; host, service manager, data protection and acceptance require approval.* [Editable PlantUML source](diagrams/proposed-deployment-uml-dark.puml).

### OmniDesk • controlled production release and rollback

[View OmniDesk • controlled production release and rollback](diagrams/release-rollback-gates-dark.svg) · [Diagram context](02-%28RP%29-Release-Planning.md)

*Planned procedure only; no production actions performed.* [Editable PlantUML source](diagrams/release-rollback-gates-dark.puml).
