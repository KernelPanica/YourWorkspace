import {productPath} from './product-path.mjs';
import {readFileSync,writeFileSync} from 'node:fs';
const source=readFileSync(new URL('../starter/postgres/libpq-options.json',import.meta.url),'utf8');
const module=`// Generated from YourWorkspace SDK starter/postgres/libpq-options.json.
const parameters:Record<string,string> = ${source.trim()};
export function applyLibpqOptions(url:URL,env:NodeJS.ProcessEnv,allowed?:readonly string[]) {
  for(const [key,value] of url.searchParams){
    if(!Object.hasOwn(parameters,key) || (allowed && !allowed.includes(key))){
      const label=key.slice(0,96).replace(/[^a-zA-Z0-9_.-]/g,'?') || '(empty)';
      throw Error('Unsupported PostgreSQL backup connection option: '+label);
    }
    env[parameters[key]!] = value;
  }
}
`;
for(const [file,text] of [['YourSpace/src/storage/sdk-libpq.ts',module],['yourwiki/apps/server/src/release/sdk-libpq.ts',module],['YourTask/tools/database-postgres/libpq-options.json',source]]){
  const target=productPath(file);
  if(process.argv.includes('--check')){
    if(readFileSync(target,'utf8')!==text)throw Error('Stale libpq option mapping: '+file);
  } else writeFileSync(target,text);
}
