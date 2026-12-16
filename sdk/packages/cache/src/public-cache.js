import { closeSync, openSync, readSync } from 'node:fs';
import { performance } from 'node:perf_hooks';
import { CacheError, invalid, keySize, positiveInteger, settings, valueSize } from './common.js';
export { CacheError } from './common.js';

function readEndpoint(env) {
  if (env.YWS_CACHE_URL && env.YWS_CACHE_URL_FILE) invalid();
  let value;
  if (env.YWS_CACHE_URL_FILE) {
    let fd;
    try {
      fd = openSync(env.YWS_CACHE_URL_FILE, 'r');
      // Bound the secret read itself, not just validation after reading the file.
      const buffer = Buffer.alloc(8193);
      let length = 0;
      while (length < buffer.length) {
        const count = readSync(fd, buffer, length, buffer.length - length, null);
        if (!count) break;
        length += count;
      }
      if (length > 8192) invalid();
      value = buffer.subarray(0, length).toString('utf8');
    } catch { invalid(); }
    finally { if (fd !== undefined) { try { closeSync(fd); } catch { /* No details escape. */ } } }
  } else value = env.YWS_CACHE_URL ?? '';
  if (typeof value !== 'string' || Buffer.byteLength(value) > 8192) invalid();
  value = value.trim();
  if (!value || /[\u0000-\u001f\u007f]/.test(value)) invalid();
  try {
    const parsed = new URL(value);
    if (!['redis:', 'rediss:'].includes(parsed.protocol) || !parsed.hostname) invalid();
  } catch { invalid(); }
  return value;
}

/** Bind a build-selected factory to runtime settings without a provider fallback. */
export function createPublicCache(options) {
  const { maxValueBytes } = settings({ ...options, maxValueBytes: options?.maxValueBytes === undefined ? 65536 : options.maxValueBytes });
  if (!['integrated', 'redis'].includes(options.provider) || typeof options.createCache !== 'function') invalid();
  const env = options.env ?? process.env;
  if (!env || typeof env !== 'object' || Array.isArray(env)) invalid();
  if (env.YWS_CACHE_TYPE && env.YWS_CACHE_TYPE !== options.provider) invalid();
  const url = options.provider === 'redis' ? readEndpoint(env) : '';
  const connectTimeoutMs = positiveInteger(options.connectTimeoutMs, 250, 60000);
  const commandTimeoutMs = positiveInteger(options.commandTimeoutMs, 250, 60000);
  const retryMs = positiveInteger(options.retryMs, 30000, 86400000);
  const clock = options.clock ?? (() => performance.now());
  if (typeof clock !== 'function') invalid();
  const factoryOptions = { namespace: options.namespace, url, maxValueBytes, connectTimeoutMs, commandTimeoutMs };
  let client;
  let opening;
  let closing;
  let closed = false;
  let retryAt = -Infinity;
  const ensureOpen = () => { if (closed) throw new CacheError('CACHE_CLOSED'); };
  async function acquire() {
    ensureOpen();
    if (client) return client;
    if (clock() < retryAt) throw new CacheError('CACHE_UNAVAILABLE');
    if (!opening) {
      opening = Promise.resolve().then(() => options.createCache(factoryOptions)).then(async value => {
        if (closed) { await value.close(); return undefined; }
        client = value;
        return value;
      }).catch(() => {
        retryAt = clock() + retryMs;
        return undefined;
      }).finally(() => { opening = undefined; });
    }
    const value = await opening;
    ensureOpen();
    if (!value) throw new CacheError('CACHE_UNAVAILABLE');
    return value;
  }
  async function operation(run) {
    try { return await run(await acquire()); }
    catch (error) {
      if (error instanceof CacheError) throw error;
      throw new CacheError('CACHE_UNAVAILABLE');
    }
  }
  return {
    async get(key) { ensureOpen(); keySize(key); return operation(value => value.get(key)); },
    async set(key, value, ttlSeconds) {
      ensureOpen(); keySize(key); valueSize(value, maxValueBytes, ttlSeconds);
      await operation(cache => cache.set(key, value, ttlSeconds));
    },
    async delete(key) { ensureOpen(); keySize(key); await operation(value => value.delete(key)); },
    async close() {
      if (!closing) {
        closed = true;
        closing = (async () => {
          await opening;
          try { await client?.close(); }
          catch { throw new CacheError('CACHE_UNAVAILABLE'); }
          finally { client = undefined; }
        })();
      }
      await closing;
    },
  };
}
