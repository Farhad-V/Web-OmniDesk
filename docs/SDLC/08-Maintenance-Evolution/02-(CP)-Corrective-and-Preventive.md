# Corrective and Preventive

**Status:** maintenance approach; development corrective actions are documented, production schedule pending.

- Reproduce reported defects with synthetic cases; distinguish provider policy/rate limits, application errors and environment failures. Prioritize security, data loss and owner isolation.
- Trace root cause to relevant module and add regression coverage. Review scoped PRs, CI and exact-main checks before release.
- Review dependency alerts, upstream PHP/Node/PostgreSQL/TDLib support and security advisories. Evaluate upgrades against compatibility and regression tests; preserve previous artifacts and deploy only after approval.
- Prevent recurrence with timeouts, bounded retries and recovery drills. For example, the [pre-release record](../07-Deployment-Release/Release-History/v1.0.0-mvp.2.md) documents silent-reader timeout and lock-cleanup fixes.

Track backlog and release notes; do not label planned patching, rotation or backup checks as complete until evidence exists.
