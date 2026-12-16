import {cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync} from 'node:fs';
import {dirname, isAbsolute, relative, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';

const ownRoot = dirname(dirname(fileURLToPath(import.meta.url)));
const modes = ['light','dark','adaptive'];
function selection(value, fallback, allowed, label) {
  const normalized = value == null ? '' : String(value).trim().toLowerCase();
  const selected = normalized || fallback;
  if (!allowed.includes(selected)) throw new RangeError(`Unknown ${label}: ${selected}`);
  return selected;
}
function block(selector, values) {
  return selector + ' {\n' + Object.entries(values).map(([name,value])=>'  '+name+': '+value+';').join('\n') + '\n}\n';
}
// Emit only differences from the installation default, sharing fonts and layout.
export function accentCss(data, base, mode, controls) {
  let css = '\n' + controls;
  for (const [id, profile] of Object.entries(data.profiles)) {
    css += block('.yws-accent-picker [data-swatch="'+id+'"]', {background:profile.tile});
    if (id === base) continue;
    const themes = mode === 'adaptive' ? ['light','dark'] : [mode];
    const keys = Object.keys(profile.light).filter(k => themes.some(t => profile[t][k] !== data.profiles[base][t][k]));
    const values = theme => Object.fromEntries(keys.map(k => [k,profile[theme][k]]));
    const root = ':root[data-yws-accent="'+id+'"]';
    if (mode !== 'adaptive') css += block(root, values(mode));
    else {
      const active = root+':not([data-theme="terminal"])';
      css += block(active+', '+active+' [data-yws-theme="light"]',values('light'));
      css += block(active+':is([data-theme="dark"],[data-yws-theme="dark"]), '+active+' [data-yws-theme="dark"]',values('dark'));
      css += '@media (prefers-color-scheme: dark) {\n'+block(active+'[data-theme="auto"]',values('dark'))+'}\n';
    }
  }
  return css;
}
/** Use a pristine source package for every target. Output packages contain one profile only. */
export function materializePalette({palette, colorMode, output, packageRoot = ownRoot} = {}) {
  const source = resolve(packageRoot);
  const dataPath = resolve(source,'dist/palette-sources.json');
  if (!existsSync(dataPath)) throw new Error('Already materialized: start this target from a pristine SDK package');
  const data = JSON.parse(readFileSync(dataPath,'utf8'));
  const selectedPalette = selection(palette,'olive',Object.keys(data.profiles),'palette');
  const selectedColorMode = selection(colorMode,'adaptive',modes,'color mode');
  const profile = data.profiles[selectedPalette];
  const target = output ? resolve(output) : source;
  if (target !== source) {
    const child = relative(source,target);
    if (!isAbsolute(child) && child && !child.startsWith('..')) throw new Error('Output must be outside the pristine source package');
    if (existsSync(target) && readdirSync(target).length) throw new Error('Output directory must be empty');
    mkdirSync(target,{recursive:true});
    for (const name of ['package.json','dist']) cpSync(resolve(source,name),resolve(target,name),{recursive:true});
  }
  const dist = resolve(target,'dist');
  const themes = selectedColorMode === 'adaptive' ? ['light','dark'] : [selectedColorMode];
  let css = data.fonts;
  if (selectedColorMode === 'adaptive') {
    css += block(':root, [data-yws-theme="light"]',profile.light);
    css += block(':root[data-theme="dark"], [data-yws-theme="dark"]',profile.dark);
    css += '@media (prefers-color-scheme: dark) {\n'+block(':root[data-theme="auto"]',profile.dark)+'}\n';
  } else {
    css += block(':root',profile[selectedColorMode]);
  }
  css += '\n'+data.layout;
  css += accentCss(data,selectedPalette,selectedColorMode,readFileSync(resolve(source,'dist/accent.css'),'utf8'));
  const brand = {tile:profile.tile,foreground:profile.foreground};
  const js = `export const selectedPalette = ${JSON.stringify(selectedPalette)};\nexport const selectedColorMode = ${JSON.stringify(selectedColorMode)};\nexport const brandPalette = Object.freeze(${JSON.stringify(brand)});\nexport const installationProfile = Object.freeze({palette:selectedPalette,colorMode:selectedColorMode,brand:brandPalette});\nexport const paletteAttribute = "data-yws-palette";\nexport function resolvePalette(value) {if(value != null && String(value).trim() && String(value).trim().toLowerCase() !== selectedPalette) throw new RangeError("Palette is fixed at build time");return selectedPalette;}\n`;
  const types = `export declare const selectedPalette: ${JSON.stringify(selectedPalette)};\nexport declare const selectedColorMode: ${JSON.stringify(selectedColorMode)};\nexport declare const brandPalette: Readonly<{tile:${JSON.stringify(brand.tile)};foreground:${JSON.stringify(brand.foreground)}}>;\nexport declare const installationProfile: Readonly<{palette:typeof selectedPalette;colorMode:typeof selectedColorMode;brand:typeof brandPalette}>;\nexport declare const paletteAttribute: "data-yws-palette";\nexport declare function resolvePalette(value?:unknown):typeof selectedPalette;\n`;
  writeFileSync(resolve(dist,'styles.css'),css);
  writeFileSync(resolve(dist,'palettes.js'),js);
  writeFileSync(resolve(dist,'palettes.d.ts'),types);
  writeFileSync(resolve(dist,'index.js'),`export const themes = ${JSON.stringify(themes)};\nexport const themeAttribute = "data-yws-theme";\nexport {selectedPalette,selectedColorMode,brandPalette,installationProfile,paletteAttribute,resolvePalette} from "./palettes.js";\nexport {resolveTheme} from "./theme-policy.js";\n`);
  writeFileSync(resolve(dist,'index.d.ts'),`export declare const themes: readonly ${JSON.stringify(themes)};\nexport type Theme = typeof themes[number];\nexport declare const themeAttribute: "data-yws-theme";\nexport {selectedPalette,selectedColorMode,brandPalette,installationProfile,paletteAttribute,resolvePalette} from "./palettes.js";\nexport {resolveTheme} from "./theme-policy.js";\n`);
  const keep = new Set(['accent.js','accent.d.ts','styles.css','index.js','index.d.ts','palettes.js','palettes.d.ts','theme-policy.js','theme-policy.d.ts','fonts']);
  for (const name of readdirSync(dist)) if (!keep.has(name)) rmSync(resolve(dist,name),{recursive:true,force:true});
  const manifest = JSON.parse(readFileSync(resolve(target,'package.json'),'utf8'));
  delete manifest.exports['./materialize'];
  delete manifest.scripts;
  delete manifest.devDependencies;
  writeFileSync(resolve(target,'package.json'),JSON.stringify(manifest,null,2)+'\n');
  writeFileSync(resolve(target,'README.md'),`# Installed design profile\n\nProfile: ${selectedPalette}; mode: ${selectedColorMode}.\n\nThe selected palette is the default for personal accents. Raleway Cyrillic font notices are in dist/fonts/raleway-OFL.txt.\n`);
  return {palette:selectedPalette,colorMode:selectedColorMode,brand};
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    const args = process.argv.slice(2);
    const options = {palette:process.env.YWS_PALETTE,colorMode:process.env.YWS_COLOR_MODE};
    const names = {'--palette':'palette','--color-mode':'colorMode','--output':'output','--package-root':'packageRoot'};
    for (let i=0;i<args.length;i++) {
      const [name,inline] = args[i].split('=',2);
      if (!names[name]) throw new Error('Unknown option: '+name);
      const value = inline ?? args[++i];
      if (value === undefined) throw new Error('Missing value for '+name);
      options[names[name]]=value;
    }
    process.stdout.write(JSON.stringify(materializePalette(options))+'\n');
  } catch (error) {process.stderr.write(error.message+'\n');process.exitCode=1;}
}
