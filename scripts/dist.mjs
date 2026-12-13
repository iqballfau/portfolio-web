/* =========================================================
   `npm run build:dist` — copy ONLY the public site into dist/.
   Uses the committed build output (run `npm run build` first);
   needs no dependencies, so it can also run as a Cloudflare Pages
   build command:  node scripts/dist.mjs   (output directory: dist)
   Usage: node scripts/dist.mjs [targetDir]
   ========================================================= */
import { copyFileSync, mkdirSync, rmSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { listPublicFiles, checkDistDir } from "./lib/public-files.mjs";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const OUT = resolve(process.argv[2] || join(ROOT, "dist"));

rmSync(OUT, { recursive: true, force: true });
const files = listPublicFiles(ROOT);
for (const f of files) {
  mkdirSync(dirname(join(OUT, f)), { recursive: true });
  copyFileSync(join(ROOT, f), join(OUT, f));
}
const bad = checkDistDir(OUT);
if (bad.length) {
  console.error("[dist] non-public files in dist/:", bad);
  process.exit(1);
}
console.log(`[dist] copied ${files.length} public files to ${OUT}`);
