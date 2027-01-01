# Performance and Security

**Status:** Existing targeted tests and design controls; formal load/security acceptance is pending M5.

| Area | Verification objective |
| --- | --- |
| Synchronization and pagination | bound page and provider requests, no duplicate records, recoverable timeout |
| Telegram runtime | enforce per-user locks, deadline on silent readers, cleanup on failure |
| Authorization | test cross-user resource IDs and provider sessions; reject unauthorized access |
| Credential protection | verify no token/session/phone secrets in browser responses, logs, repo or screenshots |
| Transport and privacy | check production TLS, security headers, remote content, retained data and backup protection |
| Load | measure latency, throughput, memory, queue lag, PostgreSQL usage at agreed concurrency |

The [test overview](Evidence/testing-overview.md) identifies current coverage and explicitly planned security tests; [threat model](../03-System-Analysis/Evidence/security-threat-model-and-risk-register.md) and [security requirements](../02-Requirements-Engineering/Evidence/security-and-privacy-requirements.md) remain authoritative. Record performance baseline, threshold and measurement method on a representative isolated target; do not infer capacity or security from CI success.
