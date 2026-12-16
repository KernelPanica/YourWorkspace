# @yourworkspace/api-keys

Server-only opaque API keys with no runtime dependencies. The package provides issuance, verification and revocation; products provide authorization, storage, transactions and audit. It has no network client or HTTP routes. Import from `@yourworkspace/api-keys` in Node.js.

```ts
import { createApiKeyService } from '@yourworkspace/api-keys';

const keys = createApiKeyService({
  prefix: 'yse_',
  catalog: {
    yourwiki: {
      operations: ['wiki:documents:metadata', 'wiki:documents:resolve'],
      minTtlSeconds: 3600,
      ttlStepSeconds: 3600,
    },
  },
  authorizeIssue: (actorId, grant) => product.canIssue(actorId, grant),
  authorizeRevoke: (actorId, id) => product.canRevoke(actorId, id),
  ownerEligible: ownerId => product.ownerIsEligible(ownerId),
  persist: record => product.insertKey(record),
  findByHash: hash => product.findKey(hash),
  markRevoked: (id, now) => product.revokeUnrevokedKey(id, now),
});
// Run issuance and its audit in the same product-owned synchronous transaction.
const issued = keys.issue(actorId, {
  audience: 'yourwiki', operations: ['wiki:documents:metadata'], ttlSeconds: 3600,
});
// Return issued.token once; never log it or include it in audit/storage.
const result = keys.verify(suppliedToken, {
  audience: 'yourwiki', operation: 'wiki:documents:metadata',
});
keys.revoke(actorId, issued.key.id);
```

All six adapter callbacks are required and synchronous. Authorization callbacks must return exactly `true` to allow an action. `ownerEligible` is checked at issuance and every verification; the product defines current role, active membership and deletion rules. `authorizeRevoke` must enforce the product's actor/resource policy, including whether administrators can revoke other owners' keys. `markRevoked` returns `true` only when an unrevoked key was updated. Revocation authorization precedes the storage operation. Promises are rejected; the package cannot undo side effects of an incorrectly asynchronous adapter.

`persist` receives only `ApiKeyRecord`: UUID `id`, `ownerId`, `audience`, catalog-ordered unique `operations`, millisecond `createdAt`/`expiresAt`, nullable millisecond `revokedAt`, and `tokenHash`. Plaintext is never passed to storage. Tokens contain the configured prefix plus 32 cryptographically random bytes encoded as base64url. `hashApiKey` returns lowercase hexadecimal SHA-256 over the **entire** token, matching the legacy YourSpace representation. Expiry is rounded down to whole seconds. Store the hash under a unique constraint. Use durable storage shared by every process and retain legacy hashes and lifecycle fields when adopting this package.

`issue` returns `{token, key}`; `key` is metadata without the hash. `verify` returns `{active:false}` for invalid credentials or lifecycle/scope failures, otherwise `{active:true,key}`. It checks audience, requested operation, stored scopes, expiry, revocation, owner eligibility and hash equality. Never treat a token's prefix as authorization. Verification checks state at the time of lookup; products needing an atomic fence with a protected mutation must perform both within their own transaction.

`ApiKeyError.code` is `invalid_request`, `forbidden` or `not_found`. Product callback errors propagate unchanged so database failures cannot become successful issuance or verification. The optional `now` clock returns integer epoch milliseconds. Catalog minimum TTL and step default to one second; omit `maxTtlSeconds` to accept the duration chosen at issuance, within the representable date range. Mutating the original catalog after service construction does not change policy.

Build and test: `npm test --prefix packages/api-keys` from the SDK root. The published package exports compiled `dist/index.js` and declarations through a Node-only condition. No archive is published by these commands.
