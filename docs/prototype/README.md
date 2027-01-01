# OmniDesk interactive prototype

[**Open live Interactive Prototype / Demo**](https://farhad-v.github.io/Web-OmniDesk/)

[![OmniDesk populated Gmail workspace — click to launch interactive demo](gmail-light.webp)](https://farhad-v.github.io/Web-OmniDesk/)

[![OmniDesk sample login — click to launch interactive demo](login-light.webp)](https://farhad-v.github.io/Web-OmniDesk/)

Click either preview or the link above to open the actual interactive demo. For visual reference only: [Telegram screenshot](telegram-dark.webp) · [Mobile screenshot](mobile-dark.webp).

This static, fictional demonstration uses OmniDesk's actual CSS and bundled Space Grotesk font. All data is in memory; reload restores it. No provider connections, credentials, API requests, account changes, or message sending occur. All portraits are generated fictional illustrations and do not depict the people named in sample data.

## Walkthrough

1. Open `docs/prototype/index.html` from a local checkout, or the GitHub Pages demo. Select Farhad's sample account, tick the simulated security check and sign in. The displayed fictitious code `246810` completes the simulated verification (resend and invalid-code states are available). Nina begins disconnected. Register creates a third fictional identity locally until reload.
2. Gmail demonstrates an eight-record sample inbox, two pages, read/status/label filtering, sender/subject search, detail/attachment metadata, simulated synchronization, and connection/disconnection including consent cancellation. It never authorizes or contacts Google.
3. Telegram demonstrates three conversations with read-only history, older-message loading, sample image, refresh, search, disconnect and simulated phone/code/two-step-password connection. Message sending remains disabled, as in the actual MVP.
4. Switch themes, reduce motion, reveal filters and telemetry at narrow widths, reset seeded provider states, or log out. The same fictional messages can be loaded in each demonstration; credentials and provider sessions do not exist.

The palette illustration samples `frontend/src/index.css` (see [design guide](../../DESIGN.md)). Screenshots capture this prototype, not a connected runtime. The generated portraits are synthetic, local web assets; no outside image files are fetched.

## Verification

```sh
python -m pip install playwright pillow
python -m playwright install chromium
python docs/prototype/verify.py
```

Set `CHROMIUM_EXECUTABLE` if using a preinstalled compatible Chromium binary. The suite checks authentication/registration, provider connections and consent, filters and pagination, messages/history/media, read-only boundary, themes, reduced motion, narrow widths (320/390 px) and absence of external/failed requests or page errors. It regenerates the screenshot previews separately from application tests. See [the project README](../../README.md) for application evidence.

## Static publication

Run `python docs/prototype/build_pages.py /path/to/empty/output` to generate the static GitHub Pages payload. The script copies local CSS and font/license, all required prototype assets, and rewrites only the relative CSS/font paths. It does not publish or build the application. This hosted demonstration is not a production deployment of the OmniDesk API, database or provider integrations.
