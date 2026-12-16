import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { Html, raw, esc, html, avatarInitials, isRecord } from '../../packages/core/dist/index.js';

test('SSR templates escape hostile text and attributes, with explicit trusted markup', () => {
  const attack = `<img src=x onerror="alert('x')">&`;
  assert.equal(esc(attack), '&lt;img src=x onerror=&quot;alert(&#39;x&#39;)&quot;&gt;&amp;');
  assert.equal(html`<p title="${attack}">${attack}</p>`.value, `<p title="${esc(attack)}">${esc(attack)}</p>`);
  assert.equal(html`<ul>${[html`<li>${attack}</li>`, null, undefined, false, 0, true]}</ul>`.value, `<ul><li>${esc(attack)}</li>0true</ul>`);
  assert.equal(String(raw('<b>trusted</b>')), '<b>trusted</b>');
  assert.ok(html`nested ${raw('<i>ok</i>')}` instanceof Html);
  assert.equal(esc({value: '<b>untrusted</b>'}), '[object Object]');
});

test('initials preserve the explicit SSR and client strategies', () => {
  assert.equal(avatarInitials('  Иван Петров  ', 'compact'), 'ИВ');
  assert.equal(avatarInitials('  Иван Петров  ', 'words'), 'ИП');
  assert.equal(avatarInitials('Jane Mary Smith', 'words'), 'JM');
  assert.equal(avatarInitials('Jane Mary Smith', 'compact'), 'JA');
  assert.equal(avatarInitials('@a-b', 'compact'), 'AB');
  assert.equal(avatarInitials('李 雷', 'words'), '李雷');
  assert.equal(avatarInitials('   ', 'words'), '?');
  assert.equal(avatarInitials('?!', 'compact'), '?');
  assert.equal(avatarInitials('', 'compact', ''), '');
  assert.equal(avatarInitials('😀 Person', 'words-codepoints', ''), '😀P');
  assert.equal(avatarInitials('', 'words-codepoints', ''), '');
});


test('record guard accepts non-array objects and rejects primitives, null and arrays', () => {
  for (const value of [null, undefined, false, true, 0, 1, NaN, '', 'text', 1n, Symbol('record'), [], [{}], () => ({})]) {
    assert.equal(isRecord(value), false);
  }
  for (const value of [{}, { id: 'one' }, Object.create(null), new Date(0), new Map(), new String('boxed')]) {
    assert.equal(isRecord(value), true);
  }
});

test('export map supports native ESM and Node require(ESM) consumers', async () => {
  const {createRequire} = await import('node:module');
  const require = createRequire(new URL('../../packages/core/package.json', import.meta.url));
  assert.equal(require('@yourworkspace/core').isRecord({}), true);
});
