# UI Foundation (UIF)

> **Working baseline:** repository `9b61465e9b20` (`main`), verified January 1, 2027. Source catalogs and historic outcomes retain their original status. This document does not approve production deployment.

**Status:** implemented React/TypeScript and design foundation; no new application changes.

- Vite frontend scripts declare lockfile-driven development/build, Vitest/Testing Library, ESLint and TypeScript checks.
- Shared visual tokens, local Space Grotesk font and responsive styles underpin auth and workspace. Light/dark and reduced-motion behavior are source-backed.
- `App.tsx` owns application/authentication state; components and API client maintain structured UI/runtime boundaries.
- Browser-only prototype uses existing application CSS/fonts with fictional data separate from real React runtime; generated screenshots are not production evidence.

Run frontend CI and targeted interaction tests to verify build/quality rather than claim them from visual appearance.

## Actual UI module and dependency inventory

| Module | Responsibility |
| --- | --- |
| `src/main.tsx` / `App.tsx` | React mount and app-level account/health/auth state; theme and frontend orchestration |
| `AuthScreenChrome.tsx`, `LoginVerification.tsx`, `GoogleCaptcha.tsx` | auth layout, challenge/code flow and security-check UI |
| `Workspace.tsx`, `GmailConnectionPanel.tsx` | provider selection, list/detail, filtering and synchronization status |
| `TelegramMedia.tsx` | authenticated media bytes, photo/voice/video controls and object URL cleanup |
| `HudGraphics.tsx` | UI telemetry and reduced-motion controls |
| `lib/api.ts` | typed request/response and token use; authentication invalidation on 401, bounded login/CAPTCHA errors |
| `index.css`, `App.css`, `public/fonts` | semantic light/dark palette, responsive surfaces, local font/license |

Manifest declares React/ReactDOM ^19.2.8, TypeScript ~6.0.2, Vite ^8.2.2, Vitest ^5.0.0 and ESLint ^10.9.0. Use locked dependency versions in `package-lock.json`; CI installs Node 24 rather than relying on random system Node.

## Developer workflow and build acceptance

From repository root in isolated checkout (no live provider requests required):

```sh
cd frontend
npm ci
npm run test
npm run lint
npm run build
# For development with local approved backend:
VITE_API_PROXY_TARGET=http://127.0.0.1:18001 npm run dev
```

`build` runs `tsc -b && vite build`; lint runs `eslint .`; tests run `vitest run`. The production Vite output validates compilation, not a deployed stack. Configure local CAPTCHA switch only if development is explicitly intended; production remains enforced. Base CSS and front-end state should respect contrast, focus, reduced motion and responsive controls. Do not commit .env or embed tokens in static output.

## State and integration boundary

Auth API result at password step is a challenge not a normal token; registration currently returns token. Client invalidates token/UI session after 401 and clears it even when logout fails. Provider routing should ensure stale responses never replace current selection; telemetry reflects loaded sample/view. Static `docs/prototype` imports actual CSS but has no external API or real accounts; browser smoke test separate from React/Vitest. Current CI (baseline) 57 frontend tests across six files; exact run linked in Testing. Additional user/assistive-tech and production provider browser acceptance pending.

## Source evidence and traceability

- [Frontend manifest](../../../frontend/package.json)
- [Application shell](../../../frontend/src/App.tsx)
- [CSS tokens](../../../frontend/src/index.css)
- [Style implementation](../../../frontend/src/App.css)
- [Prototype](../../prototype/README.md)
- [Build evidence](Evidence/Deliverables/02-Verification/BUILD-AND-VERIFICATION.md)

## Dark-mode UML views

### OmniDesk • user-facing navigation and feedback states

[View OmniDesk • user-facing navigation and feedback states](../04-System-Design/Diagrams/ui-navigation-state-dark.svg) · [Diagram context](../04-System-Design/03-%28UX%29-User-Experience-Design.md)

*Current runtime plus fixture journey; no send state in V1.* [Editable PlantUML source](../04-System-Design/Diagrams/ui-navigation-state-dark.puml).

### OmniDesk • frontend modules and interaction boundaries

![OmniDesk • frontend modules and interaction boundaries](Diagrams/frontend-modules-dark.svg)

*Source-backed React modules; static prototype does not call application API.* [Editable PlantUML source](Diagrams/frontend-modules-dark.puml).
