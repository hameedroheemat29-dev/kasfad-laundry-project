import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize, resolve } from "node:path";

/**
 * Minimal static file server for the exported site in ./out
 * (no dependencies, no HMR — this is the production build).
 *
 *   node scripts/serve-static.mjs [port]
 */
const root = resolve(process.cwd(), "out");
const port = Number(process.argv[2] ?? process.env.PORT ?? 3000);
const host = process.env.HOST ?? "0.0.0.0";

const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
};

function resolveFile(urlPath) {
  const decoded = decodeURIComponent(urlPath.split("?")[0]);
  const clean = normalize(decoded).replace(/^(\.\.[/\\])+/, "");
  let filePath = join(root, clean);

  if (!filePath.startsWith(root)) return null;
  if (existsSync(filePath) && statSync(filePath).isDirectory()) {
    filePath = join(filePath, "index.html");
  }
  if (!existsSync(filePath) && existsSync(`${filePath}.html`)) {
    filePath = `${filePath}.html`;
  }
  return existsSync(filePath) ? filePath : null;
}

createServer((request, response) => {
  const filePath = resolveFile(request.url ?? "/") ?? join(root, "404.html");

  if (!existsSync(filePath)) {
    response.writeHead(404, { "content-type": "text/plain" });
    response.end("Not found");
    return;
  }

  const isHashed = filePath.startsWith(join(root, "_next", "static"));
  response.writeHead(200, {
    "content-type": types[extname(filePath)] ?? "application/octet-stream",
    // Only Next's content-hashed bundles are safe to cache forever; HTML and
    // static assets under /images/ must revalidate so updated photos show up.
    "cache-control": isHashed ? "public, max-age=31536000, immutable" : "no-cache, must-revalidate",
  });
  createReadStream(filePath).pipe(response);
}).listen(port, host, () => {
  console.log(`Static export served from ./out at http://${host}:${port}`);
});
