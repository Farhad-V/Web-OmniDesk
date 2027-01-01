# Backend Foundation and Data (BFD)

> **Working baseline:** repository `9b61465e9b20` (`main`), verified January 1, 2027. Source catalogs and historic outcomes retain their original status. This document does not approve production deployment.

**Status:** implemented local backend foundation; proposed production choices and remaining data/privacy obligations are separate.

- Laravel/PHP application manifest includes Sanctum, Google API client, PHPUnit tooling. CI uses PHP 8.4 with PostgreSQL service, Composer install, Pint, migrations and feature/unit tests.
- PostgreSQL migrations own durable user, provider connection, conversations/messages and authentication-related tables; conceptual extra entities are not claimed implemented from design alone.
- Environment template and local backend guide describe setup without real secrets. Keep encryption key and provider credentials private; per-user TDLib runtime outside public web root.
- REST routes and actual Eloquent models/migrations define implementation; historical Sprint evidence links engineering foundation progress.

Verify migration and ownership behaviors against current tests, not by reading the design alone.

## Runtime/dependency inventory

| Area | Actual manifest/configuration | Verification boundary |
| --- | --- | --- |
| PHP | `composer.json` PHP ^8.3, Laravel ^13.17, Google API client 2.19.4, Sanctum ^4 | lockfile install and current CI PHP 8.4 with pdo_pgsql |
| PostgreSQL | CI PostgreSQL 16, app `DB_CONNECTION=pgsql` | migrations and backend feature tests; real production database unselected |
| Framework stores | database-backed cache/jobs/session default in environment template where configured; cache locks for OTP | migrations and fixture tests; Redis optional, no deployed Redis claim |
| Python/TDLib | external Python adapter/runtime path and configured process timeout | Python unittest; development provider evidence, target installation pending |
| Auth/mail | Sanctum bearer, CAPTCHA config, mail delivery transport required for OTP | authentication and CAPTCHA tests; no live mail exercised by docs |

## Database migration inventory

| Migration family | Observable structure |
| --- | --- |
| `0001_*_create_users/cache/jobs_table.php` | identity and Laravel framework tables |
| `2026_09_10_161836_create_personal_access_tokens_table.php` | Sanctum token storage |
| `2026_09_12_112644_create_conversations_table.php` | owner FK, provider identity unique tuple, labels JSON, status/read/time indexes |
| `2026_09_12_112645_create_messages_table.php` | conversation FK cascade, ordered sent_at index and provider-message unique tuple |
| `2026_09_12_143344_create_provider_connections_table.php` | owner/provider/account unique, protected token-related fields |
| `2026_09_13_*` | history cursor, avatar URL, Gmail lazy-sync snapshot/page/completion state |
| `2026_09_19_182230_add_sync_state_to_provider_connections_table.php` | synchronization state |
| `2026_10_01_000000_add_telegram_auth_to_provider_connections_table.php` | Telegram authorization-related fields |

LLD/ERD intent is not substitute for actual migrations. Protect app encryption key, encrypted provider tokens, phone and Telegram database key; actual body/metadata storage is app-readable, production storage/backup controls pending.

## Reproducible local developer commands

Use an isolated checkout and disposable PostgreSQL database; do not overwrite existing `.env` or rotate keys on an existing data store. Configure DB connection to the separately prepared target and install supported PHP/Composer. Example Linux commands from repository root:

```sh
cd backend
composer install --no-interaction --prefer-dist
# Only in a new disposable checkout:
cp .env.example .env
php artisan key:generate
# Set DB_HOST/PORT/DATABASE/USERNAME/PASSWORD for your local disposable DB.
php artisan migrate
php artisan test
./vendor/bin/pint --test
php artisan serve --host=127.0.0.1 --port=18001
```

Windows equivalent in backend README uses `Copy-Item` and `vendor\bin\pint.bat --test`. `InboxFixtureSeeder` is optional development-only synthetic data; never seed production. Set `VITE_API_PROXY_TARGET=http://127.0.0.1:18001` for frontend development. Provider OAuth/mail/TDLib config secrets remain local; actual real-provider exercise requires authorized test accounts. Default log mail transport is rejected by login-code path, so don't assume usable email sign-in from successful migrations alone.

![Current source/verification seams](Diagrams/implementation-evidence-map.svg)

## Source evidence and traceability

- [Composer manifest](../../../backend/composer.json)
- [Backend setup](../../../backend/README.md)
- [Environment example](../../../backend/.env.example)
- [Migrations](../../../backend/database/migrations/0001_01_01_000000_create_users_table.php)
- [CI workflow](../../../.github/workflows/ci.yml)
- [Implementation evidence](Evidence/implementation-overview.md)

## Dark-mode UML views

### OmniDesk • implementation component and trust boundaries

[View OmniDesk • implementation component and trust boundaries](../04-System-Design/Diagrams/runtime-components-dark.svg) · [Diagram context](../04-System-Design/01-%28HLD%29-High-Level-Design.md)

*Current source topology; deployment infrastructure not established.* [Editable PlantUML source](../04-System-Design/Diagrams/runtime-components-dark.puml).

### OmniDesk • local backend foundation and verification

![OmniDesk • local backend foundation and verification](Diagrams/backend-implementation-flow-dark.svg)

*Developer environment only; no commands target production.* [Editable PlantUML source](Diagrams/backend-implementation-flow-dark.puml).
