import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createCache } from '../src/integrated.js';

test('async string contract, overwrite, delete, isolation, and idempotent close', async () => {
  const a = await createCache({ namespace: 'one' });
  const b = await createCache({ namespace: 'two' });
  assert.equal(await a.get('missing'), null);
  await a.set('key', '', 10);
  assert.equal(await a.get('key'), '');
  assert.equal(await b.get('key'), null);
  await a.set('key', 'new', 10);
  assert.equal(await a.get('key'), 'new');
  await a.delete('key');
  assert.equal(await a.get('key'), null);
  await a.close(); await a.close(); await b.close();
  await assert.rejects(a.get('key'), { code: 'CACHE_CLOSED' });
});

test('strict TTL and input validation', async () => {
  await assert.rejects(createCache({ namespace: '' }), { code: 'CACHE_INVALID_ARGUMENT' });
  const cache = await createCache({ namespace: 'test' });
  for (const ttl of [undefined, 0, -1, 0.1, NaN, Infinity, '10', Number.MAX_SAFE_INTEGER]) {
    await assert.rejects(cache.set('k', 'v', ttl), { code: 'CACHE_INVALID_ARGUMENT' });
  }
  await assert.rejects(cache.set('k', {}, 1), { code: 'CACHE_INVALID_ARGUMENT' });
  await assert.rejects(cache.get(''), { code: 'CACHE_INVALID_ARGUMENT' });
  await cache.close();
});

test('expired entries are not returned', async () => {
  const cache = await createCache({ namespace: 'ttl' });
  await cache.set('key', 'value', 1);
  await new Promise(resolve => setTimeout(resolve, 1050));
  assert.equal(await cache.get('key'), null);
  await cache.close();
});

test('bounded LRU entry count and UTF-8 bytes, including key bytes', async () => {
  const cache = await createCache({ namespace: 'bounded', maxEntries: 2, maxBytes: 16, maxValueBytes: 8 });
  await cache.set('a', '111', 20); await cache.set('b', '222', 20);
  await cache.get('a'); await cache.set('c', '333', 20);
  assert.equal(await cache.get('b'), null);
  await cache.set('a', 'éééé', 20);
  await assert.rejects(cache.set('x', 'ééééé', 20), { code: 'CACHE_INVALID_ARGUMENT' });
  await cache.set('d', '44444444', 20);
  assert.equal(await cache.get('a'), null);
  assert.equal(await cache.get('c'), null);
  assert.equal(await cache.get('d'), '44444444');
  await cache.close();
});

test('invalid limits cannot disable bounds', async () => {
  for (const maxEntries of [0, -1, Infinity, 1.5, '2']) {
    await assert.rejects(createCache({ namespace: 'limits', maxEntries }), { code: 'CACHE_INVALID_ARGUMENT' });
  }
});
