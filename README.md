# Universal AI Autofill — v0.9.0 Beta

Chrome, Edge and Brave Manifest V3 extension for reviewed form filling. Supports Bangla/English image OCR, labeled text extraction, text-based PDFs, form discovery and manual site mappings. Matching is rule-based, not a general AI model.

## Install the beta
1. Sign in to GitHub and open [successful build #1](https://github.com/mdmominul-islam/universal-ai-autofill/actions/runs/51894079851).
2. Download the universal-ai-autofill artifact and unzip it.
3. Open chrome://extensions, edge://extensions or brave://extensions.
4. Enable Developer mode, choose Load unpacked, and select the extracted folder containing manifest.json.

## Build from source
Use Node.js 22: `npm install`, `npm test`, `npm run build`. Load the dist folder.

## Usage
Upload images or a text-based PDF, or paste text. Extract labeled information, review all values, scan an HTTPS website and fill empty fields. Custom mappings can be saved per site. Review the website before submitting manually.

## Verification and limits
GitHub workflow #1 passed npm test, build and audit at high severity threshold, and generated an installable artifact. Browser installation, live OCR, OEP and cross-browser tests are not yet verified. Scanned PDFs, iframes, Shadow DOM and arbitrary custom widgets are not fully supported. OCR language models may require network access. See SECURITY.md. This is a beta, not a stable release.

## v0.10.0 beta candidate
Adds optional OpenAI extraction (user API key, separate billing, explicit consent), image-only PDF OCR fallback and open Shadow DOM discovery. Live API, extension installation and OCR accuracy remain unverified. Cross-origin frames and closed shadow roots are unsupported. See Releases for the latest successfully published package.
