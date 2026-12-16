import { CacheError, invalid, keySize, positiveInteger, settings, valueSize } from './common.js';
export { CacheError } from './common.js';

export async function createCache(options) {
  const { prefix, maxValueBytes } = settings(options);
  let parsed;
  try { parsed = new URL(options.url); } catch { invalid(); }
  if (!['redis:', 'rediss:'].includes(parsed.protocol) || !parsed.hostname) invalid();
  const connectTimeoutMs = positiveInteger(options.connectTimeoutMs, 1000, 60000);
  const commandTimeoutMs = positiveInteger(options.commandTimeoutMs, 1000, 60000);
  const maxPendingCommands = positiveInteger(options.maxPendingCommands, 1000, 100000);
  for (const value of [options.username, options.password]) if (value !== undefined && typeof value !== 'string') invalid();
  const tls = options.tls;
  if (tls !== undefined && typeof tls !== 'boolean' && (typeof tls !== 'object' || tls === null || Array.isArray(tls))) invalid();
  if (parsed.protocol === 'rediss:' && tls === false) invalid();
  if (tls && typeof tls === 'object') {
    if (Object.keys(tls).some(key => !['ca', 'servername'].includes(key))) invalid();
    if (tls.ca !== undefined && typeof tls.ca !== 'string' && !(Array.isArray(tls.ca) && tls.ca.every(ca => typeof ca === 'string'))) invalid();
    if (tls.servername !== undefined && typeof tls.servername !== 'string') invalid();
  }
  let createClient;
  try { ({ createClient } = await import('@redis/client')); }
  catch { throw new CacheError('CACHE_DRIVER_MISSING'); }
  const socket = { connectTimeout: connectTimeoutMs, reconnectStrategy: false };
  if (tls || parsed.protocol === 'rediss:') Object.assign(socket, typeof tls === 'object' ? tls : {}, { tls: true, rejectUnauthorized: true });
  let client;
  let connecting;
  let closed = false;
  let pending = 0;
  const destroy = target => { try { target?.destroy(); } catch { /* Already closed. */ } };
  const ensureOpen = () => { if (closed) throw new CacheError('CACHE_CLOSED'); };
  async function bounded(operation, timeout, target) {
    let timer;
    try {
      return await Promise.race([
        Promise.resolve().then(operation),
        new Promise((_, reject) => {
          timer = setTimeout(() => {
            // Reject first so destruction cannot replace the timeout with a raw driver error.
            reject(new CacheError('CACHE_TIMEOUT'));
            destroy(target);
          }, timeout);
        }),
      ]);
    } catch (error) {
      if (error instanceof CacheError) throw error;
      throw new CacheError('CACHE_UNAVAILABLE');
    } finally { clearTimeout(timer); }
  }
  async function connection() {
    ensureOpen();
    if (connecting) return connecting;
    if (client?.isReady) return client;
    destroy(client);
    try {
      client = createClient({
        url: options.url,
        RESP: 2,
        ...(options.username === undefined ? {} : { username: options.username }),
        ...(options.password === undefined ? {} : { password: options.password }),
        socket,
        // Reserve a few slots for driver AUTH/SELECT/maintenance handshake commands.
        // Application concurrency is bounded separately by pending.
        commandsQueueMaxLength: maxPendingCommands + 8,
        disableOfflineQueue: true,
        disableClientInfo: true,
      });
      // Driver events can include credentials or server-supplied messages; never forward them.
      client.on('error', () => {});
    } catch { throw new CacheError('CACHE_UNAVAILABLE'); }
    const target = client;
    connecting = bounded(() => target.connect(), connectTimeoutMs, target).then(() => {
      if (closed) { destroy(target); throw new CacheError('CACHE_CLOSED'); }
      return target;
    }).catch(error => { destroy(target); throw error; }).finally(() => { connecting = undefined; });
    return connecting;
  }
  async function command(operation) {
    ensureOpen();
    if (pending >= maxPendingCommands) throw new CacheError('CACHE_UNAVAILABLE');
    pending++;
    try {
      const target = await connection();
      return await bounded(() => operation(target), commandTimeoutMs, target);
    } finally { pending--; }
  }
  await connection();
  return {
    async get(key) {
      ensureOpen(); keySize(key);
      const result = await command(target => target.get(prefix + key));
      if (result !== null && (typeof result !== 'string' || Buffer.byteLength(result) > maxValueBytes)) throw new CacheError('CACHE_UNAVAILABLE');
      return result;
    },
    async set(key, value, ttlSeconds) {
      ensureOpen(); keySize(key); valueSize(value, maxValueBytes, ttlSeconds);
      await command(target => target.set(prefix + key, value, { EX: ttlSeconds }));
    },
    async delete(key) { ensureOpen(); keySize(key); await command(target => target.del(prefix + key)); },
    async close() { closed = true; destroy(client); },
  };
}
