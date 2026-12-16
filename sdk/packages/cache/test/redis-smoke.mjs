import assert from 'node:assert/strict';
import { createCache } from '../dist/redis-compatible.js';

// Run after build and installing @redis/client. Endpoint and optional credentials
// are read from the environment and never printed.
const url = process.env.CACHE_URL;
if (!url) throw new Error('CACHE_URL is required');
const namespace = `sdk-smoke-${process.pid}-${Date.now()}`;
const options = { url, password: process.env.CACHE_PASSWORD, namespace };
const a = await createCache(options);
const shared = await createCache(options);
const isolated = await createCache({ ...options, namespace: `${namespace}-isolated` });
try {
  await a.set('key', 'first', 10);
  assert.equal(await shared.get('key'), 'first');
  assert.equal(await isolated.get('key'), null);
  await shared.set('key', '', 10);
  assert.equal(await a.get('key'), '');
  await a.delete('key');
  assert.equal(await shared.get('key'), null);
  await a.set('expires', 'short-lived', 1);
  await new Promise(resolve => setTimeout(resolve, 1100));
  assert.equal(await shared.get('expires'), null);
  console.log('Redis-compatible SDK contract passed');
} finally { await Promise.all([a.close(), shared.close(), isolated.close()]); }
