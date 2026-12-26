# User manual
## Install
For the existing beta, download the ZIP asset from [Releases](https://github.com/mdmominul-islam/universal-ai-autofill/releases/tag/v0.10.0-beta), not the source archive. Extract it. In Chrome open chrome://extensions, enable Developer mode, click Load unpacked and select the folder containing manifest.json. Edge and Brave use edge://extensions and brave://extensions respectively; compatibility remains unverified.

## Build current source
Install Node.js 22 from https://nodejs.org/ and reopen your terminal. Download the repository via Code > Download ZIP, extract it, open a terminal in that folder, and run npm install, npm test, npm run build in order. Load the generated dist folder. Check errors before proceeding.

## Use
Open the target HTTPS website and extension popup. Select images (up to ten, 20 MB each), click Extract text, or select a PDF (20 MB, first 30 pages) and click Read PDF text. You can also paste text into Extracted text. Review the transcription, then click Detect labeled information. Edit all nine fields as needed. Scan the current website and click Fill empty fields; confirm the origin. Check every website field before submitting manually.

For custom mapping, click Custom mapping, select the appropriate data field for each eligible website field, optionally save, then click Fill mapped fields. Rescan after changing sites. Delete saved mapping to remove its template.

## Optional AI
Obtain your own API key from the OpenAI platform; API billing is separate. Enter it in the password field, click AI extract, review the consent prompt and grant optional permission if you authorize the transfer. Full extracted text is sent to OpenAI. Review suggestions. No key is needed for rule-based extraction.

## Troubleshooting
If OCR fails, check image clarity, network availability for model downloads and extension errors. If PDF fails, try a smaller or unencrypted file. If fields are skipped, check HTTPS, existing values, date format YYYY-MM-DD and custom mapping. Frames and unsupported widgets may require manual entry. If the popup reports missing libraries, rebuild and reload. Never post personal documents or keys in issues.

## Update
For source builds, obtain the updated source, rerun npm install and npm run build, then reload the extension on the extensions page. For release ZIPs, extract the new authorized release and load its folder. Remove old installations if no longer needed; saved mappings may not transfer. Clear popup data after use; this does not erase website values or revoke API permission.
