/* =========================================================
   Local preview server that mimics Cloudflare static assets:
   - /foo serves foo.html, /foo.html redirects to /foo (308)
   - unknown paths get 404.html with status 404
   - headers from _headers are applied (path globs with *)
   `npm run serve` → http://localhost:8080   (PORT=… to change)
   ========================================================= */
import { createServer } from "node:http";
import { existsSync, readFileSync, statSync } from "node:fs";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const PORT = Number(process.env.PORT || 8080);

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json",
  ".webmanifest": "application/manifest+json",
  ".xml": "application/xml",
  ".txt": "text/plain; charset=utf-8",
  ".woff2": "font/woff2",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".pdf": "application/pdf",
};

/* Parse Cloudflare _headers: a URL pattern line followed by indented
   "Name: value" lines; "! Name" detaches a header. */
function parseHeaders() {
  const f = join(ROOT, "_headers");
  if (!existsSync(f)) return [];
  const rules = [];
  let cur = null;
  for (const raw of readFileSync(f, "utf8").split("\n")) {
    if (!raw.trim() || raw.trim().startsWith("#")) continue;
    if (!/^\s/.test(raw)) {
      cur = { pattern: raw.trim(), set: [], detach: [] };
      rules.push(cur);
    } else if (cur) {
      const line = raw.trim();
      if (line.startsWith("!")) cur.detach.push(line.slice(1).trim().toLowerCase());
      else {
        const i = line.indexOf(":");
        cur.set.push([line.slice(0, i).trim(), line.slice(i + 1).trim()]);
      }
    }
  }
  return rules.map((r) => ({
    ...r,
    re: new RegExp("^" + r.pattern.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*") + "$"),
  }));
}

/* Parse Cloudflare _redirects: "from to [status]", "*" splat. */
function parseRedirects() {
  const f = join(ROOT, "_redirects");
  if (!existsSync(f)) return [];
  return readFileSync(f, "utf8")
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith("#"))
    .map((l) => {
      const [from, to, status = "302"] = l.split(/\s+/);
      const re = new RegExp("^" + from.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/\*/g, "(.*)") + "$");
      return { re, to, status: Number(status) };
    });
}

function resolve(urlPath) {
  const clean = normalize(decodeURIComponent(urlPath)).replace(/^(\.\.[/\\])+/, "");
  const abs = join(ROOT, clean);
  if (!abs.startsWith(ROOT)) return null;
  if (existsSync(abs) && statSync(abs).isFile()) return { file: abs };
  if (existsSync(join(abs, "index.html"))) return { file: join(abs, "index.html") };
  if (existsSync(abs + ".html")) return { file: abs + ".html" };
  return null;
}

/* opts.redirects=false / opts.headers=false: internal use by scripts/og.mjs,
   which renders temporary cards from node_modules/.cache (blocked for
   visitors) with inline styles that the site's CSP would block. */
export function startServer(port = PORT, opts = {}) {
  const rules = opts.headers === false ? [] : parseHeaders();
  const redirects = opts.redirects === false ? [] : parseRedirects();
  const server = createServer((req, res) => {
    const url = new URL(req.url, "http://localhost");
    let path = url.pathname;
    for (const r of redirects) {
      const m = path.match(r.re);
      if (m) {
        res.writeHead(r.status, { Location: r.to.replace(":splat", m[1] || "") });
        return res.end();
      }
    }
    if (path.endsWith(".html")) {
      const to = path === "/index.html" ? "/" : path.endsWith("/index.html") ? path.slice(0, -10) : path.slice(0, -5);
      res.writeHead(308, { Location: to + url.search });
      return res.end();
    }
    let hit = resolve(path);
    let status = 200;
    if (!hit) {
      hit = { file: join(ROOT, "404.html") };
      status = 404;
    }
    const headers = { "Content-Type": TYPES[extname(hit.file)] || "application/octet-stream" };
    for (const r of rules) {
      if (!r.re.test(path)) continue;
      for (const name of r.detach) for (const k of Object.keys(headers)) if (k.toLowerCase() === name) delete headers[k];
      for (const [k, v] of r.set) headers[k] = v;
    }
    res.writeHead(status, headers);
    res.end(readFileSync(hit.file));
  });
  return new Promise((ok) => server.listen(port, () => ok(server)));
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  startServer().then(() => console.log(`Serving ${ROOT} at http://localhost:${PORT}`));
}
