import assert from 'node:assert/strict';
import {test} from 'node:test';
import {fileURLToPath} from 'node:url';
import {productPath,productsRoot} from '../../scripts/product-path.mjs';

test('external consumer root is configurable while internal SDK destinations remain local',()=>{
 const previous=process.env.YWS_PRODUCTS_ROOT;
 try {
  process.env.YWS_PRODUCTS_ROOT='/tmp/sdk-consumers';
  assert.equal(productsRoot(),'/tmp/sdk-consumers');
  assert.equal(productPath('YourTask/apps/web'),'/tmp/sdk-consumers/YourTask/apps/web');
  assert.equal(productPath('shared-sdk/packages/ui'),fileURLToPath(new URL('../../packages/ui',import.meta.url)));
  assert.throws(()=>productPath('../other'));
  assert.throws(()=>productPath('/etc/passwd'));
 } finally {
  if(previous===undefined)delete process.env.YWS_PRODUCTS_ROOT;
  else process.env.YWS_PRODUCTS_ROOT=previous;
 }
});
