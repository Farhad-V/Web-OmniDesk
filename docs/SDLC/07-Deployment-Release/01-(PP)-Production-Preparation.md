# Production Preparation

**Status:** Development setup documented and CI active. Production target and M5 approval unresolved.

## Prepare a reproducible candidate

- Pin the release SHA and review [backend setup](../../../backend/README.md), [frontend package scripts](../../../frontend/package.json) and [deployment architecture](../04-System-Design/Evidence/deployment-architecture.md).
- Install supported PHP + Composer + PostgreSQL (`pdo_pgsql`), Node and npm using the versions documented by the project/CI (PHP 8.4 and Node 24 in CI). Configure a private TDLib runtime and Python adapter as described in the backend guide.
- Install backend dependencies and frontend lockfile with `composer install` and `npm ci`; copy `.env.example` in a disposable development environment, generate its app key once, configure test database and migrate. Build frontend assets with `npm run build`. Development start/proxy specifics are in the [runbook](Evidence/Deliverables/02-Operations/DEPLOYMENT-RUNBOOK.md), not a production recipe.
- For a real deployment, approve hosting topology, supported versions, TLS/domain, worker/runtime separation, least privilege and filesystem permissions. Define backup retention and encrypted secret/key access; never copy live credentials into fixtures.

## Readiness checklist (not yet executed in production)

Confirm database migration review, capacity measurement, encrypted backups and restore exercise, monitoring, provider callback URLs and private runtime boundaries. Capture baseline and sign-off for each target; stop if data, credential or restore questions are unresolved.
