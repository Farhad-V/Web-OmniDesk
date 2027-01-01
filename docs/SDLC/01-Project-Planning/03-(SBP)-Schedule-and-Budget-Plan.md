# Schedule and Budget Plan (SBP)

> **Working baseline:** repository `9b61465e9b20` (`main`), verified January 1, 2027. Source catalogs and historic outcomes retain their original status. This document does not approve production deployment.

**Status:** milestone-based planning; no approved detailed calendar or monetary budget established by this document.

| Sequence | Outcome | Status/evidence boundary |
| --- | --- | --- |
| M0 | engineering foundation | repository and CI available; original sprint history retained |
| M1 | authentication/workspace | source routes and components exist |
| M2 | Gmail integration | development pre-release evidence |
| M3 | unified inbox | workspace and provider data views verified in development |
| M4 | Telegram integration | read-only TDLib local integration recorded |
| M5 | production hardening | additional acceptance, performance, security and production decisions pending evidence |

Sprints are assigned progressively from prioritized backlog and do not have a guaranteed delivery date. Development effort, provider setup, CI, hosting, database, backup and operations are cost drivers. Actual cost/time estimates and hosting budget depend on an approved target; do not infer them from GitHub Pages or historical sprint logs. Review scope, schedule risks and material resource changes before committing to a date or cost.

## Milestone plan and evidence boundary

[View Milestone timeline from original planning](Diagrams/milestone-timeline.svg) · [Diagram context](Evidence/Project-Management/milestone-timeline.md)

| Work sequencing gate | Evidence of readiness | Next gate |
| --- | --- | --- |
| M0 → M1 | Repeatable environment and migration/CI checks | Identity and ownership |
| M1 → M2 | User registration, access and account isolation | Gmail provider authorization |
| M2 → M3 | Initial/incremental sync, data integrity and failures | Unified inbox/search |
| M3 → M4 | Read-only inbox works with source identity | Telegram validation and owner runtime |
| M4 → M5 | Telegram runtime/session, history/media and cleanup verified at test boundary; source backlog still in progress | Production hardening and unresolved permissions/security |
| M5 → release candidate | Reviewed operating target, unresolved SEC items, load/restore, go/no-go sign-off | Approved actual release only |

Historical release dates: **2026-10-02** v1.0.0-mvp.1 and **2026-10-12** v1.0.0-mvp.2 development pre-releases. These are achieved historical dates, not a future project schedule. There is no committed completion date for M5 or production. Sprint selection requires ready acceptance criteria, risk/dependencies and capacity; record planned vs actual dates only when available.

## Budget estimate worksheet (unapproved, values deliberately unset)

| Cost category | Estimate basis | Approval / evidence needed |
| --- | --- | --- |
| Engineering | Scoped work estimates × available time/rate; include migration, QA and docs | Owner estimate, no recorded hours/rates |
| Infrastructure | Target CPU/RAM/storage/database/runtime and traffic requirements | Hosting region/capacity choice and quote |
| Provider integration | Approved provider apps/quotas, mail transport and any charges | Official provider plan/config review; do not assume cost |
| Security and operations | TLS/domain, backup retention/storage, monitoring, recovery drills | Selected target and privacy/security requirements |
| Contingency | Rework for provider failure, migration issues, external policy changes | Risk assessment and approved margin |

Budget total is the sum of approved line items, not zero simply because GitHub Pages/local CI are currently used. Estimate variance = actual committed spend minus approved estimate; review with owner before expansion. No purchases, deployment target or monetary budget are authorized in this document.

## Replanning triggers

Provider API changes, additional SEC control, failed release gate, cross-user access regression or significant operational cost change trigger re-estimation. Prioritize security/reliability dependencies and adjust scope through backlog, preserving milestone definitions. Track explicit blockers and release readiness rather than invented timelines.

## Source evidence and traceability

- [Milestones](Evidence/Project-Management/milestones.md)
- [Milestone timeline](Evidence/Project-Management/milestone-timeline.md)
- [Product roadmap](Evidence/Project-Management/product-roadmap.md)
- [Release record](../07-Deployment-Release/Release-History/v1.0.0-mvp.2.md)

## Dark-mode UML views

### OmniDesk • milestone and release gates

![OmniDesk • milestone and release gates](Diagrams/milestone-gates-dark.svg)

*Milestones are outcomes, not fixed dates or a waterfall.* [Editable PlantUML source](Diagrams/milestone-gates-dark.puml).
