# Performance and Security

> **Working baseline:** repository `9b61465e9b20` (`main`), verified January 1, 2027. Source catalogs and historic outcomes retain their original status. This document does not approve production deployment.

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

## Performance test design (planned targets, no invented measurements)

| Requirement / concern | Test method | Acceptance and measurement |
| --- | --- | --- |
| NFR-007 workspace local view ≤3 seconds under normal conditions | synthetic approved MVP dataset; warm/cold loads; identify browser/API/DB spans separately | measure response/render distribution (p50/p95), record hardware, fixture size/cache/concurrency; target 3s subject to agreed normal conditions; currently unmeasured |
| NFR-008 search ≤3 seconds | owner-scoped search with no match/many match, filter combinations, pages, index review | measured time on agreed dataset, correctness and no other user IDs; target currently unverified |
| Gmail pagination / repeated sync | fake page/history responses and injected failure, compare row uniqueness/cursor before/after | existing regression tests passed; load duration/throughput and provider quotas require target testing |
| Telegram discovery/reader | isolated runtime, partial/slow provider, silent reader and lock | historical release documented initialization 30s and discovery 25s budgets; process timeout cleanup tests pass. Measure actual target memory/concurrency; no production SLA |
| Media | fixture image/video/voice and max supported size/unsupported case | 100 MB preview limit documented; deny foreign/path outside runtime; monitor memory/stream performance with synthetic input |

Set sampling duration, cardinality/concurrency, dataset distribution and limits before execution. Use temporary DB and synthetic data; do not load-test external provider services without explicit permission. Report result distribution, resource usage, failures and reproducibility. No throughput/latency/uptime result has been recorded here.

## Security risk and control coverage

| Risk | Scenario | Existing Controls | Residual Concern | Priority | Control Backlog |
|---|---|---|---|---|---|
| RISK-001 | XSS steals browser-readable auth token | finite token lifetime; constrained rendering | token remains JavaScript-readable | P1 | SEC-003, SEC-010 |
| RISK-002 | password compromise gives account access | hashing; CAPTCHA; throttling | no second factor | P1 | SEC-004 |
| RISK-003 | recovery path enables takeover | no unsafe custom recovery observed | lifecycle incomplete | P1 | SEC-005 |
| RISK-004 | valid stolen session performs high-impact action | authentication/ownership checks | no recent-authentication gate | P1 | SEC-006 |
| RISK-005 | cross-user object access | scoped queries; ownership tests | future resources may regress | P1 | SEC-007 |
| RISK-006 | DB compromise exposes provider access | encrypted Gmail tokens | key lifecycle/rotation incomplete | P1 | SEC-008 |
| RISK-007 | over-broad provider permission enlarges blast radius | Gmail readonly scope | formal provider-scope mapping incomplete | P1 | SEC-009 |
| RISK-008 | malicious message content executes | rendering safeguards exist | systematic validation required | P1 | SEC-010 |
| RISK-009 | remote message content tracks user | active content constrained | remote-resource policy incomplete | P1 | SEC-011 |
| RISK-011 | logs expose private/secrets | requirements prohibit it | centralized redaction/audit verification absent | P1 | SEC-013 |
| RISK-012 | weak production browser/transport config | HTTPS required by design | concrete headers/TLS/CORS baseline incomplete | P1 | SEC-014 |
| RISK-013 | DB/Redis/storage or privileged infrastructure access exposes sensitive application data | restricted access required by design | production hardening and the persisted-message protection model remain incomplete; privileged infrastructure access may reach application-readable data | P1 | SEC-015 |
| RISK-014 | backups become weakest copy | backup need documented | encryption/access/retention/restore incomplete | P1 | SEC-016 |
| RISK-015 | vulnerable dependency/secret reaches main | CI tests/lint/build | dedicated security gates absent | P1 | SEC-017 |
| RISK-016 | privacy lifecycle inconsistent | minimization/privacy requirements exist | lifecycle implementation incomplete | P1 | SEC-018 |
| RISK-017 | Telegram session theft compromises account | PB-023 security constraints | production session boundary not implemented | P1 | SEC-019 |
| RISK-019 | compromise is not detected/contained | safe failures/CI exist | monitoring/incident process incomplete | P2 | SEC-021 |

The above table is original historical threat register. RISK-002 no-second-factor assessment predates completed password-login OTP (SEC-004); registration still creates token and account ownership/recovery pending SEC-005. RISK-017 production TDLib boundary remains distinct from historically completed dev SEC-019 validation. Do not treat other rows as remediated solely by this documentation.

| Test category | Existing checks | Remaining required work |
| --- | --- | --- |
| Authentication / abuse | AuthenticationTest and RegistrationTest cover wrong/expired/replayed code, ownership and rate limit; CaptchaConfigurationTest ensures production enforced | SEC-003/005/006/012 full lifecycle and abuse policies, real mail target |
| Authorization | ConversationApiTest, GmailIntegrationTest, TelegramIntegrationTest/MediaTest owner isolation and unauthorized calls | SEC-007 exhaustive resource and cross-user regression, new route guard |
| Credential/privacy | encrypted hidden provider casts, OAuth state/identity, server-only Telegram app creds, media path rejection | SEC-008/009/015/016/018 key lifecycle, scope, retention, storage/restore policy |
| Rendering/errors | Workspace sanitized link/sandbox tests, provider safe error classification, media auth and object URL cleanup | SEC-010/011 systematic unsafe/remote content and SEC-013 redaction verification |
| Platform/operations | CI tests/Pint/ESLint/build, private runtime and reader timeout | SEC-014 TLS/headers/CORS, SEC-017 security/SBOM/secret gates as approved, SEC-021 monitoring/incident process |

## Proposed security acceptance checklist

- Use two synthetic owners and attempt object IDs, provider status/sync/delete/media across boundary; assert no foreign data or runtime effects. Verify access denial and scoped side effects, not only HTTP status.
- Inspect expired and revoked token, malformed/cross-user OTP, replay and resend, sensitive action path, provider callback state mismatch and permission scope. Do not disclose actual token or challenge in logs.
- Exercise untrusted HTML/URL and attachment metadata with safe fixtures; verify scripts/forms not runnable and remote-content policy, no path traversal; review target TLS, security headers and request origin.
- Review encryption and data retention, recover a synthetic backup in isolated environment, restore app key securely and verify owner boundary. Review secrets/dependencies and logs before release, record evidence or block.

No destructive or external-provider attacks are run by this revision. Exact CI run is linked in test planning; full penetration/security certification is not asserted.

## Dark-mode UML views

### OmniDesk • negative owner isolation test design

![OmniDesk • negative owner isolation test design](Diagrams/authorization-negative-sequence-dark.svg)

*Existing ConversationApiTest and media/provider cases plus broader proposed matrix.* [Editable PlantUML source](Diagrams/authorization-negative-sequence-dark.puml).
