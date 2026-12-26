import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const browser=await chromium.launch({headless:true});
try {
 const page=await browser.newPage();
 await page.route('https://autofill.test/**',r=>r.fulfill({contentType:'text/html',body:'<label>Full name<input id="name"></label><label>Phone<input id="phone"></label><input id="email" type="email" value="keep@example.com"><input type="password" id="password">'}));
 await page.goto('https://autofill.test/');
 const source=readFileSync('popup.js','utf8');
 const result=await page.evaluate(async source=>{
  let handler, output={};
  const data={name:'Test User',phone:'01712345678',email:'new@example.com'};
  const doc=document;
  const fake={getElementById:k=>k==='fill'?{addEventListener:(_,fn)=>handler=fn}:k==='status'?output:{value:data[k]||''}};
  const chrome={tabs:{query:async()=>[{id:1,url:location.href}]},scripting:{executeScript:async({func,args})=>[{result:(0,eval)('('+func.toString()+')')(...args)}]}};
  new Function('document','chrome','confirm',source)(new Proxy(doc,{get:(t,k)=>k==='getElementById'?fake.getElementById:typeof t[k]==='function'?t[k].bind(t):t[k]}),chrome,()=>true);
  await handler();
  return {name:doc.querySelector('#name').value,phone:doc.querySelector('#phone').value,email:doc.querySelector('#email').value,password:doc.querySelector('#password').value,status:output.textContent};
 },source);
 assert.equal(result.name,'Test User',result.status);
 assert.equal(result.phone,'01712345678');
 assert.equal(result.email,'keep@example.com');
 assert.equal(result.password,'');
 console.log('Chromium DOM autofill smoke test passed');
} finally {await browser.close();}
