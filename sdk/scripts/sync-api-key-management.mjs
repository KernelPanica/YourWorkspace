import {productPath} from './product-path.mjs';
import {readFileSync, writeFileSync} from 'node:fs';
const source=readFileSync(new URL('../starter/api-keys/management.ts',import.meta.url));
for(const file of ['YourSpace/src/routes/sdk-api-key-management.ts','YourTask/apps/api/src/sdk-api-key-management.ts','yourwiki/apps/server/src/sdk-api-key-management.ts','YourDash/server/sdk-api-key-management.ts']){
  const target=productPath(file);
  if(process.argv.includes('--check')){
    if(!readFileSync(target).equals(source))throw new Error('Stale API key management helper: '+file);
  }else writeFileSync(target,source);
}
