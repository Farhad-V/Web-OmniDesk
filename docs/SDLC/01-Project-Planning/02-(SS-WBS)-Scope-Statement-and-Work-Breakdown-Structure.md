# Scope Statement and Work Breakdown Structure (SS-WBS)

> **Working baseline:** repository `9b61465e9b20` (`main`), verified January 1, 2027. Source catalogs and historic outcomes retain their original status. This document does not approve production deployment.

**Status:** reconstructed delivery breakdown of V1; milestones and backlog remain authoritative.

| WBS | Work package | Delivery scope / boundary |
| --- | --- | --- |
| 1 | Engineering foundation | repository, Laravel/React/PostgreSQL setup, CI and configuration |
| 2 | Identity/workspace | registration, login/verification, owner boundary and empty states |
| 3 | Gmail integration | OAuth, read-only synchronization, history/paging and failure handling |
| 4 | Unified inbox | normalized conversations, search, labels/status presentation, loading/errors |
| 5 | Telegram integration | isolated TDLib/Python account sessions and read-only history/media |
| 6 | Production hardening | threat review, performance/recovery, privacy, verified deployment gates; not assumed complete |
| 7 | Documentation and showcase | lifecycle artifacts, separate static prototype with fictional data, delivery evidence |

Scope expansion requires explicit backlog/requirements review. The product cannot silently send messages; provider write-back and additional providers are outside current V1. Acceptance rests on verified results and scope decisions, not on the number of WBS lines.

## Scope baseline

[View Project scope boundary](Diagrams/scope-boundary-diagram.svg) · [Diagram context](Evidence/Project-Definition/scope-boundary-diagram.md)

| In scope | Boundary / out of scope |
| --- | --- |
| User registration, authenticated sign-in and logout | Full account recovery/password lifecycle is SEC-005, not complete |
| Gmail OAuth, local conversation data and synchronization | No provider write/send; custom labels/tags not promised |
| Per-user Telegram TDLib sessions, chat/history/media viewing | No Telegram sending or unsupported media guarantee; incomplete discovery can show partial results |
| Unified responsive workspace with provider navigation and search/filter | Starred/Labels/Settings dedicated views deferred |
| Engineering tests, documentation and offline prototype | GitHub Pages does not host Laravel or private data; live production deployment separately approved |

## Work-package completion criteria and dependencies

| WBS | Deliverable / acceptance evidence | Dependency | Evidence state |
| --- | --- | --- | --- |
| 1.1 | Composer/Node manifests, environment template, migrations, CI | None | Present |
| 1.2 | Data model and ownership tests | 1.1 | Present; production storage hardening open |
| 2.1 | Registration and account access | 1.1/1.2 | Tests; recovery/verification separate |
| 2.2 | Password+OTP sign-in, session revoke | 2.1, mail delivery | Tests; real production mail pending |
| 3.1 | OAuth callback, scope and encrypted token | 2.1, provider app | Tests; provider policy/production config open |
| 3.2 | Full/incremental Gmail sync, deletion, idempotency | 3.1 | Tests; operational rate/load acceptance pending |
| 4.1 | Owned conversations, detail, search/filter/order | 2.1, 3.2 | Tests; custom organization deferred |
| 5.1 | TDLib validation, private per-user runtime | 2.1, Telegram app | Historical PB-023 and SEC-019 completed |
| 5.2 | Telegram connection, history, media/cleanup | 5.1 | Tests; PB-024/025/026 remain In Progress in source backlog |
| 6.1 | M5 security, recovery, load, target config | 1–5 | Planned; do not mark complete from Pages demo |
| 7.1 | Static fictional demo and browser verification | UI foundation only | Published separately; never uses live provider data |

## Scope change control

Submit scope change with rationale, affected requirements, dependencies, cost/schedule risk, privacy impact and acceptance criteria. Owner decides before implementation; update baseline or explicitly defer. Sprint documents record execution, not canonical backlog replacement. Exclusions remain visible in release notes. Do not equate proposed or historical scope with delivered capability.

## Source evidence and traceability

- [Original scope](Evidence/Project-Definition/project-scope.md)
- [Approved milestones](Evidence/Project-Management/milestones.md)
- [Backlog](Evidence/Project-Management/product-backlog.md)
- [Planning overview](Evidence/project-planning-overview.md)

## Dark-mode UML views

### OmniDesk • charter and scope boundaries

[View OmniDesk • charter and scope boundaries](Diagrams/charter-stakeholder-scope-dark.svg) · [Diagram context](01-%28PC%29-Project-Charter.md)

*Current V1 scope; dashed item is explicitly excluded.* [Editable PlantUML source](Diagrams/charter-stakeholder-scope-dark.puml).
