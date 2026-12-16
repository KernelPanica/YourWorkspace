import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createServer } from 'node:net';
import { createCache } from '../src/redis-compatible.js';

// A protocol fixture only: production traffic always uses maintained node-redis.
async function serverFixture(handler) {
  const sockets = new Set();
  const server = createServer(socket => {
    sockets.add(socket); socket.on('close', () => sockets.delete(socket));
    let buffer = '';
    socket.on('data', data => {
      buffer += data.toString();
      while (buffer.length) {
        const header = /^\*(\d+)\r\n/.exec(buffer);
        if (!header) return;
        let offset = header[0].length;
        const args = [];
        for (let i = 0; i < Number(header[1]); i++) {
          const part = /^\$(\d+)\r\n/.exec(buffer.slice(offset));
          if (!part) return;
          offset += part[0].length;
          const length = Number(part[1]);
          if (buffer.length < offset + length + 2) return;
          args.push(buffer.slice(offset, offset + length)); offset += length + 2;
        }
        buffer = buffer.slice(offset);
        handler(args, socket);
      }
    });
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  return { url: `redis://127.0.0.1:${server.address().port}`, close: async () => {
    for (const socket of sockets) socket.destroy();
    await new Promise(resolve => server.close(resolve));
  } };
}

const hasDriver = await import('@redis/client').then(() => true, () => false);
test('Redis adapter uses namespaced GET/SET EX/DEL and sanitizes backend errors', { skip: !hasDriver }, async () => {
  const values = new Map(); const commands = [];
  const server = await serverFixture((args, socket) => {
    commands.push(args);
    if (args[0] === 'SET') { values.set(args[1], args[2]); socket.write('+OK\r\n'); }
    else if (args[0] === 'GET') {
      if (args[1].endsWith(':error')) return socket.write('-ERR password=secret-in-server-error\r\n');
      const value = values.get(args[1]); socket.write(value === undefined ? '$-1\r\n' : `$${Buffer.byteLength(value)}\r\n${value}\r\n`);
    } else if (args[0] === 'DEL') { values.delete(args[1]); socket.write(':1\r\n'); }
    else socket.write('+OK\r\n');
  });
  let cache; let other;
  try {
    cache = await createCache({ namespace: 'one', url: server.url });
    other = await createCache({ namespace: 'two', url: server.url });
    await cache.set('key', 'value', 7);
    assert.equal(await cache.get('key'), 'value');
    assert.equal(await other.get('key'), null);
    await cache.delete('key'); assert.equal(await cache.get('key'), null);
    assert.deepEqual(commands.find(args => args[0] === 'SET'), ['SET', 'ywc:b25l:key', 'value', 'EX', '7']);
    await assert.rejects(cache.get('error'), error => error.code === 'CACHE_UNAVAILABLE' && !JSON.stringify(error).includes('secret') && !error.stack.includes('secret'));
    await assert.rejects(cache.set('k', 'v', 0), { code: 'CACHE_INVALID_ARGUMENT' });
    await cache.close(); await cache.close();
    await assert.rejects(cache.get('key'), { code: 'CACHE_CLOSED' });
  } finally { await cache?.close(); await other?.close(); await server.close(); }
});

test('connect and command waits are bounded; credentials stay out of errors', { skip: !hasDriver }, async () => {
  const stalled = await serverFixture(() => {});
  try {
    const before = Date.now();
    await assert.rejects(createCache({ namespace: 'timeout', url: stalled.url.replace('redis://', 'redis://:secret@'), connectTimeoutMs: 40 }), error => error.code === 'CACHE_TIMEOUT' && !error.stack.includes('secret'));
    assert.ok(Date.now() - before < 1000);
  } finally { await stalled.close(); }
  const stalledCommand = await serverFixture((args, socket) => { if (args[0] !== 'GET') socket.write('+OK\r\n'); });
  let cache;
  try {
    cache = await createCache({ namespace: 'timeout', url: stalledCommand.url, commandTimeoutMs: 40 });
    const before = Date.now();
    await assert.rejects(cache.get('key'), { code: 'CACHE_TIMEOUT' });
    assert.ok(Date.now() - before < 1000);
  } finally { await cache?.close(); await stalledCommand.close(); }
});

test('rejects invalid URLs, TLS downgrades and timeout options without exposing input', async () => {
  for (const options of [{url: 'http://user:secret@example.com'}, {url:'rediss://localhost',tls:false}, {url:'redis://localhost',commandTimeoutMs:0}]) {
    await assert.rejects(createCache({ namespace: 'invalid', ...options }), error => error.code === 'CACHE_INVALID_ARGUMENT' && !error.stack.includes('secret'));
  }
});

test('enforces pending bound, reconnects after timeout, and supports ACL credentials', { skip: !hasDriver }, async () => {
  const commands = []; let stall = true;
  const server = await serverFixture((args, socket) => {
    commands.push(args);
    if (args[0] === 'GET') { if (!stall) socket.write('$-1\r\n'); }
    else socket.write('+OK\r\n');
  });
  let cache;
  try {
    cache = await createCache({ namespace: 'recover', url: server.url, username: 'cache-user', password: 'secret', commandTimeoutMs: 40, maxPendingCommands: 1 });
    const pending = cache.get('key');
    await assert.rejects(cache.get('other'), { code: 'CACHE_UNAVAILABLE' });
    await assert.rejects(pending, { code: 'CACHE_TIMEOUT' });
    stall = false;
    assert.equal(await cache.get('after-recovery'), null);
    assert.ok(commands.some(args => args[0] === 'AUTH' && args[1] === 'cache-user' && args[2] === 'secret'));
  } finally { await cache?.close(); await server.close(); }
});
