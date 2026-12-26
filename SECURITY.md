# Security policy
This beta is not security-certified. Report vulnerabilities privately to the maintainer through GitHub private vulnerability reporting if enabled, or request a private contact channel without disclosing details publicly. Never attach credentials or personal documents to public issues.

## Data handling
The extension uses activeTab, scripting and storage; optional host permission is limited to api.openai.com. Automatic and mapped filling require HTTPS and destination confirmation; HTTPS alone does not establish trust. No automatic submission. Mappings store origins and field IDs, not extracted values. Clear removes popup inputs, not values already sent or filled on a site.

OCR/PDF use bundled engines; OCR models may download from third parties. Runtime network behavior has not been independently verified. Optional AI sends the full extracted text to OpenAI after explicit consent. API keys are entered per request and not persisted by extension code; optional host permission can persist until revoked. Provider retention and billing apply; store:false does not guarantee zero retention. Never send unauthorized data.

## Verification
CI audits dependencies at high severity threshold. Static review and synthetic DOM tests are not a substitute for installed-extension testing, dependency review or a penetration test. See AUDIT.md.
