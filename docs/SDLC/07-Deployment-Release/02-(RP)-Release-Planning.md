# Release Planning

> **Working baseline:** repository `9b61465e9b20` (`main`), verified January 1, 2027. Source catalogs and historic outcomes retain their original status. This document does not approve production deployment.

**Status:** v1.0.0-mvp.2 was a development pre-release. No production go/no-go decision recorded.

- Define scope from the [release record](Release-History/v1.0.0-mvp.2.md) and [backlog](../01-Project-Planning/Evidence/Project-Management/product-backlog.md); provider sending and paid model services are outside current MVP.
- Pin candidate SHA/tag, artifact versions and lockfiles. Review changes, dependency/security findings and compatibility with database and private Telegram runtime. Verify exact PR checks and the merged main revision.
- Prepare release notes, known limitations, owner, maintenance window, rollback triggers, recovery procedure and acceptance checklist. Distinguish plan vs actual evidence.
- Explicit no-go cases: credentials exposed, owner isolation failing, CI not green, migrations unreviewed, no tested restore or rollback, or provider callback/TLS failure.

A local/static demonstration may be published separately; no provider credentials, application database, live API or production software are published by that action.

## Release scope, artifacts and historical record

| Release / candidate | Date / state | Evidence |
| --- | --- | --- |
| v1.0.0-mvp.1 | 2026-10-02 development pre-release | existing Gmail/read-only Telegram baseline record |
| v1.0.0-mvp.2 | 2026-10-12 development pre-release | redesigned UI, deadlines/reader lock recovery; 120/507 backend, 57 frontend, 22 adapter; historical dev Telegram 120 chats |
| Current repository baseline | 2027-01-01, main `9b61465e...` | exact green run [53062056435](https://github.com/Farhad-V/Web-OmniDesk/actions/runs/53062056435); 121/510 backend, 57 frontend, 22 adapter |
| Static GitHub Pages | independent fictional demo | previously verified #162 and Pages workflow; not application release |
| Proposed production candidate | no approved target/SHA/date | M5 and required gate evidence pending |

Pin actual release candidate SHA/tag, package lockfiles and built artifact hashes; record dependency changes, migrations, scope/exclusions, known limitations, approval and target. Do not create a release/version from documentation alone. Actual production release should include privacy impact, environment/config version and rollback strategy (migration-specific).

## Proposed release acceptance gates and go/no-go

| Gate | Evidence to collect | Current disposition |
| --- | --- | --- |
| Scope and RTM | requirements, backlog, deferred items, tested feature set | active catalogs/trace; advanced views/sending excluded |
| Code quality | exact PR and final main CI, dependency/security review | baseline CI green; dedicated SEC-017 process pending |
| System/UX | named test cases, authorized testing for provider/account journeys, narrow viewport and error states | automated and historical evidence, full target acceptance pending |
| Security/privacy | owner isolation, actual mail, provider scopes, target TLS/headers, storage and data lifecycle | partial/current tests; unresolved SEC-003/005/006/007/008/009/010/011/012/013/014/015/016/017/018/021 as applicable |
| Load/recovery | agreed representative metrics, encrypted backup, restore drill and reviewed rollback | pending target approval and evidence |
| Operations/handover | named role/contact, escalation, monitoring and incident routing | not established |

No release if a required security/privacy gate unresolved, CI fails or SHA moved, test reveals data loss/cross-user access, backup not recoverable, migration/rollback unreviewed, provider consent/callback/TLS wrong or operations owner missing. Exceptions require explicit owner risk decision and are not assumed here.

## Release candidate checklist and communication

1. Freeze exact candidate and summarize PR diff against prior accepted artifact; preserve release notes and prior binary/data compatibility.
2. Run target-independent tests; perform staging/provider/mail/security acceptance in approved isolated environment. Collect sanitized evidence and update RTM statuses with no false closure.
3. Review migration forward/back compatibility and rollback trigger; capture backup and restore plan, maintenance window, responsible owner and alert path.
4. Owner go/no-go records date, decision and evidence, not implicit sign-off. Prepare review notes including known limitations, excluded sending/custom organization and operational risk. Publish only approved artifact, do not mislabel Pages or CI as production.

## Dark-mode UML views

### OmniDesk • proposed production deployment

[View OmniDesk • proposed production deployment](diagrams/proposed-deployment-uml-dark.svg) · [Diagram context](01-%28PP%29-Production-Preparation.md)

*Proposed only; host, service manager, data protection and acceptance require approval.* [Editable PlantUML source](diagrams/proposed-deployment-uml-dark.puml).

### OmniDesk • controlled production release and rollback

![OmniDesk • controlled production release and rollback](diagrams/release-rollback-gates-dark.svg)

*Planned procedure only; no production actions performed.* [Editable PlantUML source](diagrams/release-rollback-gates-dark.puml).
