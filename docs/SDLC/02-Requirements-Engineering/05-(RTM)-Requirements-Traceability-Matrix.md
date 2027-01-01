# Requirements Traceability Matrix (RTM)

> **Working baseline:** repository `9b61465e9b20` (`main`), verified January 1, 2027. Source catalogs and historic outcomes retain their original status. This document does not approve production deployment.

**Status:** the original detailed traceability matrix remains the authoritative item-by-item source and records pending verification.

| Requirement group | Design / source seam | Verification boundary |
| --- | --- | --- |
| Identity / access (FR-001–002, SN-012) | auth controller, owner checks, workspace sign-in | backend feature + frontend tests; full production journey pending |
| Gmail/Telegram lifecycle (FR-003–005) | provider controllers/adapters, OAuth and per-user TDLib | connector/test fixtures and historical development integration |
| View/sync/search (FR-006–016) | conversations/message APIs, workspace, synchronization | API and UI tests; advanced labels/local organization may remain planned |
| Safety (FR-020/021) | no send endpoint in current MVP | source and read-only prototype; no claim of provider write support |
| Security and nonfunctional | source SEC backlog/NFR/SPR, threat model | review exact test evidence; unresolved controls retain status |

Change control: preserve requirement IDs; trace source need → requirement → design/module → acceptance/test → evidence/status where established. Do not mark requirements passed on demo or unrelated CI alone.

## Traceability mechanics and evidence codes

Each current requirement has an explicit mapping below (all 80 active FR/NFR/IR/SPR IDs). **Test-backed** means named source checks exercise a relevant behavior at the stated boundary, not formal production acceptance. **Partial** means evidence exists but the full catalog intent is wider. **Pending** means planned control or target not established. **Conditional/boundary** means not an implemented send feature. Source tests are linked in the Testing phase; latest baseline CI evidence is [run 53062056435](https://github.com/Farhad-V/Web-OmniDesk/actions/runs/53062056435). Acceptance derives from current criteria, not invented test IDs. Historical source IDs are preserved below rather than silently edited.

## Original stakeholder-to-acceptance matrix (historical snapshot)

| Stakeholder Need | Functional / Quality Requirement | User Story | Use Case | Acceptance Criteria |
|---|---|---|---|---|
| SN-001 | FR-006, FR-007, FR-010 | US-006 | UC-004, UC-006 | AC-006, AC-019 |
| SN-002 | FR-003, FR-004, FR-005 | US-003, US-004, US-005 | UC-002, UC-003, UC-009 | AC-003, AC-004, AC-005 |
| SN-003 | FR-007, FR-016, FR-024, NFR-012 | US-006, US-011 | UC-004 | AC-006, AC-010 |
| SN-004 | FR-012, FR-013 | US-008, US-009 | UC-005 | AC-008, AC-009 |
| SN-005 | FR-014, FR-015 | US-010 | UC-005 | AC-009 |
| SN-006 | FR-008, NFR-013, NFR-020 | US-007 | UC-004 | AC-007 |
| SN-007 | FR-017, SPR-013, SPR-014 | US-012 | UC-007 | AC-011 |
| SN-008 | FR-018, FR-019, SPR-014 | US-013, US-014 | UC-008 | AC-012, AC-013 |
| SN-009 | FR-020, FR-021, SPR-015 | US-018 | UC-008 | AC-016 |
| SN-010 | FR-009, FR-011, FR-023, FR-026, IR-013 | US-015 | UC-006, UC-011 | AC-020 |
| SN-011 | FR-022, NFR-009 | US-016 | UC-010 | AC-014 |
| SN-012 | FR-001, FR-002, SPR-001, SPR-002, SPR-008 | US-001, US-002, US-017 | UC-001 | AC-001, AC-002, AC-015 |
| SN-013 | FR-025, IR-015, NFR-017 | US-019 | Cross-cutting architecture concern | AC-017 |
| SN-014 | NFR-016, NFR-018 | US-020 | Cross-cutting engineering concern | AC-018 |
| SN-015 | Documentation and traceability practices | US-021 | Cross-cutting documentation concern | N/A - documentation review |

**Historical omissions/conflicts:** SN-007/008/011 and FR-017/018/019/022, SPR-013/014/015 and NFR-009 are not in current active catalogs. AC-011/012/013/014/016 are likewise absent from the active acceptance list. They represent older/draft scope; do not reinstate them. FR-020/021 safety remains current even where SN-009 is historically referenced. TD-001 / OQ-001 earlier sending decision is now outside read-only V1; PB-023 and SEC-019 completed development validation for TDLib, while PB-024/025/026 remain In Progress in backlog. The historical SPR-021 row predates completion of password-login OTP. Current status supersedes these stale descriptions without altering original evidence.

## Current requirement-level implementation and verification matrix

| Active requirement ID(s) | Disposition | Acceptance/risk trace | Source seam / check | Evidence boundary or remaining work |
| --- | --- | --- | --- | --- |
| FR-001 | Partial | SN-012 / AC-001 | AuthController; RegistrationTest | Registration exists and tested; full manage/recovery still SEC-005. |
| FR-002 | Test-backed | SN-012 / AC-002 | AuthenticationTest, LoginCodeService | Password+OTP login; production mail separate. |
| FR-003, FR-004, FR-005 | Test-backed | SN-002 / AC-003–005 | GmailAuthorization/Callback/IntegrationTest; TelegramIntegrationTest | Connect and disconnect owner-scoped; actual provider exercise historically only. |
| FR-006, FR-007, FR-008, FR-016, FR-024 | Test-backed | SN-001/003/006 / AC-006/007/010 | ConversationApiTest, App.test, Workspace.test, models | Provider-specific views in one UI, ordered detail; scope does not include sending. |
| FR-009, FR-010, FR-011, FR-023, FR-026 | Partial | SN-001/010 / AC-019/020 | Gmail sync suites, TelegramIntegrationTest, UI feedback | Gmail persisted sync/cursors and errors; Telegram partial loaded view. Full event/audit/operational coverage pending. |
| FR-012, FR-013 | Partial | SN-004 / AC-008/009 | ConversationApiTest; App/Workspace tests | subject/provider search, status/read/label filter; not arbitrary full-text/tags. |
| FR-014, FR-015 | Pending | SN-005 / AC-009 (related) | PB-014; source routes | Display read/label state from provider does not implement user-managed local mutations. |
| FR-020, FR-021 | Conditional / boundary | Historical SN-009; sending conditional | routes/api.php; read-only prototype | No send endpoint; future approval requirement not exercised as a feature. |
| FR-025 | Partial | SN-013 / AC-017 | Provider connector contract, DB models, adapter | Shared concept; Telegram content read via private adapter, no universal persistence guarantee. |
| NFR-001, NFR-003 | Partial | SN-012 / AC-015 | AuthenticationTest; ConversationApiTest | Token expiry/auth and owner tests; browser token hardening and exhaustive control review pending. |
| NFR-002 | Partial | SPR-004/005; SEC-008/019 | ProviderConnection encrypted casts | Gmail tokens and Telegram phone/database key protected fields; key lifecycle + production storage pending. |
| NFR-004, NFR-005, NFR-006 | Partial | SPR-008/016/017; SEC-002/018 | GmailIntegrationTest; TelegramIntegrationTest | Owner scope and disconnect cleanup tested; full lifecycle/minimization/privacy acceptance pending. |
| NFR-007, NFR-008 | Pending | Performance 3-second targets | Production test plan | No representative performance evidence; target not result. |
| NFR-010, NFR-011 | Test-backed | AC-020 | GmailIncrementalSyncTest/GmailSyncRegressionTest; UI status | Failure cursor/snapshot and error tests; no production SLO claim. |
| NFR-012, NFR-013, NFR-014 | Partial | AC-006/007/010 | App/Workspace/HudGraphics tests; historical UX; offline smoke | Responsive/theme and interaction evidence; full assistive-tech/runtime acceptance pending. |
| NFR-015, NFR-016, NFR-017, NFR-018 | Partial | SN-013/014 / AC-017/018 | Provider connector contract; Pint/ESLint/CI; unit and fixture suites | Modular seams and current checks; adding actual new provider and maintainability outcomes unproven. |
| NFR-019 | Pending | SEC-013/021 | Threat model / safe errors tests | Some safe errors; centralized audit/redaction/monitoring not established. |
| NFR-020 | Test-backed | SN-006 / AC-007/019 | Models, sync and conversation suites | Provider metadata and identifiers in current owned data. |
| IR-001, IR-002, IR-003, IR-006, IR-007 | Test-backed | AC-003–006 | Gmail OAuth/integration; TelegramIntegrationTest | Local/fake provider boundaries + historical authorized dev flows, not new production. |
| IR-004, IR-005 | Partial | SEC-008/009/019 | ProviderConnection; Google scope configuration | Actual encrypted fields/read-only scope; formal least-scope/key review pending. |
| IR-008, IR-009, IR-010 | Partial | AC-007/019 | GmailFullSyncTest, ConversationApiTest | Gmail normalization/dedup evidenced; Telegram TDLib uses scoped returned history, not universal sync persistence. |
| IR-011, IR-012, IR-013, IR-014 | Partial | AC-017/020 | GmailProviderErrorClassifier/RetryTest, TelegramIntegrationTest | Safe errors/retries, cursor preservation and partial view; broad provider failover/SLO pending. |
| IR-015 | Pending | SN-013 / AC-017 | Architecture/contract design | No new provider integration tested. |
| IR-016 | Conditional / boundary | FR-020 | No send API | Sending remains excluded. |
| IR-017 | Test-backed | AC-005 | GmailIntegrationTest; TelegramIntegrationTest | Local owned cleanup / revoke where applicable; privacy retention policy pending. |
| SPR-001, SPR-002, SPR-008 | Test-backed | AC-015 / SEC-007 | AuthenticationTest; ConversationApiTest; provider/media tests | Owner checks in current resources; broader matrix remains planned. |
| SPR-003 | Partial | SEC-003 | AuthenticationTest; frontend api.test | Token expiry and 401 handling; browser token hardening pending. |
| SPR-004, SPR-005, SPR-006 | Partial | SEC-008/009/019 | ProviderConnection, Gmail read-only scope | Protected fields; key rotation/provider scope review pending. |
| SPR-007, SPR-017 | Partial | AC-005 / SEC-002/018 | GmailIntegrationTest; TelegramIntegrationTest | Local cleanup/revoke retry tested; retention/lifecycle approval pending. |
| SPR-009, SPR-010, SPR-011 | Partial | SEC-010/011 | Validation controllers; Workspace tests; provider errors tests | Sanitized/sandboxed rendering and safe failures evidence; systematic security review pending. |
| SPR-012, SPR-016 | Pending | SEC-002/013/018 | Threat model, lifecycle docs | Requirements and initial policy; centralized logs/minimization production checks not proven. |
| SPR-018, SPR-019 | Pending | SEC-014/017 | Deployment architecture / CI baseline | Actual TLS/headers and dedicated dependency-security process pending. |
| SPR-020 | Partial | AC-015/018 / SEC-007 | Backend/adapter/frontend suites | Security-sensitive tests present; full target review pending. |
| SPR-021 | Test-backed | SEC-004 / RISK-002 | AuthenticationTest; LoginCodeService; frontend api.test | Password login OTP tests; registration currently direct token. Production mail delivery pending. |
| SPR-022 | Pending | SEC-005 / RISK-003 | Backlog and auth design | Email ownership/password recovery/change lifecycle not established. |
| SPR-023 | Pending | SEC-006 / RISK-004 | Backlog | Recent-auth sensitive action gate not implemented. |
| SPR-024 | Pending | SEC-015 / RISK-013 | Deployment and data design | Approved persisted-message protection model/production storage unestablished. |
| SPR-025 | Pending | SEC-016 / RISK-014 | Backup preparation plan | No production backup/restore/retention validation. |

## Original security-specific traceability (preserved historical baseline)

| Security Requirement | Risk | SEC Control | Design / Current State | Verification / Evidence State |
|---|---|---|---|---|
| SPR-021 - Email Two-Step Verification | RISK-002 | SEC-004 | Authentication and Authorization Design; email OTP selected for V1; implementation pending | OTP security tests and completion evidence pending |
| SPR-022 - Account Verification and Recovery | RISK-003 | SEC-005 | Account/password lifecycle design remains pending beyond approved security criteria | Recovery/password lifecycle tests and completion evidence pending |
| SPR-023 - Sensitive-Action Reauthentication | RISK-004 | SEC-006 | Authentication and Authorization Design; recent-authentication details pending | Sensitive-operation tests and completion evidence pending |
| SPR-024 - Persisted Sensitive Data Protection | RISK-013 | SEC-015 | Data Model and Deployment Architecture; final protection model pending | Production storage/security validation pending |
| SPR-025 - Backup Protection | RISK-014 | SEC-016 | Deployment Architecture and SEC-002 lifecycle baseline; production backup design pending | Restore/access/retention validation and deployment evidence pending |

Current SPR-021 is tested and SEC-004 recorded complete; other listed controls remain pending according to canonical backlog. The source security matrix remains historical; do not claim new sign-off. See [SRS](04-%28SRS%29-Software-Requirements-Specification.md) for full active requirements and acceptance catalog and [test plan](../06-Testing/01-%28PI%29-Planning-and-Integration.md) for suite and case evidence.

## Trace change control

New or changed requirement must retain unique ID, origin, priority, current acceptance, source/PR, verified test and evidence or explicit pending state. Reevaluate after provider/architecture change. A missing acceptance row remains a gap; don't assign a pass to an unexecuted production scenario. Release owner approves any change of disposition with evidence.

[View Engineering traceability model](Diagrams/traceability.svg) · [Diagram context](../01-Project-Planning/Evidence/Project-Management/traceability.md)

## Source evidence and traceability

- [Detailed RTM (authoritative)](Evidence/requirements-traceability-matrix.md)
- [Previous RTM deliverable](Evidence/Deliverables/02-Traceability/RTM.md)
- [Acceptance criteria](Evidence/acceptance-criteria.md)
- [Traceability process](../01-Project-Planning/Evidence/Project-Management/traceability.md)

## Dark-mode UML views

### OmniDesk • requirement trace and backlog acceptance

![OmniDesk • requirement trace and backlog acceptance](Diagrams/traceability-decision-flow-dark.svg)

*Active IDs remain authoritative; historic or deferred IDs do not become features.* [Editable PlantUML source](Diagrams/traceability-decision-flow-dark.puml).
