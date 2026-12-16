const messages = {
  INVALID_KEY: 'Invalid object key',
  NOT_FOUND: 'Object not found',
  ACCESS_DENIED: 'Storage access denied',
  TIMEOUT: 'Storage deadline exceeded',
  TOO_LARGE: 'Object exceeds the transfer limit',
  UNAVAILABLE: 'Storage is unavailable',
  WRITE_UNCERTAIN: 'Storage write was not confirmed. Verify the object before retrying.',
};

export class StorageError extends Error {
  constructor(code, reason) {
    super(messages[code]);
    this.name = 'StorageError';
    this.code = code;
    if (reason) this.reason = reason;
  }
}

export function storageKey(key) {
  if (typeof key !== 'string' || !/^[a-z0-9][a-z0-9_-]{0,127}$/.test(key)) {
    throw new StorageError('INVALID_KEY');
  }
  return key;
}

export function storageLimits({maxBytes, timeoutMs}) {
  if (!Number.isSafeInteger(maxBytes) || maxBytes < 0 ||
      !Number.isInteger(timeoutMs) || timeoutMs < 1 || timeoutMs > 2_147_483_647) {
    throw new TypeError('Invalid storage limits');
  }
  return {maxBytes, timeoutMs};
}

export function deadline(ms) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(new StorageError('TIMEOUT')), ms);
  return {signal: controller.signal, close: () => clearTimeout(timer)};
}

export function guardedStream(stream, {maxBytes, signal, close = () => {}}) {
  const reader = stream.getReader();
  let total = 0;
  let done = false;
  let abort;
  function finish() {
    done = true;
    signal.removeEventListener('abort', abort);
    close();
  }
  function fail(controller, error) {
    if (done) return;
    finish();
    void reader.cancel().catch(() => {});
    controller.error(error instanceof StorageError ? error : new StorageError('UNAVAILABLE'));
  }
  return new ReadableStream({
    start(controller) {
      abort = () => fail(controller, signal.reason);
      if (signal.aborted) abort();
      else signal.addEventListener('abort', abort, {once:true});
    },
    async pull(controller) {
      try {
        const part = await reader.read();
        if (done) return;
        if (part.done) {
          finish();
          reader.releaseLock();
          controller.close();
          return;
        }
        if (!(part.value instanceof Uint8Array)) throw new StorageError('UNAVAILABLE');
        total += part.value.byteLength;
        if (total > maxBytes) throw new StorageError('TOO_LARGE');
        controller.enqueue(part.value);
      } catch (error) {
        fail(controller, error);
      }
    },
    cancel() {
      if (done) return;
      finish();
      return reader.cancel().catch(() => {});
    },
  });
}
