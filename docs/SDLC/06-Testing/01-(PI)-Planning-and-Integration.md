# Planning and Integration

> **Working baseline:** repository `9b61465e9b20` (`main`), verified January 1, 2027. Source catalogs and historic outcomes retain their original status. This document does not approve production deployment.

**Status:** Active test strategy; recorded pre-release evidence, not a new sign-off.

## Planning

Use the [STLC plan](Evidence/Deliverables/01-Planning/STLC-TEST-PLAN.md), [RTM](../02-Requirements-Engineering/Evidence/requirements-traceability-matrix.md) and accepted Sprint scope to select tests. Record candidate SHA, environment, fixtures, execution date, actual results and deviations. Keep disposable PostgreSQL state, stub provider calls and synthetic content separate from live accounts.

## Integration matrix

| Boundary | Verify | Existing evidence |
| --- | --- | --- |
| React / Laravel REST | login/verification, expiry, provider states, API errors | frontend and backend automated suites |
| Laravel / PostgreSQL | migrations, owner scoping, linked messages, duplicate/delete consistency | backend feature tests in CI |
| Gmail OAuth / sync | state validation, token exchange and refresh, pagination, provider failures | backend connector tests; historical developer workspace |
| Laravel / TDLib adapter | per-user connection, timeouts, locking and reader cleanup | backend + Python adapter tests; historical developer workspace |

## Gates

The shared [CI workflow](../../../.github/workflows/ci.yml) runs PostgreSQL migrations, Laravel formatting/tests, adapter tests, frontend tests/lint/build on PRs and main pushes. Review failures before merging. Treat the [prototype](../../prototype/README.md) as separately verified UI simulation, not integration evidence. Test credentials, Google OAuth and Telegram sessions are never committed.

## STLC scope, environments, responsibilities and gates

![Verification layers and distinct production acceptance](Diagrams/verification-layers.svg)

| STLC step | Work product / exit |
| --- | --- |
| Requirement analysis | Map active IDs and criteria, owner scope, provider policy, risk; record uncovered or withheld requirement |
| Test planning | Define environments, fixture data, dependencies, expected output, responsible role; scope real provider or load tests separately |
| Test design | Cases for normal/negative/boundary/error/race conditions; trace to source suite/acceptance |
| Test environment | Isolated PostgreSQL, fake provider calls, temporary TDLib runtime, frontend mocks; offline demo separate; no real user data |
| Execution | Run specific suite then full CI; store exact SHA, date, run/job IDs, expected/actual, failures and limitations |
| Defect/closure | Triage reproducible failure, fix in scoped PR, add regression, rerun PR and final main; release acceptance remains separate |

Project engineer/maintainer owns test preparation and reproducible PR CI; release owner signs off target-specific acceptance. This records roles, not a staffed independent QA sign-off. Entry: ready requirement and agreed acceptance, clean isolated environment, dependency locks, synthetic fixtures. Exit for code integration: all relevant checks green, no unexplained failures and review complete; production go/no-go requires M5 gates beyond CI.

## Exact baseline automated execution evidence

[GitHub Actions run 53062056435](https://github.com/Farhad-V/Web-OmniDesk/actions/runs/53062056435) for exact main baseline `9b61465e...` completed successfully on 2027-01-01. Job logs are recorded evidence, not tests re-run by editing this document.

| Job / check | Actual result | Evidence scope |
| --- | --- | --- |
| [Backend job 164309175805](https://github.com/Farhad-V/Web-OmniDesk/actions/runs/53062056435/job/164309175805) | PostgreSQL 16 start, PHP 8.4/pdo_pgsql, Composer install/migrations success, Pint 96 files, **121 tests / 510 assertions**, Python adapter **22 tests passed** | CI isolated/fake data; not actual production provider or load |
| [Frontend job 164309175975](https://github.com/Farhad-V/Web-OmniDesk/actions/runs/53062056435/job/164309175975) | Node 24, npm ci, **57 tests / 6 files**, ESLint and TypeScript/Vite production build successful | Automated component/API boundaries and compilation, not production deployment |
| Historical v1.0.0-mvp.2 (2026-10-12) | 120 backend / 507 assertions, 57 frontend, 22 adapter; live development Telegram 120 chats and Gmail loading observed | historical development evidence only |
| Static fixture #162 | offline Playwright 320/390/desktop, auth/register/provider simulations, filter/page/media/readonly, no external requests/page errors; served assets and live Pages verified | separate fictional demo only |

## Integration case matrix (existing automated cases, expected and actual boundaries)

| Case / source test suite | Fixture and activity | Expected assertion | Baseline result/evidence |
| --- | --- | --- | --- |
| INT-01 RegistrationTest | valid synthetic account, duplicate email, mismatched password, rate limit | valid 201; invalid blocked; no duplicate | CI suite passed |
| INT-02 AuthenticationTest | valid password; correct/incorrect/expired/replayed code; resend cooldown and account password changes | token only after correct password-login code, attempts/expiry enforced, user-scoped challenge | CI suite passed; real mail transport not validated |
| INT-03 ConversationApiTest | two users' conversations, search by subject/provider and unread/status/labels, foreign IDs | owner only, no cross-user list/show/messages; expected filters | CI suite passed |
| INT-04 GmailAuthorization/Callback/AccessTokenRefreshTest | fake OAuth state, account identity and expired token | expected callback guard, new token flow, safe failure | CI suite passed |
| INT-05 GmailFullSync/IncrementalSync/SyncRegressionTest | repeated records, history pages, cursor expiry, deletion, failed continuation | no duplicates, cursor only advances after success, previous snapshot retained, thread metadata updated | CI suite passed |
| INT-06 GmailIntegrationTest | connect status, revoke failure and local cleanup under two owners | own connection only, cleanup/revoke as applicable, warning reported | CI suite passed |
| INT-07 TelegramIntegration/AdapterEnvironmentTest | private runtime/lock, connected/expired/pending authorization steps, interrupted disconnect, silent worker | only current user session, bounded process, retry/cleanup limited to own runtime | CI suite passed |
| INT-08 TelegramMediaTest | authenticated owner and unauthorized/unsafe path | stream allowed file, reject path outside runtime | CI suite passed |
| INT-09 App/Workspace/GmailConnectionPanel tests | mocked login/connection, empty/error, filters/pager and old async response | correct state, stale response ignored, provider error not hidden | 57 frontend tests in CI suite; full browser integration separate |
| INT-10 Python adapter unittest | fixture runtime/init, partial discovery and media helpers | bounded/read-only handling and correct normalization | 22 tests passed |

Case labels INT-xx index existing suites; not fabricated new test files or separate executions. For granular checks inspect individual method names, logs and fixtures.

## Reproduction commands (isolated test environment)

```sh
# Configure a disposable PostgreSQL DB in backend/.env; no production target.
cd backend
composer install --no-interaction --prefer-dist
./vendor/bin/pint --test
php artisan migrate
php artisan test
cd ..
python -m unittest discover -s spikes/telegram-tdlib/tests -p "test_*.py"
cd frontend
npm ci
npm run test
npm run lint
npm run build
```

Do not run destructive migrations against actual data or use production secrets. For offline prototype separately `python docs/prototype/verify.py` with Playwright, Pillow and installed compatible Chromium. Exact CI setup is `.github/workflows/ci.yml`. On failure record SHA, case, expected/actual, environment, severity/privacy-safe trace and fix/verification PR; don't change test target to hide failure.

## Dark-mode UML views

### OmniDesk • Gmail synchronization and failure invariant

[View OmniDesk • Gmail synchronization and failure invariant](../04-System-Design/Diagrams/gmail-sync-sequence-dark.svg) · [Diagram context](../04-System-Design/02-%28LLD%29-Low-Level-Design.md)

*Source-backed cursor/snapshot/dedup behavior; no provider write path.* [Editable PlantUML source](../04-System-Design/Diagrams/gmail-sync-sequence-dark.puml).

### OmniDesk • STLC integration and release acceptance

![OmniDesk • STLC integration and release acceptance](Diagrams/stlc-evidence-gates-dark.svg)

*Exact CI evidence is separate from pending production acceptance.* [Editable PlantUML source](Diagrams/stlc-evidence-gates-dark.puml).
