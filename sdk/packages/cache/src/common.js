export class CacheError extends Error {
  constructor(code) {
    const messages = {
      CACHE_INVALID_ARGUMENT: 'Invalid cache argument',
      CACHE_CLOSED: 'Cache is closed',
      CACHE_UNAVAILABLE: 'Cache backend unavailable',
      CACHE_TIMEOUT: 'Cache operation timed out',
      CACHE_DRIVER_MISSING: 'Redis-compatible cache requires @redis/client',
    };
    super(messages[code] ?? 'Cache operation failed');
    this.name = 'CacheError';
    this.code = code;
  }
}

export function invalid() { throw new CacheError('CACHE_INVALID_ARGUMENT'); }
export function positiveInteger(value, fallback, max = Number.MAX_SAFE_INTEGER) {
  value = value === undefined ? fallback : value;
  if (!Number.isSafeInteger(value) || value <= 0 || value > max) invalid();
  return value;
}
export function settings(options) {
  if (!options || typeof options !== 'object' || Array.isArray(options)) invalid();
  if (typeof options.namespace !== 'string' || !options.namespace.length || Buffer.byteLength(options.namespace) > 128) invalid();
  return {
    prefix: `ywc:${Buffer.from(options.namespace).toString('base64url')}:`,
    maxValueBytes: positiveInteger(options.maxValueBytes, 1024 * 1024),
  };
}
export function keySize(key) {
  if (typeof key !== 'string' || !key.length) invalid();
  const size = Buffer.byteLength(key);
  if (size > 1024) invalid();
  return size;
}
export function valueSize(value, maxValueBytes, ttlSeconds) {
  positiveInteger(ttlSeconds, undefined, 2147483647);
  if (typeof value !== 'string') invalid();
  const size = Buffer.byteLength(value);
  if (size > maxValueBytes) invalid();
  return size;
}
