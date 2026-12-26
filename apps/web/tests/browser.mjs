import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdirSync} from 'node:fs';
import axe from 'axe-core';
mkdirSync('visual-results',{recursive:true});
async function inspect(page,name){await page.evaluate(()=>document.fonts.ready);await page.screenshot({path:'visual-results/'+name+'.png',fullPage:true});await page.evaluate(axe.source);const result=await page.evaluate(()=>window.axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}}));assert.deepEqual(result.violations.map(v=>({id:v.id,targets:v.nodes.map(n=>n.target)})),[],name+' accessibility');}
const browser=await chromium.launch();
try {
 for(const width of [320,390,768,1024,1440]){
  const page=await browser.newPage({viewport:{width,height:900}});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto('http://127.0.0.1:3000');
  await page.getByRole('heading',{name:'Your documents. Your information. Simpler forms.'}).waitFor();
  await page.keyboard.press('Tab');
  assert.equal(await page.evaluate(()=>document.activeElement?.textContent),'Skip to content');
  const noOverflow=async()=>assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth), 'horizontal overflow at '+width);
  await noOverflow();
  await inspect(page,'landing-'+width);
  await page.getByRole('button',{name:'Use Website',exact:true}).first().click();
  await page.getByRole('heading',{name:'Dashboard',exact:true}).waitFor();
  await noOverflow();
  await inspect(page,'dashboard-'+width);
  for(const name of ['My Documents','My Profile','Form Assistant','Browser Extension','Activity History','Settings','Help Center','Home']){
   if(width<768) await page.getByRole('button',{name:'Menu',exact:true}).click();
   await page.getByRole('navigation',{name:'Workspace'}).getByRole('button',{name,exact:true}).click();
   if(name!=='Home') await page.getByRole('heading',{name,exact:true,level:1}).waitFor();
   await noOverflow();
  }
  await page.getByRole('button',{name:'Get Browser Extension',exact:true}).first().click();
  await page.getByRole('link',{name:'Read installation instructions'}).waitFor();
  assert.deepEqual(errors,[]);
  await page.close();
  console.log('PASS viewport '+width);
 }
}finally{await browser.close()}
