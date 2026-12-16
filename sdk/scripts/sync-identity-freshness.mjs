import {productPath} from './product-path.mjs';
import {readFileSync, writeFileSync} from 'node:fs';

const source = readFileSync(new URL('../starter/auth/identity-freshness.ts', import.meta.url));
for (const name of [
  'YourTask/apps/api/src/auth/sdk-identity-freshness.ts',
  'yourwiki/apps/server/src/auth/sdk-identity-freshness.ts',
  'YourDash/server/sdk-identity-freshness.ts',
]) {
  const target = productPath(name);
  if (process.argv.includes('--check')) {
    if (!source.equals(readFileSync(target))) throw new Error('Stale identity freshness helper: ' + name);
  } else writeFileSync(target, source);
}
