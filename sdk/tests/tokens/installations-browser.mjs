import assert from 'node:assert/strict';
import {mkdtempSync,readFileSync,mkdirSync,rmSync,writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {chromium} from '@playwright/test';
import {apiKeyPaletteModule,compileInstallationCss} from '../../starter/appearance/compile-css.mjs';
import {materializePalette} from '../../packages/tokens/dist/materialize.mjs';
const root=fileURLToPath(new URL('../../',import.meta.url));
const source=JSON.parse(readFileSync(join(root,'packages/tokens/dist/palette-sources.json'),'utf8'));
const terminalStyles=':root[data-theme=terminal] {--canvas:#090909;--surface:#111111;--text:#f4f4f4;--muted:#b0b0b0;--line:#424242;}';
const scratch=mkdtempSync(join(tmpdir(),'yws-browser-profiles-'));
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH==='bundled'?undefined:(process.env.CHROMIUM_PATH||'/usr/bin/chromium'),headless:true,args:['--no-sandbox']});
const page=await browser.newPage({viewport:{width:390,height:720}});const results=[];
const rgb=hex=>{let s=hex.slice(1);if(s.length===3)s=s.split('').map(x=>x+x).join('');return 'rgb('+s.match(/../g).map(x=>parseInt(x,16)).join(', ')+')';};
try{
 for(const [palette,p] of Object.entries(source.profiles))for(const colorMode of ['light','dark','adaptive']){
  const output=join(scratch,palette+'-'+colorMode);materializePalette({palette,colorMode,output});
  const css=readFileSync(join(output,'dist/styles.css'),'utf8');
  await page.setContent('<style>'+css+'</style><main style="padding:24px;background:var(--yws-color-surface);color:var(--yws-color-text)"><h1>Workspace · Рабочее пространство Ёё</h1><button style="background:var(--yws-color-primary);color:var(--yws-color-on-primary)">Save</button><div id="brand" style="background:var(--yws-brand-tile);color:var(--yws-brand-foreground)">Brand</div></main>');
  const state=async()=>page.evaluate(()=>({canvas:getComputedStyle(document.querySelector('main')).backgroundColor,brand:getComputedStyle(document.querySelector('#brand')).backgroundColor}));
  await page.evaluate(({palette,colorMode})=>{document.documentElement.dataset.ywsPalette=palette;document.documentElement.dataset.theme=colorMode==='adaptive'?'light':colorMode;},{palette,colorMode});
  assert.equal((await state()).canvas,rgb(p[colorMode==='adaptive'?'light':colorMode]['--yws-color-surface']));
  assert.equal((await state()).brand,rgb(p.tile));
  if(colorMode==='adaptive'){
   await page.evaluate(()=>document.documentElement.dataset.theme='dark');assert.equal((await state()).canvas,rgb(p.dark['--yws-color-surface']));
   await page.emulateMedia({colorScheme:'dark'});await page.evaluate(()=>document.documentElement.dataset.theme='auto');assert.equal((await state()).canvas,rgb(p.dark['--yws-color-surface']));
   await page.emulateMedia({colorScheme:'light'});assert.equal((await state()).canvas,rgb(p.light['--yws-color-surface']));
  }else{
   await page.emulateMedia({colorScheme:colorMode==='light'?'dark':'light'});await page.evaluate(({mode})=>{document.documentElement.dataset.theme=mode;document.documentElement.dataset.ywsPalette='not-installed';},{mode:colorMode==='light'?'dark':'light'});
   assert.equal((await state()).canvas,rgb(p[colorMode]['--yws-color-surface']));
  }
  const sourceRule='.example{height:20px}@media (prefers-color-scheme:dark) and (min-width:500px){.example{height:30px}}';
  const productCss=compileInstallationCss(sourceRule,colorMode);
  const paletteModule=apiKeyPaletteModule(css,colorMode,terminalStyles);
  const {apiKeyPaletteCss}=await import('data:text/javascript,'+encodeURIComponent(paletteModule));
  await page.setContent('<style>'+apiKeyPaletteCss+productCss+'</style><div class="example" style="background:var(--yws-color-surface)"></div>');
  const sample=page.locator('.example');
  await page.evaluate(({palette,colorMode})=>{
    document.documentElement.dataset.ywsPalette=palette;
    if(colorMode==='adaptive')delete document.documentElement.dataset.theme;
    else document.documentElement.dataset.theme=colorMode;
  },{palette,colorMode});
  for(const width of [390,1000])for(const systemMode of ['light','dark']){
    await page.setViewportSize({width,height:720});
    await page.emulateMedia({colorScheme:systemMode});
    const result=await sample.evaluate(element=>{
      const style=getComputedStyle(element);
      return {color:style.backgroundColor,height:style.height,scheme:style.colorScheme};
    });
    const effectiveMode=colorMode==='adaptive'?systemMode:colorMode;
    assert.equal(result.color,rgb(p[effectiveMode]['--yws-color-surface']));
    assert.equal(result.scheme,effectiveMode);
    assert.equal(result.height,width>=500&&effectiveMode==='dark'?'30px':'20px');
  }
  await page.evaluate(()=>document.documentElement.dataset.theme='terminal');
  const terminal=await sample.evaluate(element=>{
    const style=getComputedStyle(element);
    return {color:style.backgroundColor,scheme:style.colorScheme};
  });
  if(colorMode==='adaptive') {
    assert.equal(terminal.color,'rgb(17, 17, 17)');
    assert.equal(terminal.scheme,'dark');
  } else {
    assert.doesNotMatch(apiKeyPaletteCss,/terminal/);
    assert.equal(terminal.color,rgb(p[colorMode]['--yws-color-surface']));
    assert.equal(terminal.scheme,colorMode);
  }
  // Load a real module on an isolated origin. The test never contacts a live site.
  const js=readFileSync(join(output,'dist/accent.js'),'utf8');
  await page.route('https://accent.test/**',route=>route.fulfill({contentType:'text/html',body:
    '<meta charset="utf-8"><style>'+css+'</style><div id="target"></div><script type="module">'+js+
    ';setAccentAccount("yourtask",location.search ? null : "test-member");mountAccentPicker(document.querySelector("#target"),"yourtask","ru");</script>'}));
  await page.goto('https://accent.test/');
  const picker=page.getByRole('group',{name:'Акцентный цвет'});
  await picker.waitFor();
  for(const [id,profile] of Object.entries(source.profiles)){
    await picker.locator('input[value="'+id+'"]').check();
    for(const mode of ['light','dark','auto']){
      await page.emulateMedia({colorScheme:'dark'});
      const actual=await page.evaluate(mode=>{
        document.documentElement.dataset.theme=mode;
        const css=getComputedStyle(document.documentElement);
        return ['primary','surface','on-primary'].map(key=>css.getPropertyValue('--yws-color-'+key).trim());
      },mode);
      const effective=colorMode==='adaptive'?(mode==='auto'?'dark':mode):colorMode;
      assert.deepEqual(actual,['primary','surface','on-primary'].map(k=>profile[effective]['--yws-color-'+k]));
    }
  }
  await page.goto("https://accent.test/?guest");
  await picker.waitFor();
  assert.equal(await picker.locator("input:checked").inputValue(),"default");
  await page.goto("https://accent.test/");
  await page.reload();
  await picker.waitFor();
  assert.equal(await picker.locator('input:checked').inputValue(),Object.keys(source.profiles).at(-1));
  await picker.locator('input[value=default]').check();
  assert.equal(await page.evaluate(()=>document.documentElement.hasAttribute('data-yws-accent')),false);
  await page.unroute('https://accent.test/**');
  results.push({palette,colorMode,result:'PASS'});
 }
 const evidence=join(root,'dist/evidence/v1.6.0');mkdirSync(evidence,{recursive:true});writeFileSync(join(evidence,'installations-browser.json'),JSON.stringify(results,null,2)+'\n');
 console.log('PASS '+results.length+' materialized browser profiles: default palette, five personal accents, reload and reset, locked mode, adaptive explicit/system mode, singleton brand colors, server palette, native controls, Wiki terminal and compiled responsive product CSS');
}finally{await browser.close();rmSync(scratch,{recursive:true,force:true});}
