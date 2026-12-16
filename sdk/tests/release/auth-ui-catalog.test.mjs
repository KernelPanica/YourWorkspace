import assert from 'node:assert/strict';
import {test} from 'node:test';
import {fileURLToPath} from 'node:url';
import {readFileSync} from 'node:fs';
import {publicCatalog} from '../../scripts/component-catalog.mjs';
test('public catalog discovers auth forms and the shipped example uses public exports',()=>{
 const pkg=publicCatalog([fileURLToPath(new URL('../../packages/auth-ui/',import.meta.url))],'1.7.0').packages[0];
 assert.equal(pkg.name,'@yourworkspace/auth-ui');
 for(const name of ['loginCard','invitationCard','invitationCreateForm'])assert.ok(pkg.exports.some(item=>item.name===name&&item.kind==='value'));
 assert.ok(pkg.entryPoints.includes('./auth.css'));
 const example=readFileSync(new URL('../../examples/integrated-auth.ts',import.meta.url),'utf8');
 assert.match(example,/from '@yourworkspace\/auth-ui'/);assert.doesNotMatch(example,/packages\//);
});
