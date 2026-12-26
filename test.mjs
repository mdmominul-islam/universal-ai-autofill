import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import vm from 'node:vm';
for(const f of readdirSync('.').filter(f=>/\.(js|mjs)$/.test(f)))execFileSync(process.execPath,['--check',f]);
const html=readFileSync('popup.html','utf8');
const manifest=JSON.parse(readFileSync('manifest.json','utf8'));
assert.equal(manifest.manifest_version,3);
assert.ok(!manifest.host_permissions);
const context=vm.createContext({document:{getElementById:()=>({addEventListener(){}})}});
vm.runInContext(readFileSync('extract.js','utf8'),context);
assert.equal(vm.runInContext("extract('Name: Test').result.name",context),'Test');
assert.equal(vm.runInContext("extract('মোবাইল: ০১৭১২৩৪৫৬৭৮').result.phone",context),'01712345678');
assert.equal(vm.runInContext("extract('Name: A\\nName: B').result.name",context),undefined);
for(const f of readdirSync('.').filter(f=>f.endsWith('.js'))){const s=readFileSync(f,'utf8');for(const m of s.matchAll(/getElementById\(['"]([^'"]+)['"]\)/g))assert.ok(html.includes('id="'+m[1]+'"'),f+': missing '+m[1]);}
assert.equal(vm.runInContext("extract('Contact test@example.com').result.email",context),'test@example.com');
assert.equal(vm.runInContext("extract('a@example.com b@example.com').result.email",context),undefined);


assert.equal(manifest.version,JSON.parse(readFileSync('package.json','utf8')).version);
assert.equal(manifest.action.default_popup,'popup.html');
assert.deepEqual(manifest.permissions.sort(),['activeTab','scripting','storage'].sort());
assert.equal(vm.runInContext("extract('Name: A\\nName: A').result.name",context),'A');
assert.equal(vm.runInContext("extract('Unknown: A').result.name",context),undefined);
const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
assert.equal(new Set(ids).size,ids.length);

assert.ok(ids.length>20);
console.log('Static checks and extraction tests passed.');
