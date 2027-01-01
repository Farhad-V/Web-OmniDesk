# Process and Data Models (PDM)

**Status:** existing conceptual and interaction models; final storage schema follows implementation migrations.

1. User authenticates; approved connection scoped to owner.
2. Gmail/Telegram adapter receives provider data as untrusted input; server verifies authorization, normalizes provider identifiers and handles pagination/errors.
3. Persist supported conversation/message data with ownership and duplicate prevention; Telegram provider runtime has its separate boundary.
4. Workspace searches/filters and displays normalized communication while preserving provider identity and read-only scope.
5. Connection state progresses through connecting, connected, synchronizing, failed/expired/disconnect; reauthorization handles expiry. Never expose tokens, phone or unnecessary communication content in diagnostics.

Models explicitly distinguish concept (User, ProviderAccount, Conversation, Message, Label, Synchronization) from implemented migrations and adapter-specific data.

## Source evidence and traceability

- [Domain model](Evidence/domain-model.md)
- [Data flow](Evidence/data-flow-diagram.md)
- [Synchronization workflow](Evidence/synchronization-workflow.md)
- [Provider state model](Evidence/provider-connection-state-diagram.md)
- [Sequence model](Evidence/provider-synchronization-sequence-diagram.md)
