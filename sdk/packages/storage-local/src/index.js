import {randomUUID} from 'node:crypto';
import {constants} from 'node:fs';
import {lstat, open, readlink, rename, unlink} from 'node:fs/promises';
import {isAbsolute, normalize, parse} from 'node:path';
import {Readable} from 'node:stream';
import {pipeline} from 'node:stream/promises';
import {deadline, guardedStream, storageKey, storageLimits, StorageError} from '@yourworkspace/storage-core';

const {O_RDONLY, O_NOFOLLOW, O_DIRECTORY, O_NONBLOCK} = constants;

function classify(error, signal) {
  if (error instanceof StorageError) return error;
  if (signal.aborted) return signal.reason;
  if (['EACCES', 'EPERM', 'ELOOP', 'ENOTDIR'].includes(error?.code)) {
    return new StorageError('ACCESS_DENIED');
  }
  return new StorageError('UNAVAILABLE');
}

function checkFile(info) {
  if (!info.isFile() || info.nlink !== 1) throw new StorageError('ACCESS_DENIED');
  return info;
}

async function objectStat(path) {
  try {
    return checkFile(await lstat(path));
  } catch (error) {
    if (error?.code === 'ENOENT') return null;
    throw error;
  }
}

export class LocalStorage {
  #root;
  #limits;

  constructor(options) {
    const {root} = options;
    if (process.platform !== 'linux') throw new StorageError('UNAVAILABLE');
    if (typeof root !== 'string' || !isAbsolute(root) || root.includes('\0') ||
        normalize(root).replace(/\/$/, '') !== root || root === parse(root).root) {
      throw new TypeError('Expected an absolute dedicated storage directory');
    }
    this.#root = root;
    this.#limits = storageLimits(options);
  }

  async #inRoot(key, operation, keepDeadline = false) {
    const validKey = storageKey(key);
    const timer = deadline(this.#limits.timeoutMs);
    let root;
    let handedOff = false;
    try {
      root = await open(this.#root, O_RDONLY | O_DIRECTORY | O_NOFOLLOW);
      const base = '/proc/self/fd/' + root.fd;
      // Anchor every operation to this directory descriptor. Symlinked
      // ancestors and a renamed or substituted configured root are rejected.
      if (await readlink(base) !== this.#root) throw new StorageError('ACCESS_DENIED');
      timer.signal.throwIfAborted();
      const result = await operation(base + '/' + validKey, base, timer);
      handedOff = keepDeadline;
      return result;
    } catch (error) {
      throw classify(error, timer.signal);
    } finally {
      if (!handedOff) timer.close();
      await root?.close();
    }
  }

  async put(key, bytes) {
    return this.#inRoot(key, async (path, base, timer) => {
      const temporaryPath = base + '/.upload-' + randomUUID();
      const temporary = await open(temporaryPath, 'wx', 0o600);
      try {
        const source = guardedStream(bytes, {...timer, maxBytes:this.#limits.maxBytes, close:undefined});
        await pipeline(Readable.fromWeb(source), temporary.createWriteStream(), {signal:timer.signal});
        await objectStat(path);
        timer.signal.throwIfAborted();
        await rename(temporaryPath, path);
      } finally {
        await temporary.close();
        await unlink(temporaryPath).catch(error => {
          if (error?.code !== 'ENOENT') throw error;
        });
      }
    });
  }

  async get(key) {
    return this.#inRoot(key, async (path, _base, timer) => {
      let file;
      try {
        file = await open(path, O_RDONLY | O_NOFOLLOW | O_NONBLOCK);
        const info = checkFile(await file.stat());
        if (info.size > this.#limits.maxBytes) throw new StorageError('TOO_LARGE');
        timer.signal.throwIfAborted();
        const source = file.createReadStream();
        return guardedStream(Readable.toWeb(source), {...timer, maxBytes:this.#limits.maxBytes});
      } catch (error) {
        await file?.close();
        if (error?.code === 'ENOENT') throw new StorageError('NOT_FOUND');
        throw error;
      }
    }, true);
  }

  async stat(key) {
    return this.#inRoot(key, async (path, _base, timer) => {
      const info = await objectStat(path);
      timer.signal.throwIfAborted();
      return info ? {size:info.size, modifiedAt:info.mtime.toISOString()} : null;
    });
  }

  async delete(key) {
    return this.#inRoot(key, async (path, _base, timer) => {
      if (!await objectStat(path)) return;
      timer.signal.throwIfAborted();
      try {
        await unlink(path);
      } catch (error) {
        if (error?.code !== 'ENOENT') throw error;
      }
    });
  }
}
