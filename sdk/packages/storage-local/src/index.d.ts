import type {ObjectStat, Storage, StorageLimits} from '@yourworkspace/storage-core';

export interface LocalStorageOptions extends StorageLimits {
  root: string;
}
export class LocalStorage implements Storage {
  constructor(options: LocalStorageOptions);
  put(key: string, bytes: ReadableStream<Uint8Array>): Promise<void>;
  get(key: string): Promise<ReadableStream<Uint8Array>>;
  stat(key: string): Promise<ObjectStat | null>;
  delete(key: string): Promise<void>;
}
