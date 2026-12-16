import type {ObjectStat, Storage, StorageLimits} from '@yourworkspace/storage-core';

export interface RcloneStorageOptions extends StorageLimits {
  origin: string;
  remote: string;
  root?: string;
  username: string;
  password: string;
}
export class RcloneStorage implements Storage {
  constructor(options: RcloneStorageOptions);
  put(key: string, bytes: ReadableStream<Uint8Array>): Promise<void>;
  get(key: string): Promise<ReadableStream<Uint8Array>>;
  stat(key: string): Promise<ObjectStat | null>;
  delete(key: string): Promise<void>;
}
