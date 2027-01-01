# Build and developer verification

> Engineering deliverable summary; existing linked records remain authoritative.

Use the repository manifests for dependency and build scripts.

- Backend: Composer dependencies, configured Laravel environment and PostgreSQL migrations; run Pint and PHPUnit according to the test overview.
- Frontend: `npm ci`, `npm test`, `npm run lint`, `npm run build`.
- Prototype: run `python docs/prototype/verify.py` after installing Playwright, Pillow and Chromium, as documented.
- CI is the common integration gate; recorded release evidence is separate from fresh CI checks.

These are existing verification paths, not a claim that the commands were executed during this documentation change.

## Source evidence

- [composer.json](../../../../../../backend/composer.json)
- [package.json](../../../../../../frontend/package.json)
- [testing-overview.md](../../../../06-Testing/Evidence/testing-overview.md)
- [README.md](../../../../../prototype/README.md)
