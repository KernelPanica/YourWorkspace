import assert from 'node:assert/strict';
import { test } from 'node:test';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createPublicCache } from '../src/public-cache.js';
import { createCache } from '../src/integrated.js';

const options = { namespace: 'public', provider: 'integrated', createCache, env: {} };

test('public helper lazily creates one selected provider and delegates string contract', async () => {
  let calls = 0;
  const cache = createPublicCache({ ...options, createCache: async config => { calls++; return createCache(config); } });
  assert.equal(calls, 0);
  assert.deepEqual(await Promise.all([cache.get('missing'), cache.get('missing')]), [null, null]);
  assert.equal(calls, 1);
  await cache.set('key', 'value', 5);
  assert.equal(await cache.get('key'), 'value');
  await cache.delete('key'); assert.equal(await cache.get('key'), null);
  await cache.close(); await cache.close();
  await assert.rejects(cache.get('key'), { code: 'CACHE_CLOSED' });
});

test('public helper fail-soft errors are sanitized, cooldown prevents connection storms and retry recovers', async () => {
  let calls = 0; let now = 0;
  const cache = createPublicCache({ ...options, retryMs: 100, clock: () => now, createCache: async config => {
    calls++; if (calls === 1) throw Error('redis://secret@server:6379'); return createCache(config);
  } });
  await assert.rejects(cache.get('key'), error => error.code === 'CACHE_UNAVAILABLE' && !error.stack.includes('secret'));
  await assert.rejects(cache.get('key'), { code: 'CACHE_UNAVAILABLE' });
  assert.equal(calls, 1);
  now = 100;
  await cache.set('key', 'recovered', 1);
  assert.equal(await cache.get('key'), 'recovered'); assert.equal(calls, 2);
  await cache.close();
});

test('close waits for opening, closes late client exactly once, and never opens afterward', async () => {
  let resolve; let closes = 0;
  const cache = createPublicCache({ ...options, createCache: () => new Promise(done => { resolve = done; }) });
  const pending = cache.get('key');
  await Promise.resolve();
  const closing = cache.close(); const repeated = cache.close();
  resolve({ get: async () => 'late', set: async () => {}, delete: async () => {}, close: async () => { closes++; } });
  await Promise.all([closing, repeated]);
  await assert.rejects(pending, { code: 'CACHE_CLOSED' });
  assert.equal(closes, 1);
});

test('configuration rejects runtime provider changes and invalid Redis URLs without leaking values', () => {
  for (const extra of [
    { env: { YWS_CACHE_TYPE: 'redis' } },
    { provider: 'redis', env: { YWS_CACHE_URL: 'redis://secret@localhost', YWS_CACHE_URL_FILE: '/secret/path' } },
    { provider: 'redis', env: { YWS_CACHE_URL: 'http://secret@localhost' } },
    { provider: 'redis', env: { YWS_CACHE_URL: 'redis://secret@local\nhost' } },
    { provider: 'redis', env: {} },
  ]) {
    assert.throws(() => createPublicCache({ ...options, ...extra }), error => error.code === 'CACHE_INVALID_ARGUMENT' && !error.stack.includes('secret'));
  }
  assert.doesNotThrow(() => createPublicCache({ ...options, env: { YWS_CACHE_URL: 'ignored', YWS_CACHE_URL_FILE: '/missing' } }));
});

test('Redis secret file is trimmed, bounded, and passed only to selected factory', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'sdk-cache-secret-'));
  const file = join(dir, 'url'); let received;
  try {
    writeFileSync(file, ' redis://user:secret@localhost:6379 \n');
    const cache = createPublicCache({ ...options, provider: 'redis', env: { YWS_CACHE_URL_FILE: file }, createCache: async config => { received = config; return createCache(config); } });
    await cache.get('key');
    assert.equal(received.url, 'redis://user:secret@localhost:6379');
    assert.equal(received.connectTimeoutMs, 250); assert.equal(received.commandTimeoutMs, 250);
    assert.equal(received.maxValueBytes, 65536);
    await cache.close();
    writeFileSync(file, 'x'.repeat(8193));
    assert.throws(() => createPublicCache({ ...options, provider: 'redis', env: { YWS_CACHE_URL_FILE: file } }), { code: 'CACHE_INVALID_ARGUMENT' });
    assert.throws(() => createPublicCache({ ...options, provider: 'redis', env: { YWS_CACHE_URL_FILE: join(dir, 'absent') } }), error => error.code === 'CACHE_INVALID_ARGUMENT' && !error.stack.includes(dir));
  } finally { rmSync(dir, { recursive: true, force: true }); }
});

test('public helper validates inputs and bounds even when unavailable', async () => {
  const cache = createPublicCache({ ...options, createCache: async () => { throw Error('unavailable'); } });
  await assert.rejects(cache.set('k', 'v', 0), { code: 'CACHE_INVALID_ARGUMENT' });
  await assert.rejects(cache.set('k', 'x'.repeat(65537), 1), { code: 'CACHE_INVALID_ARGUMENT' });
  await assert.rejects(cache.get(''), { code: 'CACHE_INVALID_ARGUMENT' });
  await cache.close();
});

test('raw operation and close failures never expose backend messages', async () => {
  const fail = async () => { throw Error('redis://secret@backend'); };
  const cache = createPublicCache({ ...options, createCache: async () => ({ get: fail, set: fail, delete: fail, close: fail }) });
  const safe = error => error.code === 'CACHE_UNAVAILABLE' && !error.stack.includes('secret') && error.cause === undefined;
  await assert.rejects(cache.get('key'), safe);
  await assert.rejects(cache.set('key', 'value', 5), safe);
  await assert.rejects(cache.delete('key'), safe);
  await assert.rejects(cache.close(), safe);
  await assert.rejects(cache.close(), safe);
});
