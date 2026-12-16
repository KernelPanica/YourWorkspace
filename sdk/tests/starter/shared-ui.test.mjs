import assert from 'node:assert/strict';
import {test} from 'node:test';
import {compileInstallationCss} from '../../starter/appearance/compile-css.mjs';
import {directorySearch} from '../../starter/ui/directory-search.ts';
import {noticeRole,submissionGuard} from '../../starter/ui/interactions.ts';

test('one compiler retains regular CSS and applies only the selected installation scheme',()=>{
  const css = `@charset "UTF-8"; @layer components;
  /* a comment with { and } */
  html[data-yws-theme="light"], .shared:is(.a,.b) { color: #234; }
  html[data-theme=dark] .dark { color: #fea; }
  @media (prefers-color-scheme: dark) and (min-width: 500px), print {
    .responsive { color-scheme: dark light !important; color: #bbb; }
  }
  @media (prefers-color-scheme: light) { .mode { background: white; } }
  @supports (display:grid) {
    :root:not([data-theme=dark]) .hint { content: "color-scheme: dark"; }
    .image { background:url("data:image/svg+xml,{data}"); }
  }
  @keyframes spin { from {transform:none} to {transform: rotate(1turn)} }`;
  assert.equal(compileInstallationCss(css,'adaptive'),css);
  const fixed = compileInstallationCss(css,'dark');
  assert.match(fixed,/@charset "UTF-8"; @layer components;/);
  assert.match(fixed,/\.shared:is\(\.a,\.b\)/);
  assert.match(fixed,/\.dark \{ color: #fea; \}/);
  assert.match(fixed,/@media \(min-width: 500px\), print/);
  assert.match(fixed,/color-scheme: dark !important/);
  assert.match(fixed,/data:image\/svg\+xml,\{data\}/);
  assert.match(fixed,/@keyframes spin/);
  assert.doesNotMatch(fixed,/prefers-color-scheme|data-yws-theme="light"|\.hint|\.mode/);
  const light=compileInstallationCss(css,'light');
  assert.match(light,/@media print/);
  assert.match(light,/\.hint \{ content: "color-scheme: dark"; \}/);
  assert.doesNotMatch(light,/\.dark|prefers-color-scheme/);
});

test('same search results for names, nicknames and logins in each authorized projection',()=>{
  const person={
    displayName:'Михаил',fullName:'Ёлкин Михаил',nickname:'Café',username:'mixlead',
    city:'Белград', guild:'Жабы', email:'secret@example.test',
  };
  const authorized=[person,{displayName:'Другой участник'},{username:'mixlead',masked:['username']}];
  for(const query of [' МИХАИЛ ', 'Ёлкин', ' cafe\u0301 ', '@MIXLEAD']) {
    assert.deepEqual(authorized.filter(directorySearch(query)),[person]);
  }
  for(const query of ['Белград','Жабы','secret@example.test','@','Ёлкин Café']) {
    assert.deepEqual(authorized.filter(directorySearch(query)),[]);
  }
  assert.deepEqual(authorized.filter(directorySearch('  ')),authorized);
});

test('guard blocks two immediate requests and releases after failure',async()=>{
  const guard=submissionGuard();
  let called=0, reject;
  const first=guard.run(()=>new Promise((_resolve,fail)=>{called++;reject=fail;}));
  assert.equal(guard.busy,true);
  assert.equal(await guard.run(async()=>called++),undefined);
  assert.equal(called,1);
  reject(new Error('retry'));
  await assert.rejects(first,/retry/);
  assert.equal(guard.busy,false);
  assert.equal(await guard.run(async()=>++called),2);
  assert.equal(noticeRole('error'),'alert');
  assert.equal(noticeRole('info'),'status');
});
