#!/usr/bin/env node
import { createServer } from "node:http";
import { createReadStream, realpathSync, statSync } from "node:fs";
import { resolve, relative, isAbsolute, sep, extname } from "node:path";
let directory = "starter/dist",
  port = 4188,
  host = "127.0.0.1";
for (let i = 2; i < process.argv.length; i++) {
  const name = process.argv[i],
    value = process.argv[++i];
  if (name === "--directory") directory = value;
  else if (name === "--port") port = Number(value);
  else if (name === "--host") host = value;
  else
    throw Error(
      "Usage: serve.mjs [--directory DIR] [--port PORT] [--host HOST]",
    );
}
if (!Number.isInteger(port) || port < 1 || port > 65535)
  throw Error("Invalid port");
const root = realpathSync(directory),
  types = {
    ".html": "text/html; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".json": "application/json",
    ".svg": "image/svg+xml",
    ".png": "image/png",
    ".woff2": "font/woff2",
  };
const inside = (file) => {
  const rel = relative(root, file);
  return (
    rel === "" ||
    (!rel.startsWith(".." + sep) && rel !== ".." && !isAbsolute(rel))
  );
};
createServer((request, response) => {
  try {
    if (!["GET", "HEAD"].includes(request.method)) {
      response.writeHead(405);
      response.end();
      return;
    }
    let file = resolve(
      root,
      "." +
        decodeURIComponent(new URL(request.url, "http://localhost").pathname),
    );
    if (!inside(file)) throw Error();
    file = realpathSync(file);
    if (!inside(file)) throw Error();
    if (statSync(file).isDirectory())
      file = realpathSync(resolve(file, "index.html"));
    if (!inside(file) || !statSync(file).isFile()) throw Error();
    response.writeHead(200, {
      "Content-Type": types[extname(file)] ?? "application/octet-stream",
      "Content-Length": statSync(file).size,
    });
    if (request.method === "HEAD") response.end();
    else
      createReadStream(file)
        .on("error", () => response.destroy())
        .pipe(response);
  } catch {
    response.writeHead(404);
    response.end("Not found");
  }
}).listen(port, host, () =>
  console.log(`Serving ${root} on http://${host}:${port}`),
);
