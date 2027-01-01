# Business Requirements Specification (BRS)

> **Working baseline:** repository `9b61465e9b20` (`main`), verified January 1, 2027. Source catalogs and historic outcomes retain their original status. This document does not approve production deployment.

**Status:** consolidated business requirements derived from project definition; original IDs and approval status unchanged.

| Business demand | Outcome | Trace |
| --- | --- | --- |
| Reduce context switching | view Gmail and Telegram in one workspace | SN-001/003 |
| Find and organize communication | search/filter and expose provider/state | SN-004/005/006 |
| Retain account control | explicit connection/disconnection, no autonomous sending | SN-002; FR-020/021 |
| Protect private data | secure account access, provider credentials and ownership separation | SN-012 |
| Enable extensibility and review | normalized provider model and traceable engineering evidence | SN-013/014/015 |

Success criteria require actual scoped demonstrations and verification. Production and paid/new integrations remain outside this baseline until explicitly reviewed.

## Business requirement outcomes and measures

| Editorial business objective | Acceptance measure (target, not measured KPI) | Trace | Current evidence |
| --- | --- | --- | --- |
| BO-01 Consolidate communication | user can switch between supported sources and view a selected conversation from one workspace | SN-001/003; AC-006/010 | React/REST and historical provider integration |
| BO-02 Reduce effort to find existing items | matching search/filter results under input constraints and only user's data | SN-004/005; AC-008/009/015 | API/Workspace tests; user-managed organization deferred |
| BO-03 Retain explicit account control | connect, disconnect and identify provider without autonomously sending | SN-002/006; AC-003–005/007 | Provider tests; no send route |
| BO-04 Protect privacy and reliability | no cross-user results; repeated sync no duplicates; failure leaves data available | SN-012; AC-015/019/020 | Automated evidence; production security/retention pending |
| BO-05 Build maintainable portfolio | reproducible setup and verified changes with traceable engineering outputs | SN-013/014/015; AC-017/018 | Current main CI, docs and fictional demo |

BO identifiers are this document's cross-reference labels, not replacement stakeholder IDs or new approved requirements. Actual adoption, time saved, operational uptime and business return are not measured; any future target needs agreed users/data and privacy-safe measurement.

## Business rules and exclusions

- Gmail and Telegram represent the initial provider boundary; user authorizes each separately. Never silently seek additional scopes or access unrelated messages.
- Read-only MVP excludes sending, extra providers, native clients, enterprise administration and paid services. Labels/filtering currently differs from user-managed tagging; keep this limitation visible.
- Product success depends on real-provider acceptance under approved environments in addition to synthetic demonstrations. Technical completeness cannot be inferred from docs, POC or one historical dev session.
- Production business readiness includes capacity, secure deployment, privacy lifecycle, recovery and accountability. Record owner approval; current gate M5 remains open.

## Business requirement validation and change

Trace objectives to SN/FR/NFR/SPR/IR and AC IDs; use owner review before adding capability. Acceptance evidence must distinguish actual release, candidate, pending item and static sample. When an external policy removes capability, revisit objective and risks rather than promising unsupported functionality.

## Source evidence and traceability

- [Scope](../01-Project-Planning/Evidence/Project-Definition/project-scope.md)
- [Project success criteria](../01-Project-Planning/Evidence/Project-Definition/project-success-criteria.md)
- [Stakeholder catalog](Evidence/stakeholder-needs.md)

## Dark-mode UML views

### OmniDesk • charter and scope boundaries

[View OmniDesk • charter and scope boundaries](../01-Project-Planning/Diagrams/charter-stakeholder-scope-dark.svg) · [Diagram context](../01-Project-Planning/01-%28PC%29-Project-Charter.md)

*Current V1 scope; dashed item is explicitly excluded.* [Editable PlantUML source](../01-Project-Planning/Diagrams/charter-stakeholder-scope-dark.puml).
