import {productsRoot} from './product-path.mjs';
// Run from any directory after packaging the SDK and installing the consumer pins.
import { execFileSync } from "node:child_process";
import { tmpdir } from "node:os";
import { fileURLToPath } from "node:url";
import ts from "typescript";
import { publicCatalog } from "./component-catalog.mjs";
import { mkdtempSync, rmSync, readFileSync, readdirSync, mkdirSync, writeFileSync, copyFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
const ecosystem = productsRoot();

const suiteVersion = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8')).version;
const release = resolve(process.argv[2] ?? fileURLToPath(new URL('../dist/releases/v' + suiteVersion,import.meta.url)));
const load = path => JSON.parse(readFileSync(path, 'utf8'));
const catalog = load(join(release, 'sdk-catalog.json'));
const products = {
  YourTask: ['apps/api/package.json', 'apps/web/package.json'],
  yourwiki: ['apps/web/package.json', 'apps/server/package.json'],
  YourSpace: ['package.json'],
  YourDash: ['package.json'],
};

function supportsExample(file, packages) {
  const source = ts.createSourceFile(file, readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const imports = source.statements.filter(ts.isImportDeclaration).filter(node => node.moduleSpecifier.text.startsWith('@yourworkspace/'));
  return imports.length > 0 && imports.every(node => {
    const [, name, ...path] = node.moduleSpecifier.text.split('/');
    const pkg = packages.find(item => item.name === '@yourworkspace/' + name);
    if (!pkg || !pkg.entryPoints.includes(path.length ? './' + path.join('/') : '.')) return false;
    const bindings = node.importClause?.namedBindings;
    const subpath = path.length ? './' + path.join('/') : '.';
    const exports = pkg.entryPointExports?.[subpath] ?? pkg.exports;
    return !bindings || !ts.isNamedImports(bindings) || bindings.elements.every(item =>
      exports.some(symbol => symbol.name === (item.propertyName ?? item.name).text));
  });
}

for (const [product, manifests] of Object.entries(products)) {
  const productDir = join(ecosystem, product);
  const versions = new Map();
  for (const file of manifests) {
    for (const [name, spec] of Object.entries(load(join(productDir, file)).dependencies)) {
      if (!name.startsWith('@yourworkspace/')) continue;
      const version = /-(\d+\.\d+\.\d+)\.tgz$/.exec(spec)?.[1];
      if (!version) throw new Error('Cannot identify SDK dependency: ' + spec);
      versions.set(name, version);
    }
  }
  // Extract the very same vendored declaration files used by the product, including historical pins.
  const scratch = mkdtempSync(join(tmpdir(), 'sdk-reference-'));
  let packages;
  try {
    const directories = [];
    for (const [name, version] of versions) {
      const shortName = name.split('/')[1];
      const directory = join(scratch, shortName);
      mkdirSync(directory);
      const archive = join(productDir, 'vendor/sdk', 'yourworkspace-' + shortName + '-' + version + '.tgz');
      execFileSync('tar', ['-xzf', archive, '-C', directory]);
      directories.push(join(directory, 'package'));
    }
    packages = publicCatalog(directories, catalog.version).packages;
  } finally {
    rmSync(scratch, { recursive: true, force: true });
  }
  const destination = join(productDir, 'vendor/sdk/reference');
  mkdirSync(destination, { recursive: true });
  const previous = readdirSync(destination).includes('sdk-catalog.json') ? load(join(destination, 'sdk-catalog.json')).examples : [];
  const examples = [];
  for (const filename of readdirSync(join(release, 'examples')).sort()) {
    const source = join(release, 'examples', filename);
    if (!supportsExample(source, packages)) continue;
    copyFileSync(source, join(destination, filename));
    examples.push(filename);
  }
  for (const file of previous) if (/^[a-z-]+\.tsx?$/.test(file) && !examples.includes(file)) rmSync(join(destination, file), { force: true });
  const recipes = catalog.recipes.filter(recipe => examples.includes(recipe.example));
  const readme = [
    '# SDK в ' + product, '',
    'Справочник собран для зависимостей этого продукта. В каталоге перечислены публичные импорты и типы совпадающих версий.',
    '', '[Каталог экспортов](sdk-catalog.json) · [Механизмы SDK](mechanisms.md) · [Памятка администратору](../../../docs/admin-api-access.md)', '',
    ...recipes.map(recipe => '- [' + recipe.task + '](' + recipe.example + ') — ' + recipe.exports.join(', ')), '',
  ];

  copyFileSync(join(release, 'shared-ui.md'), join(destination, 'shared-ui.md'));
  const mechanisms = readFileSync(join(release, 'mechanisms.md'), 'utf8').replace(/\[manage-local-api-keys\.mjs\]\(examples\/manage-local-api-keys\.mjs\)/g, '\`examples/manage-local-api-keys.mjs\` (в полном архиве SDK)');
  writeFileSync(join(destination, 'mechanisms.md'), mechanisms);
  writeFileSync(join(destination, 'README.md'), readme.join('\n') + '\n');
  writeFileSync(join(destination, 'sdk-catalog.json'), JSON.stringify({ packages, examples, recipes }, null, 2) + '\n');
  console.log(product, packages.length, 'package contracts,', examples.length, 'examples');
}
