/* =========================================================
   postinstall: makes sure Playwright's Chromium is available, so
   `npm run verify`, `npm run og` and `npm run pdf` work from a fresh
   clone after `npm ci` with no manual step.
   - Does nothing when the browser for the installed Playwright
     version is already there (e.g. PLAYWRIGHT_BROWSERS_PATH).
   - Set PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1 to skip the download
     (e.g. Cloudflare's build image, which only needs `npm run build`).
   - Never fails the install: a missing browser is reported again,
     with the fix, by the scripts that need it.
   ========================================================= */
import { existsSync } from "node:fs";
import { createRequire } from "node:module";
import { spawnSync } from "node:child_process";

const require = createRequire(import.meta.url);

if (process.env.PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD) process.exit(0);

let chromium;
try {
  ({ chromium } = require("playwright"));
} catch {
  process.exit(0); // installed with --omit=dev: nothing to do
}

if (existsSync(chromium.executablePath())) process.exit(0);

console.log("Playwright Chromium missing, downloading (one time)...");
const cli = require.resolve("playwright/cli.js");
const res = spawnSync(process.execPath, [cli, "install", "chromium"], { stdio: "inherit" });
if (res.status !== 0) {
  console.warn("Could not download Chromium. Run `npx playwright install chromium` later; " +
    "verify/og/pdf need it.");
}
