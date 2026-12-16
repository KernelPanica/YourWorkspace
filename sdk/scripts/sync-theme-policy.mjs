import {productPath} from './product-path.mjs';
import {readFileSync, writeFileSync} from 'node:fs';
import {stripTypeScriptTypes} from 'node:module';

const canonical = readFileSync(new URL('../starter/appearance/theme.ts', import.meta.url), 'utf8');
for (const name of ['shared-sdk/packages/tokens/src/theme-policy.ts','YourTask/apps/web/src/sdk/theme.ts','yourwiki/apps/web/src/sdk/theme.ts','YourDash/frontend/sdk-theme.ts','YourSpace/public/theme.js']) {
  const file = productPath(name);
  let value = canonical;
  if (name.endsWith('.js')) {
    // The pre-paint classic script must also run when loaded alone.
    const current = readFileSync(file, 'utf8');
    const marker = /  \/\/ SDK theme policy start[\s\S]*?  \/\/ SDK theme policy end/;
    if (!marker.test(current)) throw Error('Missing theme policy markers');
    const body = stripTypeScriptTypes(canonical.replace(/^export /,'')).trim().replace(/ +([,)])/g,'$1').replace(/\) +\{/g,') {');
    value = current.replace(marker,'  // SDK theme policy start\n'+body.split('\n').map(line=>'  '+line).join('\n')+'\n  // SDK theme policy end');
  }
  if (process.argv.includes('--check')) {
    if (readFileSync(file,'utf8') !== value) throw Error('Stale theme policy: '+name);
  } else writeFileSync(file,value);
}
