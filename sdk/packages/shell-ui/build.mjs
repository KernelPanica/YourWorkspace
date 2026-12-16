import {build} from 'esbuild';
import {copyFileSync} from 'node:fs';
await build({
  entryPoints:['src/shell-ui.ts'], outfile:'dist/shell-ui.js',
  bundle:true, format:'esm', target:'es2022',
});
copyFileSync('src/shell-ui.css','dist/shell-ui.css');
