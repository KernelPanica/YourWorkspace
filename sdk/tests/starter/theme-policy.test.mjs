import test from 'node:test';
import assert from 'node:assert/strict';
import {resolveTheme} from '../../starter/appearance/theme.ts';
test('installation, user and system theme precedence',()=>{
 for (const dark of [true,false]) {
   for (const preference of ['auto','system',undefined,null,'unknown'])
     assert.equal(resolveTheme('adaptive',preference,dark),dark?'dark':'light');
   for (const manual of ['light','dark']) assert.equal(resolveTheme('adaptive',manual,dark),manual);
   assert.equal(resolveTheme('adaptive','terminal',dark,'terminal'),'terminal');
   assert.equal(resolveTheme('adaptive','terminal',dark),dark?'dark':'light');
   for (const fixed of ['light','dark']) assert.equal(resolveTheme(fixed,'terminal',dark,'terminal'),fixed);
 }
});
