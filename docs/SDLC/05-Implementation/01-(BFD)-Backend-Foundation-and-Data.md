# Backend Foundation and Data (BFD)

**Status:** implemented local backend foundation; proposed production choices and remaining data/privacy obligations are separate.

- Laravel/PHP application manifest includes Sanctum, Google API client, PHPUnit tooling. CI uses PHP 8.4 with PostgreSQL service, Composer install, Pint, migrations and feature/unit tests.
- PostgreSQL migrations own durable user, provider connection, conversations/messages and authentication-related tables; conceptual extra entities are not claimed implemented from design alone.
- Environment template and local backend guide describe setup without real secrets. Keep encryption key and provider credentials private; per-user TDLib runtime outside public web root.
- REST routes and actual Eloquent models/migrations define implementation; historical Sprint evidence links engineering foundation progress.

Verify migration and ownership behaviors against current tests, not by reading the design alone.

## Source evidence and traceability

- [Composer manifest](../../../backend/composer.json)
- [Backend setup](../../../backend/README.md)
- [Environment example](../../../backend/.env.example)
- [Migrations](../../../backend/database/migrations/0001_01_01_000000_create_users_table.php)
- [CI workflow](../../../.github/workflows/ci.yml)
- [Implementation evidence](Evidence/implementation-overview.md)
