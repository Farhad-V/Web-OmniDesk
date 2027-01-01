# Corrective and Preventive

> **Working baseline:** repository `9b61465e9b20` (`main`), verified January 1, 2027. Source catalogs and historic outcomes retain their original status. This document does not approve production deployment.

**Status:** maintenance approach; development corrective actions are documented, production schedule pending.

- Reproduce reported defects with synthetic cases; distinguish provider policy/rate limits, application errors and environment failures. Prioritize security, data loss and owner isolation.
- Trace root cause to relevant module and add regression coverage. Review scoped PRs, CI and exact-main checks before release.
- Review dependency alerts, upstream PHP/Node/PostgreSQL/TDLib support and security advisories. Evaluate upgrades against compatibility and regression tests; preserve previous artifacts and deploy only after approval.
- Prevent recurrence with timeouts, bounded retries and recovery drills. For example, the [pre-release record](../07-Deployment-Release/Release-History/v1.0.0-mvp.2.md) documents silent-reader timeout and lock-cleanup fixes.

Track backlog and release notes; do not label planned patching, rotation or backup checks as complete until evidence exists.

## Corrective maintenance and defect lifecycle

| Step | Work product / decision |
| --- | --- |
| Intake | sanitized symptom, candidate/build, environment, reproducible steps and impact; avoid credentials/messages |
| Triage | classify provider outage/temporary policy, auth/state, data integrity, interface or environment; escalate privacy/security first |
| Reproduce | isolated fixture and expected/actual, identify minimal cause; preserve previous data and user's existing session |
| Repair | scoped branch, smallest justified fix and regression test; update RTM/backlog if scope changes |
| Verify | focused test then exact PR/final main CI, target smoke/release review if applicable |
| Close | record source commit/run, actual effect, remaining limitation and preventive action; do not assert root cause without evidence |

## Preventive maintenance plan (check frequency to be approved)

| Area | Work to review | Gate before change |
| --- | --- | --- |
| PHP/Composer, Node/npm, PostgreSQL, Python/TDLib versions | lockfile change, upstream support/security advisories and provider compatibility | review affected APIs/migrations, test isolated install/build and rollback |
| OAuth/Telegram policies, scopes, callback/runtime | upstream policy/permission change, credentials and key/access lifecycle | explicit provider permission review and test account validation; no automatic request of extra scopes |
| Database and backups | growth, query/index observations, retention schedule and recoverability | approved target, sanitized backup/restore drill and migration compatibility |
| Auth/render logs | token exposure risk, OTP lifecycle, session invalidation, unsafe/remote content and error redaction | SEC-003/005/006/010/011/012/013 review and expected negative cases |
| Documentation/CI | stale requirements/status, source path changes, dependency checks and broken tests | preserve historical evidence, update exact SHA/run and realistic status |

Frequency and operator are not established until real deployment owner approves monitoring/maintenance plan. Prior v1.0.0-mvp.2 fixes to authentication deadlines and silent Telegram readers/locks are recorded historical corrective work; no production defects or maintenance events are claimed. For preventive changes, open a prioritized backlog item rather than silently updating live provider credentials/config. Ensure restore/rollback plan and no unauthorized destructive or real-account action.

## Dark-mode UML views

### OmniDesk • incident classification and recovery

[View OmniDesk • incident classification and recovery](diagrams/incident-response-workflow-dark.svg) · [Diagram context](03-%28SI%29-Support-and-Incidents.md)

*Proposed process; illustrative scenarios are not real production incidents.* [Editable PlantUML source](diagrams/incident-response-workflow-dark.puml).

### OmniDesk • controlled change and improvement states

[View OmniDesk • controlled change and improvement states](diagrams/adaptive-improvement-lifecycle-dark.svg) · [Diagram context](04-%28AI%29-Adaptive-and-Improvements.md)

*Proposed improvement governance; original PB/SEC status remains authoritative.* [Editable PlantUML source](diagrams/adaptive-improvement-lifecycle-dark.puml).
