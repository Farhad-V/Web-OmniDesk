# Requirements Traceability Matrix (RTM)

**Status:** the original detailed traceability matrix remains the authoritative item-by-item source and records pending verification.

| Requirement group | Design / source seam | Verification boundary |
| --- | --- | --- |
| Identity / access (FR-001–002, SN-012) | auth controller, owner checks, workspace sign-in | backend feature + frontend tests; full production journey pending |
| Gmail/Telegram lifecycle (FR-003–005) | provider controllers/adapters, OAuth and per-user TDLib | connector/test fixtures and historical development integration |
| View/sync/search (FR-006–016) | conversations/message APIs, workspace, synchronization | API and UI tests; advanced labels/local organization may remain planned |
| Safety (FR-020/021) | no send endpoint in current MVP | source and read-only prototype; no claim of provider write support |
| Security and nonfunctional | source SEC backlog/NFR/SPR, threat model | review exact test evidence; unresolved controls retain status |

Change control: preserve requirement IDs; trace source need → requirement → design/module → acceptance/test → evidence/status where established. Do not mark requirements passed on demo or unrelated CI alone.

## Source evidence and traceability

- [Detailed RTM (authoritative)](Evidence/requirements-traceability-matrix.md)
- [Previous RTM deliverable](Evidence/Deliverables/02-Traceability/RTM.md)
- [Acceptance criteria](Evidence/acceptance-criteria.md)
- [Traceability process](../01-Project-Planning/Evidence/Project-Management/traceability.md)
