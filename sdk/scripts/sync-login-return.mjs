import {productPath} from './product-path.mjs';
import {readFileSync, writeFileSync} from 'node:fs';

const source = readFileSync(new URL('../starter/auth/return-path.ts', import.meta.url));
const targets = [
  'shared-sdk/packages/ui/src/sdk-return-path.ts',
  'YourSpace/src/auth/sdk-return-path.ts',
  'YourTask/apps/api/src/auth/sdk-return-path.ts',
  'YourTask/apps/web/src/sdk/return-path.ts',
  'yourwiki/apps/server/src/auth/sdk-return-path.ts',
  'yourwiki/apps/web/src/sdk/return-path.ts',
  'YourDash/server/sdk-return-path.ts',
];
for (const name of targets) {
  const target = productPath(name);
  if (process.argv.includes('--check')) {
    if (!source.equals(readFileSync(target))) throw Error('Stale login return helper: ' + name);
  } else {
    writeFileSync(target, source);
  }
}
