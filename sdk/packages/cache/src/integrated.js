import { performance } from 'node:perf_hooks';
import { CacheError, invalid, keySize, positiveInteger, settings, valueSize } from './common.js';
export { CacheError } from './common.js';

/** An isolated process-local cache. Each instance owns its namespace and memory. */
export async function createCache(options) {
  const { maxValueBytes } = settings(options);
  const maxEntries = positiveInteger(options.maxEntries, 1000);
  const maxBytes = positiveInteger(options.maxBytes, 16 * 1024 * 1024);
  const entries = new Map();
  let bytes = 0;
  let closed = false;
  const ensureOpen = () => { if (closed) throw new CacheError('CACHE_CLOSED'); };
  const remove = (key) => {
    const entry = entries.get(key);
    if (entry) { bytes -= entry.size; entries.delete(key); }
  };
  return {
    async get(key) {
      ensureOpen(); keySize(key);
      const entry = entries.get(key);
      if (!entry) return null;
      if (entry.expiresAt <= performance.now()) { remove(key); return null; }
      entries.delete(key); entries.set(key, entry);
      return entry.value;
    },
    async set(key, value, ttlSeconds) {
      ensureOpen();
      const size = keySize(key) + valueSize(value, maxValueBytes, ttlSeconds);
      if (size > maxBytes) invalid();
      remove(key);
      const now = performance.now();
      for (const [storedKey, entry] of entries) if (entry.expiresAt <= now) remove(storedKey);
      while (entries.size >= maxEntries || bytes + size > maxBytes) remove(entries.keys().next().value);
      entries.set(key, { value, size, expiresAt: now + ttlSeconds * 1000 });
      bytes += size;
    },
    async delete(key) { ensureOpen(); keySize(key); remove(key); },
    async close() { closed = true; entries.clear(); bytes = 0; },
  };
}
