# Repository audit — 2026-12-26

Baseline: e87c4b37cfb53bb44f2f3428dc09b7b914976a9c, version 0.10.0. All 24 tracked files reviewed statically. Existing CI run 51894723773 and release run 51894723727 succeeded; beta ZIP exists. Browser smoke test uses mocked Chrome APIs and a synthetic DOM, not an installed extension.

## Architecture
Flat MV3 popup: popup.html/css, popup.js (automatic fill), scan.js (discovery), mapping.js (saved ID mappings), advanced.js (clear/paste), extract.js (rules), ai.js (optional OpenAI), ocr.js (Tesseract), pdf.js (PDF.js and OCR fallback). build.mjs copies runtime files and vendors; test.mjs checks syntax and extraction; browser-test.mjs exercises DOM filling. Three Actions workflows; MIT license and four existing guides.

## Findings
- High: release workflow runs on changes to itself; restrict to manual dispatch to avoid unintended publication. Existing releases must remain unchanged.
- High: clear does not guard an in-flight AI request; image and PDF extraction can race and overwrite text. Cleanup failures can leave buttons disabled.
- Medium: API key is transient, optional host permission persists; consent exists but retention and billing need clear disclosure. AI output is untrusted and requires review.
- Medium: mapping and automatic fill duplicate eligibility logic; duplicate IDs and page mutations can cause ambiguity. Scan includes widgets that fill does not support. No cross-origin frames or closed shadow roots.
- Medium: no lockfile; Playwright is installed unpinned in CI. Build does not clean stale output or include license notices. Audit threshold high does not prove absence of vulnerabilities.
- Medium: OCR language models may download; live network behavior and MV3 worker compatibility unverified. PDF fallback only for pages with no text; 30-page limit and 20 MB per file. No actual OCR accuracy tests.
- UI: flat layout, weak hierarchy, missing status announcements and focus styling. Preserve all existing IDs and handlers in redesign.
- Docs: README title stale; development and OCR guides obsolete; missing contribution, changelog and user manual.
- No hardcoded API credentials found in reviewed source. No broad mandatory host permissions. No automatic submission. Static review is not a security certification.

## Recommended order
Restrict release trigger, improve operation concurrency and cleanup, preserve flat architecture, improve accessible popup, validate build and tests, update documentation and contribution templates. Use synthetic fixtures; test installed extension separately in Chrome, Edge and Brave. Do not bump version or publish a release without approval.
