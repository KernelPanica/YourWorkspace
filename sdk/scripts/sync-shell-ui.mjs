import {productPath} from './product-path.mjs';
import {mkdirSync, readFileSync, writeFileSync} from 'node:fs';
import {resolve,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
const root = fileURLToPath(new URL('../',import.meta.url));
const targets = ['YourTask/apps/web/src/sdk','yourwiki/apps/server/vendor','yourwiki/apps/web/src/sdk','YourDash/vendor/sdk/shell-ui','YourSpace/public'];
for (const target of targets) {
  for (const suffix of ['js','d.ts','css']) {
    const name = 'shell-ui.' + suffix;
    const dest = resolve(productPath(target),target==='YourSpace/public' && suffix==='css' ? 'sdk-shell.css' : name);
    const bytes = readFileSync(resolve(root,'packages/shell-ui/dist',name));
    if(process.argv.includes('--check')){
      if(!readFileSync(dest).equals(bytes))throw Error('Stale shell UI: '+dest);
    }else{
      mkdirSync(dirname(dest),{recursive:true});
      writeFileSync(dest,bytes);
    }
  }
}
