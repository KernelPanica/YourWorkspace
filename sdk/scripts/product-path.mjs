import {existsSync} from 'node:fs';
import {dirname, isAbsolute, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';

const sdkRoot = fileURLToPath(new URL('../', import.meta.url));
/** Product repositories may be siblings of YourWorkspace or a separate checkout. */
export function productsRoot() {
  if (process.env.YWS_PRODUCTS_ROOT) return resolve(process.env.YWS_PRODUCTS_ROOT);
  const candidates = [dirname(sdkRoot), dirname(dirname(sdkRoot))];
  return candidates.find(base => ['YourSpace', 'YourTask', 'yourwiki', 'YourDash'].every(name => existsSync(resolve(base, name)))) ?? candidates[0];
}
export function productPath(name) {
  if (typeof name !== 'string' || isAbsolute(name) || name.split(/[\\/]/).includes('..')) throw new Error('Expected a product-relative path');
  // Historical scripts use shared-sdk/ for a destination inside their own SDK.
  return name.startsWith('shared-sdk/') ? resolve(sdkRoot, name.slice(11)) : resolve(productsRoot(), name);
}
