# Universal AI Autofill

![Extension checks](https://github.com/mdmominul-islam/universal-ai-autofill/actions/workflows/ci.yml/badge.svg) ![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg) ![Status: beta](https://img.shields.io/badge/status-beta-orange.svg)

A lightweight Manifest V3 browser extension for extracting information from Bangla and English documents and filling reviewed values into website forms.

## Features
- Image OCR (up to 10 images, 20 MB each), clipboard images and pasted text.
- PDF text extraction with OCR fallback for pages without text (20 MB, first 30 pages).
- Rule-based extraction of nine personal fields; optional OpenAI suggestions.
- Form discovery, automatic matching and saved site-specific ID mappings.
- Explicit destination confirmation, no automatic submission.

## Installation
Download the built ZIP from [Releases](https://github.com/mdmominul-islam/universal-ai-autofill/releases/tag/v0.10.0-beta), extract it, enable Developer mode at chrome://extensions and load the folder containing manifest.json. For current source changes, build from source instead. Chrome, Edge and Brave are intended targets; installed-extension compatibility is not yet verified. No store listing is claimed.

## How it works
Add images, PDF or text → extract → review nine editable fields → scan an HTTPS page → fill empty fields → review and submit manually. Custom mappings support eligible fields with IDs.

## Screenshots
Pending verified screenshots of the installed extension.

## Optional AI
Enter your own OpenAI API key and explicitly consent to sending the extracted text. Separate API billing may apply. The key is not persisted by extension code. AI is optional; rules work without a key. See [Security](SECURITY.md).

## Privacy and limitations
OCR and PDF code uses bundled engines; language models may download. Live network behavior is not fully verified. AI sends text to OpenAI; provider retention policies apply. Site mappings store origins and IDs, not personal values. Cross-origin frames, closed shadow roots and arbitrary widgets are unsupported. Matching is heuristic; review all results. Scanned PDF OCR and live API are unverified.

## Development
Install Node.js 22 and run:
```sh
npm install
npm test
npm run build
npm audit --audit-level=high
```
Load dist as an unpacked extension. See [Development](DEVELOPMENT.md) for browser smoke tests and [User manual](USER_GUIDE.md) for detailed installation, troubleshooting and updates.

## Structure
| Files | Purpose |
|---|---|
| manifest.json, popup.html, popup.css | MV3 configuration and UI |
| popup.js, scan.js, mapping.js | Website interaction |
| ocr.js, pdf.js, extract.js, ai.js, advanced.js | Input and extraction |
| build.mjs, test.mjs, browser-test.mjs | Build and tests |
| .github/workflows | CI, smoke tests and manual release |

## Roadmap
Installed-extension tests, OCR accuracy fixtures, reproducible dependency installation, improved matching and accessibility validation.

## Contributing and license
See [Contributing](CONTRIBUTING.md), [Changelog](CHANGELOG.md), [Audit](AUDIT.md) and [OCR](OCR.md). MIT license ([LICENSE](LICENSE)). Maintainer: [Mominul Islam](https://github.com/mdmominul-islam).
