import {productPath} from './product-path.mjs';
import {readFileSync,writeFileSync} from 'node:fs';

const targets={
  'backup-stage': [
    'YourTask/apps/api/src/backup/sdk-backup-stage.ts',
    'yourwiki/apps/server/src/release/sdk-backup-stage.ts',
  ],
  'queue-timing': [
    'YourTask/apps/api/src/notifications/sdk-queue-timing.ts',
    'yourwiki/apps/server/src/sdk-queue-timing.ts',
  ],
};

for(const [name,files] of Object.entries(targets)){
  const source=readFileSync(new URL('../starter/ops/'+name+'.ts',import.meta.url));
  for(const file of files){
    const target=productPath(file);
    if(process.argv.includes('--check')){
      if(!readFileSync(target).equals(source))throw Error('Stale ops SDK source: '+file);
    }else writeFileSync(target,source);
  }
}
