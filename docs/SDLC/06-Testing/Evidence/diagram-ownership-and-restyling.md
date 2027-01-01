# Diagram ownership and visual consistency audit

**Baseline:** 29c501f21f9948b2bf8c392f84303ff03f808bc1 (main, January 1, 2027). This is a presentation and documentation revision, not a new product or production acceptance.

> The inventory below records the restyling baseline. The subsequent contextual-layout review adds four distinct current/proposed System Analysis models and one migration-backed physical ERD, each embedded exactly once; all 34 numbered deliverables now place related diagrams and references beside the relevant explanatory section. No historical evidence was moved or removed. See the [current analysis catalogue](../../../diagram-guide.md#current-system-analysis-visual-additions).

## Inline image policy

Each rendered model is embedded in one specialized numbered deliverable or its original historical evidence document. Other contexts link to both the SVG and its owner. Historical conceptual models are retained separately from the latest source-backed views. Two overlapping earlier formal architecture models are link-only; they remain available with their editable source. Prototype screenshots and assets are unchanged.

| Measurement | Before | After |
|---|---:|---:|
| Distinct inline SVG assets across root README and docs | 62 | 60 |
| Total inline SVG occurrences | 116 | 60 |
| Inline SVGs with multiple occurrences | 38 | 0 |
| PlantUML sources (no models removed) | 54 | 54 |
| Pre-existing PlantUML sources refreshed and rendered | — | 31 |
| New dark UML models from expansion (unchanged) | 23 | 23 |

## Inline ownership inventory

| SVG | Inline owner |
|---|---|
| [charter-stakeholder-scope-dark](../../01-Project-Planning/Diagrams/charter-stakeholder-scope-dark.svg) | [01-(PC)-Project-Charter](../../01-Project-Planning/01-%28PC%29-Project-Charter.md) |
| [milestone-gates-dark](../../01-Project-Planning/Diagrams/milestone-gates-dark.svg) | [03-(SBP)-Schedule-and-Budget-Plan](../../01-Project-Planning/03-%28SBP%29-Schedule-and-Budget-Plan.md) |
| [milestone-sprint-release-relationship](../../01-Project-Planning/Diagrams/milestone-sprint-release-relationship.svg) | [milestone-sprint-release-relationship](../../01-Project-Planning/Evidence/Project-Management/milestone-sprint-release-relationship.md) |
| [milestone-timeline](../../01-Project-Planning/Diagrams/milestone-timeline.svg) | [milestone-timeline](../../01-Project-Planning/Evidence/Project-Management/milestone-timeline.md) |
| [project-context-diagram](../../01-Project-Planning/Diagrams/project-context-diagram.svg) | [project-context-diagram](../../01-Project-Planning/Evidence/Project-Definition/project-context-diagram.md) |
| [scope-boundary-diagram](../../01-Project-Planning/Diagrams/scope-boundary-diagram.svg) | [scope-boundary-diagram](../../01-Project-Planning/Evidence/Project-Definition/scope-boundary-diagram.md) |
| [sprint-workflow](../../01-Project-Planning/Diagrams/sprint-workflow.svg) | [sprint-workflow](../../01-Project-Planning/Evidence/Project-Management/sprint-workflow.md) |
| [stakeholder-ecosystem-diagram](../../01-Project-Planning/Diagrams/stakeholder-ecosystem-diagram.svg) | [stakeholder-ecosystem-diagram](../../01-Project-Planning/Evidence/Project-Definition/stakeholder-ecosystem-diagram.md) |
| [backlog-refinement](../../02-Requirements-Engineering/Diagrams/backlog-refinement.svg) | [backlog-refinement](../../01-Project-Planning/Evidence/Project-Management/backlog-refinement.md) |
| [main-user-workflow-diagram](../../02-Requirements-Engineering/Diagrams/main-user-workflow-diagram.svg) | [main-user-workflow-diagram](../../02-Requirements-Engineering/Evidence/main-user-workflow-diagram.md) |
| [requirements-lifecycle-diagram](../../02-Requirements-Engineering/Diagrams/requirements-lifecycle-diagram.svg) | [requirements-lifecycle-diagram](../../02-Requirements-Engineering/Evidence/requirements-lifecycle-diagram.md) |
| [requirements-use-cases-dark](../../02-Requirements-Engineering/Diagrams/requirements-use-cases-dark.svg) | [04-(SRS)-Software-Requirements-Specification](../../02-Requirements-Engineering/04-%28SRS%29-Software-Requirements-Specification.md) |
| [system-context-diagram](../../02-Requirements-Engineering/Diagrams/system-context-diagram.svg) | [system-context-diagram](../../02-Requirements-Engineering/Evidence/system-context-diagram.md) |
| [traceability-decision-flow-dark](../../02-Requirements-Engineering/Diagrams/traceability-decision-flow-dark.svg) | [05-(RTM)-Requirements-Traceability-Matrix](../../02-Requirements-Engineering/05-%28RTM%29-Requirements-Traceability-Matrix.md) |
| [traceability](../../02-Requirements-Engineering/Diagrams/traceability.svg) | [traceability](../../01-Project-Planning/Evidence/Project-Management/traceability.md) |
| [use-case-diagram](../../02-Requirements-Engineering/Diagrams/use-case-diagram.svg) | [use-case-diagram](../../02-Requirements-Engineering/Evidence/use-case-diagram.md) |
| [current-domain-class-dark](../../03-System-Analysis/Diagrams/current-domain-class-dark.svg) | [03-(PDM)-Process-and-Data-Models](../../03-System-Analysis/03-%28PDM%29-Process-and-Data-Models.md) |
| [data-flow-diagram](../../03-System-Analysis/Diagrams/data-flow-diagram.svg) | [data-flow-diagram](../../03-System-Analysis/Evidence/data-flow-diagram.md) |
| [domain-model](../../03-System-Analysis/Diagrams/domain-model.svg) | [domain-model](../../03-System-Analysis/Evidence/domain-model.md) |
| [feasibility-go-no-go-dark](../../03-System-Analysis/Diagrams/feasibility-go-no-go-dark.svg) | [01-(FS)-Feasibility-Study](../../03-System-Analysis/01-%28FS%29-Feasibility-Study.md) |
| [provider-connection-state-dark](../../03-System-Analysis/Diagrams/provider-connection-state-dark.svg) | [03-(PDM)-Process-and-Data-Models](../../03-System-Analysis/03-%28PDM%29-Process-and-Data-Models.md) |
| [provider-connection-state-diagram](../../03-System-Analysis/Diagrams/provider-connection-state-diagram.svg) | [provider-connection-state-diagram](../../03-System-Analysis/Evidence/provider-connection-state-diagram.md) |
| [provider-synchronization-sequence-diagram](../../03-System-Analysis/Diagrams/provider-synchronization-sequence-diagram.svg) | [provider-synchronization-sequence-diagram](../../03-System-Analysis/Evidence/provider-synchronization-sequence-diagram.md) |
| [synchronization-workflow](../../03-System-Analysis/Diagrams/synchronization-workflow.svg) | [synchronization-workflow](../../03-System-Analysis/Evidence/synchronization-workflow.md) |
| [system-boundary-and-context-analysis](../../03-System-Analysis/Diagrams/system-boundary-and-context-analysis.svg) | [system-boundary-and-context-analysis](../../03-System-Analysis/Evidence/system-boundary-and-context-analysis.md) |
| [authentication-and-authorization-sequence-diagram](../../04-System-Design/Diagrams/authentication-and-authorization-sequence-diagram.svg) | [authentication-and-authorization-design](../../04-System-Design/Evidence/authentication-and-authorization-design.md) |
| [component-diagram](../../04-System-Design/Diagrams/component-diagram.svg) | [component-diagram](../../04-System-Design/Evidence/component-diagram.md) |
| [data-model-and-erd](../../04-System-Design/Diagrams/data-model-and-erd.svg) | [data-model-and-erd](../../04-System-Design/Evidence/data-model-and-erd.md) |
| [deployment-architecture-diagram](../../04-System-Design/Diagrams/deployment-architecture-diagram.svg) | [deployment-architecture](../../04-System-Design/Evidence/deployment-architecture.md) |
| [error-handling-workflow-diagram](../../04-System-Design/Diagrams/error-handling-workflow-diagram.svg) | [error-handling-design](../../04-System-Design/Evidence/error-handling-design.md) |
| [gmail-sync-sequence-dark](../../04-System-Design/Diagrams/gmail-sync-sequence-dark.svg) | [02-(LLD)-Low-Level-Design](../../04-System-Design/02-%28LLD%29-Low-Level-Design.md) |
| [module-boundary-diagram](../../04-System-Design/Diagrams/module-boundary-diagram.svg) | [module-boundary-diagram](../../04-System-Design/Evidence/module-boundary-diagram.md) |
| [password-otp-sequence-dark](../../04-System-Design/Diagrams/password-otp-sequence-dark.svg) | [02-(LLD)-Low-Level-Design](../../04-System-Design/02-%28LLD%29-Low-Level-Design.md) |
| [provider-integration-sequence-diagram](../../04-System-Design/Diagrams/provider-integration-sequence-diagram.svg) | [provider-integration-design](../../04-System-Design/Evidence/provider-integration-design.md) |
| [runtime-components-dark](../../04-System-Design/Diagrams/runtime-components-dark.svg) | [01-(HLD)-High-Level-Design](../../04-System-Design/01-%28HLD%29-High-Level-Design.md) |
| [system-architecture-diagram](../../04-System-Design/Diagrams/system-architecture-diagram.svg) | [system-architecture-diagram](../../04-System-Design/Evidence/system-architecture-diagram.md) |
| [telegram-runtime-sequence-dark](../../04-System-Design/Diagrams/telegram-runtime-sequence-dark.svg) | [02-(LLD)-Low-Level-Design](../../04-System-Design/02-%28LLD%29-Low-Level-Design.md) |
| [ui-navigation-state-dark](../../04-System-Design/Diagrams/ui-navigation-state-dark.svg) | [03-(UX)-User-Experience-Design](../../04-System-Design/03-%28UX%29-User-Experience-Design.md) |
| [uml-deployment-dark](../../04-System-Design/Diagrams/uml-deployment-dark.svg) | [01-(HLD)-High-Level-Design](../../04-System-Design/01-%28HLD%29-High-Level-Design.md) |
| [backend-implementation-flow-dark](../../05-Implementation/Diagrams/backend-implementation-flow-dark.svg) | [01-(BFD)-Backend-Foundation-and-Data](../../05-Implementation/01-%28BFD%29-Backend-Foundation-and-Data.md) |
| [change-delivery](../../05-Implementation/Diagrams/change-delivery.svg) | [04-(FE)-Frontend-Features](../../05-Implementation/04-%28FE%29-Frontend-Features.md) |
| [frontend-modules-dark](../../05-Implementation/Diagrams/frontend-modules-dark.svg) | [03-(UIF)-UI-Foundation](../../05-Implementation/03-%28UIF%29-UI-Foundation.md) |
| [implementation-evidence-map](../../05-Implementation/Diagrams/implementation-evidence-map.svg) | [01-(BFD)-Backend-Foundation-and-Data](../../05-Implementation/01-%28BFD%29-Backend-Foundation-and-Data.md) |
| [authorization-negative-sequence-dark](../Diagrams/authorization-negative-sequence-dark.svg) | [03-(PS)-Performance-and-Security](../03-%28PS%29-Performance-and-Security.md) |
| [stlc-evidence-gates-dark](../Diagrams/stlc-evidence-gates-dark.svg) | [01-(PI)-Planning-and-Integration](../01-%28PI%29-Planning-and-Integration.md) |
| [ux-verification-flow-dark](../Diagrams/ux-verification-flow-dark.svg) | [04-(UX)-User-Experience](../04-%28UX%29-User-Experience.md) |
| [verification-layers](../Diagrams/verification-layers.svg) | [01-(PI)-Planning-and-Integration](../01-%28PI%29-Planning-and-Integration.md) |
| [backup-recovery-activity](../../07-Deployment-Release/diagrams/backup-recovery-activity.svg) | [03-(PR)-Production-Release](../../07-Deployment-Release/03-%28PR%29-Production-Release.md) |
| [deployment-architecture](../../07-Deployment-Release/diagrams/deployment-architecture.svg) | [01-(PP)-Production-Preparation](../../07-Deployment-Release/01-%28PP%29-Production-Preparation.md) |
| [proposed-deployment-uml-dark](../../07-Deployment-Release/diagrams/proposed-deployment-uml-dark.svg) | [01-(PP)-Production-Preparation](../../07-Deployment-Release/01-%28PP%29-Production-Preparation.md) |
| [protected-backup-recovery-dark](../../07-Deployment-Release/diagrams/protected-backup-recovery-dark.svg) | [03-(PR)-Production-Release](../../07-Deployment-Release/03-%28PR%29-Production-Release.md) |
| [release-pipeline](../../07-Deployment-Release/diagrams/release-pipeline.svg) | [release-pipeline](../../01-Project-Planning/Evidence/Project-Management/release-pipeline.md) |
| [release-rollback-gates-dark](../../07-Deployment-Release/diagrams/release-rollback-gates-dark.svg) | [02-(RP)-Release-Planning](../../07-Deployment-Release/02-%28RP%29-Release-Planning.md) |
| [upgrade-activity](../../07-Deployment-Release/diagrams/upgrade-activity.svg) | [03-(PR)-Production-Release](../../07-Deployment-Release/03-%28PR%29-Production-Release.md) |
| [adaptive-improvement-lifecycle-dark](../../08-Maintenance-Evolution/diagrams/adaptive-improvement-lifecycle-dark.svg) | [04-(AI)-Adaptive-and-Improvements](../../08-Maintenance-Evolution/04-%28AI%29-Adaptive-and-Improvements.md) |
| [incident-response-workflow-dark](../../08-Maintenance-Evolution/diagrams/incident-response-workflow-dark.svg) | [03-(SI)-Support-and-Incidents](../../08-Maintenance-Evolution/03-%28SI%29-Support-and-Incidents.md) |
| [incident-triage](../../08-Maintenance-Evolution/diagrams/incident-triage.svg) | [03-(SI)-Support-and-Incidents](../../08-Maintenance-Evolution/03-%28SI%29-Support-and-Incidents.md) |
| [monitoring-boundaries-dark](../../08-Maintenance-Evolution/diagrams/monitoring-boundaries-dark.svg) | [01-(MR)-Monitoring-and-Reliability](../../08-Maintenance-Evolution/01-%28MR%29-Monitoring-and-Reliability.md) |
| [design-system](../../../prototype/design-system.svg) | [04-(UI)-User-Interface-Design](../../04-System-Design/04-%28UI%29-User-Interface-Design.md) |
| [technology-badges](../../../prototype/technology-badges.svg) | [README](../../../../README.md) |

## Link-only prior formal design models

- [uml-component-dark](../../04-System-Design/Diagrams/uml-component-dark.svg) remains editable and available as historical comparison. [Current source-backed model](../../04-System-Design/Diagrams/runtime-components-dark.svg).
- [uml-gmail-sequence-dark](../../04-System-Design/Diagrams/uml-gmail-sequence-dark.svg) remains editable and available as historical comparison. [Current source-backed model](../../04-System-Design/Diagrams/gmail-sync-sequence-dark.svg).

## Visual treatment

- 31 historical or previous formal PlantUML sources retain their original title, elements, relationships and behavioral steps; dark palette, readable typography, borders and semantic accent colors are updated. Captions distinguish conceptual/historical planning from source-backed development. All 54 source models remain editable and each has a rendered SVG. Formal uml-*.puml sources intentionally render to the existing uml-*-dark.svg names.

- Non-PlantUML assets (Graphviz diagrams, hand-authored SVGs, design assets) remain as-is; they have no PlantUML source counterpart. Historical artifacts are not presented as current production evidence.

[Diagram catalogue](../../../diagram-guide.md) · [Expansion verification](documentation-expansion-verification.md)

## Contextual-layout follow-up

- Phase 03: feasibility (1), current system analysis (1), process and data models (4), system proposal (1) inline SVG views. Historical diagrams remain in place and linked distinctly from the source-backed current models.
- Phase 04: architecture visuals sit with architecture; physical ERD with schema/invariants; authentication, Gmail, and Telegram sequence views each follow their own explanatory paragraph; navigation model and visual design system sit with their respective design sections.
- All 34 canonical numbered documents were checked and end-of-document diagram galleries removed. Three overlapping secondary conceptual Graphviz views were converted to links, not deleted.
- Five new PlantUML models were rendered. Nine prior activity diagrams also received the renderer's supported color syntax, preserving action and decision content while eliminating deprecated-syntax warning banners.
- Current inventory: 59 editable PlantUML/SVG pairs, 62 inline SVG occurrences across docs and root README, zero duplicate occurrences. All 1,104 relative Markdown links and anchors pass; all 59 rendered SVGs parse with the dark background and no renderer warning. No original tracked file removed.
