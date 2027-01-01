# Data flows and synchronization

> Engineering deliverable summary; existing linked records remain authoritative.

1. Users authenticate and issue workspace actions.
2. Providers supply communication data as untrusted input.
3. Synchronization validates and normalizes provider records; identifiers support deduplication.
4. Local storage supplies workspace rendering and search.
5. Synchronization status and safe operational events inform users and diagnostics.

Existing synchronized data remains intact when retrieval fails. Connection information must remain protected and logs must exclude credentials, tokens and unnecessary content.

## Source evidence

- [data-flow-diagram.md](../../data-flow-diagram.md)
- [synchronization-workflow.md](../../synchronization-workflow.md)
