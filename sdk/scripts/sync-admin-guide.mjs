import {productPath} from './product-path.mjs';
import {readFileSync,writeFileSync} from 'node:fs';
const guide=readFileSync(new URL('../docs/admin-api-access.md',import.meta.url));
for(const product of ['YourSpace','YourTask','yourwiki','YourDash']){
  const target=productPath(product+'/docs/admin-api-access.md');
  if(process.argv.includes('--check')){
    if(!readFileSync(target).equals(guide))throw Error('Stale API administration guide for '+product);
  }else writeFileSync(target,guide);
}
