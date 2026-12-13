/* =========================================================
   Responsive image generation.  `npm run images`
   Reads full-size originals and writes web variants into
   assets/images/. Originals are NOT deployed. Source order:
     1. src/images/originals/<path>   (local, git-ignored)
     2. git history at SITE.imageSourceRef (the pre-overhaul commit
        that still contains the originals)
   Run `npm run build` afterwards so pages pick up the variants.
   ========================================================= */
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { SITE } from "./site.config.mjs";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const ORIG = join(ROOT, "src/images/originals");

function readOriginal(path) {
  const local = join(ORIG, path);
  if (existsSync(local)) return readFileSync(local);
  try {
    return execFileSync("git", ["show", `${SITE.imageSourceRef}:${path}`], {
      cwd: ROOT,
      maxBuffer: 64 * 1024 * 1024,
    });
  } catch {
    return null;
  }
}

/* Originals in `dir`: the local folder plus the ones in git history
   (local files win, see readOriginal), so adding one new image locally
   does not drop the variants of all the others. */
function listOriginals(dir) {
  const local = join(ORIG, dir);
  const names = new Set(existsSync(local) ? readdirSync(local) : []);
  try {
    execFileSync("git", ["ls-tree", "--name-only", `${SITE.imageSourceRef}:${dir}`], {
      cwd: ROOT,
      encoding: "utf8",
    })
      .trim()
      .split("\n")
      .filter(Boolean)
      .forEach((f) => names.add(f));
  } catch {
    // no git history available: local files only
  }
  return [...names].sort().map((f) => `${dir}/${f}`);
}

async function variant(buf, width, out, format) {
  mkdirSync(dirname(out), { recursive: true });
  let img = sharp(buf).rotate().resize({ width, withoutEnlargement: true });
  img = format === "avif" ? img.avif({ quality: 55, effort: 6 }) : img.webp({ quality: 80, effort: 6 });
  const info = await img.toFile(out);
  console.log(`  ${out.replace(ROOT, "")}  ${info.width}x${info.height}  ${(info.size / 1024).toFixed(1)} KB`);
}

/* Profile photo: hero (480/960 @1x/2x) and CV portrait (192). */
async function profile() {
  const src = readOriginal("assets/images/profile/profile.webp");
  if (!src) throw new Error("profile original not found");
  const dir = join(ROOT, "assets/images/profile");
  for (const f of readdirSync(dir)) rmSync(join(dir, f));
  for (const w of [192, 480, 960]) {
    for (const fmt of ["avif", "webp"]) await variant(src, w, join(dir, `profile-${w}.${fmt}`), fmt);
  }
}

/* Project images: 768 (mobile) and full width (max 1535). PNG
   originals are preferred over the old WebP exports. */
async function projects() {
  const dir = join(ROOT, "assets/images/pictpro");
  const files = listOriginals("assets/images/pictpro");
  const codes = new Set(files.map((f) => f.match(/(PRJ-\d+)/)?.[1]).filter(Boolean));
  mkdirSync(dir, { recursive: true });
  for (const f of readdirSync(dir)) rmSync(join(dir, f));
  for (const code of [...codes].sort()) {
    const path = files.find((f) => f.endsWith(`${code}.png`)) || files.find((f) => f.endsWith(`${code}.webp`));
    const buf = readOriginal(path);
    const { width } = await sharp(buf).metadata();
    const widths = [...new Set([768, Math.min(width, 1535)])].filter((w) => w <= width);
    for (const w of widths) await variant(buf, w, join(dir, `${code}-${w}.webp`), "webp");
  }
}

await profile();
await projects();
console.log("done — now run `npm run build`");
