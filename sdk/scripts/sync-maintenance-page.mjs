import {productPath} from './product-path.mjs';
import {readFileSync,writeFileSync} from 'node:fs';
const source=readFileSync(new URL('../starter/maintenance/page.ts',import.meta.url));
for(const file of ['YourTask/apps/web/src/sdk/maintenance.ts','YourTask/apps/api/src/sdk-maintenance.ts','yourwiki/apps/server/src/sdk-maintenance.ts','yourwiki/apps/web/src/sdk/maintenance.ts']){
  const target=productPath(file);
  if(process.argv.includes('--check')){
    if(!readFileSync(target).equals(source))throw Error('Stale maintenance page: '+file);
  } else writeFileSync(target,source);
}
