# User Experience

**Status:** historical responsive/theme checks and separate prototype browser smoke tests; fresh production accessibility sign-off pending.

| UX dimension | Acceptance check |
| --- | --- |
| Navigation | login, verification, Gmail/Telegram switching, logout; visible focus and keyboard reachability |
| Responsive | 320, 390 and desktop widths; no horizontal overflow; reveal filters and telemetry on narrow screens |
| Content | readable message body, clearly labelled read-only provider state, empty/error/retry feedback |
| Appearance | light/dark tokens, contrast, reduced-motion preference, readable type |
| Safety | fictional data and no provider requests in prototype; avoid accidental credential capture |

Use [design guide](../../../DESIGN.md) and [interactive prototype verification](../../prototype/README.md). Historical checks for v1.0.0-mvp.2 are in the [release record](../07-Deployment-Release/Release-History/v1.0.0-mvp.2.md). Inspect actual runtime separately for real-provider behavior, assistive technology and accessibility acceptance; retain sanitized screenshots and defects.
