# Planning and Integration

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
