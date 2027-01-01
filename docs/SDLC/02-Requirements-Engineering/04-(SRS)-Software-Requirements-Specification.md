# Software Requirements Specification (SRS)

> **Working baseline:** repository `9b61465e9b20` (`main`), verified January 1, 2027. Source catalogs and historic outcomes retain their original status. This document does not approve production deployment.

**Status:** consolidated standalone specification of the source requirement catalogs; retain exact IDs, priorities and verification status.

| Functional range | Software requirement |
| --- | --- |
| FR-001–005 | account creation/access and provider connection lifecycle |
| FR-006–011 | unified message/conversation viewing, provider identity and synchronization/status/error |
| FR-012–016 | search/filter, local organization requirements and chronological details; not all organization capabilities implemented |
| FR-020/021 | if sending is implemented, explicit approval; no autonomous sending; current MVP read-only |
| FR-023–026 | errors, consistent interface, normalized core, relevant operational records |
| NFR/SPR/IR | security, privacy, integration, performance, usability and maintainability constraints |

The full catalogs define detailed obligations, not claims that each is complete. Review RTM and release evidence for what is implemented/verified versus planned. Production sign-off remains unresolved.

## Specification boundary and terms

User = authenticated workspace account; provider connection = user's authorized external source; conversation/message = normalized local communication records or provider-scoped read-only Telegram content; sync cursor = Gmail history/snapshot/page state; fixture = synthetic local/test data. An external provider is not the application owner. The active source catalogs below retain wording, IDs, priorities and conditions. Source UX or policy requirements such as account management, organization, comprehensive security and performance may be planned or only partially implemented. Implemented behavior is distinguished in the RTM and release evidence.

## Functional requirements — full active catalog

| ID | Requirement | Source Need | Priority |
|---|---|---|---|
| FR-001 | The system shall allow a user to create and manage an account. | SN-012 | Must Have |
| FR-002 | The system shall allow a user to authenticate securely. | SN-012 | Must Have |
| FR-003 | The system shall allow a user to connect a supported Gmail account. | SN-002 | Must Have |
| FR-004 | The system shall allow a user to connect a supported Telegram account. | SN-002 | Must Have |
| FR-005 | The system shall allow a user to disconnect a connected external account. | SN-002 | Must Have |
| FR-006 | The system shall display all connected communication sources in one unified workspace. | SN-001 | Must Have |
| FR-007 | The system shall display messages and conversations from supported providers. | SN-003 | Must Have |
| FR-008 | The system shall identify the original provider of each message. | SN-006 | Must Have |
| FR-009 | The system shall display the synchronization status of each connected provider. | SN-010 | Should Have |
| FR-010 | The system shall synchronize communication data from connected providers. | SN-001 | Must Have |
| FR-011 | The system shall indicate synchronization errors to the user. | SN-010 | Should Have |
| FR-012 | The system shall allow a user to search communication data. | SN-004 | Must Have |
| FR-013 | The system shall allow a user to filter communication by provider, status, label, or tag. | SN-004 | Must Have |
| FR-014 | The system shall allow a user to mark communication with local states. | SN-005 | Should Have |
| FR-015 | The system shall allow a user to create and manage local labels or tags. | SN-005 | Should Have |
| FR-016 | The system shall display conversation details in chronological order. | SN-003 | Must Have |
| FR-020 | If message sending is implemented, the system shall require explicit user approval before sending any message. | SN-009 | Must Have |
| FR-021 | The system shall never send messages autonomously on behalf of the user. | SN-009 | Must Have |
| FR-023 | The system shall display errors when an operation cannot be completed. | SN-010 | Must Have |
| FR-024 | The system shall provide a consistent interface for supported communication providers. | SN-003 | Must Have |
| FR-025 | The system shall maintain a provider-independent internal communication model. | SN-013 | Should Have |
| FR-026 | The system shall record relevant synchronization and user actions for operational review. | SN-010 | Should Have |

## Non-functional requirements — full active catalog

| ID | Category | Requirement | Priority |
|---|---|---|---|
| NFR-001 | Security | The system shall protect authenticated sessions from unauthorized access. | Must Have |
| NFR-002 | Security | The system shall never store external provider credentials in plain text. | Must Have |
| NFR-003 | Security | The system shall validate and authorize every protected operation. | Must Have |
| NFR-004 | Privacy | The system shall process communication data only for authorized users and approved features. | Must Have |
| NFR-005 | Privacy | The system shall not use a user's communication data for unrelated purposes. | Must Have |
| NFR-006 | Privacy | The system shall allow users to disconnect external accounts and remove related local data where applicable. | Should Have |
| NFR-007 | Performance | The unified workspace should display locally available communication data within three seconds under normal conditions. | Should Have |
| NFR-008 | Performance | Search results should be returned within three seconds for a normal MVP-sized dataset. | Should Have |
| NFR-010 | Reliability | Synchronization failures shall not corrupt previously synchronized communication data. | Must Have |
| NFR-011 | Reliability | The system shall communicate integration and synchronization failures to the user. | Must Have |
| NFR-012 | Usability | The system shall provide a consistent interaction model across supported providers. | Must Have |
| NFR-013 | Usability | The system shall display the source provider for each communication item. | Must Have |
| NFR-014 | Accessibility | The primary interface should support keyboard navigation and readable visual contrast. | Should Have |
| NFR-015 | Maintainability | The system shall separate provider-specific integration logic from core communication management. | Must Have |
| NFR-016 | Maintainability | The system shall use documented and consistent coding conventions. | Should Have |
| NFR-017 | Extensibility | The architecture should allow future communication providers to be added with limited changes to the core system. | Should Have |
| NFR-018 | Testability | Core business logic shall be testable independently from external provider services. | Must Have |
| NFR-019 | Observability | The system shall record relevant errors and synchronization events without exposing sensitive content. | Should Have |
| NFR-020 | Data Integrity | The system shall preserve message metadata required to identify its provider and conversation context. | Must Have |

## Integration requirements — full active catalog

| ID | Requirement | Provider | Priority |
|---|---|---|---|
| IR-001 | The system shall allow a user to connect an approved Gmail account. | Gmail | Must Have |
| IR-002 | The system shall allow a user to connect an approved Telegram account. | Telegram | Must Have |
| IR-003 | The system shall use an approved authentication and authorization mechanism for each provider. | All | Must Have |
| IR-004 | The system shall request only the external permissions required by supported features. | All | Must Have |
| IR-005 | The system shall store provider connection information securely. | All | Must Have |
| IR-006 | The system shall allow a user to disconnect a provider account. | All | Must Have |
| IR-007 | The system shall retrieve supported communication data from connected providers. | All | Must Have |
| IR-008 | The system shall transform provider-specific data into the internal communication model. | All | Must Have |
| IR-009 | The system shall preserve the original provider identity of synchronized data. | All | Must Have |
| IR-010 | The system shall prevent duplicate local records during repeated synchronization. | All | Must Have |
| IR-011 | The system shall handle provider authentication failures without exposing sensitive details. | All | Must Have |
| IR-012 | The system shall handle provider rate limits and temporary service failures gracefully. | All | Should Have |
| IR-013 | The system shall report the synchronization status of each provider connection. | All | Should Have |
| IR-014 | The system shall isolate failures in one provider integration from other provider integrations where possible. | All | Must Have |
| IR-015 | The system should allow future providers to be added through the integration boundary without redesigning the core communication model. | Future Providers | Should Have |
| IR-016 | The system shall not send content to an external provider without explicit user approval when sending is implemented. | All | Must Have |
| IR-017 | The system shall remove or invalidate provider connection data when a user disconnects an account, where applicable. | All | Should Have |

## Security and privacy requirements — full active catalog

| ID | Category | Requirement | Priority |
|---|---|---|---|
| SPR-001 | Authentication | The system shall require authentication before allowing access to protected user data. | Must Have |
| SPR-002 | Authorization | The system shall ensure that users can access only their own communication data and connections. | Must Have |
| SPR-003 | Session Security | The system shall protect authenticated sessions against unauthorized use. | Must Have |
| SPR-004 | Credential Protection | The system shall not store external provider passwords in plain text. | Must Have |
| SPR-005 | Token Protection | The system shall protect external access tokens during storage and processing. | Must Have |
| SPR-006 | Least Privilege | The system shall request only the permissions required by supported features. | Must Have |
| SPR-007 | Connection Revocation | The system shall support disconnecting and invalidating an external provider connection. | Must Have |
| SPR-008 | Data Isolation | The system shall isolate communication data between different users. | Must Have |
| SPR-009 | Input Validation | The system shall validate user input and external provider data before processing. | Must Have |
| SPR-010 | Output Safety | The system shall protect rendered communication content against unsafe content execution. | Must Have |
| SPR-011 | Error Handling | The system shall not expose credentials, tokens, or sensitive implementation details in error messages. | Must Have |
| SPR-012 | Logging | The system shall prevent credentials, tokens, and unnecessary message content from being written to logs. | Must Have |
| SPR-016 | Data Minimization | The system should store only communication data and metadata required by supported features. | Should Have |
| SPR-017 | Data Removal | The system should support removal of locally stored provider data when the user disconnects an account, where applicable. | Should Have |
| SPR-018 | Transport Security | The system shall use secure communication channels for authentication, synchronization, and external API requests. | Must Have |
| SPR-019 | Dependency Security | The project shall track and review security-relevant dependencies. | Should Have |
| SPR-020 | Security Testing | Security-sensitive functionality shall be covered by appropriate automated or manual tests. | Must Have |
| SPR-021 | Email Two-Step Verification | The system shall require the approved email-delivered one-time verification step before creating the normal authenticated session, as governed by SEC-004. | Must Have |
| SPR-022 | Account Verification and Recovery | The system shall protect email ownership verification, password change, password reset, and account recovery against replay, enumeration, and unauthorized use, as governed by SEC-005. | Must Have |
| SPR-023 | Sensitive-Action Reauthentication | The system shall require recent authentication or approved step-up verification before security-sensitive operations defined by SEC-006. | Must Have |
| SPR-024 | Persisted Sensitive Data Protection | The system shall define and apply an approved protection model for highly sensitive persisted communication data; the exact V1 storage/encryption architecture remains governed by SEC-015 and related key-management decisions. | Must Have |
| SPR-025 | Backup Protection | Production backups containing sensitive application data shall be protected, access-controlled, recoverable, and lifecycle-managed as governed by SEC-016. | Must Have |

## Acceptance criteria — full active catalog

| ID | Related Item | Acceptance Criterion | Priority |
|---|---|---|---|
| AC-001 | US-001, UC-001 | Given valid account information, when the user submits the registration form, then the system creates the account. | Must Have |
| AC-002 | US-002, UC-001 | Given an existing account, when the user provides valid authentication information, then the system grants access to the protected workspace. | Must Have |
| AC-003 | US-003, UC-002 | Given an authenticated user, when the user completes Gmail authorization, then the system records the Gmail connection and displays its status. | Must Have |
| AC-004 | US-004, UC-003 | Given an authenticated user, when the user completes Telegram authorization, then the system records the Telegram connection and displays its status. | Must Have |
| AC-005 | US-005, UC-009 | Given a connected provider account, when the user confirms disconnection, then the system invalidates or removes the connection information where applicable. | Must Have |
| AC-006 | US-006, UC-004 | Given at least one connected provider with available data, when the user opens the workspace, then the system displays communication in one unified interface. | Must Have |
| AC-007 | US-007, UC-004 | Given a displayed communication item, when the user views it, then the system identifies its original provider. | Must Have |
| AC-008 | US-008, UC-005 | Given locally available communication data, when the user submits a valid search term, then the system displays matching results. | Must Have |
| AC-009 | US-009, UC-005 | Given locally available communication data, when the user applies a filter, then the system displays matching items. | Must Have |
| AC-010 | US-011, UC-004 | Given a selected conversation, when it is displayed, then its messages appear in chronological order. | Must Have |
| AC-015 | US-017 | Given two different users, when one user requests communication data, then the system does not return the other user's data. | Must Have |
| AC-017 | US-019 | Given a provider integration change, when the system is tested, then unrelated integrations remain unaffected. | Should Have |
| AC-018 | US-020 | Given core business logic, when it is tested without live providers, then the relevant tests execute independently. | Must Have |
| AC-019 | US-015, UC-006 | Given successful synchronization, when provider data is stored, then duplicate local records are not created. | Must Have |
| AC-020 | US-015, UC-011 | Given a synchronization failure, when the operation fails, then existing data remains available and the failure is reported. | Must Have |

## Input/output constraints and source-backed interpretation

- Registration requires name ≤255, valid unique email ≤255 and confirmed password ≥8. Existing registration returns a token directly; password login requires valid credentials plus email OTP before token. Registration ownership/recovery is separate SEC-005, not a claim of all account lifecycle completion.
- Conversation endpoints validate search ≤100, label ≤50, status open/archived, boolean read state and per_page 1–100. Current local query searches subject/provider, not full-text or arbitrary tags. Messages are chronological; API default pages differ for list (20) and messages (50). Distinguish Telegram search by loaded chat view from persisted Gmail search.
- Gmail OAuth uses approved read-only scope and status/sync/page/disconnect flows. Telegram is personal-account TDLib with scoped private runtime, no provider send route. Provider data is untrusted; rendering and remote-resource privacy gates require tests.
- FR-020 and IR-016 are conditional requirements, not features; FR-021 prohibits autonomous sending and the present MVP has no send path. Local custom tagging FR-015 is planned, not inferred from provider label filters. NFR-007/008 are not performance test results. SEC-005/006/015/016 and other pending controls are not closed by this document.

## Change and verification control

Retain source IDs; numbers omitted from active catalogs intentionally remain absent. Historical RTM includes superseded candidates; disposition them explicitly, never resurrect by copying a trace row. Any new/changed behavior requires owner acceptance criteria, risk impact, traceability, test design, verified module and release boundary. Test under actual target where provider or production security is required. A passed unit/API suite establishes only its own fixture assertions; offline prototype has no auth or provider authority.

## Source evidence and traceability

- [Functional catalog](Evidence/functional-requirements.md)
- [Non-functional catalog](Evidence/non-functional-requirements.md)
- [Integration requirements](Evidence/integration-requirements.md)
- [Security/privacy](Evidence/security-and-privacy-requirements.md)
- [Original SRS summary](Evidence/Deliverables/01-Specification/SRS.md)

## Dark-mode UML views

### OmniDesk • active requirement use cases

![OmniDesk • active requirement use cases](Diagrams/requirements-use-cases-dark.svg)

*Requirement labels map to active SRS; no provider sending.* [Editable PlantUML source](Diagrams/requirements-use-cases-dark.puml).
