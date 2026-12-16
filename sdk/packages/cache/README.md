# @yourworkspace/cache

Two build-selected cache entry points expose the same asynchronous string API.
Choose the provider at build time; keep endpoint, credentials and TLS settings in
runtime configuration. There is no runtime provider switch.

## Integrated installation and entry point

```sh
npm install ./yourworkspace-cache-1.0.0.tgz
```

```js
import { createCache } from '@yourworkspace/cache/integrated';
const cache = await createCache({ namespace: 'task:public-products', maxEntries: 1000 });
await cache.set('list', JSON.stringify([{ id: 'public-product' }]), 30);
const cached = await cache.get('list'); // string | null
await cache.delete('list');
await cache.close();
```

The root import is also integrated. `npm run build:integrated` builds this entry.
It imports no Redis modules and has no mandatory runtime dependencies. The optional
Redis peer is not installed for integrated deployments. Data is isolated to each
instance/process and disappears on close or restart. The cache uses LRU eviction
and lazy expiry, with monotonic time for TTL. Defaults are 1000 entries and 16 MiB
of combined UTF-8 key/value bytes. Configure `maxEntries`, `maxBytes` and
`maxValueBytes` as positive safe integers. Expired values are never returned.

## Redis-compatible installation and entry point

```sh
npm install ./yourworkspace-cache-1.0.0.tgz @redis/client@6.4.0
```

```js
import { createCache } from '@yourworkspace/cache/redis-compatible';
const cache = await createCache({
  namespace: 'wiki:public-products',
  url: process.env.CACHE_URL,
  password: process.env.CACHE_PASSWORD,
  connectTimeoutMs: 1000,
  commandTimeoutMs: 1000,
});
```

`npm run build:redis-compatible` builds this entry. The maintained node-redis
`@redis/client` optional peer is loaded only when this provider is created. The
adapter uses GET, SET with EX and DEL against Redis-compatible servers. Namespaces
are encoded as `ywc:<base64url namespace>:` and cannot collide at delimiter
boundaries. Instances with the same namespace and server share data.

Use `rediss://` or `tls: true` for TLS; optional `tls: { ca, servername }` supplies
private CA certificates and SNI. Certificate verification is always enabled;
`rediss://` cannot be downgraded. ACL `username` and `password` may be supplied as
separate options or in the URL. Configuration values and backend errors are never
included in public errors. No connection/error details are logged by this package.
Do not log endpoint URLs in callers.

Connection and command deadlines default to 1000 ms, each configurable from 1 to
60000 ms. At most 1000 commands may be pending (`maxPendingCommands` is configurable,
up to 100000). Offline queuing and background reconnection are disabled. After a
connection failure or command timeout, a later operation attempts a new connection;
a command timeout destroys the connection to stop accumulating outstanding work.
A call during reconnection can take up to the connection deadline plus command
deadline. `close()` is immediate and idempotent and stops further operations.
A timeout is an uncertain write outcome: a SET/DEL may already have reached the
server. Creation rejects if its initial connection fails.

External cache capacity/eviction is configured on the server by the operator. SDK
limits cover keys, values, pending commands and time; they do not enforce remote
namespace entry counts or total server bytes. Keep durable session data in a
separate no-eviction store, not an evicting read cache.

## Shared contract and validation

- `get(key): Promise<string | null>` returns null for a miss/expiry.
- `set(key, value, ttlSeconds): Promise<void>` stores a string with mandatory TTL.
- `delete(key): Promise<void>` removes a key; missing keys are harmless.
- `close(): Promise<void>` releases the instance; further operations reject.

Namespace is required (1..128 UTF-8 bytes); keys are 1..1024 UTF-8 bytes. Values are
strings, including empty strings, up to 1 MiB by default (`maxValueBytes`). TTL is a
number and a positive safe integer, at most 2147483647 seconds. Fractional, zero,
negative, nonfinite and coerced string TTLs are rejected. `CacheError.code` is one
of `CACHE_INVALID_ARGUMENT`, `CACHE_CLOSED`, `CACHE_DRIVER_MISSING`,
`CACHE_TIMEOUT` and `CACHE_UNAVAILABLE`. Callers decide whether to fall back to the
origin on cache failure. JSON serialization belongs in the caller.

## Verification

```sh
npm run build
npm install --no-save @redis/client@6.4.0
npm test
CACHE_URL=redis://127.0.0.1:6379 npm run test:redis
```

Unit tests exercise integrated limits, strict validation, namespace boundaries,
wire commands, timeout bounds and error redaction. The smoke checks shared state,
isolation, overwrite, deletion and real server TTL expiry. It creates unique
short-lived namespaced keys and never flushes the database.

## Shared public-metadata binding

Services can share environment handling and lazy connection lifecycle while the
factory import stays fixed in each build:

```js
import { createCache } from '@yourworkspace/cache/integrated'; // selected at build
import { createPublicCache } from '@yourworkspace/cache/public-cache';
const publicCache = createPublicCache({
  namespace: 'task:public-products',
  provider: 'integrated', // or 'redis' with the redis-compatible factory
  createCache,
  env: process.env,
});
```

This helper has no Redis client imports. `YWS_CACHE_TYPE`, when configured, must
match the installed provider; it never switches providers or falls back to another
one. Integrated builds ignore endpoint settings. Redis builds require exactly one
of `YWS_CACHE_URL` or `YWS_CACHE_URL_FILE`; both configured is an error. File values
are UTF-8, trimmed, read at most 8193 bytes and rejected above 8192 bytes. Endpoints
must use redis/rediss and cannot contain control characters. Configuration/read
errors are sanitized and thrown synchronously without paths or secret values.

Connections open lazily, once for concurrent requests. Initial connection failure
returns a sanitized `CACHE_UNAVAILABLE` error and suppresses further connection
attempts for 30 seconds; the next operation after cooldown retries. Defaults are
250 ms connection/command deadlines and 64 KiB values. Set `retryMs`,
`connectTimeoutMs`, `commandTimeoutMs`, and `maxValueBytes` when needed. `clock` can
supply monotonic milliseconds for deterministic tests. Closing waits for pending
creation and closes a late client exactly once; repeated close calls are harmless.

The helper preserves the asynchronous string API and rejects backend failures.
For fail-soft read-through behavior, catch cache get/set/delete errors in the
service, fetch the authoritative data on a miss or read error, and always perform
access checks before reading cached public data. Cache invalidation errors must
not roll back successful origin writes. The helper does not cache loader results
or decide authorization.
