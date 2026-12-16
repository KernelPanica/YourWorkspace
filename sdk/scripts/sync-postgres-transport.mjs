import {productPath} from './product-path.mjs';
import {readFileSync,writeFileSync} from 'node:fs';
const destinations=['YourTask/apps/api/src/db','yourwiki/apps/server/src/postgres'];
for(const name of ['transport','migration-ledger']){
  const source=readFileSync(new URL('../starter/postgres/'+name+'.ts',import.meta.url));
  const consumers=name==='migration-ledger'?[...destinations,'YourSpace/src/storage','YourDash/server']:destinations;
  for(const directory of consumers){
    const target=productPath(directory+'/sdk-postgres-'+name+'.ts');
    if(process.argv.includes('--check')){
      if(!readFileSync(target).equals(source))throw Error('Stale PostgreSQL SDK source: '+target.pathname);
    }else writeFileSync(target,source);
  }
}
