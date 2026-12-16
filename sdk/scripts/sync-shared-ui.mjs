import {productPath} from './product-path.mjs';
import {readFileSync, writeFileSync} from 'node:fs';
import {stripTypeScriptTypes} from 'node:module';

const files = [
  ['ui/session-heartbeat.ts', [
    'YourDash/frontend/sdk-session-heartbeat.ts',
    'YourSpace/public/sdk-session-heartbeat.js',
    'YourTask/apps/web/src/sdk/session-heartbeat.ts',
    'yourwiki/apps/web/src/sdk/session-heartbeat.ts',
  ]],
  ['ui/session-banner-template.ts', [
    'YourDash/frontend/session-banner-template.ts',
    'YourSpace/public/session-banner-template.js',
    'YourTask/apps/web/src/sdk/session-banner-template.ts',
    'yourwiki/apps/web/src/sdk/session-banner-template.ts',
  ]],
  ['ui/session-heartbeat.css', [
    'YourDash/frontend/sdk-session-heartbeat.css',
    'YourSpace/public/sdk-session-heartbeat.css',
    'YourTask/apps/web/src/sdk/session-heartbeat.css',
    'yourwiki/apps/web/src/sdk/session-heartbeat.css',
  ]],
  ['ui/interactions.ts', [
    'shared-sdk/packages/ui/src/interactions.ts',
    'YourDash/frontend/sdk-interactions.ts',
    'YourSpace/public/sdk-interactions.js',
    'YourSpace/src/pages/sdk-interactions.ts',
    'YourTask/apps/web/src/sdk/interactions.ts',
    'yourwiki/apps/web/src/sdk/interactions.ts',
  ]],
  ['appearance/compile-css.mjs', [
    'YourDash/scripts/sdk-compile-css.mjs',
    'YourSpace/scripts/sdk-compile-css.mjs',
    'YourTask/tools/sdk-compile-css.mjs',
    'yourwiki/tools/sdk-compile-css.mjs',
  ]],
  ['ui/directory-search.ts', [
    'YourDash/frontend/sdk-directory-search.ts',
    'YourSpace/src/directory/sdk-directory-search.ts',
    'YourTask/apps/api/src/directory/sdk-directory-search.ts',
  ]],
];

for (const [source, destinations] of files) {
  const canonical = readFileSync(new URL('../starter/' + source, import.meta.url));
  for (const destination of destinations) {
    const contents = destination.endsWith('.js')
      ? Buffer.from(stripTypeScriptTypes(canonical.toString()).trimEnd()+'\n')
      : canonical;
    const target = productPath(destination);
    if (process.argv.includes('--check')) {
      if (!readFileSync(target).equals(contents)) throw new Error('Stale shared UI source: ' + destination);
    } else writeFileSync(target, contents);
  }
}

const browser = readFileSync(new URL('../starter/ui/session-heartbeat.ts',import.meta.url),'utf8')
  .replace(/^import .*session-banner-template.*$/m,'')
  .replace(/^export /gm,'');
const banner = readFileSync(new URL('../starter/ui/session-banner-template.ts',import.meta.url),'utf8')
  .replace(/^export /gm,'');
const css = readFileSync(new URL('../starter/ui/session-heartbeat.css',import.meta.url),'utf8');
const body = stripTypeScriptTypes(banner + browser).trim();
const apiModule = Buffer.from(`// Generated from starter/ui/session-heartbeat.ts.
export const apiSessionHeartbeatCss = ${JSON.stringify(css)};
const heartbeat = ${JSON.stringify(body)};
export function apiSessionHeartbeatScript(signInPath: string, returnParam: string): string {
  const values = JSON.stringify({signInPath,returnParam});
  return '(function(){' + heartbeat + ';const {signInPath,returnParam}=' + values +
    ';const signIn=()=>signInPath+"?"+new URLSearchParams({[returnParam]:location.pathname+location.search+location.hash});' +
    'startSessionHeartbeat({signInHref:signIn,onExpire:()=>{const main=document.querySelector("main");if(main){main.hidden=true;main.inert=true;}}});})();';
}
`);
for (const name of [
  'YourDash/server/sdk-api-session-heartbeat.ts',
  'YourSpace/src/routes/sdk-api-session-heartbeat.ts',
  'YourTask/apps/api/src/sdk-api-session-heartbeat.ts',
  'yourwiki/apps/server/src/sdk-api-session-heartbeat.ts',
]) {
  const target = productPath(name);
  if (process.argv.includes('--check')) {
    if (!readFileSync(target).equals(apiModule)) throw new Error('Stale API heartbeat adapter: '+name);
  } else writeFileSync(target,apiModule);
}
