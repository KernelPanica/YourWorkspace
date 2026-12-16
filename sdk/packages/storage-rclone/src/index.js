import {randomUUID} from 'node:crypto';
import {deadline, guardedStream, storageKey, storageLimits, StorageError} from '@yourworkspace/storage-core';

function multipart(key, source, boundary) {
  const encoder = new TextEncoder();
  const reader = source.getReader();
  let header = true;
  let complete = false;
  const body = new ReadableStream({
    async pull(controller) {
      if (header) {
        header = false;
        controller.enqueue(encoder.encode(
          `--${boundary}\r\nContent-Disposition: form-data; name="file"; filename="${key}"\r\n` +
          'Content-Type: application/octet-stream\r\n\r\n',
        ));
        return;
      }
      const next = await reader.read();
      if (!next.done) {
        controller.enqueue(next.value);
        return;
      }
      complete = true;
      controller.enqueue(encoder.encode(`\r\n--${boundary}--\r\n`));
      controller.close();
    },
    cancel() {return reader.cancel().catch(() => {});},
  });
  return {body, complete:() => complete};
}

function discard(response) {
  return response.body?.cancel().catch(() => {});
}

function failed(error, signal) {
  if (signal.aborted) return signal.reason;
  if (error instanceof StorageError) return error;
  if (error?.cause instanceof StorageError) return error.cause;
  return new StorageError('UNAVAILABLE');
}

export class RcloneStorage {
  #origin;
  #fs;
  #auth;
  #limits;

  constructor(options) {
    let origin;
    try { origin = new URL(options.origin); } catch { throw new TypeError('Invalid rclone origin'); }
    const {remote, root = '', username, password} = options;
    if (!['http:', 'https:'].includes(origin.protocol) || origin.username || origin.password ||
        origin.search || origin.hash || origin.pathname !== '/') throw new TypeError('Invalid rclone origin');
    if (typeof remote !== 'string' || !/^[a-zA-Z][a-zA-Z0-9_-]{0,63}$/.test(remote) ||
        typeof root !== 'string' || root.length > 512 || root && !/^[A-Za-z0-9_-]+(?:\/[A-Za-z0-9_-]+)*$/.test(root)) {
      throw new TypeError('Invalid rclone remote or root');
    }
    if (typeof username !== 'string' || !username || /[:\x00-\x1f\x7f]/.test(username) ||
        typeof password !== 'string' || !password || /[\x00-\x1f\x7f]/.test(password)) {
      throw new TypeError('Expected rclone authentication');
    }
    this.#origin = origin.origin;
    this.#fs = remote + ':' + root;
    this.#auth = 'Basic ' + Buffer.from(username + ':' + password).toString('base64');
    this.#limits = storageLimits(options);
  }

  async #fetch(path, signal, options) {
    try {
      const response = await fetch(this.#origin + path, {
        ...options,
        signal,
        redirect: 'error',
        headers: {...options?.headers, authorization:this.#auth},
      });
      if ([401,403].includes(response.status)) {
        await discard(response);
        throw new StorageError('ACCESS_DENIED');
      }
      return response;
    } catch (error) {
      throw failed(error, signal);
    }
  }

  #rc(operation, key, signal) {
    return this.#fetch('/operations/' + operation, signal, {
      method:'POST', headers:{'content-type':'application/json'},
      body:JSON.stringify({fs:this.#fs, remote:key}),
    });
  }

  async #json(response, signal) {
    if (!response.ok || !response.body) {
      await discard(response);
      throw new StorageError('UNAVAILABLE');
    }
    const body = guardedStream(response.body, {maxBytes:65_536, signal});
    try {
      const value = await new Response(body).json();
      if (!value || typeof value !== 'object' || Array.isArray(value)) throw new StorageError('UNAVAILABLE');
      return value;
    } catch (error) {
      if (error?.code === 'TOO_LARGE') throw new StorageError('UNAVAILABLE');
      throw failed(error, signal);
    }
  }

  async #stat(key, signal) {
    const {item} = await this.#json(await this.#rc('stat', key, signal), signal);
    if (item === null) return null;
    if (!item || item.IsDir !== false || !Number.isSafeInteger(item.Size) || item.Size < 0) {
      throw new StorageError(item?.IsDir ? 'ACCESS_DENIED' : 'UNAVAILABLE');
    }
    const timestamp = typeof item.ModTime === 'string' ? Date.parse(item.ModTime) : NaN;
    return {size:item.Size, modifiedAt:Number.isFinite(timestamp) ? new Date(timestamp).toISOString() : null};
  }

  async put(key, bytes) {
    const validKey = storageKey(key);
    const timer = deadline(this.#limits.timeoutMs);
    const stop = new AbortController();
    const signal = AbortSignal.any([timer.signal, stop.signal]);
    let dispatched = false;
    try {
      const bounded = guardedStream(bytes, {signal, maxBytes:this.#limits.maxBytes});
      const boundary = randomUUID();
      const {body, complete} = multipart(validKey, bounded, boundary);
      const query = new URLSearchParams({fs:this.#fs,remote:''});
      dispatched = true;
      const response = await this.#fetch('/operations/uploadfile?' + query, signal, {
        method:'POST', headers:{'content-type':'multipart/form-data; boundary=' + boundary},
        body, duplex:'half',
      });
      const reply = await this.#json(response, signal);
      if (!complete() || Object.keys(reply).length !== 0) throw new StorageError('UNAVAILABLE');
    } catch (error) {
      const failure = failed(error, signal);
      if (!dispatched || failure.code === 'ACCESS_DENIED') throw failure;
      throw new StorageError('WRITE_UNCERTAIN', failure.code);
    } finally {
      timer.close();
      stop.abort(new StorageError('UNAVAILABLE'));
    }
  }

  async get(key) {
    const validKey = storageKey(key);
    const timer = deadline(this.#limits.timeoutMs);
    try {
      const path = '/[' + this.#fs + ']/' + validKey;
      const response = await this.#fetch(path, timer.signal);
      if (!response.ok || !response.body) {
        await discard(response);
        if (response.status === 404 && await this.#stat(validKey, timer.signal) === null) {
          throw new StorageError('NOT_FOUND');
        }
        throw new StorageError('UNAVAILABLE');
      }
      return guardedStream(response.body, {...timer, maxBytes:this.#limits.maxBytes});
    } catch (error) {
      timer.close();
      throw failed(error, timer.signal);
    }
  }

  async stat(key) {
    const validKey = storageKey(key);
    const timer = deadline(this.#limits.timeoutMs);
    try { return await this.#stat(validKey, timer.signal); }
    finally { timer.close(); }
  }

  async delete(key) {
    const validKey = storageKey(key);
    const timer = deadline(this.#limits.timeoutMs);
    let dispatched = false;
    try {
      if (await this.#stat(validKey, timer.signal) === null) return;
      dispatched = true;
      const response = await this.#rc('deletefile', validKey, timer.signal);
      if (!response.ok) {
        await discard(response);
        if (await this.#stat(validKey, timer.signal) === null) return;
        throw new StorageError('UNAVAILABLE');
      }
      const ack = await this.#json(response, timer.signal);
      if (Object.keys(ack).length !== 0) throw new StorageError('UNAVAILABLE');
    } catch (error) {
      const failure = failed(error, timer.signal);
      if (!dispatched || failure.code === 'ACCESS_DENIED') throw failure;
      throw new StorageError('WRITE_UNCERTAIN', failure.code);
    } finally {
      timer.close();
    }
  }
}
