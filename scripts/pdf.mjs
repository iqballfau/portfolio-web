/* =========================================================
   CV PDF export.  `npm run pdf`  (after `npm run build`)
   Prints cv.html in each language with the site's own print
   stylesheet (Chromium via Playwright) to
   assets/documents/Iqbal-Fauzan_CV_<LANG>.pdf, then rebuilds so
   the "Download CV" buttons link to the PDFs.
   Text stays selectable (ATS-friendly); nothing is rasterised.
   ========================================================= */
import { createRequire } from "node:module";
import { execFileSync } from "node:child_process";
import { mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { startServer } from "./serve.mjs";
import { SITE } from "./site.config.mjs";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const require = createRequire(import.meta.url);
const PORT = 8124;

let chromium;
try {
  ({ chromium } = require("playwright"));
} catch {
  console.error("playwright is missing: run `npm ci` (devDependency; postinstall fetches Chromium)");
  process.exit(1);
}

if (!SITE.cvPdfPlaceholder && !process.argv.includes("--overwrite")) {
  console.error(
    "The CV PDFs are final files (cvPdfPlaceholder: false in scripts/site.config.mjs).\n" +
      "`npm run pdf` would overwrite them. Run `npm run pdf -- --overwrite` if that is intended.",
  );
  process.exit(1);
}

const server = await startServer(PORT);
const browser = await chromium.launch();
try {
  for (const lang of SITE.langs) {
    const ctx = await browser.newContext();
    const page = await ctx.newPage();
    await page.addInitScript((l) => localStorage.setItem("lang", l), lang);
    await page.goto(`http://localhost:${PORT}/cv`, { waitUntil: "networkidle" });
    await page.waitForFunction((l) => document.documentElement.lang === l, lang);
    await page.evaluate(() => document.fonts.ready);
    const out = join(ROOT, SITE.cvPdf.replace("{LANG}", lang.toUpperCase()));
    mkdirSync(dirname(out), { recursive: true });
    await page.pdf({
      path: out,
      format: "A4",
      printBackground: false,
      margin: { top: "16mm", bottom: "16mm", left: "16mm", right: "16mm" },
    });
    console.log("  wrote", out.replace(ROOT, ""));
    await ctx.close();
  }
} finally {
  await browser.close();
  server.close();
}
execFileSync(process.execPath, [join(ROOT, "scripts/build.mjs")], { stdio: "inherit" });
