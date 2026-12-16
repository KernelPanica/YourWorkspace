export type CacheErrorCode = 'CACHE_INVALID_ARGUMENT' | 'CACHE_CLOSED' | 'CACHE_UNAVAILABLE' | 'CACHE_TIMEOUT' | 'CACHE_DRIVER_MISSING';
export declare class CacheError extends Error {
  readonly code: CacheErrorCode;
  constructor(code: CacheErrorCode);
}
export interface Cache {
  get(key: string): Promise<string | null>;
  set(key: string, value: string, ttlSeconds: number): Promise<void>;
  delete(key: string): Promise<void>;
  close(): Promise<void>;
}
export interface CacheOptions {
  /** Required, nonempty namespace, at most 128 UTF-8 bytes. */
  namespace: string;
  /** Maximum UTF-8 value size. Default 1 MiB. */
  maxValueBytes?: number;
}
