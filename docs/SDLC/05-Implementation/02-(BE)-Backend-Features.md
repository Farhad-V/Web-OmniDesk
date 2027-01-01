# Backend Features (BE)

> **Working baseline:** repository `9b61465e9b20` (`main`), verified January 1, 2027. Source catalogs and historic outcomes retain their original status. This document does not approve production deployment.

**Status:** current API/service evidence; features not present are not inferred from requirements.

| Feature | Implementation seam |
| --- | --- |
| Authentication | AuthController, LoginCodeService, CaptchaController; register, login, verification, resend, logout |
| Gmail | OAuth authorization/callback, Gmail integration controller and synchronization service; profile/status, sync-page and disconnect |
| Telegram | TelegramIntegrationController and adapter service; phone/code/password, private runtime, history/media and disconnect |
| Workspace data | ConversationController and models; owner-scoped list/detail/messages |
| Verification | backend unit/feature + Python adapter tests, Pint and CI; real production provider and recovery remain separate |

Provider sending, advanced workflow/settings and production hardening remain bounded by current release/backlog. Readiness is determined by the actual test and release evidence.

## Feature-level implementation inventory and invariants

| Feature | Actual implementation / data behavior | Regression seam | Boundary |
| --- | --- | --- | --- |
| Registration | AuthController validates security check, duplicate email, string/length/password confirmation, hashes password, creates Sanctum token | RegistrationTest (valid/duplicate/confirmation/rate limit) | no completed email ownership/recovery claim |
| Password login | CaptchaService + password hash, LoginCodeService issues 64-character challenge, 10 min six-digit hashed OTP, max 5 attempts, 60s resend; account fingerprint + user lock; single-use token issuance; logout revokes | AuthenticationTest (correct replay failure, incorrect/expired/attempt limited, resend, password change, user isolation, expired token, logout) | target mail transport required; no production sign-off |
| Conversation list/detail | `$request->user()->conversations()`; scoped list/search/filter, foreign show/messages 404, messages sorted sent_at | ConversationApiTest | local persisted data, provider-native identity retained |
| Gmail authorization | OAuth state/identity, explicit read scope, model hidden encrypted tokens; refresh/failure classification; disconnected status | GmailAuthorizationTest, GmailCallbackTest, GoogleAccountIdentityTest, GmailAccessTokenRefreshTest | actual provider permission review and secret rotation pending |
| Gmail full/incremental | paged snapshot, history cursor, dedup unique records, updates/deletion and thread metadata; failed incremental retains cursor; full-scan resume token | GmailFullSyncTest, GmailIncrementalSyncTest, GmailSyncRegressionTest, GmailLazySyncRoutingTest | no universal provider synchronization or performance guarantee |
| Gmail disconnect | delete owned provider and Gmail records, revoke refresh/access where possible, failure reported after local cleanup | GmailIntegrationTest | retention/backup lifecycle separate |
| Telegram authorization/status | normalize international phone, code/password continue own connection, isolated runtime/lock; reconcile interrupted state | TelegramIntegrationTest, TelegramAdapterEnvironmentTest | PB-024/025/026 remain recorded in progress |
| Telegram discovery/media | bounded read-only chat/history, partial results retained; auth connected owner, media paths inside private runtime; cleanup only connection directory | TelegramIntegrationTest, TelegramMediaTest; Python adapter tests | unsupported media/partial data; no send operations |

## Error and data handling rules

All protected API paths require current Sanctum identity; never trust a requested user_id as authorization. UI/API should distinguish input invalid, unauthorized, not found, external auth/rate limits and temporary provider error, without returning secrets or raw paths. A failed page may retain old data; do not advance cursor or misrepresent empty response. Telegram runtime cleanup retry must not remove other sessions. Provider token/database key encrypted at rest but message body storage not claimed encrypted end-to-end. Use sanitized synthetic fixtures only in tests.

## Engineering workflow

Before adding feature, map requirements/AC/backlog/risk, write focused regression case for changed behavior, inspect owner/credential boundary, run applicable backend/adapter + frontend checks, verify PR CI then exact main. Link commit/test result/limitations as separate evidence in release docs. New provider sending, custom tag mutation, account recovery and production operations need approved scope. No backend code changed by this documentation revision.

## Source evidence and traceability

- [API routes](../../../backend/routes/api.php)
- [Authentication](../../../backend/app/Http/Controllers/AuthController.php)
- [Gmail synchronization](../../../backend/app/Services/GmailMessageSyncService.php)
- [Telegram adapter](../../../backend/app/Services/TelegramAdapterService.php)
- [Conversation API](../../../backend/app/Http/Controllers/ConversationController.php)
- [Release evidence](../07-Deployment-Release/Release-History/v1.0.0-mvp.2.md)

## Dark-mode UML views

### OmniDesk • implementation component and trust boundaries

[View OmniDesk • implementation component and trust boundaries](../04-System-Design/Diagrams/runtime-components-dark.svg) · [Diagram context](../04-System-Design/01-%28HLD%29-High-Level-Design.md)

*Current source topology; deployment infrastructure not established.* [Editable PlantUML source](../04-System-Design/Diagrams/runtime-components-dark.puml).

### OmniDesk • password sign-in / OTP sequence

[View OmniDesk • password sign-in / OTP sequence](../04-System-Design/Diagrams/password-otp-sequence-dark.svg) · [Diagram context](../04-System-Design/02-%28LLD%29-Low-Level-Design.md)

*Current login path: registration currently issues direct token; SEC-005 lifecycle remains separate.* [Editable PlantUML source](../04-System-Design/Diagrams/password-otp-sequence-dark.puml).

### OmniDesk • Gmail synchronization and failure invariant

[View OmniDesk • Gmail synchronization and failure invariant](../04-System-Design/Diagrams/gmail-sync-sequence-dark.svg) · [Diagram context](../04-System-Design/02-%28LLD%29-Low-Level-Design.md)

*Source-backed cursor/snapshot/dedup behavior; no provider write path.* [Editable PlantUML source](../04-System-Design/Diagrams/gmail-sync-sequence-dark.puml).

### OmniDesk • owner-scoped Telegram runtime sequence

[View OmniDesk • owner-scoped Telegram runtime sequence](../04-System-Design/Diagrams/telegram-runtime-sequence-dark.svg) · [Diagram context](../04-System-Design/02-%28LLD%29-Low-Level-Design.md)

*Source-backed per-user authorization/history/media boundary; provider sends excluded.* [Editable PlantUML source](../04-System-Design/Diagrams/telegram-runtime-sequence-dark.puml).
