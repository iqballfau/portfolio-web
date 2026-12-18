/* =========================================================
   Automated QA for the built site.  `npm run verify`
   Static checks (HTML, links, SEO, headers) + browser checks
   (Playwright/Chromium: layout at 5 widths, console errors,
   mobile nav, language detection, no-JS rendering, axe a11y).
   Playwright is a devDependency; `npm ci` also fetches its
   Chromium (scripts/ensure-browser.mjs).
   ========================================================= */
import { createRequire } from "node:module";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, dirname, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { startServer } from "./serve.mjs";
import { SITE } from "./site.config.mjs";
import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { listPublicFiles, BLOCKED_PATHS, checkDistDir } from "./lib/public-files.mjs";
import { youtubeId } from "../src/js/render.js";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const require = createRequire(import.meta.url);
const PORT = 8123;
const BASE = `http://localhost:${PORT}`;

let failures = 0;
let passes = 0;
const fail = (msg) => {
  failures++;
  console.log("  ✗", msg);
};
const ok = (cond, msg) => (cond ? passes++ : fail(msg));
/* Known, accepted gaps (placeholders the owner fills in later). They are
   printed but do not fail the run; every other check stays an error. */
const warnings = [];
const warn = (msg) => {
  warnings.push(msg);
  console.log("  ⚠", msg);
};
const section = (s) => console.log(`\n# ${s}`);

function htmlFiles(dir = ROOT) {
  const out = [];
  for (const f of readdirSync(dir)) {
    const abs = join(dir, f);
    if (["node_modules", ".git", "src", "scripts", "dist", "docs"].includes(f)) continue;
    if (statSync(abs).isDirectory()) out.push(...htmlFiles(abs));
    else if (f.endsWith(".html")) out.push(abs);
  }
  return out;
}

/* URL path served by Cloudflare for a built file. */
const urlPath = (abs) => {
  const rel = relative(ROOT, abs).split("\\").join("/");
  if (rel === "index.html") return "/";
  return "/" + rel.replace(/\.html$/, "");
};

/* ---------------- Static checks ---------------- */
function staticChecks() {
  section("Static HTML checks");
  const files = htmlFiles();
  for (const f of files) {
    const rel = relative(ROOT, f);
    const html = readFileSync(f, "utf8");
    ok(/<html lang="(de|en|id)"/.test(html), `${rel}: <html lang>`);
    ok(/<title>[^<]+<\/title>/.test(html), `${rel}: <title>`);
    ok(/<meta name="description" content="[^"]+"/.test(html), `${rel}: meta description`);
    ok(!/\son[a-z]+\s*=/i.test(html), `${rel}: inline event handler (CSP)`);
    ok(!/\sstyle\s*=/i.test(html), `${rel}: inline style attribute (CSP)`);
    const inlineScripts = [...html.matchAll(/<script(?![^>]*\bsrc=)([^>]*)>/g)].filter(
      (m) => !/type="application\/ld\+json"/.test(m[1]),
    );
    ok(inlineScripts.length === 0, `${rel}: inline <script> (CSP)`);
    ok(!/cdn\.tailwindcss|jsdelivr|fonts\.googleapis|fonts\.gstatic/.test(html), `${rel}: third-party runtime asset`);
    const h1 = (html.match(/<h1[\s>]/g) || []).length;
    if (!rel.endsWith("project.html")) ok(h1 === 1, `${rel}: expected 1 <h1>, found ${h1}`);

    // Every local href/src/srcset resolves to a file.
    const refs = [
      ...[...html.matchAll(/\s(?:href|src)="([^"]+)"/g)].map((m) => m[1]),
      ...[...html.matchAll(/\ssrcset="([^"]+)"/g)].flatMap((m) => m[1].split(",").map((s) => s.trim().split(/\s+/)[0])),
    ];
    for (const ref of refs) {
      if (/^(https?:|mailto:|tel:|#|data:)/.test(ref)) continue;
      const clean = ref.split(/[?#]/)[0];
      if (!clean) continue;
      const target = clean.startsWith("/") ? join(ROOT, clean) : join(dirname(f), clean);
      const exists =
        (existsSync(target) && statSync(target).isFile()) ||
        existsSync(target + ".html") ||
        existsSync(join(target, "index.html"));
      ok(exists, `${rel}: broken local reference ${ref}`);
    }
  }
  console.log(`  ${files.length} HTML files checked`);
  return files;
}

/* ---------------- Browser checks ---------------- */
async function browserChecks(files) {
  let chromium;
  try {
    ({ chromium } = require("playwright"));
  } catch {
    fail("browser checks: playwright not installed, run `npm ci` (it is a devDependency)");
    return;
  }
  const server = await startServer(PORT);
  const browser = await chromium.launch();
  const axeSource = readFileSync(require.resolve("axe-core/axe.min.js"), "utf8");

  const newPage = async (opts = {}) => {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, ...opts });
    const page = await ctx.newPage();
    page._errors = [];
    page.on("pageerror", (e) => page._errors.push(e.message));
    page.on("console", (m) => m.type() === "error" && page._errors.push(m.text()));
    page.on("response", (r) => {
      if (r.url().startsWith(BASE) && r.status() >= 400 && !r.url().includes("/does-not-exist"))
        page._errors.push(`${r.status()} ${r.url()}`);
    });
    page.on("requestfailed", (r) => page._errors.push(`request failed ${r.url()}`));
    return { ctx, page };
  };

  const paths = files.map(urlPath).filter((p) => p !== "/404");
  paths.push("/project?id=amr-system", "/project?id=unknown-id");

  section("Layout at 360/390/768/1024/1440 + console/network errors");
  for (const path of paths) {
    for (const width of [360, 390, 768, 1024, 1440]) {
      const { ctx, page } = await newPage({ viewport: { width, height: 800 } });
      await page.goto(BASE + path, { waitUntil: "networkidle" });
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      ok(overflow <= 0, `${path} @${width}: horizontal overflow ${overflow}px`);
      ok(page._errors.length === 0, `${path} @${width}: errors ${page._errors.join(" | ")}`);
      if (width === 1280 || width === 1440) {
        const h1 = await page.locator("h1").count();
        ok(h1 === 1, `${path}: ${h1} <h1> after render`);
      }
      await ctx.close();
    }
  }

  section("404 handling");
  {
    const { ctx, page } = await newPage();
    const res = await page.goto(BASE + "/does-not-exist");
    ok(res.status() === 404, "unknown URL returns 404");
    ok((await page.locator("h1").count()) === 1, "404 page has h1");
    await ctx.close();
  }

  section("Mobile navigation (390px)");
  for (const path of ["/", "/projects", "/cv", "/projects/amr-system"]) {
    const { ctx, page } = await newPage({ viewport: { width: 390, height: 800 } });
    await page.goto(BASE + path);
    const closed = await page.evaluate(() => {
      const m = document.getElementById("nav-menu");
      const r = m.getBoundingClientRect();
      return { vis: getComputedStyle(m).visibility, h: r.height };
    });
    ok(closed.vis === "hidden" && closed.h < 1, `${path}: closed menu hidden (${JSON.stringify(closed)})`);
    await page.click("#nav-toggle");
    await page.waitForTimeout(350);
    const open = await page.evaluate(() => {
      const m = document.getElementById("nav-menu").getBoundingClientRect();
      const bar = document.querySelector(".site-nav").getBoundingClientRect();
      const links = [...document.querySelectorAll("#nav-menu a, #nav-menu button")].map((a) => a.getBoundingClientRect());
      return {
        top: m.top,
        barBottom: bar.bottom,
        bottom: m.bottom,
        vh: innerHeight,
        minTarget: Math.min(...links.map((r) => r.height)),
        expanded: document.getElementById("nav-toggle").getAttribute("aria-expanded"),
      };
    });
    ok(Math.abs(open.top - open.barBottom) < 2, `${path}: open menu starts below bar ${JSON.stringify(open)}`);
    ok(open.bottom <= open.vh, `${path}: open menu fits viewport`);
    ok(open.minTarget >= 44, `${path}: tap targets >= 44px (min ${open.minTarget})`);
    ok(open.expanded === "true", `${path}: aria-expanded true`);
    await page.keyboard.press("Escape");
    await page.waitForTimeout(350);
    ok((await page.getAttribute("#nav-toggle", "aria-expanded")) === "false", `${path}: Escape closes menu`);
    await ctx.close();
  }

  section("Language detection & switching");
  const cases = [
    { locale: "de-DE", stored: null, expect: "de" },
    { locale: "de-AT", stored: null, expect: "de" },
    { locale: "en-US", stored: null, expect: "en" },
    { locale: "id-ID", stored: null, expect: "id" },
    { locale: "fr-FR", stored: null, expect: "en" },
    { locale: "en-US", stored: "id", expect: "id" },
    { locale: "id-ID", stored: "xx", expect: "id" },
  ];
  for (const c of cases) {
    const { ctx, page } = await newPage({ locale: c.locale });
    if (c.stored) await page.addInitScript((v) => localStorage.setItem("lang", v), c.stored);
    await page.goto(BASE + "/");
    await page.waitForFunction((l) => document.documentElement.lang === l, c.expect, { timeout: 3000 }).catch(() => {});
    const lang = await page.evaluate(() => document.documentElement.lang);
    const pressed = await page.getAttribute(".lang-btn[aria-pressed=true]", "data-lang");
    ok(lang === c.expect && pressed === c.expect, `locale ${c.locale} stored ${c.stored}: got ${lang}/${pressed}, want ${c.expect}`);
    await ctx.close();
  }
  {
    const { ctx, page } = await newPage({ locale: "de-DE" });
    await page.goto(BASE + "/");
    const order = await page.$$eval(".lang-btn", (b) => b.map((x) => x.dataset.lang).join("|"));
    ok(order === SITE.langs.join("|"), `language button order ${order}`);
    const before = await page.textContent("#about h2");
    await page.click('.lang-btn[data-lang="en"]');
    await page.waitForFunction(() => document.documentElement.lang === "en");
    const after = await page.textContent("#about h2");
    ok(before !== after && after.trim() === "About me", `switch DE→EN re-renders (${before} → ${after})`);
    ok((await page.evaluate(() => localStorage.getItem("lang"))) === "en", "language choice persisted");
    await page.goto(BASE + "/projects/amr-system");
    await page.waitForFunction(() => document.documentElement.lang === "en");
    ok((await page.textContent("h1")).includes("Autonomous Mobile Robot"), "persisted language applied on next page");
    ok(page._errors.length === 0, `language switch errors ${page._errors.join(" | ")}`);
    await ctx.close();
  }

  section("No-JS rendering");
  for (const path of ["/", "/projects", "/cv", "/projects/mac-centralized-platform"]) {
    const { ctx, page } = await newPage({ javaScriptEnabled: false });
    await page.goto(BASE + path);
    const hidden = await page.evaluate(
      () => [...document.querySelectorAll("main *")].filter((el) => getComputedStyle(el).opacity === "0").length,
    );
    const textLen = await page.evaluate(() => document.querySelector("main").innerText.length);
    ok(hidden === 0 && textLen > 300, `${path}: content visible without JS (hidden ${hidden}, text ${textLen})`);
    await ctx.close();
  }

  section("Accessibility (axe-core, serious/critical)");
  for (const path of ["/", "/projects", "/cv", "/projects/mac-centralized-platform", "/project?id=unknown-id", "/does-not-exist", ...extraA11yPaths(files)]) {
    for (const width of [390, 1280]) {
      const { ctx, page } = await newPage({ viewport: { width, height: 900 }, reducedMotion: "reduce", bypassCSP: true });
      await page.goto(BASE + path);
      await page.addScriptTag({ content: axeSource });
      const res = await page.evaluate(async () => {
        const r = await window.axe.run(document, { resultTypes: ["violations"] });
        return r.violations
          .filter((v) => ["serious", "critical"].includes(v.impact))
          .map((v) => `${v.id} (${v.nodes.length}): ${v.nodes[0].target.join(" ")}`);
      });
      ok(res.length === 0, `${path} @${width}: axe ${res.join("; ")}`);
      await ctx.close();
    }
  }

  await extraBrowserChecks({ newPage, ok, section, BASE });

  await browser.close();
  server.close();
}

/* Hooks extended by later checks (SEO, headers). */
function extraA11yPaths(files) {
  return files.map(urlPath).filter((p) => ["/impressum", "/datenschutz"].includes(p));
}
async function extraBrowserChecks({ newPage, ok, section, BASE }) {
  section("HTTP headers (_headers via local server)");
  {
    const html = await fetch(BASE + "/");
    for (const h of ["content-security-policy", "x-content-type-options", "referrer-policy", "permissions-policy", "x-frame-options"])
      ok(html.headers.get(h), `/: header ${h}`);
    ok(!/immutable/.test(html.headers.get("cache-control") || ""), "/: HTML is not cached as immutable");
    const css = readFileSync(join(ROOT, "index.html"), "utf8").match(/href="(assets\/css\/[^"]+)"/)[1];
    const res = await fetch(`${BASE}/${css}`);
    ok(/immutable/.test(res.headers.get("cache-control") || ""), `${css}: immutable cache`);
  }

  section("Performance budget (uncompressed bytes, local server)");
  for (const [path, width, budget] of [
    ["/", 390, 450_000],
    ["/", 1440, 500_000],
    ["/projects/mac-centralized-platform", 390, 400_000],
    ["/cv", 1440, 350_000],
  ]) {
    const { ctx, page } = await newPage({ viewport: { width, height: 800 }, deviceScaleFactor: 2 });
    await page.goto(BASE + path, { waitUntil: "networkidle" });
    const r = await page.evaluate(() => {
      const res = performance.getEntriesByType("resource");
      const nav = performance.getEntriesByType("navigation")[0];
      const total = res.reduce((s, e) => s + e.decodedBodySize, nav.decodedBodySize);
      const imgs = [...document.images].map((i) => ({
        src: i.currentSrc.split("/").pop(),
        lazy: i.loading,
        prio: i.getAttribute("fetchpriority"),
        hasDims: i.hasAttribute("width") && i.hasAttribute("height"),
        top: i.getBoundingClientRect().top,
      }));
      return { total, imgs, n: res.length };
    });
    ok(r.total <= budget, `${path} @${width}: ${r.total} bytes > budget ${budget}`);
    ok(r.imgs.every((i) => i.hasDims), `${path}: every <img> has width/height`);
    const firstVisible = r.imgs.filter((i) => i.top < 800 && i.src)[0];
    if (firstVisible)
      ok(firstVisible.lazy !== "lazy" && firstVisible.prio === "high", `${path}: above-the-fold image not lazy + fetchpriority=high (${JSON.stringify(firstVisible)})`);
    if (path === "/") ok(/profile-960\.avif(\?v=\w+)?$/.test(r.imgs[0].src), `${path} @${width}x2: hero uses 960 AVIF (${r.imgs[0].src})`);
    console.log(`  ${path} @${width}: ${(r.total / 1024).toFixed(0)} KB, ${r.n + 1} requests`);
    await ctx.close();
  }
}

/* ---------------- SEO checks ---------------- */
function seoChecks(files) {
  section("SEO (canonical, OG, JSON-LD, sitemap, robots)");
  const sitemap = readFileSync(join(ROOT, "sitemap.xml"), "utf8");
  const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  ok(locs.length >= 3, "sitemap has URLs");
  ok(/<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/.test(sitemap), "sitemap has lastmod");
  const robots = readFileSync(join(ROOT, "robots.txt"), "utf8");
  ok(robots.includes(`Sitemap: ${SITE.origin}/sitemap.xml`), "robots.txt references sitemap");
  const titles = new Map();
  const descs = new Map();
  for (const f of files) {
    const rel = relative(ROOT, f);
    const html = readFileSync(f, "utf8");
    const noindex = /<meta name="robots" content="noindex"/.test(html);
    const path = urlPath(f);
    if (noindex) {
      ok(!locs.includes(SITE.origin + path), `${rel}: noindex page listed in sitemap`);
      continue;
    }
    ok(locs.includes(SITE.origin + path), `${rel}: indexable page missing from sitemap`);
    const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
    ok(canonical === SITE.origin + path, `${rel}: canonical ${canonical}`);
    for (const prop of ["og:title", "og:description", "og:url", "og:image", "og:type", "twitter:card"]) {
      ok(new RegExp(`(property|name)="${prop}" content="[^"]+"`).test(html), `${rel}: ${prop}`);
    }
    const og = html.match(/property="og:image" content="([^"]+)"/)?.[1] || "";
    ok(existsSync(join(ROOT, og.replace(SITE.origin, ""))), `${rel}: og:image file exists (${og})`);
    const ld = html.match(/<script type="application\/ld\+json">(.+?)<\/script>/s)?.[1];
    try {
      const data = JSON.parse(ld);
      ok(Array.isArray(data["@graph"]) && data["@graph"].length > 0, `${rel}: JSON-LD @graph`);
    } catch {
      fail(`${rel}: JSON-LD missing or invalid`);
    }
    const title = html.match(/<title>([^<]+)<\/title>/)[1];
    const desc = html.match(/<meta name="description" content="([^"]+)"/)[1];
    ok(!titles.has(title), `${rel}: duplicate <title> with ${titles.get(title)}`);
    ok(!descs.has(desc), `${rel}: duplicate description with ${descs.get(desc)}`);
    titles.set(title, rel);
    descs.set(desc, rel);
  }
  for (const loc of locs) {
    const path = loc.replace(SITE.origin, "");
    const file = path === "/" ? "index.html" : path.slice(1) + ".html";
    ok(existsSync(join(ROOT, file)), `sitemap URL without file: ${loc}`);
  }
}

/* ---------------- Privacy & deploy-content checks ---------------- */
function deployableTextFiles() {
  return listPublicFiles(ROOT).filter((f) => /\.(html|js|css|json|xml|txt|webmanifest)$|^_/.test(f));
}

function pdfText(file) {
  try {
    return execFileSync("pdftotext", [file, "-"], { encoding: "utf8" });
  } catch {
    return null;
  }
}

/* Public-site rules from the owner's profile standard: no phone number and no
   mention of the German credential-evaluation letter on any public page or PDF. The
   number itself is not stored here: the pattern matches Indonesian mobile
   numbers in common spellings. */
const PHONE_RE = /(\+|\b00)\s?62[\s.-]?8\d{2}[\s.-]?\d{3,4}[\s.-]?\d{3,4}\b|\b08\d{2}[\s.-]?\d{3,4}[\s.-]?\d{3,4}\b/;
const CRED_EVAL_RE = /\bZ[A]B\b|Zentralstelle f(ü|u)r ausl(ä|a)ndisches Bildungswesen|Zeugnisbewertung|credential evaluation|Penyetaraan ijazah/i;

function privacyChecks() {
  section("Privacy (birth date, contact data) & deploy contents");
  const profile = JSON.parse(readFileSync(join(ROOT, "src/data/profile.json"), "utf8"));
  const contacts = [profile.email];
  ok(!("phone" in profile), "src/data/profile.json: phone must not be stored for the public site");
  // Birth-date guard without storing the date itself: no date-like token
  // with a year 1985–2006 (CV dates start in 2018) and no DOB field names.
  const birthLike = /\b(0?[1-9]|[12]\d|3[01])[./ -](0?[1-9]|1[0-2]|[A-Za-zÄäÖöÜü]{3,9})[./ -](19(8[5-9]|9\d)|200[0-6])\b|\b(19(8[5-9]|9\d)|200[0-6])-\d{2}-\d{2}\b/;
  const dobKey = /"dob"|birthdate|birth_date|date of birth|geburtsdatum|geboren am|tanggal lahir/i;
  for (const f of readdirSync(join(ROOT, "src/data"))) {
    const txt = readFileSync(join(ROOT, "src/data", f), "utf8");
    ok(!dobKey.test(txt) && !birthLike.test(txt), `src/data/${f}: contains a birth-date field or birth-year date`);
  }
  for (const f of deployableTextFiles()) {
    const txt = readFileSync(join(ROOT, f), "utf8");
    ok(!dobKey.test(txt) && !birthLike.test(txt), `${f}: birth-date-like content`);
    const leak = contacts.find((c) => c && c.length > 5 && txt.includes(c));
    ok(!leak, `${f}: plain-text contact data (${leak && leak.slice(0, 4)}…)`);
    ok(!PHONE_RE.test(txt), `${f}: phone number on a public page`);
    ok(!CRED_EVAL_RE.test(txt), `${f}: mentions the credential-evaluation letter`);
  }
  for (const f of readdirSync(join(ROOT, "src/data"))) {
    const txt = readFileSync(join(ROOT, "src/data", f), "utf8");
    ok(!PHONE_RE.test(txt), `src/data/${f}: phone number`);
    ok(!CRED_EVAL_RE.test(txt), `src/data/${f}: mentions the credential-evaluation letter`);
    ok(!/drive\.google\.com|docs\.google\.com/.test(txt), `src/data/${f}: link to a private document (Google Drive)`);
  }
  const pdfs = listPublicFiles(ROOT).filter((f) => f.endsWith(".pdf"));
  let pdfChecked = 0;
  for (const f of pdfs) {
    const txt = pdfText(join(ROOT, f));
    if (txt === null) continue;
    pdfChecked++;
    ok(!dobKey.test(txt) && !birthLike.test(txt), `${f}: birth-date-like content in PDF`);
    ok(!PHONE_RE.test(txt), `${f}: phone number in PDF`);
    ok(!CRED_EVAL_RE.test(txt), `${f}: credential-evaluation letter mentioned in PDF`);
  }
  console.log(`  ${pdfs.length} PDFs, ${pdfChecked} text-checked${pdfChecked < pdfs.length ? " (install poppler-utils for pdftotext)" : ""}`);

  // dist/ must only hold public files.
  const tmp = mkdtempSync(join(tmpdir(), "pf-dist-"));
  execFileSync(process.execPath, [join(ROOT, "scripts/dist.mjs"), tmp], { stdio: "ignore" });
  const bad = checkDistDir(tmp);
  ok(bad.length === 0, `dist contains non-public files: ${bad.join(", ")}`);
  ok(existsSync(join(tmp, "index.html")) && existsSync(join(tmp, "_headers")) && existsSync(join(tmp, "404.html")), "dist has index.html, _headers, 404.html");
  rmSync(tmp, { recursive: true, force: true });

  // .assetsignore covers every blocked path.
  const ignore = readFileSync(join(ROOT, ".assetsignore"), "utf8").split("\n").map((l) => l.trim());
  for (const b of BLOCKED_PATHS) {
    const name = b.slice(1);
    const covered = ignore.includes(name) || (name.startsWith(".") && ignore.includes(".*")) || (name.endsWith(".md") && ignore.includes("*.md"));
    ok(covered, `.assetsignore does not cover ${b}`);
  }
}

async function serverChecks() {
  section("Served paths (curl-like, via local Cloudflare-like server)");
  const server = await startServer(PORT + 1);
  const base = `http://localhost:${PORT + 1}`;
  const probes = BLOCKED_PATHS.flatMap((b) => (/\.[a-z]+$/.test(b) ? [b] : [b, `${b}/`, `${b}/x.json`]));
  probes.push("/src/data/profile.json", "/scripts/build.mjs", "/node_modules/axe-core/package.json");
  for (const path of probes) {
    const res = await fetch(base + path, { redirect: "manual" });
    ok(res.status !== 200, `${path} served with 200`);
  }
  const profile = JSON.parse(readFileSync(join(ROOT, "src/data/profile.json"), "utf8"));
  const contacts = [profile.email];
  for (const f of listPublicFiles(ROOT).filter((x) => x.endsWith(".html"))) {
    const path = f === "index.html" ? "/" : "/" + f.replace(/\.html$/, "");
    const body = await (await fetch(base + path)).text();
    const leak = contacts.find((c) => body.includes(c));
    ok(!leak, `${path}: plain-text contact in served HTML`);
    ok(!PHONE_RE.test(body) && !CRED_EVAL_RE.test(body), `${path}: phone number or credential-evaluation mention in served HTML`);
  }
  server.close();
}

/* ---------------- Legal pages & go-live guard ---------------- */
async function legalChecks(files) {
  section("Legal pages (footer links, draft state, production guard)");
  const { missingLegalFields } = await import("../src/templates/legal.mjs");
  const legal = JSON.parse(readFileSync(join(ROOT, "src/data/legal.json"), "utf8"));
  const missing = missingLegalFields(legal);
  for (const f of files) {
    const rel = relative(ROOT, f);
    const html = readFileSync(f, "utf8");
    ok(/href="[^"]*impressum\.html" data-i18n="footer\.imprint"/.test(html), `${rel}: footer links Impressum`);
    ok(/href="[^"]*datenschutz\.html" data-i18n="footer\.privacy"/.test(html), `${rel}: footer links Datenschutz`);
  }
  for (const lang of SITE.langs) {
    const ui = JSON.parse(readFileSync(join(ROOT, "src/data/ui.json"), "utf8"))[lang];
    ok(ui.footer.imprint && ui.footer.privacy && ui.footer.legal, `ui.${lang}.footer has legal labels`);
  }
  for (const page of ["impressum.html", "datenschutz.html"]) {
    const html = readFileSync(join(ROOT, page), "utf8");
    const noindex = /<meta name="robots" content="noindex"/.test(html);
    const hasPlaceholder = /PLATZHALTER/.test(html);
    ok(noindex === missing.length > 0, `${page}: noindex must match draft state (missing: ${missing.join(", ") || "none"})`);
    ok(hasPlaceholder === missing.length > 0, `${page}: placeholders shown iff legal.json incomplete`);
  }
  if (missing.length) {
    let code = 0;
    try {
      execFileSync(process.execPath, [join(ROOT, "scripts/build.mjs"), "--production"], { stdio: "ignore" });
    } catch (err) {
      code = err.status;
    }
    ok(code !== 0, "build:production must fail while legal.json has placeholders");
  }
}

/* ---------------- i18n checks ---------------- */
/* Pages are pre-rendered in the default language: no English system
   words may leak into them (periods use the UI key experience.present). */
function i18nChecks(files) {
  section("i18n (pre-rendered default language)");
  const ui = JSON.parse(readFileSync(join(ROOT, "src/data/ui.json"), "utf8"));
  for (const l of SITE.langs) ok(ui[l]?.experience?.present, `ui.json ${l}: experience.present missing`);
  if (SITE.defaultLang === "en") return;
  for (const f of files) {
    const html = readFileSync(f, "utf8");
    ok(!/\d{4}\s*[—–-]\s*Present\b/.test(html), `${relative(ROOT, f)}: untranslated "Present" in a period`);
  }
}

/* ---------------- Owner placeholders ---------------- */
function placeholderChecks(files) {
  section("Owner placeholders (CV PDFs, introduction video, personal documents)");
  // CV PDFs: placeholders are allowed while SITE.cvPdfPlaceholder is true.
  const cvFiles = SITE.langs.map((l) => SITE.cvPdf.replace("{LANG}", l.toUpperCase()));
  const missing = cvFiles.filter((f) => !existsSync(join(ROOT, f)));
  if (SITE.cvPdfPlaceholder) {
    warn(`CV PDFs are placeholders, replace them: ${cvFiles.join(", ")} (then set cvPdfPlaceholder: false)`);
    if (missing.length) warn(`CV PDFs missing (pages fall back to cv.html): ${missing.join(", ")}`);
  } else {
    ok(missing.length === 0, `final CV PDFs missing: ${missing.join(", ")}`);
  }

  // Introduction video: only a valid YouTube URL is rendered, never the placeholder.
  ok(youtubeId("https://www.youtube.com/watch?v=dQw4w9WgXcQ") === "dQw4w9WgXcQ", "youtubeId: watch URL not recognised");
  ok(youtubeId("https://youtu.be/dQw4w9WgXcQ") === "dQw4w9WgXcQ", "youtubeId: short URL not recognised");
  ok(youtubeId("YOUTUBE_URL_PLACEHOLDER") === null, "youtubeId: placeholder must not be accepted");
  ok(youtubeId("https://evil.example/watch?v=dQw4w9WgXcQ") === null, "youtubeId: foreign host must not be accepted");
  const profile = JSON.parse(readFileSync(join(ROOT, "src/data/profile.json"), "utf8"));
  const id = youtubeId(profile.introVideo?.url);
  for (const f of files) {
    const html = readFileSync(f, "utf8");
    ok(!html.includes("YOUTUBE_URL_PLACEHOLDER"), `${relative(ROOT, f)}: video placeholder rendered`);
  }
  const index = readFileSync(join(ROOT, "index.html"), "utf8");
  if (id) {
    ok(index.includes(`https://www.youtube.com/watch?v=${id}`), "index.html: introduction video link missing");
    const thumb = profile.introVideo.thumbnail;
    if (thumb) {
      for (const w of [640, 1280]) ok(existsSync(join(ROOT, `${thumb}-${w}.webp`)), `video thumbnail missing: ${thumb}-${w}.webp`);
      ok(index.includes(`${thumb}-640.webp`), "index.html: video thumbnail not rendered");
    }
  } else {
    ok(!/youtube\.com|youtu\.be/.test(index), "index.html: video link rendered without a valid URL");
    warn("introduction video not set: fill src/data/profile.json → introVideo.url");
  }
  // Thumbnails are self-hosted: no page may load images from YouTube's servers.
  for (const f of files) ok(!/ytimg\.com|img\.youtube\.com/.test(readFileSync(f, "utf8")), `${relative(ROOT, f)}: loads a YouTube-hosted image`);

  // No personal documents are linked (diploma, certificates, credential-evaluation letter), and no
  // personal identifiers from the scanned documents appear (16-digit NIK).
  const edu = JSON.parse(readFileSync(join(ROOT, "src/data/education.json"), "utf8"));
  ok(!edu.diploma && !edu.recognition, "education.json: diploma/recognition documents must not be stored for the public site");
  const certs = JSON.parse(readFileSync(join(ROOT, "src/data/certifications.json"), "utf8"));
  ok(certs.every((c) => !c.url), "certifications.json: certificate documents must not be linked");
  const dataDir = join(ROOT, "src/data");
  for (const f of [...files, ...readdirSync(dataDir).filter((n) => n.endsWith(".json")).map((n) => join(dataDir, n))]) {
    ok(!/(?<!\d)\d{16}(?!\d)/.test(readFileSync(f, "utf8")), `${relative(ROOT, f)}: 16-digit number (NIK?) found`);
  }
}

const files = staticChecks();
i18nChecks(files);
placeholderChecks(files);
seoChecks(files);
await legalChecks(files);
privacyChecks();
await serverChecks();
await browserChecks(files);
console.log(`\n${passes} checks passed, ${failures} failed, ${warnings.length} warnings (accepted placeholders)`);
process.exit(failures ? 1 : 0);
