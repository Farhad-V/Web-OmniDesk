# System analysis

> Engineering deliverable summary; existing linked records remain authoritative.

Actors are workspace users and external Gmail/Telegram providers. User ownership is the principal authorization boundary. Conceptual entities include User, ProviderAccount, Provider, Conversation, Message, Label and Synchronization.

- Normalize provider information to a common communication model.
- Preserve provider identity for synchronization and presentation.
- Connection lifecycle models connecting, connected, synchronizing, failed, expired and disconnecting states.
- An expired connection requires renewed authorization.
- Analysis diagrams describe concepts, not final database tables or classes.

## Source evidence

- [system-analysis-overview.md](../../system-analysis-overview.md)
- [domain-model.md](../../domain-model.md)
- [provider-connection-state-diagram.md](../../provider-connection-state-diagram.md)
