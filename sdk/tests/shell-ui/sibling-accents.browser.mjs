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
 // Upgrade an old four-cookie profile without opening the other sites.
 await context.addCookies(Object.entries(choices).map(([id,value])=>({
  name:'yws.brand.'+id+'.'+'a'.repeat(32),value,domain:'.ageofsilence.net',path:'/',secure:true,sameSite:'Lax'
 })));
 const migrated=await fixture(origins.yourspace,'yourspace',null);
 const upgraded=await context.cookies();
 assert.equal(upgraded.length,1);
 for(const [id,value] of Object.entries(choices))assert.ok(upgraded[0].value.split('|').includes(id+':'+value));
 await migrated.close();
 await context.clearCookies();
 const pages={};
 for(const [id,origin] of Object.entries(origins))pages[id]=await fixture(origin,id,choices[id]);
 for(const [id,page] of Object.entries(pages)){
  await page.locator('summary').click();
  for(const [other,accent] of Object.entries(choices))assert.equal(await page.locator(`[data-shell-product-id=${other}] rect`).evaluate(el=>getComputedStyle(el).fill),colors[accent],id+' sees '+other+' accent');
 }
 async function icon(page,id,expected){
  const [product,pixel]=await page.evaluate(async()=>{
   const icon=document.querySelector('link[data-yws-favicon]');
   const image=new Image();image.src=icon.href;await image.decode();
   const ctx=document.createElement('canvas').getContext('2d');ctx.drawImage(image,0,0);
   return [icon.dataset.ywsFavicon,Array.from(ctx.getImageData(6,5,1,1).data).slice(0,3)];
  });
  assert.equal(product,id);assert.equal('rgb('+pixel.join(', ')+')',colors[expected]);
 }
 for(const [id,p] of Object.entries(pages))await icon(p,id,choices[id]);
 const cookies=await context.cookies();
 assert.equal(cookies.length,1);
 for(const cookie of cookies){assert.equal(cookie.domain,'.ageofsilence.net');assert.equal(cookie.secure,true);assert.equal(cookie.sameSite,'Lax');assert.match(cookie.name,/^yws\.accents\.a{32}$/);for(const [id,value] of Object.entries(choices))assert.ok(cookie.value.split("|").includes(id+":"+value));}
 const restored=await fixture(origins.yourtask,'yourtask',null);
 await icon(restored,'yourtask','green');
 await restored.close();
 await pages.yourtask.evaluate(()=>document.documentElement.dataset.ywsAccent='blue');
 await pages.yourtask.waitForFunction(()=>document.cookie.includes('yourtask:blue'));
 await pages.yourspace.locator('summary').click();await pages.yourspace.locator('summary').click();
 assert.equal(await pages.yourspace.locator('[data-shell-product-id=yourtask] rect').evaluate(el=>getComputedStyle(el).fill),colors.blue,'Live change refreshed on open');
 await pages.yourtask.evaluate(()=>{delete document.documentElement.dataset.ywsAccent;document.documentElement.dataset.ywsPalette='orange';});
 await pages.yourtask.waitForFunction(()=>document.cookie.includes('yourtask:default.orange'));
 await pages.yourspace.locator('summary').click();await pages.yourspace.locator('summary').click();
 assert.equal(await pages.yourspace.locator('[data-shell-product-id=yourtask] rect').evaluate(el=>getComputedStyle(el).fill),colors.orange,'Reset shares installation palette');
 await icon(pages.yourtask,'yourtask','orange');
 await pages.yourtask.evaluate(()=>{delete document.documentElement.dataset.ywsAccentScope;delete document.documentElement.dataset.ywsAccent;document.documentElement.dataset.ywsPalette='olive'});
 await icon(pages.yourtask,'yourtask','olive');
 await context.addCookies([{name:'yws.accents.'+'a'.repeat(32),value:'yourtask:invalid-injected|yourdash:orange',domain:'.ageofsilence.net',path:'/',secure:true,sameSite:'Lax'}]);
 await pages.yourspace.locator('summary').click();await pages.yourspace.locator('summary').click();
 assert.equal(await pages.yourspace.locator('[data-shell-product-id=yourtask] rect').evaluate(el=>getComputedStyle(el).fill),colors.olive,'Reject unrecognized cookie enum');
 const isolated=await browser.newContext();
 assert.equal((await isolated.cookies()).length,0);
 await isolated.close();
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
 assert.equal((await context.cookies()).filter(c=>c.domain==='.workspace.example.test').length,1);
 const disabled=await fixture('https://dash.ageofsilence.net','yourdash','blue',false);
 assert.ok((await context.cookies()).find(c=>c.domain==='.ageofsilence.net')?.value.includes('yourdash:orange'),'Explicit disable suppresses publication');
 await disabled.evaluate(async source=>{
   window.dispose();
   document.querySelector('main').replaceChildren();
   const shell=await import(URL.createObjectURL(new Blob([source],{type:'text/javascript'})));
   shell.bindProductFavicon(document,'yourdash');
   document.documentElement.dataset.ywsAccent='purple';
 },source);
 await icon(disabled,'yourdash','purple');
 await disabled.close();
 const guest=pages.yourspace;
 await guest.evaluate(()=>{delete document.documentElement.dataset.ywsAccentScope;delete document.documentElement.dataset.ywsAccent;});
 await icon(guest,'yourspace','olive');
 assert.equal(await guest.locator('[data-shell-product-id=yourdash] rect').evaluate(el=>getComputedStyle(el).fill),colors.olive);
 await guest.evaluate(()=>{document.documentElement.dataset.ywsAccentScope='b'.repeat(32);document.documentElement.dataset.ywsAccent='green';});
 await icon(guest,'yourspace','green');
 assert.ok((await context.cookies()).some(c=>c.name==='yws.accents.'+'b'.repeat(32)&&c.value==='yourspace:green'));
 await guest.evaluate(()=>{document.documentElement.dataset.ywsAccentScope='c'.repeat(32);Object.defineProperty(document,'cookie',{get(){throw Error('disabled')},set(){throw Error('disabled')}});document.documentElement.dataset.ywsAccent='purple';});
 await icon(guest,'yourspace','purple');
 console.log('PASS sibling-origin palette sharing across four isolated origins, live reopen, default reset, enum validation, secure cookie flags, origin restrictions, explicit opt-in and disable; all network intercepted');
} finally {await browser.close();}
