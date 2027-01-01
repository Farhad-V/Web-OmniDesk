# Project Charter (PC)

> **Working baseline:** repository `9b61465e9b20` (`main`), verified January 1, 2027. Source catalogs and historic outcomes retain their original status. This document does not approve production deployment.

**Status:** retrospective synthesis of the original project definition and approved milestone direction; not a new signed charter.

## Purpose and outcome

OmniDesk reduces communication fragmentation by bringing Gmail and read-only Telegram into a unified searchable workspace. It is an engineering portfolio application for a user managing multiple communication channels, not a replacement for every provider's native product.

| Element | Charter baseline |
| --- | --- |
| Owner/developer | Farhad Valizadegan, project owner and developer |
| Users | authenticated communication workspace users |
| External actors | Google/Gmail and Telegram as independent providers; technical reviewers |
| V1 goal | account access, explicit provider connection, read-only message viewing, synchronization, search/filter, provider boundaries |
| Scope exclusions | autonomous sending, additional providers, native mobile, enterprise administration; advanced organization features remain proposed |
| Delivery criteria | traceable requirements, demonstrated provider integration, automated verification and documented reproducible setup |
| Outcome evidence | development pre-release v1.0.0-mvp.2; separate fictional GitHub Pages demo; actual production approval unresolved |

Project direction and sign-off are tracked in the original records; the numbered structure is a documentation index and not new approval.

## Problem, drivers and beneficiaries

People who alternate between email and messages lose context, perform repeated searches and need to manage privacy separately. OmniDesk's product hypothesis is that a read-only workspace with explicit provider connections reduces that friction while retaining provider identity and account control. Primary benefit: find an existing conversation without switching applications. A separate engineering goal is a reviewable portfolio, with end-to-end decisions tied to source and evidence. This is not a claim of market adoption or measured efficiency improvement.

[View OmniDesk system context: user, OmniDesk and external providers](Diagrams/project-context-diagram.svg) · [Diagram context](Evidence/Project-Definition/project-context-diagram.md)

## Charter decision boundaries and accountability

| Role | Decision and responsibility | Evidence / limitation |
| --- | --- | --- |
| Product/project owner | Define V1 scope, prioritize work and approve release or scope change | Existing definition and backlog; no new signed charter |
| Engineer/maintainer | Implement, verify, review work and protect secrets; maintain traceability | Git commits, PR and CI artifacts; current project owner may fulfill role in a small project |
| Workspace user | Explicitly authorize their own provider accounts and use read-only interface | Acceptance scenarios, historical development exercise |
| Provider | Own upstream OAuth/Telegram policies, rate limits and permission controls | External dependency; no provider endorsement implied |
| Reviewer | Review reproducibility, traceability, quality and evidence | Documentation map, actual source, automated checks |

## Success and acceptance criteria

| Deliverable target | Evidence needed | Current state |
| --- | --- | --- |
| Secure workspace entry | Registration, password login, OTP verification, logout and denied unauthorized requests | Automated coverage; email delivery and registration ownership lifecycle remain production acceptance |
| Account control | Gmail OAuth and read-only Telegram connection/disconnect, owner isolation | Automated and historical dev evidence; production provider approvals pending |
| Find and inspect data | Read-only inbox, filters, source ID, ordered detail, no duplicate Gmail sync records | Feature/UI tests; advanced custom organization deferred |
| Reproducibility | Document environment, lockfiles, commands and successful CI | Existing CI passed on baseline; real target not deployed |
| Portfolio | 8 SDLC phases, detailed requirements, traceability, verified static prototype | Documentation/demonstration; no evidence of real usage or production sign-off |

## Change and exit decision

Accept new business scope only via a traceable requirement/backlog item with security/privacy and acceptance impact reviewed. A missing capability is not implicitly approved because it appears in a draft. The review exit for charter/planning is documented V1 scope and traceable risks, not necessarily completed implementation. Production gate remains unresolved (M5). Document explicit decision, owner, date and supporting evidence when a gate is actually completed. Financial authorization and budget have not been established here.

## Source evidence and traceability

- [Project definition overview](Evidence/Project-Definition/project-definition-overview.md)
- [Goals and objectives](Evidence/Project-Definition/project-goals-and-objectives.md)
- [Stakeholders](Evidence/Project-Definition/stakeholders-and-external-systems.md)
- [Historical release record](../07-Deployment-Release/Release-History/v1.0.0-mvp.2.md)

## Dark-mode UML views

### OmniDesk • charter and scope boundaries

![OmniDesk • charter and scope boundaries](Diagrams/charter-stakeholder-scope-dark.svg)

*Current V1 scope; dashed item is explicitly excluded.* [Editable PlantUML source](Diagrams/charter-stakeholder-scope-dark.puml).
