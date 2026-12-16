import { readFileSync } from "node:fs";
import { join } from "node:path";
import ts from "typescript";

// Read built public declarations, including typed subpaths, aliases and re-exports.
export function componentCatalog(root, packages, version) {
  return publicCatalog(packages.map(name => join(root, "packages", name)), version);
}

export function publicCatalog(directories, version) {
  const entries = directories.map(dir => {
    const manifest = JSON.parse(readFileSync(join(dir, "package.json"), "utf8"));
    const declarations = Object.fromEntries(Object.entries(manifest.exports)
      .filter(([, entry]) => entry && typeof entry === "object" && typeof entry.types === "string")
      .map(([subpath, entry]) => [subpath, join(dir, entry.types)]));
    if (!declarations["."]) throw new Error("Missing public declarations for " + manifest.name);
    return { manifest, declarations };
  });
  const program = ts.createProgram(entries.flatMap(entry => Object.values(entry.declarations)), {
    module: ts.ModuleKind.NodeNext, moduleResolution: ts.ModuleResolutionKind.NodeNext,
    skipLibCheck: true,
  });
  const checker = program.getTypeChecker();
  const exportsOf = (manifest, declaration) => {
    const file = program.getSourceFile(declaration);
    if (!file) throw new Error("Missing public declarations for " + manifest.name);
    const module = checker.getSymbolAtLocation(file);
    if (!module) throw new Error("Missing declared module for " + manifest.name);
    return checker.getExportsOfModule(module).map(symbol => {
      const target = symbol.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(symbol) : symbol;
      return { name: symbol.name, kind: target.flags & ts.SymbolFlags.Value ? "value" : "type" };
    }).sort((a,b) => a.name.localeCompare(b.name, "en"));
  };
  return {
    version,
    guide: "SDK-GUIDE.md",
    packages: entries.map(({ manifest, declarations }) => {
      const entryPointExports = Object.fromEntries(Object.entries(declarations)
        .map(([subpath, declaration]) => [subpath, exportsOf(manifest, declaration)]));
      return {
        name: manifest.name, version: manifest.version, entryPoints: Object.keys(manifest.exports),
        exports: entryPointExports["."],
        entryPointExports,
      };
    }),
  };
}

/** Starter modules ship as editable sources and have no npm manifest. */
export function starterExports(directory, file) {
  if (!/^starter\/(?:[a-z][a-z0-9-]*\/)*[a-z][a-z0-9-]*\.(ts|mjs)$/.test(file))
    throw new Error("Invalid SDK starter source: " + file);
  const filename = join(directory, file);
  const program = ts.createProgram([filename], {allowJs:true, noEmit:true, skipLibCheck:true});
  const checker = program.getTypeChecker();
  const source = program.getSourceFile(filename);
  const symbol = source && checker.getSymbolAtLocation(source);
  if (!symbol) throw new Error("Missing SDK starter module: " + file);
  return checker.getExportsOfModule(symbol).map(entry => entry.name).sort();
}
