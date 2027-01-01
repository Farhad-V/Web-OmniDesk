# Monitoring and Reliability

> **Working baseline:** repository `9b61465e9b20` (`main`), verified January 1, 2027. Source catalogs and historic outcomes retain their original status. This document does not approve production deployment.

**Status:** proposed operational monitoring; no production service history established.

Monitor API health, latency and error rate, PostgreSQL capacity, queue/sync age, provider failure classes/rate limits, TDLib reader deadlines/locks and disk usage. Agree thresholds from measured baseline, alert ownership, severity and runbook before enabling production alerts. Avoid logging message bodies, phone numbers, OAuth tokens or verification codes. Use least-privilege monitoring credentials and sanitized metrics.

Record uptime and actual incidents only from an approved deployed environment. Validate alert routing, backup/restore and recovery in a safe environment, then retain dated test evidence. The [development release](../07-Deployment-Release/Release-History/v1.0.0-mvp.2.md) records timeout fixes, not production uptime.

## Proposed monitoring catalogue and signal boundaries

| Signal | Proposed measurement / trigger basis | Response |
| --- | --- | --- |
| API availability and latency | health endpoint plus synthetic owner-scoped check; record request error/latency distribution on approved target; health alone does not prove provider operation | distinguish app process/network from provider issue; inspect sanitized logs, candidate/version |
| PostgreSQL health/storage | successful connections, free storage, backup age, query latency and migration status | alert before measured capacity limit, investigate resource usage and approved retention |
| Gmail sync freshness/failures | last successful cursor/time, queue/lazy-page state, classified OAuth/rate/temporary failures (no token/body) | preserve snapshots/cursor, bounded retry, user reauthorize if appropriate |
| Telegram runtime | reader and session initialization deadlines, private lock/worker cleanup, partial discovery notice, disk/media size | inspect only owner runtime state; terminate/restart only scoped worker under authorized runbook |
| Auth/mail | failed password/OTP, expired/replay/attempt limit counts without email/code content; delivery failure rate | investigate configuration/provider outage; do not weaken security to restore access |
| Security/privacy | owner-denial patterns, auth anomalies, browser/secret redaction, dependency change alerts | prioritize suspected cross-user access/secret exposure with incident owner, no uncontrolled log collection |
| Recovery | age of last protected backup, restore drill result, RPO/RTO metrics and access review | alert if approved backup/restore target violated; secure backup/key and recovery test |

No monitoring platform, SLA, baseline threshold, production RPO/RTO or alert destination established. Set thresholds based on measured target and accepted objectives, not arbitrary numbers; define aggregation window, severity, owner, escalation channel and privacy-safe retention before enabling. Do not record user phone/email, provider token, OTP or message content in telemetry. Historical pre-release documented Telegram reader timeout/lock cleanup; that is source evidence, not current monitored uptime.

## Reliability acceptance and operations review

1. Approve representative traffic/fixture size and measure API/DB/provider outcomes, establish baseline and threshold rationale.
2. Rehearse authorized target-specific failure classification, bounded retry, worker recovery and sanitized alert delivery; verify no cross-user effect or cursor corruption.
3. Confirm encrypted backups and isolated restore including app key access policy, verify health/ownership and compare appropriate data integrity with synthetic fixture.
4. Record review timestamp, target, owner, threshold/event, actual observed result, action and retest. Tell owner only meaningful failures; use incident plan for security/data risk. Do not claim reliability from a healthy static Pages link.

## Dark-mode UML views

### OmniDesk • protected backup and restore drill

[View OmniDesk • protected backup and restore drill](../07-Deployment-Release/diagrams/protected-backup-recovery-dark.svg) · [Diagram context](../07-Deployment-Release/03-%28PR%29-Production-Release.md)

*Proposal only: backup policy, RPO/RTO and restore evidence unresolved.* [Editable PlantUML source](../07-Deployment-Release/diagrams/protected-backup-recovery-dark.puml).

### OmniDesk • monitoring and reliability signals

![OmniDesk • monitoring and reliability signals](diagrams/monitoring-boundaries-dark.svg)

*Proposed signals and escalation, not a deployed monitoring stack.* [Editable PlantUML source](diagrams/monitoring-boundaries-dark.puml).
