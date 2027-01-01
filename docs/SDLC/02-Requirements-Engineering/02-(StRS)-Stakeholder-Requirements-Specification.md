# Stakeholder Requirements Specification (StRS)

> **Working baseline:** repository `9b61465e9b20` (`main`), verified January 1, 2027. Source catalogs and historic outcomes retain their original status. This document does not approve production deployment.

**Status:** original stakeholder needs catalog remains authoritative.

| Stakeholder | Requirements and expectations |
| --- | --- |
| Primary workspace user | secure login, own communication only, explicit provider controls, consistent readable search/detail, clear sync errors (SN-001–006, SN-010, SN-012) |
| Project owner/developer | traceable incremental delivery, provider extensibility and maintainable integration boundary (SN-013/014) |
| Technical reviewers/recruiters | verifiable source-backed technical choices, scope/status distinctions and demonstrable interface (SN-015) |
| External providers | conform to Gmail/Google and Telegram policy/authorization boundaries; handle quota and session failures; they are independent systems, not claimed project approvers |

Maintain need priority, rationale and links to functional/nonfunctional requirements, user stories, use cases, acceptance criteria and traceability. Advanced enterprise roles and autonomous sending remain outside current MVP.

## Full stakeholder-needs catalog (preserved source IDs and priorities)

| ID | Stakeholder | Need | Rationale | Priority |
|---|---|---|---|---|
| SN-001 | Primary User | Access communication from multiple supported platforms in one workspace | Reduce context switching | Must Have |
| SN-002 | Primary User | Connect and disconnect external accounts securely | Maintain account control | Must Have |
| SN-003 | Primary User | View messages through a consistent interface | Reduce fragmentation | Must Have |
| SN-004 | Primary User | Search and filter communication efficiently | Find information quickly | Must Have |
| SN-005 | Primary User | Organize messages using states, labels, or tags | Support personal workflows | Should Have |
| SN-006 | Primary User | Identify the original communication provider | Preserve source context | Must Have |
| SN-010 | Primary User | Understand connection and synchronization status | Know whether data is current | Should Have |
| SN-012 | Primary User | Protect communication data and credentials | Preserve privacy and security | Must Have |
| SN-013 | Project Owner and Developer | Add future providers without rewriting the core inbox | Maintain extensibility | Should Have |
| SN-014 | Project Owner and Developer | Demonstrate professional engineering practices | Build a credible portfolio project | Must Have |
| SN-015 | Technical Reviewers and Recruiters | Understand the project's engineering decisions | Evaluate engineering quality | Should Have |

## Stakeholder interaction, conflict and resolution

| Stakeholder concern | Conflict/trade-off | Agreed product boundary or pending decision |
| --- | --- | --- |
| User wants all messages in one place | Provider functionality and privacy constraints differ | Unified interface, not identical native feature set; read-only current scope |
| User wants easy connection | External credentials and cross-user isolation are sensitive | Explicit OAuth/TDLib flow with private runtime; no real credentials in demo |
| User wants search and organization | Local storage/retention increases sensitivity | Owned records, limited filters; custom tags deferred; final retention duration pending |
| Developer wants extensibility | Premature service complexity increases operations | Modular monolith, provider adapter; new integration needs explicit approval |
| Reviewer wants a credible demo | Private account data cannot be a public reproduction | Fictional static demo separated from deployment/integration evidence |

## Elicitation and validation approach

Use original stakeholder and project definition records plus use cases/user stories. Prioritize Must Have vs Should Have as cataloged; review scope with owner and validate acceptance criteria via scenario review, automated checks and separately authorized provider exercise. Historical omitted needs SN-007/008/011 relate to earlier proposed provider-write/other functionality and are not reinstated from historical RTM. SN-009 safety remains reflected in FR-020/021 no sending; it is referenced historically but not a row in the active stakeholder catalog. Record evidence or resolution for each proposed addition; do not fabricate external stakeholder interviews or approval.

## Source evidence and traceability

- [Stakeholder needs](Evidence/stakeholder-needs.md)
- [User stories](Evidence/user-stories.md)
- [Use cases](Evidence/use-cases.md)
- [Acceptance criteria](Evidence/acceptance-criteria.md)

## Dark-mode UML views

### OmniDesk • active requirement use cases

[View OmniDesk • active requirement use cases](Diagrams/requirements-use-cases-dark.svg) · [Diagram context](04-%28SRS%29-Software-Requirements-Specification.md)

*Requirement labels map to active SRS; no provider sending.* [Editable PlantUML source](Diagrams/requirements-use-cases-dark.puml).
