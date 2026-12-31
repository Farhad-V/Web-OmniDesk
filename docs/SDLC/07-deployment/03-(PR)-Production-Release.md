# Production Release

**Status:** procedure proposal; no production release executed.

1. Confirm approved deployment plan, backup/restore point and rollback instructions before touching a live environment.
2. Verify artifact identities, dependency locks and CI on the intended commit. Stage the backend and compiled frontend on the approved host; keep configuration private and retain existing app encryption key.
3. Run reviewed migrations with an approved database recovery strategy, restart only project-owned services/workers and verify health, database and private runtime isolation.
4. Check TLS, redirect/callback, test-user authentication and scoped provider synchronization under an authorized test account. Never expose real messages, keys or tokens in release evidence.
5. Observe logs without sensitive content, latency, failures, storage and queue/runtime health. Roll back to approved prior artifact and restore only through reviewed plan if acceptance fails.

The [historical v1.0.0-mvp.2 rollback notes](../../Releases/v1/v1.0.0-mvp.2.md) applied to a no-schema-change development candidate only; do not generalize them to future migrations. Log actual commands, timestamp, SHA and outcome after each real release.
