import {build} from 'esbuild';
import {cpSync,readFileSync,writeFileSync} from 'node:fs';
await build({
  entryPoints:['src/shell-ui.ts'], outfile:'dist/shell-ui.js',
  bundle:true, format:'esm', target:'es2022',
});
writeFileSync('dist/shell-ui.css', readFileSync('src/shell-ui.css','utf8') + '\n' + readFileSync('../ui/src/controls.css','utf8') + '\n' + readFileSync('src/studio.css','utf8'));
cpSync('src/fonts','dist/fonts',{recursive:true});
cpSync('src/Fluent-LICENSE.txt','dist/Fluent-LICENSE.txt');
