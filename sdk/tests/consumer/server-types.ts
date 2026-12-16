import type { Storage, StorageLimits } from "@yourworkspace/storage-core";
import type { LocalStorage } from "@yourworkspace/storage-local";
import type { RcloneStorage } from "@yourworkspace/storage-rclone";

type AdapterFactory = (limits: StorageLimits) => Promise<Storage>;
export const withProductLimits = (make: (limits: StorageLimits) => LocalStorage | RcloneStorage): AdapterFactory =>
  async (limits) => make(limits);
