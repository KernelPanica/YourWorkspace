import type { Cache, CacheOptions } from './common.js';
export { CacheError } from './common.js';
export type { Cache, CacheErrorCode } from './common.js';
export interface PublicCacheFactoryOptions extends CacheOptions {
  url: string;
  connectTimeoutMs: number;
  commandTimeoutMs: number;
}
export interface PublicCacheOptions extends CacheOptions {
  /** Build-selected provider. Environment may validate, never change, this value. */
  provider: 'integrated' | 'redis';
  /** Inject the factory imported from the selected SDK provider subpath. */
  createCache: (options: PublicCacheFactoryOptions) => Promise<Cache>;
  /** Runtime settings: YWS_CACHE_TYPE, YWS_CACHE_URL or YWS_CACHE_URL_FILE. */
  env?: Record<string, string | undefined>;
  /** Initial connection deadline. Default 250 ms. */
  connectTimeoutMs?: number;
  /** Individual command deadline. Default 250 ms. */
  commandTimeoutMs?: number;
  /** Cooldown after initial connection failure. Default 30000 ms. */
  retryMs?: number;
  /** Monotonic milliseconds; override for deterministic tests. */
  clock?: () => number;
}
/** Lazy string-cache binding; operation errors are sanitized for caller fallback. */
export declare function createPublicCache(options: PublicCacheOptions): Cache;
