# Monitoring and Reliability

**Status:** proposed operational monitoring; no production service history established.

Monitor API health, latency and error rate, PostgreSQL capacity, queue/sync age, provider failure classes/rate limits, TDLib reader deadlines/locks and disk usage. Agree thresholds from measured baseline, alert ownership, severity and runbook before enabling production alerts. Avoid logging message bodies, phone numbers, OAuth tokens or verification codes. Use least-privilege monitoring credentials and sanitized metrics.

Record uptime and actual incidents only from an approved deployed environment. Validate alert routing, backup/restore and recovery in a safe environment, then retain dated test evidence. The [development release](../07-Deployment-Release/Release-History/v1.0.0-mvp.2.md) records timeout fixes, not production uptime.
