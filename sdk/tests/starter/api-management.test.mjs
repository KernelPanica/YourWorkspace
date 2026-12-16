import test from 'node:test';
import assert from 'node:assert/strict';
import {runInNewContext} from 'node:vm';
import {apiKeyThemeScript,submitApiKeyForm} from '../../starter/api-keys/management.ts';
const id='003a21c5-ee02-4ff7-ac2f-b82d3f32cc17';
test('valid actions run exactly one authorized product operation and await durable completion',async()=>{
  const calls=[];
  const actions={issue:async(label)=>{calls.push(label);return 'issued';},revoke:async key=>{calls.push(key);}};
  assert.deepEqual(await submitApiKeyForm({action:'issue',label:' job ',expiresAt:'2099-12-01T10:00'},actions),{kind:'issued',token:'issued'});
  assert.deepEqual(await submitApiKeyForm({action:'revoke',id},actions),{kind:'revoked'});
  assert.deepEqual(calls,['job',id]);
  for(const body of [null,{action:'issue',label:'',expiresAt:'2099-12-01T10:00'},{action:'revoke',id,label:'mixed'},{action:'revoke',id:'invalid'},{action:'issue',label:'test',expiresAt:'2099-02-31T12:05'}]){
    assert.equal((await submitApiKeyForm(body,actions)).kind,'invalid');
  }
  assert.equal(calls.length,2);
});

test('fixed profiles enforce the installed theme without reading personal preferences',()=>{
  for (const mode of ['light','dark']) {
    const dataset = {};
    runInNewContext(apiKeyThemeScript('YourWiki', mode), {document:{documentElement:{dataset}}});
    assert.equal(dataset.theme, mode);
  }
});

test('API follows the personal accent independently of locked brightness',()=>{
 for (const product of ['YourTask','YourWiki','YourSpace','YourDash']) {
  const dataset={};
  runInNewContext(apiKeyThemeScript(product,'dark'),{document:{documentElement:{dataset}},localStorage:{getItem:k=>k==='yws.'+product.toLowerCase()+'.accent'?'green':null}});
  assert.deepEqual(dataset,{theme:'dark',ywsAccent:'green'});
 }
});
