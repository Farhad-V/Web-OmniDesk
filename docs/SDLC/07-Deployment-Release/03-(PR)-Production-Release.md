# Production Release

> **Working baseline:** repository `9b61465e9b20` (`main`), verified January 1, 2027. Source catalogs and historic outcomes retain their original status. This document does not approve production deployment.

**Status:** procedure proposal; no production release executed.

1. Confirm approved deployment plan, backup/restore point and rollback instructions before touching a live environment.
2. Verify artifact identities, dependency locks and CI on the intended commit. Stage the backend and compiled frontend on the approved host; keep configuration private and retain existing app encryption key.
3. Run reviewed migrations with an approved database recovery strategy, restart only project-owned services/workers and verify health, database and private runtime isolation.
4. Check TLS, redirect/callback, test-user authentication and scoped provider synchronization under an authorized test account. Never expose real messages, keys or tokens in release evidence.
5. Observe logs without sensitive content, latency, failures, storage and queue/runtime health. Roll back to approved prior artifact and restore only through reviewed plan if acceptance fails.

The [historical v1.0.0-mvp.2 rollback notes](Release-History/v1.0.0-mvp.2.md) applied to a no-schema-change development candidate only; do not generalize them to future migrations. Log actual commands, timestamp, SHA and outcome after each real release.

## Proposed controlled production runbook (not executed)

![Proposed release and rollback gates](diagrams/upgrade-activity.svg)

| Step | Check / action (only after approval) | Verify or stop condition |
| --- | --- | --- |
| 0 Target confirmation | identify approved host/domain, candidate SHA, web/API paths, private database/runtime, role and maintenance window | compare plan; stop if scope/credentials unclear |
| 1 Baseline | record prior artifact hash/version, migration status via `php artisan migrate:status`, health/status and sanitized metrics | prior recoverable baseline and incident contact available |
| 2 Backup / recovery | encrypted backup compatible with app key/config and data lifecycle; rehearse restore in isolated environment | restore verified, no unauthorized backup transfer; stop if inaccessible |
| 3 Build / stage | lockfile installs/build with reviewed PHP/Node, compile exact React artifact; protect `.env`, app key and TDLib directories | verify candidate hashes, frontend base + API origin, TLS, ownership |
| 4 Migration | review SQL/impact, run `php artisan migrate --force` **only approved target after backup validation**, never `migrate:fresh` | inspect migration status and data compatibility; stop on error |
| 5 Activate | use approved web server/process supervisor, restart only project's owned API/workers after staging | health and process state; no generic kill commands or new real provider activity without approval |
| 6 Smoke | `GET /api/health`, auth/mail test, fixture owner checks, sandbox provider connect/history/disconnect, both themes, no leaked secrets | expected state, error logs sanitized; stop/recover on failed required gate |
| 7 Observe and handover | compare approved error/latency/storage/worker baselines, record actual version/date and acceptance | document owner and evidence, no speculative production success |

Actual host, service manager, paths, database and deployment mechanism are unknown; this runbook intentionally cannot be executed verbatim on an unknown production machine. No change has been performed. Commands are examples of planned gates, not permission to deploy.

## Backup and rollback decision

![Proposed backup and recovery plan](diagrams/backup-recovery-activity.svg)

Rollback trigger: failed migration/health/auth, cross-user exposure, provider outage attributable to candidate, sustained resource/latency breach relative to approved thresholds or unrecoverable inconsistency. Stop promotion and preserve sanitized evidence; owner approves rollback/recovery. Prefer previous compatible artifact/config. If schema backward incompatible or data mutated, execute reviewed migration/restore plan only after validating correct target, recovery point, encryption key and impact; don't assume `migrate:rollback` safe for production. Restore in isolated drill and recheck ownership/auth/session, provider scope, data integrity and metadata before activation. Never regenerate app key over existing encrypted tokens. Historical v1.0.0-mvp.2 rollback had no schema changes; not generalizable.

## Actual release record template

Candidate/previous SHA, approved environment, time/owner, change/migration review, backup/restore ID **not credentials**, commands/exit statuses, smoke case actual vs expected, observations, decision/rollback and follow-up. Populate after authorized execution, not invented approval. Current application is not deployed; static Pages history is distinct.

## Dark-mode UML views

### OmniDesk • controlled production release and rollback

[View OmniDesk • controlled production release and rollback](diagrams/release-rollback-gates-dark.svg) · [Diagram context](02-%28RP%29-Release-Planning.md)

*Planned procedure only; no production actions performed.* [Editable PlantUML source](diagrams/release-rollback-gates-dark.puml).

### OmniDesk • protected backup and restore drill

![OmniDesk • protected backup and restore drill](diagrams/protected-backup-recovery-dark.svg)

*Proposal only: backup policy, RPO/RTO and restore evidence unresolved.* [Editable PlantUML source](diagrams/protected-backup-recovery-dark.puml).
