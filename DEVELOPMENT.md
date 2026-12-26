# Development guide
Use Node.js 22 and npm. Clone the repository, run npm install, npm test and npm run build. Load dist, not the source directory. The build replaces dist and copies local vendor libraries. Do not commit dist or node_modules.

## Tests
npm test checks syntax, manifest and extraction rules. For the synthetic Chromium DOM test, run npm install --no-save playwright, npx playwright install chromium, then node browser-test.mjs. This mocks Chrome APIs and does not install the extension. Test real installation, OCR, PDF, mapping and optional AI manually with synthetic data. Run npm audit --audit-level=high. A passing audit is not a guarantee of security.

## Architecture
Keep the flat popup architecture until complexity justifies modules. Preserve element IDs and MV3 CSP. Injected functions must be self-contained. Use textContent for untrusted labels. Avoid logging personal data.

## Workflow
Use a branch and pull request, add regression tests, review CI, update docs and changelog. Do not publish or change versions without maintainer approval. Release workflow is manual. Dependency lockfile and pinned browser test tooling remain planned.
