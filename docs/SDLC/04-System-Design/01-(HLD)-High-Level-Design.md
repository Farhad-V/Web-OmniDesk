# High-Level Design (HLD)

> **Working baseline:** repository `9b61465e9b20` (`main`), verified January 1, 2027. Source catalogs and historic outcomes retain their original status. This document does not approve production deployment.

**Status:** source-backed architecture and draft production topology; formal UML descriptions retained.

| Layer | Responsibility |
| --- | --- |
| Browser | React/TypeScript auth/workspace, REST client, responsive light/dark UI |
| Application/API | Laravel modular monolith, user/auth/conversation and provider controllers/services |
| Persistence | PostgreSQL, owner-scoped user/provider/conversation/message records and migrations |
| External boundary | Gmail OAuth/API, per-user Python/TDLib runtime; neither provider is hosted inside OmniDesk |
| Operations | optional Redis/worker where justified, CI, secrets and deployment plan; not an established production stack |

Architecture rationale focuses on modularity, provider isolation and simpler deployment. Formal UML deployment, component and sequence in `Diagrams/` express actual development/runtime boundaries and design intent; database and interfaces evolve only through controlled changes.

## Architecture views

[Earlier formal UML model: Formal UML component view](Diagrams/uml-component-dark.svg) · [Current design view](01-%28HLD%29-High-Level-Design.md)

![Formal UML deployment view of development execution](Diagrams/uml-deployment-dark.svg)

| Component | Source location | Responsibilities and interface |
| --- | --- | --- |
| Browser application | `frontend/src/App.tsx`, `components/Workspace.tsx` | auth/session UI, provider panel, search/filter, message detail/history, theme; typed REST calls |
| HTTP boundary | `backend/routes/api.php`; auth:sanctum | Validate request and authenticated identity, dispatch owner-scoped controller, return JSON/status or streamed media |
| Auth | AuthController, LoginCodeService, CaptchaService | hashed password, security check, password-login challenge/code, token issue/logout; registration differs |
| Conversation module | ConversationController; Conversation/Message Eloquent models | local owned list/show/messages, pagination/filter and source ID |
| Gmail integration | GmailAuthorization/Callback/IntegrationController; GoogleOAuthService; GmailMessageSyncService | OAuth state/identity, secure token fields, read-only provider normalization, full/incremental pagination and cursor commits |
| Telegram integration | TelegramIntegrationController; TelegramAdapterService; `spikes/telegram-tdlib` Python | per-user runtime lock and encrypted session key, phone/code/password, discovery/history/media and cleanup |
| Persistence | PostgreSQL, Laravel migrations; DB/cache settings | relational ownership, IDs/uniques, metadata/label JSON, cache for OTP and execution locks; Redis optional |
| External systems | Gmail API, Telegram service, SMTP-compatible mail delivery | user authorization, rate-limit and temporary failure boundary; no send provider endpoint |

## Design choices, alternatives and consequences

| Decision | Chosen / rejected alternative | Consequence / review trigger |
| --- | --- | --- |
| DD-001 | Modular monolith rather than premature microservices | consistent owner boundary and simpler local operation; separate services only if measured operational need |
| DD-002 / DD-003 | Laravel plus React/TypeScript | mature validation/auth and typed UI; maintain two build chains |
| DD-004 / DD-005 | PostgreSQL; Redis only where justified | relational constraints; existing database/cache configuration; don't claim deployed Redis |
| DD-006 / DD-007 / DD-008 | REST/JSON with provider adapter and normalized core | stable client contracts but provider-specific capabilities/error models remain |
| DD-009 / DD-014 / DD-015 | Background synchronization where justified; incremental Gmail and preserve data on failure | cursor consistency and idempotence; operational scheduling/queue design not fully deployed |
| DD-012 / DD-013 | backend-managed secrets and reproducible editable UML | local public prototype never uses real secrets; secure production key lifecycle remains pending |

## Current decision reconciliation

Earlier DD-OPEN-001/002 authentication mechanism is now Sanctum bearer token with password-login OTP; browser token hardening remains SEC-003. DD-OPEN-004 Telegram direction resolved via TDLib/MTProto dev validation. DD-OPEN-007 current migrations contain concrete uniqueness constraints; future schema only via reviewed change. DD-OPEN-003 scope review, DD-OPEN-008 retry/backoff acceptance, DD-OPEN-009/010 hosting/containerization and DD-OPEN-012 retention remain target-specific decisions. DD-OPEN-011 provider sending is out of current scope.

## Quality/security architecture boundaries

Browser and provider input untrusted. Never trust client-supplied user IDs; derive principal from token; restrict queries, private runtime and file paths. Provider tokens and TDLib session key are encrypted casts and hidden in serialization, while message bodies are application-readable; do not claim end-to-end encryption or host/operator isolation. Retain private backup and app key policy for future deployment. Avoid treating actual dev nodes as production topology: TLS/domain, worker supervision, monitoring, recovery, secrets storage and capacity require approved target-specific design. Release architecture acceptance maps to SEC-014–018 and M5.

## Source evidence and traceability

- [System architecture](Evidence/system-architecture-diagram.md)
- [Component design](Evidence/component-diagram.md)
- [Deployment architecture](Evidence/deployment-architecture.md)
- [Technology trade-offs](Evidence/technology-decisions-summary.md)
- [Formal UML deployment](Diagrams/uml-deployment-dark.svg)
- [Formal UML component](Diagrams/uml-component-dark.svg)
- [Formal UML Gmail sequence](Diagrams/uml-gmail-sequence-dark.svg)

## Dark-mode UML views

### OmniDesk • implementation component and trust boundaries

![OmniDesk • implementation component and trust boundaries](Diagrams/runtime-components-dark.svg)

*Current source topology; deployment infrastructure not established.* [Editable PlantUML source](Diagrams/runtime-components-dark.puml).

### OmniDesk • owner-scoped Telegram runtime sequence

[View OmniDesk • owner-scoped Telegram runtime sequence](Diagrams/telegram-runtime-sequence-dark.svg) · [Diagram context](02-%28LLD%29-Low-Level-Design.md)

*Source-backed per-user authorization/history/media boundary; provider sends excluded.* [Editable PlantUML source](Diagrams/telegram-runtime-sequence-dark.puml).
