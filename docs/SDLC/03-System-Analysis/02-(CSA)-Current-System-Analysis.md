# Current System Analysis (CSA)

> **Working baseline:** repository `9b61465e9b20` (`main`), verified January 1, 2027. Source catalogs and historic outcomes retain their original status. This document does not approve production deployment.

**Status:** implementation snapshot of existing V1 plus known gaps; requirements/design drafts retained as evidence.

Current outside context: Gmail and Telegram are independent providers. A user must authorize each account and owns the corresponding local application connection. OmniDesk reduces app switching but does not replace provider-native sending or full feature sets.

| Area | Current evidence |
| --- | --- |
| Identity | Laravel API register/login/code verification/logout and current user; React auth forms |
| Gmail | OAuth authorize/callback, status, synchronization and next page, disconnect |
| Telegram | phone/code/password, isolated session/runtime, sample history/media, disconnect |
| Workspace | conversation details, search/filter/pagination, loading/error/read-only UI |
| Limitations | operational telemetry/production environment unresolved; partial Telegram discovery, media availability, no sending |

Current source routes/components are the implementation boundary; prior domain/system models are analysis, not exact schema/API claims.

## System boundary, as-is and improvement gaps

![OmniDesk current system context](Diagrams/current-system-context-dark.svg)

*Current logical system boundary; provider services and mail delivery are outside the application. No provider sending is implemented.* [Editable PlantUML source](Diagrams/current-system-context-dark.puml).

[Earlier conceptual context model](Evidence/system-boundary-and-context-analysis.md) is historical planning evidence, not the current runtime: the old assistance and background-trigger concepts are not asserted as implemented.

| Area | As-is source and data behavior | Gap / impact |
| --- | --- | --- |
| Account lifecycle | register validated data returns token; sign-in password then OTP (10 min, max 5 attempts, 60s resend), logout deletes bearer token | Email ownership, recovery/change and recent-auth sensitive actions pending |
| Browser | React app + API client, session token JS-readable, 401 and logout reset | SEC-003 hardened browser session architecture pending |
| Gmail | OAuth read-only, encrypted access/refresh, persistent normalized messages/labels, cursor/page state, local cleanup/revoke | Production OAuth scopes/policy/rotation and privacy retention unverified |
| Telegram | per-user private TDLib runtime and encrypted phone/database key; chat/history retrieved read-only with partial discovery | Production runtime supervision/storage and backlog acceptance pending; not persisted universal sync |
| Unified workspace | provider tabs, current loaded telemetry, search/filter/detail and load more | full-text/custom tag/starred/settings not inferred from view; deferred |
| Operation | health API, CI, safe errors/timeout tests | No monitored production service, capacity, backup restore, operational on-call established |

[View OmniDesk • current core domain and provider boundary](Diagrams/current-domain-class-dark.svg) · [Diagram context](03-%28PDM%29-Process-and-Data-Models.md)

*Source-backed current migration/model relationships, not a future conceptual schema.* [Editable PlantUML source](Diagrams/current-domain-class-dark.puml).

## Current-to-target decisions

Preserve owner boundary when moving between providers; distinguish failed request, partial result and legitimately empty data. User should not authorize provider credentials through untrusted browser surfaces. New privacy/product features require traceable scope. Use source route/controller and migrations to verify actual interfaces, not an earlier conceptual design. Source observations reflect local/test candidate, not present live running production.

## Source evidence and traceability

- [System boundary](Evidence/system-boundary-and-context-analysis.md)
- [API routes](../../../backend/routes/api.php)
- [Frontend application](../../../frontend/src/App.tsx)
- [Workspace](../../../frontend/src/components/Workspace.tsx)
- [Release](../07-Deployment-Release/Release-History/v1.0.0-mvp.2.md)
