# User Experience Design (UX)

**Status:** implemented interaction direction grounded in design and release evidence; production acceptance separate.

| Journey | UX outcome |
| --- | --- |
| Authentication | visible register/login, security check, email-code verification/retry, logout |
| Gmail | provider states, consent, synchronization and disconnection; searchable/pageable messages with selected detail |
| Telegram | phone/code/password connection, history loading, media availability, read-only sending boundary |
| Narrow viewport | reveal filter/overview controls, readable single-column interaction and reachable focus |
| State feedback | loading, error, empty and disconnected states; accessible labels; theme and reduced motion |

The offline prototype uses synthetic records and simulates these journeys, with local-only sample avatars. It cannot establish real account, accessibility or security sign-off. Production usability evidence should cover the real application and assistive technologies.

## Source evidence and traceability

- [Canonical design guide](../../../DESIGN.md)
- [Prototype walkthrough](../../prototype/README.md)
- [Workspace source](../../../frontend/src/components/Workspace.tsx)
- [Historical UX evidence](../07-Deployment-Release/Release-History/v1.0.0-mvp.2.md)
