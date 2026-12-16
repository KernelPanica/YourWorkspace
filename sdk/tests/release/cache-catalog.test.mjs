import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { publicCatalog } from '../../scripts/component-catalog.mjs';

test('cache catalog describes each import subpath without misrepresenting root exports', () => {
  const cacheDirectory = fileURLToPath(new URL('../../packages/cache/', import.meta.url));
  const pkg = publicCatalog([cacheDirectory], '1.6.0').packages[0];
  assert.equal(pkg.name, '@yourworkspace/cache');
  assert.ok(pkg.entryPoints.includes('./redis-compatible'));
  assert.ok(pkg.exports.some(item => item.name === 'createCache' && item.kind === 'value'));
  assert.ok(!pkg.exports.some(item => item.name === 'createPublicCache'));
  assert.ok(pkg.entryPointExports['./public-cache'].some(item => item.name === 'createPublicCache' && item.kind === 'value'));
  assert.ok(pkg.entryPointExports['./redis-compatible'].some(item => item.name === 'RedisCompatibleCacheOptions' && item.kind === 'type'));
});
