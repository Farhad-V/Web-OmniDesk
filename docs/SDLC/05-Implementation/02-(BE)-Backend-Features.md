# Backend Features (BE)

**Status:** current API/service evidence; features not present are not inferred from requirements.

| Feature | Implementation seam |
| --- | --- |
| Authentication | AuthController, LoginCodeService, CaptchaController; register, login, verification, resend, logout |
| Gmail | OAuth authorization/callback, Gmail integration controller and synchronization service; profile/status, sync-page and disconnect |
| Telegram | TelegramIntegrationController and adapter service; phone/code/password, private runtime, history/media and disconnect |
| Workspace data | ConversationController and models; owner-scoped list/detail/messages |
| Verification | backend unit/feature + Python adapter tests, Pint and CI; real production provider and recovery remain separate |

Provider sending, advanced workflow/settings and production hardening remain bounded by current release/backlog. Readiness is determined by the actual test and release evidence.

## Source evidence and traceability

- [API routes](../../../backend/routes/api.php)
- [Authentication](../../../backend/app/Http/Controllers/AuthController.php)
- [Gmail synchronization](../../../backend/app/Services/GmailMessageSyncService.php)
- [Telegram adapter](../../../backend/app/Services/TelegramAdapterService.php)
- [Conversation API](../../../backend/app/Http/Controllers/ConversationController.php)
- [Release evidence](../07-Deployment-Release/Release-History/v1.0.0-mvp.2.md)
