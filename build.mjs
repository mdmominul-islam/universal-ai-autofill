import {mkdir,copyFile,readdir,rm} from 'node:fs/promises';
await rm('dist',{recursive:true,force:true});
await mkdir('dist/vendor',{recursive:true});
for(const f of ['LICENSE','manifest.json','popup.html','popup.css','popup.js','ocr.js','extract.js','scan.js','advanced.js','pdf.js','mapping.js','ai.js']) await copyFile(f,'dist/'+f);
for(const f of ['tesseract.min.js','worker.min.js']) await copyFile('node_modules/tesseract.js/dist/'+f,'dist/vendor/'+f);
for(const f of await readdir('node_modules/tesseract.js-core')) if(/\.wasm(\.js)?$/.test(f)) await copyFile('node_modules/tesseract.js-core/'+f,'dist/vendor/'+f);


for(const f of ['pdf.mjs','pdf.worker.mjs']) await copyFile('node_modules/pdfjs-dist/legacy/build/'+f,'dist/vendor/'+f);

console.log('Load dist as an unpacked extension.');
