# Product Backlog (PB)

> **Working baseline:** repository `9b61465e9b20` (`main`), verified January 1, 2027. Source catalogs and historic outcomes retain their original status. This document does not approve production deployment.

**Status:** the linked original product backlog is the single authoritative backlog; item IDs and decisions retained.

- Maintain PB/SEC IDs, outcome, scope, dependencies, readiness, acceptance and status in that record; select refined items to sprints only after prioritization.
- Provider integration mode, sidebar, starred/labels/settings and additional security work remain governed by their individual backlog records and current evidence.
- Development pre-release, static demo and production acceptance are different work products. Prototype publication does not close pending application implementation or security work.
- New providers, message sending, paid model services and broad product changes need explicit scope decisions rather than silent inclusion.

Backlog items remain in their preserved directory and historical sprint artifacts retain their links.

## Backlog inventory — actual source item IDs, priorities, milestones and status

The tables below reproduce the recorded source backlog; links retain original item documents. Status shown is not newly approved. In particular PB-024/025/026 are still In Progress although current dev code and tests support scoped Telegram features; do not silently close them.

| ID | Backlog Item | Priority | Milestone | Status |
|---|---|---|---|---|
| PB-001 | Prepare the local development environment | Must | M0 | Completed |
| PB-002 | Establish Laravel backend foundation | Must | M0 | Completed |
| PB-003 | Establish React and TypeScript frontend foundation | Must | M0 | Completed |
| PB-004 | Configure PostgreSQL and database access | Must | M0 | Completed |
| PB-005 | Establish testing, formatting, and CI checks | Must | M0 | Completed |
| PB-006 | Implement user registration | Must | M1 | Completed |
| PB-007 | Implement login and logout | Must | M1 | Completed |
| PB-008 | Implement authenticated sessions | Must | M1 | Completed |
| PB-009 | Implement authorization and ownership checks | Must | M1 | Completed |
| PB-010 | Implement the initial workspace layout | Must | M1 | Completed |
| PB-011 | Implement the conversation list | Must | M3 | Completed |
| PB-012 | Implement conversation details and message display | Must | M3 | Completed |
| PB-013 | Implement search and filtering | Should | M3 | Completed |
| PB-014 | Implement user-managed local labels and tags | Should | TBD | Planned |
| PB-015 | Implement Gmail authorization | Must | M2 | Completed |
| PB-016 | Implement secure provider token storage | Must | M2 | Completed |
| PB-017 | Implement the Gmail connector | Must | M2 | Completed |
| PB-018 | Normalize Gmail communication data | Must | M2 | Completed |
| PB-019 | Implement initial synchronization | Must | M2 | Completed |
| PB-020 | Implement incremental synchronization | Must | M2 | Completed |
| PB-021 | Prevent duplicate synchronized records | Must | M2 | Completed |
| PB-022 | Record synchronization status and failures | Must | M2 | Completed |
| PB-023 | [Validate the Telegram integration mode](../01-Project-Planning/Evidence/Project-Management/backlog-items/PB-023-telegram-integration-mode.md) | Must | M4 | Completed |
| PB-024 | Implement the per-user Telegram connector | Must | M4 | In Progress |
| PB-025 | Implement Telegram synchronization | Must | M4 | In Progress |
| PB-026 | Isolate failures between providers and users | Must | M4 | In Progress |
| PB-033 | Implement consistent API error responses | Must | M5 | Planned |
| PB-034 | Implement retry handling for temporary failures | Should | M5 | Planned |
| PB-035 | Verify security and ownership boundaries | Must | M5 | Planned |
| PB-036 | Add integration and end-to-end tests | Must | M5 | Planned |
| PB-037 | Prepare deployment and recovery documentation | Must | M5 | Planned |
| PB-038 | Prepare release notes and release candidate | Must | M5 | Planned |
| PB-039 | [Complete functional workspace sidebar navigation and active-state behavior](../01-Project-Planning/Evidence/Project-Management/backlog-items/PB-039-workspace-sidebar-navigation.md) | Won't Yet | — | Deferred; placeholder removed |
| PB-040 | [Implement a Starred workspace view](../01-Project-Planning/Evidence/Project-Management/backlog-items/PB-040-starred-workspace-view.md) | Won't Yet | — | Deferred; placeholder removed |
| PB-041 | [Implement a Labels workspace view with dynamic/custom label support](../01-Project-Planning/Evidence/Project-Management/backlog-items/PB-041-labels-workspace-view.md) | Won't Yet | — | Deferred; placeholder removed |
| PB-042 | [Define and implement the Settings workspace view or remove the placeholder until its scope is approved](../01-Project-Planning/Evidence/Project-Management/backlog-items/PB-042-settings-workspace-view.md) | Won't Yet | — | Completed by removing placeholder |

## Security backlog — release classification and recorded status

| ID | Security Backlog Item | Priority | Release Classification | Status |
|---|---|---|---|---|
| SEC-001 | [Establish Threat Model and Risk Register](../01-Project-Planning/Evidence/Project-Management/backlog-items/SEC-001-threat-model-risk-register.md) | P1 | V1 Required | Completed |
| SEC-002 | [Data Classification, Retention, and Deletion Model](../01-Project-Planning/Evidence/Project-Management/backlog-items/SEC-002-data-classification-retention-deletion.md) | P1 | V1 Required | Completed |
| SEC-003 | [Harden Browser Authentication Session Architecture](../01-Project-Planning/Evidence/Project-Management/backlog-items/SEC-003-browser-auth-session-hardening.md) | P1 | V1 Required | Planned |
| SEC-004 | [Implement Email-Based Two-Step Verification](../01-Project-Planning/Evidence/Project-Management/backlog-items/SEC-004-email-two-step-verification.md) | P1 | V1 Required | Completed |
| SEC-005 | [Secure Email Verification, Password Change, and Account Recovery](../01-Project-Planning/Evidence/Project-Management/backlog-items/SEC-005-account-verification-password-recovery.md) | P1 | V1 Required | Planned |
| SEC-006 | [Sensitive-Action Reauthentication](../01-Project-Planning/Evidence/Project-Management/backlog-items/SEC-006-sensitive-action-reauthentication.md) | P1 | V1 Required | Planned |
| SEC-007 | [Expand Authorization and Cross-User Isolation Testing](../01-Project-Planning/Evidence/Project-Management/backlog-items/SEC-007-authorization-isolation-regression-matrix.md) | P1 | V1 Required | Planned |
| SEC-008 | [Provider Credential and Encryption-Key Management Baseline](../01-Project-Planning/Evidence/Project-Management/backlog-items/SEC-008-provider-credential-key-management.md) | P1 | V1 Required baseline | Planned |
| SEC-009 | [Provider Permission and Scope Minimization](../01-Project-Planning/Evidence/Project-Management/backlog-items/SEC-009-provider-permission-scope-minimization.md) | P1 | V1 Required | Planned |
| SEC-010 | [Harden Untrusted Message and HTML Rendering](../01-Project-Planning/Evidence/Project-Management/backlog-items/SEC-010-untrusted-message-html-rendering.md) | P1 | V1 Required | Planned |
| SEC-011 | [Block Remote Message Content by Default](../01-Project-Planning/Evidence/Project-Management/backlog-items/SEC-011-remote-message-content-privacy.md) | P1 | V1 Required | Planned |
| SEC-012 | [Sensitive Endpoint Rate Limiting and Abuse Protection](../01-Project-Planning/Evidence/Project-Management/backlog-items/SEC-012-sensitive-endpoint-rate-limiting.md) | P1 | V1 Required | Planned |
| SEC-013 | [Security Audit Trail and Log Redaction](../01-Project-Planning/Evidence/Project-Management/backlog-items/SEC-013-security-audit-log-redaction.md) | P1 | V1 Required baseline | Planned |
| SEC-014 | [Production TLS, Security Headers, and Browser Security](../01-Project-Planning/Evidence/Project-Management/backlog-items/SEC-014-production-transport-browser-security.md) | P1 | V1 Required | Planned |
| SEC-015 | [Database, Redis, and Storage Hardening](../01-Project-Planning/Evidence/Project-Management/backlog-items/SEC-015-database-redis-storage-hardening.md) | P1 | V1 Required | Planned |
| SEC-016 | [Backup Security, Recovery, and Secure Deletion](../01-Project-Planning/Evidence/Project-Management/backlog-items/SEC-016-backup-recovery-secure-deletion.md) | P1 | V1 Required before production data | Planned |
| SEC-017 | [Security Controls in CI/CD](../01-Project-Planning/Evidence/Project-Management/backlog-items/SEC-017-security-ci-cd.md) | P1 | V1 Required baseline | Planned |
| SEC-018 | [Privacy and GDPR Engineering Baseline](../01-Project-Planning/Evidence/Project-Management/backlog-items/SEC-018-privacy-gdpr-engineering.md) | P1 | V1 Required | Planned |
| SEC-019 | [Telegram Credential and Session Security Gate](../01-Project-Planning/Evidence/Project-Management/backlog-items/SEC-019-telegram-credential-session-security.md) | P1 | V1 Required before PB-024 | Completed |
| SEC-021 | [Security Monitoring and Incident Response Baseline](../01-Project-Planning/Evidence/Project-Management/backlog-items/SEC-021-security-monitoring-incident-response.md) | P2 | V1 Recommended | Planned |

## Refinement and prioritization gates

| Work group | Sequencing / ready conditions | Acceptance evidence needed |
| --- | --- | --- |
| PB-023 / SEC-019 | Historical completed validation and private session boundary inputs to implementation | Original Sprint 07 evidence; production boundary separate |
| PB-024/025/026 | Owner-scoped connector, read-only history/refresh and unrelated-account isolation | Current API/adapter tests plus acceptance on defined candidate; retain recorded In Progress state |
| SEC-003/005/006/007/008/009/010/011/012/013 | Identity, authorization, key/scope, rendering, abuse/logging risk | Case matrix, privacy assessment and actual regression evidence |
| SEC-014/015/016/017/018/021; PB-033–038 | Target config, TLS/storage/restore, release security and operating ownership | Reviewed target and verified procedures; no production approval yet |
| PB-014/039–042 | Separate future organization/navigation backlog, currently deferred or placeholder removed | Approved UX and source requirements before implementation |

For each candidate record purpose, requirement IDs, dependencies, scope/non-goals, testable acceptance, privacy/security considerations, estimate and readiness. Assign priority and sprint only in refinement/planning. Completed means source evidence supports the item's own acceptance, not current production status. Do not renumber retired IDs or reuse historical IDs; do not change source status just because docs or demo were enhanced.

## Source evidence and traceability

- [Canonical product backlog](../01-Project-Planning/Evidence/Project-Management/product-backlog.md)
- [Backlog refinement](../01-Project-Planning/Evidence/Project-Management/backlog-refinement.md)
- [Future scope](../01-Project-Planning/Evidence/Project-Management/future-scope.md)
- [Milestone model](../01-Project-Planning/Evidence/Project-Management/milestones.md)

## Dark-mode UML views

### OmniDesk • requirement trace and backlog acceptance

[View OmniDesk • requirement trace and backlog acceptance](Diagrams/traceability-decision-flow-dark.svg) · [Diagram context](05-%28RTM%29-Requirements-Traceability-Matrix.md)

*Active IDs remain authoritative; historic or deferred IDs do not become features.* [Editable PlantUML source](Diagrams/traceability-decision-flow-dark.puml).
