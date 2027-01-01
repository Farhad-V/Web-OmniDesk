# UI Foundation (UIF)

**Status:** implemented React/TypeScript and design foundation; no new application changes.

- Vite frontend scripts declare lockfile-driven development/build, Vitest/Testing Library, ESLint and TypeScript checks.
- Shared visual tokens, local Space Grotesk font and responsive styles underpin auth and workspace. Light/dark and reduced-motion behavior are source-backed.
- `App.tsx` owns application/authentication state; components and API client maintain structured UI/runtime boundaries.
- Browser-only prototype uses existing application CSS/fonts with fictional data separate from real React runtime; generated screenshots are not production evidence.

Run frontend CI and targeted interaction tests to verify build/quality rather than claim them from visual appearance.

## Source evidence and traceability

- [Frontend manifest](../../../frontend/package.json)
- [Application shell](../../../frontend/src/App.tsx)
- [CSS tokens](../../../frontend/src/index.css)
- [Style implementation](../../../frontend/src/App.css)
- [Prototype](../../prototype/README.md)
- [Build evidence](Evidence/Deliverables/02-Verification/BUILD-AND-VERIFICATION.md)
