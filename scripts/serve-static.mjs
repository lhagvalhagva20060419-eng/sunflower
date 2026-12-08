import { createServer } from "node:http";
import { createReadStream, statSync } from "node:fs";
import { extname, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { createGzip } from "node:zlib";

const root = fileURLToPath(new URL("../out", import.meta.url));
const host = "127.0.0.1";
const port = Number(process.env.SUNFLOWER_PREVIEW_PORT || 4173);
const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8",
};

createServer((request, response) => {
  if (request.method !== "GET" && request.method !== "HEAD") {
    response.writeHead(405, { Allow: "GET, HEAD" }).end();
    return;
  }
  let file;
  let status = 200;
  try {
    const path = decodeURIComponent(
      new URL(request.url, `http://${host}`).pathname,
    );
    file = resolve(root, `.${path.endsWith("/") ? `${path}index.html` : path}`);
    if (!(file.startsWith(root + sep) && statSync(file).isFile()))
      throw new Error("Not found");
  } catch {
    status = 404;
    file = resolve(root, "404.html");
  }

  const type = types[extname(file)] || "application/octet-stream";
  const gzip =
    typeof request.headers["accept-encoding"] === "string" &&
    /\bgzip\b/u.test(request.headers["accept-encoding"]) &&
    /^(text\/|image\/svg|application\/json)/u.test(type);
  const headers = {
    "Content-Type": type,
    "X-Content-Type-Options": "nosniff",
    Vary: "Accept-Encoding",
  };
  if (gzip) headers["Content-Encoding"] = "gzip";
  response.writeHead(status, headers);
  if (request.method === "HEAD") {
    response.end();
    return;
  }
  let stream = createReadStream(file);
  stream.on("error", () => response.end());
  if (gzip) stream = stream.pipe(createGzip());
  stream.pipe(response);
}).listen(port, host, () =>
  console.log(`Operation Sunflower preview at http://${host}:${port}`),
);
