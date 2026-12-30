# OmniDesk interactive concept

This is a static, local, fictional demonstration of source-backed workspace behavior. It imports the application CSS and local Space Grotesk font. All data is in memory; reload restores it. No provider connections, credentials, API calls, account changes, or message sending occur.

From a checkout, open `docs/prototype/index.html` in a modern browser. No npm build, server or login is required. GitHub renders the README screenshots; it does not execute this HTML as a hosted demo.

- Gmail: search, read status/status-label filters, selection, empty state and simulated synchronization.
- Telegram: selection, search, older-message simulation and visible read-only boundary.
- Theme and motion settings; mobile filter / overview disclosure.

The palette illustration samples `frontend/src/index.css` (see the [canonical guide](../../DESIGN.md)). Screenshots capture this prototype, not a connected runtime.

## Verification

Run the browser smoke checks and regenerate the lightweight WebP screenshots:

```sh
python -m pip install playwright pillow
python -m playwright install chromium
python docs/prototype/verify.py
```

Set `CHROMIUM_EXECUTABLE` if using a preinstalled compatible Chromium binary. The suite asserts representative UI flows, observes errors and external requests, and checks narrow widths (320 and 390 CSS pixels). It does not validate production behavior or live security. See the [project README](../../README.md) for authoritative application evidence.
