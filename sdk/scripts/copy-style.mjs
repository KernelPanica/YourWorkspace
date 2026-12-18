import { cp, readFile, writeFile } from "node:fs/promises";
import { basename } from "node:path";

const sources = basename(process.cwd()) === "ui" ? ["styles.css", "collection-view.css", "pagination.css", "controls.css"] : ["styles.css"];
const styles = await Promise.all(sources.map(name => readFile("src/" + name, "utf8")));
await writeFile("dist/styles.css", styles.join("\n"));

if (basename(process.cwd()) === "tokens") {
  await cp("src/fonts", "dist/fonts", { recursive: true });
  await cp("src/palette-sources.json", "dist/palette-sources.json");
  await cp("src/materialize.mjs", "dist/materialize.mjs");
}

if (basename(process.cwd()) === 'tokens') {
  const {accentCss} = await import('../packages/tokens/src/materialize.mjs');
  const data = JSON.parse(await readFile('src/palette-sources.json','utf8'));
  const controls = await readFile('src/accent.css','utf8');
  await writeFile('dist/accent.css',controls);
  await writeFile('dist/styles.css',styles[0]+accentCss(data,'olive','adaptive',controls));
}
