# OCR and PDF processing
Tesseract.js 6.0.1 uses English (eng) and Bengali (ben) models. Select up to 10 images, each no larger than 20 MB, or paste clipboard images. Click Extract text and review the editable output. Model files may download on first use; live network behavior and offline operation are not verified.

PDF.js 4.10.38 reads the first 30 pages of a PDF up to 20 MB. Pages with no extracted text are rendered to canvas for OCR. Mixed pages with some text may miss embedded image text. Password-protected, malformed or complex PDFs may fail. OCR accuracy depends on image quality, layout and fonts.

The code uses bundled OCR/PDF engines rather than an image-upload API. Optional AI sends extracted text to OpenAI only after confirmation. See SECURITY.md. Do not use real sensitive documents for testing.
