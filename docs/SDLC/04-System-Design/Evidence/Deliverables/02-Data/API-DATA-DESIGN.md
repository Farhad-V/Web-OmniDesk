# API and data design

> Engineering deliverable summary; existing linked records remain authoritative.

Conceptual entities include users, provider accounts, conversations, messages, labels and synchronization records. Preserve external/provider identifiers and ownership boundaries. PostgreSQL gives relational constraints and transactions.

- REST/JSON comprises authentication, connection management, conversation and synchronization operations.
- Protected calls must authorize resource ownership; credentials must not be returned to clients.
- The draft API design uses an initial `/api/v1` proposal; actual routes in `backend/routes/api.php` are the implementation reference, not a claim of full design parity.
- Provider message sending is not included in the current API scope.

## Source evidence

- [api-design.md](../../api-design.md)
- [data-model-and-erd.md](../../data-model-and-erd.md)
- [api.php](../../../../../../backend/routes/api.php)
