import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import test from "node:test";
const css = readFileSync(new URL("../../packages/tokens/src/styles.css", import.meta.url), "utf8");
const values = selector => Object.fromEntries([...css.slice(css.indexOf(selector)).split("}")[0].matchAll(/(--yws-[\w-]+):\s*([^;]+);/g)].map(([,name,value])=>[name,value.trim()]));
const light = values(':root, [data-yws-theme="light"]');
const dark = {...light, ...values(':root[data-theme="dark"]')};
const linear = value => value <= .04045 ? value / 12.92 : ((value + .055) / 1.055) ** 2.4;
const luminance = value => { const rgb = value.replace('#', '').match(/../g).map(hex=>linear(parseInt(hex,16)/255)); return rgb[0]*.2126 + rgb[1]*.7152 + rgb[2]*.0722; };
const contrast = (a,b) => {const x=luminance(a), y=luminance(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);};
for (const [theme,tokens] of Object.entries({light,dark})) {
  test(`${theme}: readable text, primary actions, focus and control borders`,()=>{
    const color = name=>tokens['--yws-color-'+name];
    for (const surface of ['surface','surface-raised','surface-hover']) {
      for (const text of ['text','text-secondary']) assert.ok(contrast(color(text),color(surface))>=4.5, `${theme} ${text} on ${surface}`);
      for (const edge of ['focus','border-strong']) assert.ok(contrast(color(edge),color(surface))>=3, `${theme} ${edge} on ${surface}`);
    }
    assert.ok(contrast(color('on-primary'),color('primary'))>=4.5);
    assert.ok(contrast(color('primary-soft'),color('primary-muted'))>=4.5);
    assert.ok(contrast(tokens['--yws-brand-cream'],tokens['--yws-brand-olive'])>=4.5);
  });
}
test('auto dark theme keeps the explicit dark mapping',()=>{
  const auto=values(':root[data-theme="auto"]');
  assert.deepEqual(auto, values(':root[data-theme="dark"]'));
});
