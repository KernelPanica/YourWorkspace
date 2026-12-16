import { strict as assert } from 'node:assert';
import { createHash } from 'node:crypto';
import { test } from 'node:test';
import { ApiKeyError, createApiKeyService, hashApiKey } from '../dist/index.js';
function fixture(overrides = {}) {
  const rows = new Map();
  let time = 1700000000123, eligible = true, allowed = true;
  const calls = [];
  const options = {
    prefix: 'yse_', catalog: { wiki: { operations: ['read', 'resolve'], minTtlSeconds: 3600, ttlStepSeconds: 3600, maxTtlSeconds: 604800 } },
    now: () => time,
    authorizeIssue: (actor, grant) => { calls.push(['issue', actor, grant]); return allowed; },
    authorizeRevoke: (actor, id) => { calls.push(['revoke', actor, id]); return allowed; },
    ownerEligible: () => eligible,
    persist: row => { calls.push(['persist', row]); rows.set(row.tokenHash, structuredClone(row)); },
    findByHash: hash => rows.get(hash),
    markRevoked: (id, now) => { const row = [...rows.values()].find(row => row.id === id && row.revokedAt === null); if (!row) return false; row.revokedAt = now; return true; },
    ...overrides,
  };
  return { service: createApiKeyService(options), options, rows, calls, setTime: value => time = value, eligible: value => eligible = value, allowed: value => allowed = value };
}
const grant = { audience: 'wiki', operations: ['resolve', 'read'], ttlSeconds: 3600 };
const request = { audience: 'wiki', operation: 'read' };
const code = value => error => error instanceof ApiKeyError && error.code === value;

test('issues random opaque token, UUID and legacy hash; storage never receives plaintext', () => {
  const f = fixture();
  const first = f.service.issue('admin', grant), second = f.service.issue('admin', grant);
  assert.match(first.token, /^yse_[A-Za-z0-9_-]{43}$/);
  assert.equal(Buffer.from(first.token.slice(4), 'base64url').length, 32);
  assert.match(first.key.id, /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
  assert.notEqual(first.token, second.token); assert.notEqual(first.key.id, second.key.id);
  assert.equal(hashApiKey(first.token), createHash('sha256').update(first.token).digest('hex'));
  const row = f.rows.get(hashApiKey(first.token));
  assert.equal(row.ownerId, 'admin'); assert.equal(row.expiresAt, 1700003600000);
  assert.deepEqual(row.operations, ['read', 'resolve']);
  assert.equal(JSON.stringify([...f.rows.values()]).includes(first.token), false);
  assert.equal('tokenHash' in first.key, false);
  assert.equal(f.service.verify(first.token, request).active, true);
  first.key.operations.length = 0;
  assert.equal(f.service.verify(first.token, request).active, true);
});
test('authorization and owner eligibility deny before persistence', () => {
  const f = fixture(); f.allowed(false);
  assert.throws(() => f.service.issue('admin', grant), code('forbidden'));
  f.allowed(true); f.eligible(false);
  assert.throws(() => f.service.issue('admin', grant), code('forbidden'));
  assert.equal(f.rows.size, 0);
});
test('invalid grants reject unknown/duplicate/empty scopes and TTL outside product policy', () => {
  const f = fixture();
  for (const bad of [{audience:'other'}, {operations:[]}, {operations:new Array(1)}, {operations:['read','read']}, {operations:['unknown']}, {ttlSeconds:0}, {ttlSeconds:3601}, {ttlSeconds:605000}, {ttlSeconds:NaN}, {ttlSeconds:Infinity}])
    assert.throws(() => f.service.issue('admin', {...grant,...bad}), code('invalid_request'));
  assert.equal(f.rows.size, 0);
});
test('invalid catalog and omitted adapter callbacks fail at construction', () => {
  const f = fixture();
  for (const field of ['authorizeIssue','authorizeRevoke','persist','findByHash','markRevoked','ownerEligible'])
    assert.throws(() => createApiKeyService({...f.options,[field]:undefined}), TypeError);
  for (const catalog of [{}, {wiki:{operations:['read','read'],maxTtlSeconds:1}}, {wiki:{operations:new Array(1),maxTtlSeconds:1}}, {wiki:{operations:['read'],maxTtlSeconds:0}}, {wiki:{operations:['read'],maxTtlSeconds:1,minTtlSeconds:2}}])
    assert.throws(() => createApiKeyService({...f.options,catalog}), code('invalid_request'));
  for (const prefix of ['.*', undefined, null, 123]) assert.throws(() => createApiKeyService({...f.options,prefix}), code('invalid_request'));
});
test('verification fails closed on malformed token, wrong audience/operation, unknown hash', () => {
  const f = fixture(), {token} = f.service.issue('admin', grant);
  for (const bad of [null, {}, '', 'Bearer '+token, token+'x', 'abc_'+token.slice(4), 'yse_'+'!'.repeat(43)]) assert.deepEqual(f.service.verify(bad,request),{active:false});
  assert.deepEqual(f.service.verify(token,{audience:'other',operation:'read'}),{active:false});
  assert.deepEqual(f.service.verify(token,{audience:'wiki',operation:'write'}),{active:false});
  assert.deepEqual(f.service.verify('yse_'+'A'.repeat(43),request),{active:false});
  const limited=f.service.issue('admin',{...grant,operations:['resolve']});
  assert.deepEqual(f.service.verify(limited.token,request),{active:false});
});
test('live eligibility, exact expiry and revocation immediately disable existing token', () => {
  const f = fixture(), {token,key} = f.service.issue('admin',grant);
  f.eligible(false); assert.deepEqual(f.service.verify(token,request),{active:false});
  f.eligible(true); f.setTime(key.expiresAt-1); assert.equal(f.service.verify(token,request).active,true);
  f.setTime(key.expiresAt); assert.deepEqual(f.service.verify(token,request),{active:false});
  f.setTime(key.createdAt); f.service.revoke('another-admin',key.id);
  assert.deepEqual(f.service.verify(token,request),{active:false});
  assert.throws(()=>f.service.revoke('another-admin',key.id),code('not_found'));
});
test('revoke authorization precedes missing lookup and cannot revoke on denial', () => {
  const f=fixture(), {token,key}=f.service.issue('admin',grant); f.allowed(false);
  assert.throws(()=>f.service.revoke('member','missing'),code('forbidden'));
  assert.throws(()=>f.service.revoke('member',key.id),code('forbidden'));
  assert.equal(f.service.verify(token,request).active,true);
});
test('legacy persisted exact hash is accepted with no reissue', () => {
  const f=fixture(), token='yse_'+'a'.repeat(43);
  f.rows.set(hashApiKey(token),{id:'legacy-id',ownerId:'admin',audience:'wiki',operations:['read'],createdAt:1700000000000,expiresAt:1700003600000,revokedAt:null,tokenHash:hashApiKey(token)});
  assert.equal(f.service.verify(token,request).active,true);
});
test('corrupt persisted lifecycle/scope/hash records fail closed', () => {
  for(const bad of [{tokenHash:'f'.repeat(64)},{revokedAt:undefined},{expiresAt:NaN},{createdAt:1700000000999},{operations:['read','read']},{operations:['read','unknown']},{ownerId:''},{audience:'other'}]) {
    const f=fixture(), {token}=f.service.issue('admin',grant), row=f.rows.get(hashApiKey(token));
    Object.assign(row,bad); assert.deepEqual(f.service.verify(token,request),{active:false});
  }
});
test('adapter failures propagate; failed persistence never returns a token', () => {
  const failure=new Error('storage failed');
  assert.throws(()=>fixture({persist:()=>{throw failure;}}).service.issue('admin',grant),error=>error===failure);
  assert.throws(()=>fixture({authorizeIssue:()=>{throw failure;}}).service.issue('admin',grant),error=>error===failure);
  assert.throws(()=>fixture({findByHash:()=>{throw failure;}}).service.verify('yse_'+'a'.repeat(43),request),error=>error===failure);
});
test('asynchronous authorization, storage and eligibility callbacks are rejected', () => {
  for(const overrides of [{authorizeIssue:async()=>true},{persist:async()=>{}},{ownerEligible:async()=>true}])
    assert.throws(()=>fixture(overrides).service.issue('admin',grant),TypeError);
  assert.throws(()=>fixture({findByHash:async()=>undefined}).service.verify('yse_'+'a'.repeat(43),request),TypeError);
  assert.throws(()=>fixture({authorizeRevoke:async()=>true}).service.revoke('admin','id'),TypeError);
  assert.throws(()=>fixture({markRevoked:async()=>true}).service.revoke('admin','id'),TypeError);
});
