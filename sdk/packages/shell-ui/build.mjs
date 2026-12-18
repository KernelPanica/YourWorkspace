import {build} from 'esbuild';
import {readFileSync,writeFileSync} from 'node:fs';
await build({
  entryPoints:['src/shell-ui.ts'], outfile:'dist/shell-ui.js',
  bundle:true, format:'esm', target:'es2022',
});
writeFileSync('dist/shell-ui.css', readFileSync('src/shell-ui.css','utf8') + '\n' + readFileSync('../ui/src/controls.css','utf8'));
