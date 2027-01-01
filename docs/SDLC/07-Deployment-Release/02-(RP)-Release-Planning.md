# Release Planning

**Status:** v1.0.0-mvp.2 was a development pre-release. No production go/no-go decision recorded.

- Define scope from the [release record](Release-History/v1.0.0-mvp.2.md) and [backlog](../01-Project-Planning/Evidence/Project-Management/product-backlog.md); provider sending and paid model services are outside current MVP.
- Pin candidate SHA/tag, artifact versions and lockfiles. Review changes, dependency/security findings and compatibility with database and private Telegram runtime. Verify exact PR checks and the merged main revision.
- Prepare release notes, known limitations, owner, maintenance window, rollback triggers, recovery procedure and acceptance checklist. Distinguish plan vs actual evidence.
- Explicit no-go cases: credentials exposed, owner isolation failing, CI not green, migrations unreviewed, no tested restore or rollback, or provider callback/TLS failure.

A local/static demonstration may be published separately; no provider credentials, application database, live API or production software are published by that action.
