import {productPath} from './product-path.mjs';
import {readFileSync, writeFileSync} from 'node:fs';
const source = readFileSync(new URL('../starter/auth/signing-keys.ts', import.meta.url));
for (const name of [
  'YourTask/apps/api/src/auth/sdk-signing-keys.ts',
  'yourwiki/apps/server/src/auth/sdk-signing-keys.ts',
  'YourDash/server/sdk-signing-keys.ts',
]) {
  const target = productPath(name);
  if (process.argv.includes('--check')) {
    if (!source.equals(readFileSync(target))) throw Error('Stale signing key helper: ' + name);
  } else writeFileSync(target, source);
}
