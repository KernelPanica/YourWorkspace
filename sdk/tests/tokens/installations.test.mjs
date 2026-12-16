import assert from 'node:assert/strict';
import {mkdtempSync,readFileSync,readdirSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import test from 'node:test';
import {materializePalette} from '../../packages/tokens/dist/materialize.mjs';
const root=new URL('../../packages/tokens/',import.meta.url);
const source=JSON.parse(readFileSync(new URL('dist/palette-sources.json',root),'utf8'));
const scratch=mkdtempSync(join(tmpdir(),'yws-profiles-'));
const contrast=(a,b)=>{const lum=x=>(x.length===4?x.slice(1).split('').map(v=>v+v).join(''):x.slice(1)).match(/../g).map(c=>parseInt(c,16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((s,v,i)=>s+v*[.2126,.7152,.0722][i],0);const x=lum(a),y=lum(b);return(Math.max(x,y)+.05)/(Math.min(x,y)+.05);};
for(const [palette,p] of Object.entries(source.profiles)) for(const mode of ['light','dark','adaptive']) test(`${palette}/${mode}: isolated materialized package and contrast`,async()=>{
 const output=join(scratch,palette+'-'+mode);
 const result=materializePalette({palette,colorMode:mode,output});
 assert.equal(result.palette,palette);
 const css=readFileSync(join(output,'dist/styles.css'),'utf8');
 assert.equal(css.includes('[data-yws-palette'),false);
 assert.equal(css.includes('prefers-color-scheme'),mode==='adaptive');
 if(mode!=='adaptive'){assert.equal(css.includes('data-theme='),false);assert.equal(css.includes('data-yws-theme='),false);}
 assert.equal(readdirSync(join(output,'dist')).includes('palette-sources.json'),false);
 assert.equal(readdirSync(join(output,'dist')).includes('materialize.mjs'),false);
 const runtime=readFileSync(join(output,'dist/palettes.js'),'utf8');
 for(const other of Object.keys(source.profiles)) if(other!==palette) assert.equal(runtime.includes(JSON.stringify(other)),false);
 const api=await import(pathToFileURL(join(output,'dist/palettes.js')));
 assert.deepEqual(api.installationProfile,result);
 assert.equal(api.resolvePalette(),palette);
 assert.throws(()=>api.resolvePalette('invalid'),/fixed at build time/);
 for(const theme of mode==='adaptive'?['light','dark']:[mode]){
  const c=name=>p[theme]['--yws-color-'+name];
  for(const surface of ['surface','surface-raised','surface-hover']){
   for(const text of ['text','text-secondary'])assert.ok(contrast(c(text),c(surface))>=4.5,`${palette}/${theme} ${text} on ${surface}`);
   for(const edge of ['focus','border-strong'])assert.ok(contrast(c(edge),c(surface))>=3,`${palette}/${theme} ${edge} on ${surface}`);
  }
  assert.ok(contrast(c('on-primary'),c('primary'))>=4.5);
  assert.ok(contrast(c('primary-soft'),c('primary-muted'))>=4.5);
 }
 assert.ok(contrast(p.tile,p.foreground)>=4.5);
});
test('unknown configuration fails without modifying source; defaults and pristine multi-target builds work',()=>{
 assert.throws(()=>materializePalette({palette:'invalid',output:join(scratch,'invalid')}),/Unknown palette/);
 assert.throws(()=>materializePalette({colorMode:'invalid',output:join(scratch,'invalid')}),/Unknown color mode/);
 const output=join(scratch,'default');assert.equal(materializePalette({output}).palette,'olive');
 assert.throws(()=>materializePalette({packageRoot:output}),/pristine/);
});
process.on('exit',()=>rmSync(scratch,{recursive:true,force:true}));

test('orange keeps a warm light canvas and graphite dark canvas', () => {
  assert.equal(source.profiles.orange.light['--yws-color-surface-subtle'], '#FAEADC');
  assert.equal(source.profiles.orange.light['--yws-color-primary-muted'], '#F9E4D4');
  for (const [mode, color] of [['light', '#FFFAF5'], ['dark', '#1C1E21']]) {
    const theme = source.profiles.orange[mode];
    assert.equal(theme['--yws-color-surface'], color);
    assert.equal(theme['--yws-brand-surface'], color);
  }
});
