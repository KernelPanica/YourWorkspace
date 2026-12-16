import {productPath} from './product-path.mjs';
import {readFileSync, writeFileSync} from 'node:fs';
import {stripTypeScriptTypes} from 'node:module';

const source = readFileSync(new URL('../starter/auth/api-error.ts', import.meta.url), 'utf8');
for (const name of [
  'YourTask/apps/web/src/sdk/api-error.ts',
  'yourwiki/apps/web/src/sdk/api-error.ts',
  'YourDash/frontend/sdk-api-error.ts',
  'YourSpace/public/sdk-api-error.js',
]) {
  const target = productPath(name);
  const content = name.endsWith('.js') ? stripTypeScriptTypes(source).split('\n').map(line => line.trimEnd()).join('\n') : source;
  if (process.argv.includes('--check')) {
    if (readFileSync(target, 'utf8') !== content) throw new Error('Stale API error decoder: ' + name);
  } else writeFileSync(target, content);
}
