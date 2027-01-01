# Process and Data Models (PDM)

> **Working baseline:** repository `9b61465e9b20` (`main`), verified January 1, 2027. Source catalogs and historic outcomes retain their original status. This document does not approve production deployment.

**Status:** existing conceptual and interaction models; final storage schema follows implementation migrations.

1. User authenticates; approved connection scoped to owner.
2. Gmail/Telegram adapter receives provider data as untrusted input; server verifies authorization, normalizes provider identifiers and handles pagination/errors.
3. Persist supported conversation/message data with ownership and duplicate prevention; Telegram provider runtime has its separate boundary.
4. Workspace searches/filters and displays normalized communication while preserving provider identity and read-only scope.
5. Connection state progresses through connecting, connected, synchronizing, failed/expired/disconnect; reauthorization handles expiry. Never expose tokens, phone or unnecessary communication content in diagnostics.

Models explicitly distinguish concept (User, ProviderAccount, Conversation, Message, Label, Synchronization) from implemented migrations and adapter-specific data.

## Data flow and conceptual relationships

![Current communication data flow](Diagrams/current-communication-data-flow-dark.svg)

*Actual logical data boundaries: Gmail data uses persistent normalized records; Telegram chat/history/media is served through the private runtime. The two providers do not share one universal synchronization store.* [Editable PlantUML source](Diagrams/current-communication-data-flow-dark.puml).

[Earlier conceptual data flow](Evidence/data-flow-diagram.md) remains available as historical analysis evidence.

[View Conceptual domain model](Diagrams/domain-model.svg) · [Diagram context](Evidence/domain-model.md)

| Flow | Data and trust boundary | Failure/guard |
| --- | --- | --- |
| User → identity API | credentials/security check, challenge/code | validate and scope; expired/incorrect OTP no new login session |
| Browser → provider authorization | Gmail explicit consent and callback state; Telegram scoped phone/code/password | deny/cancel/mismatch; no new provider access without authorization |
| Gmail → synchronization | thread/message IDs, history cursor, metadata/labels | repeated IDs update existing row; failed page retains previous cursor/snapshot; retry/refresh when allowed |
| Telegram → private runtime | chat/history/media from user's session | owner directory, lock, bounded wait; partial discovery notice and cancellation |
| Core → workspace | owned selected conversation, messages chronological, filter criteria and telemetry | 404 for foreign record; stale response cannot overwrite selected conversation |
| Disconnect → cleanup | revoke status and owned records/private runtime deletion | report revocation/cleanup failure, retry interrupted cleanup; no unrelated user's data touched |

![OmniDesk • current core domain and provider boundary](Diagrams/current-domain-class-dark.svg)

*Source-backed current migration/model relationships, not a future conceptual schema.* [Editable PlantUML source](Diagrams/current-domain-class-dark.puml).

## Provider-specific read and synchronization process

![Current provider-specific read process](Diagrams/current-provider-read-workflow-dark.svg)

*Logical activity diagram distinguishes Gmail page synchronization from Telegram runtime reads and their failure/partial-result handling.* [Editable PlantUML source](Diagrams/current-provider-read-workflow-dark.puml).

[Earlier conceptual synchronization workflow](Evidence/synchronization-workflow.md) and [sequence model](Evidence/provider-synchronization-sequence-diagram.md) remain historical evidence.

## Full business rules catalog

| ID | Business Rule | Source |
|---|---|---|
| BR-001 | A user must be authenticated before accessing protected communication data. | SPR-001, FR-002 |
| BR-002 | A user may access only their own accounts, connections, and communication data. | SPR-002, SPR-008 |
| BR-003 | Gmail and Telegram are the initial supported communication providers. | IR-001, IR-002 |
| BR-004 | Provider-specific data must be mapped to the internal communication model before entering the unified workspace. | IR-008, FR-025 |
| BR-005 | Each synchronized record must preserve its original provider identity. | IR-009, NFR-020 |
| BR-006 | Repeated synchronization must not create duplicate local records. | IR-010, FR-010 |
| BR-007 | Synchronization failure must not corrupt previously synchronized communication data. | NFR-010, IR-014 |
| BR-008 | Failure in one provider integration should not disable unrelated provider integrations. | IR-014 |
| BR-013 | If message sending is implemented, explicit user approval is required before sending. | FR-020 |
| BR-015 | External provider data must be treated as untrusted input. | SPR-009, SPR-010 |
| BR-016 | Logs must not contain credentials, tokens, or unnecessary message content. | SPR-012, NFR-019 |
| BR-017 | Only the minimum communication data required by supported features should be stored. | SPR-016 |
| BR-018 | Disconnecting a provider must invalidate its connection where applicable. | SPR-007, IR-017 |
| BR-019 | Future providers are outside the current MVP commitment. | Project Scope, IR-015 |
| BR-020 | Unresolved product decisions must not be treated as finalized behavior. | Requirements Traceability Matrix |

## State and invariants

[View Provider connection conceptual state model](Diagrams/provider-connection-state-diagram.svg) · [Diagram context](Evidence/provider-connection-state-diagram.md)

Connection state model is conceptual; Gmail status/cursors and Telegram pending authorization stages differ. Ownership is invariant across all transitions; provider-native identity must remain attached to records; failure does not fabricate empty data; repeated resync should preserve data integrity. In current DB, conversations belong directly to user and carry provider identity; messages belong to conversation and provider connection belongs to user. Conceptual Label/Synchronization entities are not separately claimed as current tables. Actual schema and uniqueness in LLD. Treat all provider data as untrusted; avoid exposing body, email, phone, tokens or local paths in logs or samples.

![OmniDesk • provider connection state model](Diagrams/provider-connection-state-dark.svg)

*Conceptual state abstraction; Gmail and Telegram use provider-specific actual states.* [Editable PlantUML source](Diagrams/provider-connection-state-dark.puml).

## Source evidence and traceability

- [Domain model](Evidence/domain-model.md)
- [Data flow](Evidence/data-flow-diagram.md)
- [Synchronization workflow](Evidence/synchronization-workflow.md)
- [Provider state model](Evidence/provider-connection-state-diagram.md)
- [Sequence model](Evidence/provider-synchronization-sequence-diagram.md)
