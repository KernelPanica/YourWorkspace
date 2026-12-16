import type { Cache, CacheOptions } from './common.js';
export { CacheError } from './common.js';
export type { Cache, CacheOptions, CacheErrorCode } from './common.js';
export interface RedisCompatibleCacheOptions extends CacheOptions {
  /** redis:// or rediss:// URL; credentials may be supplied separately. */
  url: string;
  username?: string;
  password?: string;
  /** TLS always verifies certificates. rediss:// cannot be downgraded. */
  tls?: boolean | { ca?: string | string[]; servername?: string };
  /** Connection deadline, 1..60000 milliseconds. Default 1000. */
  connectTimeoutMs?: number;
  /** Command deadline, 1..60000 milliseconds. Default 1000. */
  commandTimeoutMs?: number;
  /** Maximum pending commands per instance. Default 1000. */
  maxPendingCommands?: number;
}
export declare function createCache(options: RedisCompatibleCacheOptions): Promise<Cache>;
