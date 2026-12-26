import assert from 'node:assert/strict';
import {readFileSync,existsSync,statSync,readdirSync} from 'node:fs';
const read=p=>readFileSync(p,'utf8');
const manifest=JSON.parse(read('dist/manifest.json'));
assert.equal(manifest.version,JSON.parse(read('package.json')).version);
const html=read('dist/'+manifest.action.default_popup);
for(const m of html.matchAll(/(?:src|href)="([^"]+)"/g))assert.ok(existsSync('dist/'+m[1]),m[1]);
for(const f of ['LICENSE','vendor/pdf.mjs','vendor/pdf.worker.mjs','vendor/worker.min.js','vendor/tesseract.min.js'])assert.ok(statSync('dist/'+f).size>0,f);
assert.ok(readdirSync('dist/vendor').some(f=>f.endsWith('.wasm')));
for(const f of ['README.md','DEVELOPMENT.md','OCR.md','SECURITY.md','USER_GUIDE.md','CONTRIBUTING.md','CHANGELOG.md'])for(const m of read(f).matchAll(/\]\(([^)]+)\)/g)){if(!/^(https?:|#)/.test(m[1]))assert.ok(existsSync(m[1].split('#')[0]),f+': '+m[1]);}
console.log('Package references, required assets and local documentation links passed.');
