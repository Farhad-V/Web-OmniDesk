# User Experience

> **Working baseline:** repository `9b61465e9b20` (`main`), verified January 1, 2027. Source catalogs and historic outcomes retain their original status. This document does not approve production deployment.

**Status:** historical responsive/theme checks and separate prototype browser smoke tests; fresh production accessibility sign-off pending.

| UX dimension | Acceptance check |
| --- | --- |
| Navigation | login, verification, Gmail/Telegram switching, logout; visible focus and keyboard reachability |
| Responsive | 320, 390 and desktop widths; no horizontal overflow; reveal filters and telemetry on narrow screens |
| Content | readable message body, clearly labelled read-only provider state, empty/error/retry feedback |
| Appearance | light/dark tokens, contrast, reduced-motion preference, readable type |
| Safety | fictional data and no provider requests in prototype; avoid accidental credential capture |

Use [design guide](../../../DESIGN.md) and [interactive prototype verification](../../prototype/README.md). Historical checks for v1.0.0-mvp.2 are in the [release record](../07-Deployment-Release/Release-History/v1.0.0-mvp.2.md). Inspect actual runtime separately for real-provider behavior, assistive technology and accessibility acceptance; retain sanitized screenshots and defects.

## UX verification matrix and result scope

| UX case | Input/activity | Expected outcome | Evidence or open test |
| --- | --- | --- | --- |
| UX-01 Auth normal/invalid | synthetic valid account, wrong OTP/error then resend, logout | clear state, recovery, no stale authenticated UI | App/api tests; fictional fixture smoke; real delivery/assistive test pending |
| UX-02 Provider disconnected/connected | sample Gmail status/consent then sync/disconnect and warning | visible connection/action/status; errors not empty list | UI tests, offline fixture; target OAuth review pending |
| UX-03 Search/filter/page | search match/no match, labels/read states, selected conversation, rapid changes | matching loaded owned results, clear empty, stale response ignored | App/Workspace tests; fictional fixture |
| UX-04 Telegram history/media | partial discovery, history error, old page, photo/voice/video | contextual error/retry, read-only status, controls/no autoplay | Workspace/TelegramMedia tests; offline fixture subset |
| UX-05 Theme and motion | light/dark toggle, system reduced-motion preference | token semantic meaning/focus retained, motion reduced | HudGraphics tests and historical checks; demo Playwright |
| UX-06 Responsive layout | desktop, 390×844, 320×700 | labels/path reachable, no horizontal page overflow and readable details | #162 static smoke on 320/390/desktop; actual runtime candidate review pending |
| UX-07 Keyboard/assistive navigation | tab order, focus indicator, enter controls, labels, meaningful status and disabled state | complete primary journeys without pointer; no hidden focus; screen reader clarity | keyboard sign-in tested packaged demo; full real runtime assistive-tech and contrast review pending |

## Verification workflow and evidence capture

Build/test actual frontend against fixture API. For visual acceptance review supported browser at declared dimensions and both themes; use tab sequence and visible focus, readable body, complete controls, meaningful accessible names and status. Test zoom and long subjects/timestamps, image unavailable, offline/error UI, stale asynchronous response. Capture sanitized screenshots and defects with viewport/theme/build; separate demo observations from connected runtime. No WCAG conformance level or real provider acceptance asserted from fixture test.

The published prototype is browser-only. Prior #162 verified register/login/email-code simulation, provider connection/disconnection/consent, Gmail filters/paging/attachment metadata, Telegram history/media/readonly, reduced motion and responsive images; actual live Pages UI verified after deployment of static files. It does not exercise production auth or provider reliability.

[![Synthetic login preview — open live interactive demo](../../prototype/login-light.webp)](https://farhad-v.github.io/Web-OmniDesk/)

Record each new UX case with requirement ID, browser/build/viewport/theme, steps, expected vs actual, defect or pass and reviewer. Block release on inaccessible critical operation or privacy leakage; retest changed component and journey.

## Dark-mode UML views

### OmniDesk • UX acceptance scenario flow

![OmniDesk • UX acceptance scenario flow](Diagrams/ux-verification-flow-dark.svg)

*Prototype smoke is fictional; actual runtime accessibility/provider acceptance remains separate.* [Editable PlantUML source](Diagrams/ux-verification-flow-dark.puml).
