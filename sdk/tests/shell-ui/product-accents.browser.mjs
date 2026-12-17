import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {chromium} from '@playwright/test';
import {renderProductSwitcher} from '../../packages/shell-ui/dist/shell-ui.js';

const source=readFileSync(new URL('../../packages/shell-ui/dist/shell-ui.js',import.meta.url),'utf8');
const css=readFileSync(new URL('../../packages/tokens/dist/styles.css',import.meta.url),'utf8');
const ids=['yourspace','yourdash','yourtask','yourwiki'];
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium',headless:true,args:['--no-sandbox']});
try {
 const page=await browser.newPage();
 await page.route('https://switcher.test/**',route=>route.fulfill({contentType:'text/html',body:'<style>'+css+'</style><main></main>'}));
 await page.goto('https://switcher.test/');
 await page.evaluate(source=>import(URL.createObjectURL(new Blob([source],{type:'text/javascript'}))).then(module=>{window.shell=module;}),source);
 const mark=(id)=>page.locator(`[data-shell-product-id="${id}"] .appswitch-logo rect`);
 for (const currentId of ids) {
  const html=renderProductSwitcher({currentId,products:ids.map(id=>({id,name:id,href:id==='yourwiki'?'https://remote.test/':'/'+id})),label:'Services',openLabel:'Open',currentLabel:'Current'});
  await page.evaluate(html=>{
   window.dispose?.();
   document.documentElement.dataset.ywsAccentScope='a'.repeat(32);
   document.querySelector('main').innerHTML=html;
   localStorage.setItem('yws.brand.yourdash.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa','orange');
   localStorage.setItem('yws.brand.yourtask.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa','green');
   localStorage.setItem('yws.brand.yourwiki.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa','purple');
   window.dispose=window.shell.bindShellMenu(document.querySelector('details'));
  },html);
  for(const [accent,color] of [['blue','rgb(12, 92, 171)'],['orange','rgb(154, 70, 39)'],['purple','rgb(113, 71, 164)'],['green','rgb(71, 123, 25)']]) {
   await page.evaluate(accent=>document.documentElement.dataset.ywsAccent=accent,accent);
   assert.equal(await mark(currentId).evaluate(el=>getComputedStyle(el).fill),color,currentId+' current dropdown accent');
   assert.equal(await page.locator('summary .appswitch-logo rect').evaluate(el=>getComputedStyle(el).fill),color,currentId+' trigger accent');
  }
  if(currentId!=='yourdash')assert.equal(await mark('yourdash').evaluate(el=>getComputedStyle(el).fill),'rgb(154, 70, 39)');
  if(currentId!=='yourtask')assert.equal(await mark('yourtask').evaluate(el=>getComputedStyle(el).fill),'rgb(71, 123, 25)');
  if(currentId!=='yourwiki')assert.equal(await mark('yourwiki').evaluate(el=>getComputedStyle(el).fill),'rgb(86, 84, 73)','Cross-origin preference must not use a local value');
  if(currentId!=='yourdash'){
   await page.evaluate(()=>{localStorage.setItem('yws.brand.yourdash.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa','blue');window.dispatchEvent(new StorageEvent('storage',{key:'yws.brand.yourdash.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',newValue:'blue'}));});
   assert.equal(await mark('yourdash').evaluate(el=>getComputedStyle(el).fill),'rgb(12, 92, 171)');
  }
  await page.evaluate(()=>delete document.documentElement.dataset.ywsAccent);
  assert.equal(await mark(currentId).evaluate(el=>getComputedStyle(el).fill),'rgb(86, 84, 73)','Reset restores installation color');
 }
 const custom=renderProductSwitcher({currentId:'custom',products:[{id:'custom',name:'Custom',href:'/',logo:'/custom.svg'}],label:'Services',openLabel:'Open',currentLabel:'Current'});
 assert.match(custom,/<img class="appswitch-logo"/);
 assert.doesNotMatch(renderProductSwitcher({currentId:'__proto__',products:[{id:'__proto__',name:'Unknown',href:'/'}],label:'Services',openLabel:'Open',currentLabel:'Current'}),/\[object Object\]/);
 console.log('PASS four service marks, live accents, reset, distinct same-origin preferences, storage updates, cross-origin isolation and custom logo fallback');
} finally {await browser.close();}
