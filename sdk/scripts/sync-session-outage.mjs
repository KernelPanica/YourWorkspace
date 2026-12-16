import {productPath} from './product-path.mjs';
import {readFileSync,writeFileSync} from 'node:fs';

const source=readFileSync(new URL('../starter/auth/session-outage.ts',import.meta.url));
for(const name of [
  'YourTask/apps/api/src/auth/sdk-session-outage.ts',
  'yourwiki/apps/server/src/auth/sdk-session-outage.ts',
  'YourDash/server/sdk-session-outage.ts',
]){
  const target=productPath(name);
  if(process.argv.includes('--check')){
    if(!source.equals(readFileSync(target)))throw new Error('Stale session outage policy: '+name);
  }else writeFileSync(target,source);
}
