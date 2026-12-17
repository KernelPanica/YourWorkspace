import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {chromium} from '@playwright/test';
import {renderProductSwitcher} from '../../packages/shell-ui/dist/shell-ui.js';
const source=readFileSync(new URL('../../packages/shell-ui/dist/shell-ui.js',import.meta.url),'utf8');
const css=readFileSync(new URL('../../packages/tokens/dist/styles.css',import.meta.url),'utf8');
const origins={yourspace:'https://space.ageofsilence.net',yourwiki:'https://wiki.ageofsilence.net',yourtask:'https://taska.ageofsilence.net',yourdash:'https://dash.ageofsilence.net'};
const choices={yourspace:'blue',yourwiki:'purple',yourtask:'green',yourdash:'orange'};
const colors={blue:'rgb(12, 92, 171)',purple:'rgb(113, 71, 164)',green:'rgb(71, 123, 25)',orange:'rgb(154, 70, 39)',olive:'rgb(86, 84, 73)'};
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium',headless:true,args:['--no-sandbox']});
try {
 const context=await browser.newContext();
 // All URLs are synthetic responses. No requests reach the deployed services.
 await context.route('**/*',route=>route.fulfill({contentType:'text/html',body:'<style>'+css+'</style><main></main>'}));
 async function fixture(origin,currentId,accent,sharing,links=origins){
  const page=await context.newPage();await page.goto(origin);
  const markup=renderProductSwitcher({currentId,products:Object.entries(links).map(([id,href])=>({id,name:id,href})),label:'Services',openLabel:'Open',currentLabel:'Current'});
  await page.evaluate(async({source,markup,accent,sharing})=>{
   document.documentElement.dataset.ywsPalette='olive';
   document.documentElement.dataset.ywsAccentScope='a'.repeat(32);
   if(accent)document.documentElement.dataset.ywsAccent=accent;
   document.querySelector('main').innerHTML=markup;
   const shell=await import(URL.createObjectURL(new Blob([source],{type:'text/javascript'})));
   window.dispose=shell.bindShellMenu(document.querySelector('details'),{accentSharing:sharing});
  },{source,markup,accent,sharing});
  return page;
 }
 const pages={};
 for(const [id,origin] of Object.entries(origins))pages[id]=await fixture(origin,id,choices[id]);
 for(const [id,page] of Object.entries(pages)){
  await page.locator('summary').click();
  for(const [other,accent] of Object.entries(choices))assert.equal(await page.locator(`[data-shell-product-id=${other}] rect`).evaluate(el=>getComputedStyle(el).fill),colors[accent],id+' sees '+other+' accent');
 }
 const cookies=await context.cookies();
 assert.equal(cookies.length,4);
 for(const cookie of cookies){assert.equal(cookie.domain,'.ageofsilence.net');assert.equal(cookie.secure,true);assert.equal(cookie.sameSite,'Lax');assert.ok(Object.values(choices).includes(cookie.value));assert.match(cookie.name,/^yws\.brand\.your(space|wiki|task|dash)\.a{32}$/);}
 await pages.yourtask.evaluate(()=>document.documentElement.dataset.ywsAccent='blue');
 await pages.yourtask.waitForFunction(()=>document.cookie.includes('yws.brand.yourtask.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa=blue'));
 await pages.yourspace.locator('summary').click();await pages.yourspace.locator('summary').click();
 assert.equal(await pages.yourspace.locator('[data-shell-product-id=yourtask] rect').evaluate(el=>getComputedStyle(el).fill),colors.blue,'Live change refreshed on open');
 await pages.yourtask.evaluate(()=>{delete document.documentElement.dataset.ywsAccent;document.documentElement.dataset.ywsPalette='orange';});
 await pages.yourtask.waitForFunction(()=>document.cookie.includes('yws.brand.yourtask.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa=default.orange'));
 await pages.yourspace.locator('summary').click();await pages.yourspace.locator('summary').click();
 assert.equal(await pages.yourspace.locator('[data-shell-product-id=yourtask] rect').evaluate(el=>getComputedStyle(el).fill),colors.orange,'Reset shares installation palette');
 await context.addCookies([{name:'yws.brand.yourtask.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',value:'invalid-injected',domain:'.ageofsilence.net',path:'/',secure:true,sameSite:'Lax'}]);
 await pages.yourspace.locator('summary').click();await pages.yourspace.locator('summary').click();
 assert.equal(await pages.yourspace.locator('[data-shell-product-id=yourtask] rect').evaluate(el=>getComputedStyle(el).fill),colors.olive,'Reject unrecognized cookie enum');
 const before=(await context.cookies()).length;
 await fixture('https://unlisted.ageofsilence.net','yourtask','purple');
 await fixture('http://taska.ageofsilence.net','yourtask','purple');
 await fixture('https://space.ageofsilence.net','yourtask','purple');
 await fixture('https://space.ageofsilence.net.evil.test','yourtask','purple');
 assert.equal((await context.cookies()).length,before,'Unlisted, HTTP, wrong service and lookalike origins do not publish');
 const custom={domain:'workspace.example.test',origins:{yourspace:'https://accounts.workspace.example.test',yourtask:'https://tasks.workspace.example.test'}};
 await fixture(custom.origins.yourtask,'yourtask','green',custom,custom.origins);
 const accounts=await fixture(custom.origins.yourspace,'yourspace','blue',custom,custom.origins);
 await accounts.locator('summary').click();
 assert.equal(await accounts.locator('[data-shell-product-id=yourtask] rect').evaluate(el=>getComputedStyle(el).fill),colors.green,'Explicit other-installation opt-in');
 assert.equal((await context.cookies()).filter(c=>c.domain==='.workspace.example.test').length,2);
 const disabled=await fixture('https://dash.ageofsilence.net','yourdash','blue',false);
 assert.equal((await context.cookies()).find(c=>c.name==='yws.brand.yourdash.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa')?.value,'orange','Explicit disable suppresses publication');
 await disabled.close();
 console.log('PASS sibling-origin palette sharing across four isolated origins, live reopen, default reset, enum validation, secure cookie flags, origin restrictions, explicit opt-in and disable; all network intercepted');
} finally {await browser.close();}
