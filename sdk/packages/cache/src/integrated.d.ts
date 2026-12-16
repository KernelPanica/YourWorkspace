import type { Cache, CacheOptions } from './common.js';
export { CacheError } from './common.js';
export type { Cache, CacheOptions, CacheErrorCode } from './common.js';
export interface IntegratedCacheOptions extends CacheOptions {
  /** Maximum entries per instance. Default 1000. */
  maxEntries?: number;
  /** Maximum combined UTF-8 key/value bytes per instance. Default 16 MiB. */
  maxBytes?: number;
}
export declare function createCache(options: IntegratedCacheOptions): Promise<Cache>;
