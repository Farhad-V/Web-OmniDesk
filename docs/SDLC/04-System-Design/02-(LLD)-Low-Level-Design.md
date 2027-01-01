# Low-Level Design (LLD)

> **Working baseline:** repository `9b61465e9b20` (`main`), verified January 1, 2027. Source catalogs and historic outcomes retain their original status. This document does not approve production deployment.

**Status:** concrete behavior traced to current route and model definitions; conceptual drafts are retained for context.

- REST resources: health, register/login/verification/resend/logout/current user, Gmail authorize/callback/status/sync/sync-page/disconnect, Telegram connect/code/password/status/sample/media/disconnect, conversations/details/messages. Actual route source is authoritative over proposed `/api/v1` draft.
- Authorization: Sanctum protected API, owner checks on IDs/provider connection/runtime; no plaintext credential exposure to browser/logs. Per-user TDLib session and lock remain isolated.
- Persistence: Laravel migrations/model relationships enforce current records. Conceptual labels/synchronization table proposals are not automatic implementation claims.
- Error design: provider classification, safe retries/deadlines, partial view signals, cleanup and clear errors. Queue/cache and Redis decisions depend on actual infrastructure need.

Maintain formal interaction diagrams, boundary contracts and tests when changing interfaces or storage.

## Current REST interface contract

All paths have the Laravel `/api` prefix; the design proposal `/api/v1` is not current source. Protected operations use `auth:sanctum`; public login/register/callback have independent validation. Typical invalid fields use framework validation responses, unauthenticated protected requests reject, and foreign conversation IDs respond 404. Provider-specific errors are safely classified or returned as typed integration errors. Do not copy real tokens into examples.

| Method and path | Access | Input / observable result |
| --- | --- | --- |
| GET `/health` | public | JSON status `ok`, service `backend`; not full provider health |
| GET `/captcha` | public | challenge/configuration, production requirement; no real challenge in prototype |
| POST `/register` | public, throttled | name ≤255, unique valid email ≤255, confirmed password ≥8; valid security check; 201 with user/token |
| POST `/login` | public, throttled | email/password + security check; on success email challenge, not token |
| POST `/login/verify` | public, limited | alphanumeric challenge length 64, six-digit code; correct issues user/token once |
| POST `/login/resend` | public, limited | challenge; cooldown and remaining expiry enforced |
| GET `/user`; POST `/logout` | protected | current user; logout revokes bearer token, 204 |
| GET `/integrations/gmail/authorize`; GET `/integrations/gmail/callback` | authorize protected, callback state-validated | authorization URL; callback verifies state/account identity, no broad provider write consent |
| GET `/integrations/gmail`; DELETE `/integrations/gmail` | protected | own status; remove local owned data and revoke where applicable, warning on failure |
| POST `/integrations/gmail/sync` | protected | optional max_results 1–100, page_token ≤2000; initial/incremental sync state |
| POST `/integrations/gmail/sync-page` | protected | max_results 1–15; lazy next page |
| GET `/integrations/telegram` | protected | own session status; reconciliation/cleanup if relevant |
| POST `/integrations/telegram/connect` | protected, 5/min | normalized international phone, + and 7–15 digits |
| POST `/integrations/telegram/code` | protected, 10/min | code length 3–12; continue current connection only |
| POST `/integrations/telegram/password` | protected, 5/min | password ≤255; continue current connection if needed |
| DELETE `/integrations/telegram` | protected | scoped disconnect and cleanup, retry interrupted cleanup |
| GET `/integrations/telegram/sample` | protected | optional integer chat_id, limit 1–20, before_message_id ≥1; discovery/history |
| GET `/integrations/telegram/media` | protected | integer chat_id, message_id ≥1; owned private runtime stream, no local path disclosure |
| GET `/conversations` | protected | search ≤100 (subject/provider), status open/archived, is_read boolean, label ≤50, per_page 1–100 (default 20); last_message_at descending |
| GET `/conversations/{conversation}` | protected | owner-scoped selected conversation and latest message |
| GET `/conversations/{conversation}/messages` | protected | per_page 1–100 (default 50), chronological `sent_at` |

## Current schema and invariants

[View Existing conceptual ERD; actual migrations described below](Diagrams/data-model-and-erd.svg) · [Diagram context](Evidence/data-model-and-erd.md)

| Current table / store | Key fields / relationship / constraint | Integrity and protection |
| --- | --- | --- |
| users, personal_access_tokens | account ID, unique email, password; token relation | Laravel hashing/Sanctum; email verification and recovery policy separate |
| conversations | user_id FK cascade; provider, provider_conversation_id, subject, status, is_read, last_message_at, labels JSON | unique user_id/provider/provider_conversation_id; owner/status/read/date indexes |
| messages | conversation_id FK cascade; provider_message_id, sender/recipient/subject/body, sent_at, is_read, metadata JSON | unique conversation_id/provider/provider_message_id; index conversation_id/sent_at; owner derived from conversation |
| provider_connections | user_id FK; provider/account ID, tokens, expiry/scopes, status, history_id, lazy sync snapshot/page state, sync_state, Telegram phone/key | unique user/provider/account; status index; encrypted access/refresh/Telegram phone/key and hidden fields |
| cache / locks / jobs | Laravel framework migration/configuration; OTP challenge and locks in cache | challenge hash, expiry and active user pointer; protected runtime, no claim of deployed Redis |
| TDLib private directory | per-connection runtime, lock, temporary command files, session/media bytes | owner scope, short-lived command files cleanup, no public directory or URL secrets |

The conceptual ERD includes potential labels/synchronization entities; current migrations use JSON labels and connection sync state, not independent implemented Label/Synchronization tables. Data deletion/recovery needs approved lifecycle; nullable external IDs and provider-specific inputs should not be inferred as universal integrity guarantees beyond tested behavior.

![Current physical core persistence ERD](Diagrams/current-physical-core-erd-dark.svg)

*Migration-backed schema for the five application core tables; utility/framework stores and the private TDLib runtime are not represented as core relational entities. Sanctum token association is polymorphic, not a database-enforced foreign key.* [Editable PlantUML source](Diagrams/current-physical-core-erd-dark.puml).

[View OmniDesk • current core domain and provider boundary](../03-System-Analysis/Diagrams/current-domain-class-dark.svg) · [Diagram context](../03-System-Analysis/03-%28PDM%29-Process-and-Data-Models.md)

*Source-backed current migration/model relationships, not a future conceptual schema.* [Editable PlantUML source](../03-System-Analysis/Diagrams/current-domain-class-dark.puml).

## Sequence, state and error handling

[Earlier formal UML model: Formal UML Gmail synchronization sequence](Diagrams/uml-gmail-sequence-dark.svg) · [Current Gmail synchronization view](#gmail-synchronization)

### Password sign-in and OTP

Auth validates password/CAPTCHA; OTP challenge 64-char random, six-digit hashed code; active challenge tied to user/account fingerprint under lock, expiry 600s, five wrong attempts, resend 60s. Password change invalidates challenge. Successful verification deletes challenge and issues token. Registration currently creates token directly (SEC-005 lifecycle gap).

![OmniDesk • password sign-in / OTP sequence](Diagrams/password-otp-sequence-dark.svg)

*Current login path: registration currently issues direct token; SEC-005 lifecycle remains separate.* [Editable PlantUML source](Diagrams/password-otp-sequence-dark.puml).

### Gmail synchronization

Gmail authorizes explicit read scope; callback validates state and account identity; own provider connection resolves token, refreshes when needed. Full sync snapshots/paginates; incremental history cursor advances only after processed success. Idempotent keys and deletion recompute thread metadata. Failure leaves cursor/snapshot and user receives safe feedback.

![OmniDesk • Gmail synchronization and failure invariant](Diagrams/gmail-sync-sequence-dark.svg)

*Source-backed cursor/snapshot/dedup behavior; no provider write path.* [Editable PlantUML source](Diagrams/gmail-sync-sequence-dark.puml).

### Telegram authorization and runtime

Telegram authorization may progress phone → code → password → connected; reader uses owner runtime lock, bounded wait/deadline and partial discovery. Crashed disconnect cleanup retried by status. Media streamed only if path remains inside owner runtime; 100 MB preview limit documented; unsupported media can remain provider-side.

![OmniDesk • owner-scoped Telegram runtime sequence](Diagrams/telegram-runtime-sequence-dark.svg)

*Source-backed per-user authorization/history/media boundary; provider sends excluded.* [Editable PlantUML source](Diagrams/telegram-runtime-sequence-dark.puml).


## Negative/security contract

Cross-user access never derived from provider ID alone; check current user's connection and conversation owner. Do not expose tokens, OTP/email challenge, path, phone or raw provider errors in logs/status. Render untrusted HTML safely with sandbox and explicit links, validate remotely loaded content/privacy policy. Current controls do not establish full production TLS, backup protection, storage encryption or comprehensive audit. Refer SEC backlog and testing. Every future route requires validation, owner tests and documented error contract.

## Source evidence and traceability

- [Actual API routes](../../../backend/routes/api.php)
- [Draft API design](Evidence/api-design.md)
- [Data model and ERD](Evidence/data-model-and-erd.md)
- [Auth/authorization design](Evidence/authentication-and-authorization-design.md)
- [TDLib boundary](Evidence/telegram-runtime-boundary-and-session-security.md)
- [Error handling](Evidence/error-handling-design.md)
