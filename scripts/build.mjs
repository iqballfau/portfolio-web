/* =========================================================
   Static site build.  `npm run build`
   Source:  src/ (data, templates, styles, js)
   Output:  repo root (HTML pages, projects/, assets/css, assets/js,
            assets/fonts, sitemap.xml, robots.txt). The output is
            committed, so Cloudflare serves it without a build step.
   ========================================================= */
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import * as esbuild from "esbuild";
import sharp from "sharp";

import { SITE } from "./site.config.mjs";
import { loadContent, contentFor, clientData } from "./lib/data.mjs";
import { layout } from "../src/templates/layout.mjs";
import {
  homePage,
  projectsPage,
  projectDynamicPage,
  projectStaticPage,
  cvPage,
  notFoundPage,
} from "../src/templates/pages.mjs";
import { legalPages, missingLegalFields } from "../src/templates/legal.mjs";
import { seoHead } from "./lib/seo.mjs";
import { redirectsFile } from "./lib/public-files.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const p = (...s) => join(ROOT, ...s);
const hash = (buf) => createHash("sha256").update(buf).digest("hex").slice(0, 10);
const write = (file, content) => {
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, content);
};
const log = (...a) => console.log("[build]", ...a);

/* Build date ("last updated" in the footer, sitemap lastmod):
   - today, if src/ or scripts/ have uncommitted changes (you are editing);
   - otherwise the date of the last commit touching them, so a rebuild
     without source changes produces byte-identical output.
   Override with BUILD_DATE=YYYY-MM-DD. */
function buildDate() {
  if (process.env.BUILD_DATE) return process.env.BUILD_DATE;
  const today = new Date().toISOString().slice(0, 10);
  try {
    const git = (...args) => execFileSync("git", args, { cwd: ROOT, encoding: "utf8" }).trim();
    if (git("status", "--porcelain", "--", "src", "scripts")) return today;
    return git("log", "-1", "--format=%cs", "--", "src", "scripts") || today;
  } catch {
    return today; // not a git checkout
  }
}

/* Remove files in dir matching `prefix.*.ext` except the ones kept. */
function cleanHashed(dir, re, keep) {
  if (!existsSync(dir)) return;
  for (const f of readdirSync(dir)) if (re.test(f) && !keep.includes(f)) rmSync(join(dir, f));
}

/* ---------- Images: describe what exists on disk ---------- */
async function dims(file) {
  const m = await sharp(file).metadata();
  return { width: m.width, height: m.height };
}

async function imageManifest() {
  const rel = (f) => relative(ROOT, f).split("\\").join("/");
  const profileDir = p("assets/images/profile");
  const variants = async (dir, base, ext) => {
    if (!existsSync(dir)) return [];
    const re = new RegExp(`^${base}-(\\d+)\\.${ext}$`);
    const out = [];
    for (const f of readdirSync(dir)) {
      const m = f.match(re);
      // ?v=<content hash>: image names are stable and cached for 30 days,
      // so a replaced image needs a new URL to reach returning visitors.
      if (m) out.push({ src: `${rel(join(dir, f))}?v=${hash(readFileSync(join(dir, f)))}`, ...(await dims(join(dir, f))) });
    }
    return out.sort((a, b) => a.width - b.width);
  };

  async function profileSet(maxWidth) {
    const webp = (await variants(profileDir, "profile", "webp")).filter((v) => v.width <= maxWidth);
    const avif = (await variants(profileDir, "profile", "avif")).filter((v) => v.width <= maxWidth);
    if (webp.length) {
      const fb = webp[webp.length - 1];
      return {
        sources: [
          ...(avif.length ? [{ type: "image/avif", srcset: avif }] : []),
          { type: "image/webp", srcset: webp },
        ],
        fallback: fb,
      };
    }
    const orig = join(profileDir, "profile.webp");
    return { sources: [], fallback: { src: rel(orig), ...(await dims(orig)) } };
  }

  const projects = {};
  const pict = p("assets/images/pictpro");
  if (existsSync(pict)) {
    const codes = new Set(readdirSync(pict).map((f) => f.match(/^(PRJ-\d+)/)?.[1]).filter(Boolean));
    for (const code of codes) {
      let v = await variants(pict, code, "webp");
      if (!v.length && existsSync(join(pict, `${code}.webp`))) {
        const f = join(pict, `${code}.webp`);
        v = [{ src: rel(f), ...(await dims(f)) }];
      }
      if (v.length) {
        const big = v[v.length - 1];
        projects[code] = { variants: v, width: big.width, height: big.height };
      }
    }
  }
  return {
    profile: await profileSet(Infinity),
    profileSmall: await profileSet(SITE.profileSmallMaxWidth),
    projects,
  };
}

/* ---------- Fonts ---------- */
function copyFonts() {
  const out = p("assets/fonts");
  mkdirSync(out, { recursive: true });
  const keep = [];
  for (const [pkg, weights] of Object.entries(SITE.fonts)) {
    for (const w of weights) {
      const name = `${pkg}-latin-${w}-normal.woff2`;
      copyFileSync(p("node_modules/@fontsource", pkg, "files", name), join(out, name));
      keep.push(name);
    }
  }
  for (const f of readdirSync(out)) if (!keep.includes(f)) rmSync(join(out, f));
}

/* ---------- CSS ---------- */
function buildCss() {
  const tmp = p("node_modules/.cache/site.css");
  mkdirSync(dirname(tmp), { recursive: true });
  execFileSync(
    process.execPath,
    [p("node_modules/@tailwindcss/cli/dist/index.mjs"), "-i", p("src/styles/site.css"), "-o", tmp, "--minify"],
    { cwd: ROOT, stdio: ["ignore", "ignore", "inherit"] },
  );
  const css = readFileSync(tmp);
  const name = `site.${hash(css)}.css`;
  write(p("assets/css", name), css);
  cleanHashed(p("assets/css"), /^(site\..+\.css|style\.css)$/, [name]);
  return `assets/css/${name}`;
}

/* ---------- JS ---------- */
async function buildJs(perLang) {
  const dataFiles = {};
  for (const [lang, d] of Object.entries(perLang)) {
    const js = `(window.PF_DATA=window.PF_DATA||{})[${JSON.stringify(lang)}]=${JSON.stringify(clientData(d))};\n`;
    const name = `data.${lang}.${hash(js)}.js`;
    write(p("assets/js", name), js);
    dataFiles[lang] = name;
  }
  const result = await esbuild.build({
    entryPoints: [p("src/js/main.js")],
    bundle: true,
    format: "iife",
    minify: true,
    target: ["es2019"],
    write: false,
    legalComments: "none",
    define: {
      __DATA_FILES__: JSON.stringify(dataFiles),
      __LANGS__: JSON.stringify(SITE.langs),
      __DEFAULT_LANG__: JSON.stringify(SITE.defaultLang),
    },
  });
  const code = result.outputFiles[0].contents;
  const name = `app.${hash(code)}.js`;
  write(p("assets/js", name), code);
  cleanHashed(p("assets/js"), /^(app\..+\.js|data\..+\.js|script\.js)$/, [name, ...Object.values(dataFiles)]);
  return { js: `assets/js/${name}`, dataFiles };
}

/* ---------- Pages ---------- */
function cvDownload() {
  const files = Object.fromEntries(SITE.langs.map((l) => [l, SITE.cvPdf.replace("{LANG}", l.toUpperCase())]));
  if (!SITE.langs.every((l) => existsSync(p(files[l])))) return null;
  return { href: (l) => files[l], template: SITE.cvPdf };
}

const PRODUCTION = process.argv.includes("--production");

async function main() {
  const date = buildDate();
  const content = loadContent(p("src/data"));
  const legal = JSON.parse(readFileSync(p("src/data/legal.json"), "utf8"));
  const missingLegal = SITE.features.legal ? missingLegalFields(legal) : [];
  if (PRODUCTION && missingLegal.length) {
    console.error(
      "\n[build:production] FAILED — src/data/legal.json still has placeholders:\n" +
        missingLegal.map((f) => `  - ${f}`).join("\n") +
        "\nFill them in (see README → Go-live checklist) and run again.\n",
    );
    process.exit(2);
  }
  if (missingLegal.length) log(`legal pages are drafts (noindex): missing ${missingLegal.join(", ")}`);
  if (content.draftProjects.length) log(`draft projects not published: ${content.draftProjects.join(", ")}`);
  const images = await imageManifest();
  const perLang = Object.fromEntries(
    SITE.langs.map((l) => [l, contentFor(content, l, SITE.langs, images)]),
  );
  const d = perLang[SITE.defaultLang];

  copyFonts();
  const css = buildCss();
  const { js } = await buildJs(perLang);
  log("css", css, "js", js);

  const base = {
    langs: SITE.langs,
    langNames: SITE.langNames,
    buildDate: date,
    buildYear: date.slice(0, 4),
    images,
    features: SITE.features,
    cvDownload: cvDownload(),
    assets: { css, js, preloadFonts: SITE.preloadFonts },
  };

  const pages = [
    { file: "index.html", page: "home", path: "/", fn: homePage },
    { file: "projects.html", page: "projects", path: "/projects", active: "projects", fn: projectsPage },
    { file: "project.html", page: "project", path: "/project", active: "projects", fn: projectDynamicPage, noindex: true },
    { file: "cv.html", page: "cv", path: "/cv", active: "cv", fn: cvPage },
    { file: "404.html", page: "404", path: null, fn: notFoundPage, absoluteRoot: true },
    ...d.projects.map((proj) => ({
      file: `projects/${proj.id}.html`,
      page: "project-static",
      path: `/projects/${proj.id}`,
      active: "projects",
      project: proj,
      fn: (dd, ctx) => projectStaticPage(dd, ctx, proj),
    })),
    ...(SITE.features.legal ? legalPages.map((lp) => ({ ...lp, fn: (dd, c) => lp.fn(dd, c, legal) })) : []),
  ];

  const written = [];
  for (const pg of pages) {
    const depth = pg.file.split("/").length - 1;
    // 404.html is served for any missing URL, so it needs root-absolute links.
    const root = pg.absoluteRoot ? "/" : "../".repeat(depth);
    const ctx = { ...base, page: pg.page, active: pg.active, root };
    const out = pg.fn(d, ctx);
    Object.assign(ctx, out);
    if (pg.noindex) ctx.noindex = true;
    if (pg.noindex) pg.noindex = true;
    else if (ctx.noindex) pg.noindex = true;
    ctx.seoHead = SITE.features.seo ? seoHead(d, ctx, pg, SITE) : "";
    write(p(pg.file), layout(d, ctx));
    written.push(pg);
  }
  // Remove static project pages whose project no longer exists.
  const keep = d.projects.map((x) => `${x.id}.html`);
  cleanHashed(p("projects"), /\.html$/, keep);

  if (SITE.features.seo) {
    const { sitemap, robots, webmanifest } = await import("./lib/seo.mjs");
    write(p("sitemap.xml"), sitemap(written, SITE, date));
    write(p("robots.txt"), robots(SITE));
    write(p("site.webmanifest"), webmanifest(d, SITE));
  }
  write(p("_redirects"), redirectsFile());
  log(`wrote ${written.length} pages, build date ${date}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
