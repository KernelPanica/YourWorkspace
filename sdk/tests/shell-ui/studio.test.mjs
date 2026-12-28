import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { appearanceChoices, bindPopupMenu, renderShellIcon, renderStudioIcon, studioIconPath } from '../../packages/shell-ui/dist/shell-ui.js';

const root = new URL('../../packages/shell-ui/', import.meta.url);
const asset = path => readFileSync(new URL(path, root));
const manifest = JSON.parse(asset('icon-map.json'));

test('every configured icon resolves offline to a path in both styles', () => {
  for (const name of Object.keys(manifest)) {
    for (const filled of [false, true]) {
      assert.match(studioIconPath(name, filled), /^[Mm][MmLlHhVvCcSsQqTtAaZz0-9., +\-]+$/, name);
    }
  }
  assert.notEqual(studioIconPath('User'), studioIconPath('User', true));
  for (const role of ['profile', 'settings', 'logout', 'chevron', 'check']) {
    assert.match(renderShellIcon(role), /aria-hidden="true"/);
  }
  assert.equal(studioIconPath('not-in-the-catalog'), '');
  assert.equal(renderStudioIcon('constructor'), '');
});

test('SVGs respect sizes and do not introduce a second accessible label', () => {
  const icon = renderStudioIcon('Link', 16.4, false, 'compact');
  assert.match(icon, /class="yw-icon compact" width="16" height="16"/);
  assert.match(icon, /viewBox="0 0 20 20" fill="currentColor"/);
  assert.match(icon, /aria-hidden="true" focusable="false"/);
  assert.match(renderStudioIcon('User', NaN), /width="20"/);
  assert.match(renderStudioIcon('User', -5), /width="1"/);
  assert.match(renderStudioIcon('User', 1024), /width="256"/);
});

test('portable CSS resolves the two local Golos subsets and both licenses ship', () => {
  const css = asset('dist/shell-ui.css').toString();
  for (const language of ['latin', 'cyrillic']) {
    const file = `fonts/golos-text-${language}-wght-normal.woff2`;
    assert.ok(css.includes(`url("./${file}")`));
    assert.equal(asset(`dist/${file}`).subarray(0, 4).toString(), 'wOF2');
    assert.deepEqual(asset(`src/${file}`), asset(`dist/${file}`));
  }
  assert.match(asset('dist/fonts/Golos-Text-OFL.txt').toString(), /SIL Open Font License/);
  assert.match(asset('dist/Fluent-LICENSE.txt').toString(), /Microsoft Corporation/);
});

function luminance(hex) {
  const values = hex.match(/[\da-f]{2}/gi).map(pair => parseInt(pair,16)/255);
  const [r,g,b] = values.map(value => value <= .04045 ? value / 12.92 : ((value+.055)/1.055)**2.4);
  return .2126*r + .7152*g + .0722*b;
}
test('all primary button text and background pairs meet 4.5:1 for both schemes', () => {
  const css = asset('dist/shell-ui.css').toString().replace(/\s/g, '');
  const accents = Array.from(css.matchAll(/--yw-tint:light-dark\(#[\da-f]{6},(#[\da-f]{6})\);--yw-brand:light-dark\((#[\da-f]{6}),var\(--yw-tint\)\);/gi));
  assert.equal(accents.length, 5);
  assert.ok(css.includes('--yw-on:light-dark(#fff,#101826)'));
  for (const [, dark, light] of accents) {
    assert.ok((luminance(dark) + .05)/(luminance('#101826') + .05) >= 4.5, dark);
    assert.ok(1.05/(luminance(light) + .05) >= 4.5, light);
  }
});

test('uncovering the profile button does not open a menu over a returning board', () => {
  const doc = new EventTarget();
  const element = () => Object.assign(new EventTarget(), {
    ownerDocument: doc, classList: { toggle() {} }, setAttribute() {},
    contains(node) { return this === node; }
  });
  const button = element();
  const panel = Object.assign(element(), { hidden: true });
  const unbind = bindPopupMenu(button, panel, { hover: true });
  const mouse = name => button.dispatchEvent(Object.assign(new Event(name), { pointerType: 'mouse', buttons: 0 }));
  mouse('pointerenter');
  assert.equal(panel.hidden, true);
  mouse('pointermove');
  assert.equal(panel.hidden, false);
  mouse('click');
  mouse('click');
  mouse('pointermove');
  assert.equal(panel.hidden, true);
  unbind();
});

test('adaptive theme choices have distinct labels, native values and icons', () => {
  assert.deepEqual(appearanceChoices.map(item => item.value), ['system', 'light', 'dark']);
  for (const language of ['ru', 'en']) assert.equal(new Set(appearanceChoices.map(item => item[language])).size, 3);
  assert.equal(new Set(appearanceChoices.map(item => studioIconPath(item.icon))).size, 3);
  for (const item of appearanceChoices) assert.ok(studioIconPath(item.icon));
});
