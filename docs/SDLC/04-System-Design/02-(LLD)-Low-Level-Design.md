# Low-Level Design (LLD)

**Status:** concrete behavior traced to current route and model definitions; conceptual drafts are retained for context.

- REST resources: health, register/login/verification/resend/logout/current user, Gmail authorize/callback/status/sync/sync-page/disconnect, Telegram connect/code/password/status/sample/media/disconnect, conversations/details/messages. Actual route source is authoritative over proposed `/api/v1` draft.
- Authorization: Sanctum protected API, owner checks on IDs/provider connection/runtime; no plaintext credential exposure to browser/logs. Per-user TDLib session and lock remain isolated.
- Persistence: Laravel migrations/model relationships enforce current records. Conceptual labels/synchronization table proposals are not automatic implementation claims.
- Error design: provider classification, safe retries/deadlines, partial view signals, cleanup and clear errors. Queue/cache and Redis decisions depend on actual infrastructure need.

Maintain formal interaction diagrams, boundary contracts and tests when changing interfaces or storage.

## Source evidence and traceability

- [Actual API routes](../../../backend/routes/api.php)
- [Draft API design](Evidence/api-design.md)
- [Data model and ERD](Evidence/data-model-and-erd.md)
- [Auth/authorization design](Evidence/authentication-and-authorization-design.md)
- [TDLib boundary](Evidence/telegram-runtime-boundary-and-session-security.md)
- [Error handling](Evidence/error-handling-design.md)
