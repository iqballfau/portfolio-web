/* =========================================================
   Social preview images and app icons.  `npm run og`
   Renders small HTML cards in Chromium (Playwright) with the
   site's own fonts and colours:
     assets/images/og/default.jpg        1200x630 (home, CV, lists)
     assets/images/og/<project-id>.jpg   1200x630 (one per project)
     assets/icons/apple-touch-icon.png   180x180
     assets/icons/icon-192.png, icon-512.png (web manifest)
   Text is taken from src/data in the default language.
   Run `npm run build` afterwards.
   ========================================================= */
import { createRequire } from "node:module";
import { existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { startServer } from "./serve.mjs";
import { SITE } from "./site.config.mjs";
import { loadContent, resolveLang } from "./lib/data.mjs";
import { escapeHtml as e, formatPeriod } from "../src/js/render.js";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const require = createRequire(import.meta.url);
const PORT = 8125;
const TMP = join(ROOT, "node_modules/.cache/og");

let chromium;
try {
  ({ chromium } = require("playwright"));
} catch {
  console.error("playwright is missing: run `npm ci` (devDependency; postinstall fetches Chromium)");
  process.exit(1);
}

const lang = SITE.defaultLang;
const content = loadContent(join(ROOT, "src/data"));
const r = (v) => resolveLang(v, lang, SITE.langs);
const ui = content.ui[lang];
const projects = r(content.projects);
const host = new URL(SITE.origin).host;

const BASE_CSS = `
  @font-face { font-family: "Space Grotesk"; font-weight: 700; src: url(/assets/fonts/space-grotesk-latin-700-normal.woff2); }
  @font-face { font-family: "Space Grotesk"; font-weight: 500; src: url(/assets/fonts/space-grotesk-latin-500-normal.woff2); }
  @font-face { font-family: "Inter"; font-weight: 400; src: url(/assets/fonts/inter-latin-400-normal.woff2); }
  @font-face { font-family: "JetBrains Mono"; font-weight: 500; src: url(/assets/fonts/jetbrains-mono-latin-500-normal.woff2); }
  * { box-sizing: border-box; margin: 0; }
  body { width: 1200px; height: 630px; background: #fafaf8; color: #1b1f23; font-family: Inter, sans-serif; position: relative; overflow: hidden; }
  .grid { position: absolute; inset: 0; opacity: .55;
    background-image: linear-gradient(#d7dbe0 1px, transparent 1px), linear-gradient(90deg, #d7dbe0 1px, transparent 1px);
    background-size: 32px 32px; }
  .frame { position: absolute; inset: 28px; border: 1.5px solid #2e5fa3; }
  .label { font-family: "JetBrains Mono", monospace; font-size: 22px; letter-spacing: .08em; color: #2e5fa3; }
  .foot { position: absolute; left: 28px; right: 28px; bottom: 28px; height: 52px; display: flex; border-top: 1.5px solid #2e5fa3;
    font-family: "JetBrains Mono", monospace; font-size: 18px; color: #5b6169; background: #fafaf8; }
  .foot div { padding: 14px 24px; border-left: 1px solid #d7dbe0; }
  .foot div:first-child { border-left: none; }
  .foot b { color: #1b1f23; font-weight: 500; }
`;

const footer = (code) => `
  <div class="foot">
    <div>DRAWN BY <b>IQBAL FAUZAN</b></div>
    <div>${e(code)}</div>
    <div style="margin-left:auto"><b>${e(host)}</b></div>
  </div>`;

function defaultCard() {
  return `<!doctype html><html><head><style>${BASE_CSS}
    .text { position: absolute; left: 84px; top: 92px; width: 640px; }
    h1 { font-family: "Space Grotesk"; font-weight: 700; font-size: 104px; line-height: 1; letter-spacing: -.02em; margin: 22px 0 26px; }
    .role { font-family: "Space Grotesk"; font-weight: 500; font-size: 34px; text-transform: uppercase; letter-spacing: .02em; }
    .tag { font-size: 28px; color: #5b6169; margin-top: 12px; }
    .photo { position: absolute; right: 29.5px; top: 29.5px; bottom: 80px; width: 430px;
      background: url(/assets/images/profile/profile-960.webp) center 15% / cover;
      -webkit-mask-image: linear-gradient(to right, transparent 0%, black 30%); }
  </style></head><body>
    <div class="grid"></div><div class="frame"></div>
    <div class="photo"></div>
    <div class="text">
      <div class="label">REC.00 — PORTFOLIO</div>
      <h1>Iqbal<br>Fauzan</h1>
      <div class="role">${e(ui.hero.eyebrow)}</div>
      <div class="tag">${e(ui.hero.tagline)}</div>
    </div>
    ${footer("ID.01")}
  </body></html>`;
}

function titleSize(title, narrow) {
  const n = title.length * (narrow ? 1 : 0.55);
  return n > 85 ? 38 : n > 60 ? 44 : 52;
}

function projectCard(p) {
  const img = existsSync(join(ROOT, `assets/images/pictpro/${p.code}-768.webp`))
    ? `/assets/images/pictpro/${p.code}-768.webp`
    : null;
  return `<!doctype html><html><head><style>${BASE_CSS}
    .text { position: absolute; left: 84px; top: 76px; bottom: 112px; width: ${img ? 560 : 1000}px; display: flex; flex-direction: column; }
    h1 { font-family: "Space Grotesk"; font-weight: 700; font-size: ${titleSize(p.title, !!img)}px; line-height: 1.12; letter-spacing: -.01em; margin: 20px 0 18px; }
    .meta { font-size: 22px; color: #5b6169; line-height: 1.45; }
    .tags { margin-top: auto; display: flex; flex-wrap: nowrap; gap: 10px; overflow: hidden; }
    .tags span { white-space: nowrap; }
    .tags span { font-family: "JetBrains Mono"; font-size: 18px; padding: 6px 12px; border: 1px solid #d7dbe0; background: #f1f2ee; color: #5b6169; }
    .img { position: absolute; right: 29.5px; top: 29.5px; bottom: 80px; width: 480px; background: #f1f2ee url(${img}) center / cover;
      border-left: 1.5px solid #2e5fa3; }
  </style></head><body>
    <div class="grid"></div><div class="frame"></div>
    ${img ? '<div class="img"></div>' : ""}
    <div class="text">
      <div class="label">${e(p.code)} — ${e(ui.nav.projects.toUpperCase())}</div>
      <h1>${e(p.title)}</h1>
      <div class="meta">${e(p.company)}<br>${e(formatPeriod({ ui }, p.period))}</div>
      <div class="tags">${p.tech.slice(0, 3).map((t) => `<span>${e(t)}</span>`).join("")}</div>
    </div>
    ${footer("IQBAL FAUZAN — " + ui.hero.eyebrow)}
  </body></html>`;
}

function iconCard(size) {
  return `<!doctype html><html><head><style>
    @font-face { font-family: "Space Grotesk"; font-weight: 700; src: url(/assets/fonts/space-grotesk-latin-700-normal.woff2); }
    * { margin: 0; box-sizing: border-box; }
    body { width: ${size}px; height: ${size}px; background: #fafaf8; display: flex; align-items: center; justify-content: center;
      background-image: linear-gradient(#e4e7eb 1px, transparent 1px), linear-gradient(90deg, #e4e7eb 1px, transparent 1px);
      background-size: ${size / 6}px ${size / 6}px; }
    div { font-family: "Space Grotesk"; font-weight: 700; font-size: ${size * 0.5}px; color: #1b1f23; letter-spacing: -.04em; }
    span { color: #2e5fa3; }
  </style></head><body><div>IF<span>.</span></div></body></html>`;
}

mkdirSync(TMP, { recursive: true });
const ogDir = join(ROOT, "assets/images/og");
const iconDir = join(ROOT, "assets/icons");
mkdirSync(ogDir, { recursive: true });
mkdirSync(iconDir, { recursive: true });
for (const f of readdirSync(ogDir)) rmSync(join(ogDir, f));

const server = await startServer(PORT, { redirects: false, headers: false });
const browser = await chromium.launch();
async function shot(name, html, w, h, out, type) {
  writeFileSync(join(TMP, `${name}.html`), html);
  const page = await browser.newPage({ viewport: { width: w, height: h } });
  await page.goto(`http://localhost:${PORT}/node_modules/.cache/og/${name}.html`, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: out, type, ...(type === "jpeg" ? { quality: 86 } : {}) });
  await page.close();
  console.log("  wrote", out.replace(ROOT, ""));
}
try {
  await shot("default", defaultCard(), 1200, 630, join(ogDir, "default.jpg"), "jpeg");
  for (const p of projects) await shot(p.id, projectCard(p), 1200, 630, join(ogDir, `${p.id}.jpg`), "jpeg");
  await shot("icon-180", iconCard(180), 180, 180, join(iconDir, "apple-touch-icon.png"), "png");
  await shot("icon-192", iconCard(192), 192, 192, join(iconDir, "icon-192.png"), "png");
  await shot("icon-512", iconCard(512), 512, 512, join(iconDir, "icon-512.png"), "png");
} finally {
  await browser.close();
  server.close();
}
console.log("done — now run `npm run build`");
