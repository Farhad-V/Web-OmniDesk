# Production Preparation

> **Working baseline:** repository `9b61465e9b20` (`main`), verified January 1, 2027. Source catalogs and historic outcomes retain their original status. This document does not approve production deployment.

**Status:** Development setup documented and CI active. Production target and M5 approval unresolved.

## Prepare a reproducible candidate

- Pin the release SHA and review [backend setup](../../../backend/README.md), [frontend package scripts](../../../frontend/package.json) and [deployment architecture](../04-System-Design/Evidence/deployment-architecture.md).
- Install supported PHP + Composer + PostgreSQL (`pdo_pgsql`), Node and npm using the versions documented by the project/CI (PHP 8.4 and Node 24 in CI). Configure a private TDLib runtime and Python adapter as described in the backend guide.
- Install backend dependencies and frontend lockfile with `composer install` and `npm ci`; copy `.env.example` in a disposable development environment, generate its app key once, configure test database and migrate. Build frontend assets with `npm run build`. Development start/proxy specifics are in the [runbook](Evidence/Deliverables/02-Operations/DEPLOYMENT-RUNBOOK.md), not a production recipe.
- For a real deployment, approve hosting topology, supported versions, TLS/domain, worker/runtime separation, least privilege and filesystem permissions. Define backup retention and encrypted secret/key access; never copy live credentials into fixtures.

## Readiness checklist (not yet executed in production)

Confirm database migration review, capacity measurement, encrypted backups and restore exercise, monitoring, provider callback URLs and private runtime boundaries. Capture baseline and sign-off for each target; stop if data, credential or restore questions are unresolved.

## Environment inventory and preparation checklist

![Proposed production topology, not a deployed system](diagrams/deployment-architecture.svg)

| Component | Development/CI known | Production preparation requirement |
| --- | --- | --- |
| Backend | PHP ^8.3 manifest, CI 8.4/pdo_pgsql, Laravel ^13.17, Composer lock | choose supported PHP/runtime host, restart only project-owned services |
| Frontend | React/TypeScript Vite, Node 24 CI, `npm ci` and `npm run build` | compile pinned artifact, choose supported web server, exact API origin/TLS |
| Database | PostgreSQL 16 CI temporary service, actual migrations | private DB, role least privilege; retention, backup/restore and migration plan approval |
| Providers/mail | Google OAuth read-only scopes, callback; Telegram Python/TDLib, private runtime; real OTP mail delivery required | provider policy/app IDs, callback exact domain, private dirs and supervisor, mail delivery test |
| Secrets | `.env.example` names and source encrypted fields | managed secret storage, app key lifecycle, provider credential rotation; never commit live values |
| Operations | current API health and CI; timeout handling in app | define monitoring, alert owners, SLO/RTO/RPO and recovery, test fail-safe behavior |

### Local development (not production commands)

New disposable test checkout only: install dependencies, create local `.env`, generate test app key once, configure local DB and migrate, run tests. Use documented backend command `php artisan serve --host=127.0.0.1 --port=18001` and frontend `VITE_API_PROXY_TARGET=http://127.0.0.1:18001 npm run dev` with frontend port 5173. Run `php artisan migrate:status` to inspect. Do not replace `.env` or encryption keys on existing data.

```sh
cd backend
composer install --no-interaction --prefer-dist
# Only in an isolated new environment with no .env:
cp .env.example .env
php artisan key:generate
# Set DB_CONNECTION=pgsql and local DB_* to the prepared disposable database.
php artisan migrate
php artisan test
cd ../frontend
npm ci
npm run test
npm run lint
npm run build
```

`php artisan serve` is local developer path, not proposed production process manager. Optional seeded fixtures are development-only. Telegram must have supported Python/TDLib and a private writable per-connection runtime; the development validation happened historically, not from these docs.

## Configuration and secret inventory (names only)

| Variable family | Purpose and safe handling |
| --- | --- |
| APP_ENV / APP_DEBUG / APP_URL / FRONTEND_URL | select approved target and public origin; debug off in production |
| APP_KEY | encryption key for stored provider fields; secure lifecycle, backup and recoverability; never regen on existing data |
| DB_CONNECTION / DB_HOST / DB_PORT / DB_DATABASE / DB_USERNAME / DB_PASSWORD | private DB, least-privilege app role, secret store credentials |
| GOOGLE_CLIENT_ID / GOOGLE_CLIENT_SECRET / GOOGLE_REDIRECT_URI / GOOGLE_SCOPES | server OAuth, exact callback, minimal read scope; review Google approval |
| TELEGRAM_API_ID / TELEGRAM_API_HASH / TELEGRAM_PYTHON_BINARY / TELEGRAM_TDLIB_RUNTIME | application credentials/private runtime outside web public root; isolate users, restrictive ownership |
| MAIL_MAILER / MAIL_HOST / MAIL_PORT / MAIL_USERNAME / MAIL_PASSWORD / MAIL_FROM_ADDRESS | real authorized mail transport for OTP, no logging transport in real sign-in; test delivery on approved sandbox |
| CAPTCHA_ENABLED / CAPTCHA_DRIVER / RECAPTCHA_SITE_KEY / RECAPTCHA_SECRET_KEY; SANCTUM_TOKEN_EXPIRATION | enforce production checks and review token/session risk; local dev switch not production bypass |
| CACHE_STORE / QUEUE_CONNECTION / SESSION_DRIVER / LOG_CHANNEL | choose supported actual stores, redact private content; Redis optional if justified |

## Production readiness and security gate (pending)

Record candidate SHA, topology/region/hostname, roles, DB user/storage policy, key location (not contents), provider registrations/scopes, secret access, build/migration, restore/rollback and monitoring responsibilities. Rehearse on isolated staging with synthetic data; verify current route health plus authorized test accounts, owner isolation, TLS/headers, performance, recovery and privacy lifecycle. Do not proceed if required SEC controls, production target, backup restore, migration impact or go-live owner lack evidence. No approval or deployment occurred through this artifact.

## Dark-mode UML views

### OmniDesk • local backend foundation and verification

[View OmniDesk • local backend foundation and verification](../05-Implementation/Diagrams/backend-implementation-flow-dark.svg) · [Diagram context](../05-Implementation/01-%28BFD%29-Backend-Foundation-and-Data.md)

*Developer environment only; no commands target production.* [Editable PlantUML source](../05-Implementation/Diagrams/backend-implementation-flow-dark.puml).

### OmniDesk • proposed production deployment

![OmniDesk • proposed production deployment](diagrams/proposed-deployment-uml-dark.svg)

*Proposed only; host, service manager, data protection and acceptance require approval.* [Editable PlantUML source](diagrams/proposed-deployment-uml-dark.puml).

### OmniDesk • protected backup and restore drill

[View OmniDesk • protected backup and restore drill](diagrams/protected-backup-recovery-dark.svg) · [Diagram context](03-%28PR%29-Production-Release.md)

*Proposal only: backup policy, RPO/RTO and restore evidence unresolved.* [Editable PlantUML source](diagrams/protected-backup-recovery-dark.puml).
