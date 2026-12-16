export type StorageErrorCode =
  | 'INVALID_KEY' | 'NOT_FOUND' | 'ACCESS_DENIED' | 'TIMEOUT'
  | 'TOO_LARGE' | 'UNAVAILABLE' | 'WRITE_UNCERTAIN';
export type StorageWriteReason = 'TIMEOUT' | 'TOO_LARGE' | 'UNAVAILABLE';
export class StorageError extends Error {
  readonly code: StorageErrorCode;
  readonly reason?: StorageWriteReason;
  constructor(code: StorageErrorCode, reason?: StorageWriteReason);
}
export interface StorageLimits {
  maxBytes: number;
  timeoutMs: number;
}
export interface ObjectStat {
  size: number;
  modifiedAt: string | null;
}
export interface Storage {
  put(key: string, bytes: ReadableStream<Uint8Array>): Promise<void>;
  get(key: string): Promise<ReadableStream<Uint8Array>>;
  stat(key: string): Promise<ObjectStat | null>;
  delete(key: string): Promise<void>;
}
/** Shared adapter helper, validates the SDK's opaque key grammar. */
export function storageKey(key: string): string;
/** Shared adapter helper, validates an explicit product limit. */
export function storageLimits(limits: StorageLimits): StorageLimits;
/** Shared adapter helper, supplies an operation deadline. */
export function deadline(ms: number): {signal: AbortSignal; close(): void};
/** Shared adapter helper, enforces stream types, byte limits and deadline. */
export function guardedStream(stream: ReadableStream<Uint8Array>, options: {
  maxBytes: number; signal: AbortSignal; close?: () => void;
}): ReadableStream<Uint8Array>;
