/* =========================================================
   npm run new-project -- <id>
   Appends a skeleton project to src/data/projects.json with the
   next free code (PRJ-NN) and empty texts in every site language.
   The entry is marked "draft": true, so the build ignores it until
   you fill it in and delete that line.
   ========================================================= */
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { SITE } from "./site.config.mjs";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const FILE = join(ROOT, "src/data/projects.json");

const id = process.argv[2];
if (!id || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id)) {
  console.error("Usage: npm run new-project -- <id>\n" +
    "  <id> = lowercase words joined by '-', e.g. plc-gateway-retrofit (becomes /projects/<id>)");
  process.exit(1);
}

const projects = JSON.parse(readFileSync(FILE, "utf8"));
if (projects.some((p) => p.id === id)) {
  console.error(`A project with id "${id}" already exists in src/data/projects.json.`);
  process.exit(1);
}

const next = Math.max(0, ...projects.map((p) => Number(/^PRJ-(\d+)$/.exec(p.code)?.[1] || 0))) + 1;
const code = `PRJ-${String(next).padStart(2, "0")}`;
// Language keys in the order the file already uses (else SITE.langs).
const langs = projects[0]?.title ? Object.keys(projects[0].title) : SITE.langs;
const text = (v = "") => Object.fromEntries(langs.map((l) => [l, v]));
const list = () => Object.fromEntries(langs.map((l) => [l, [""]]));

// Same key order as the existing entries.
projects.push({
  id,
  code,
  draft: true,
  period: "MM/YYYY — MM/YYYY",
  company: "",
  role: text(),
  title: text(),
  summary: text(),
  description: text(),
  responsibilities: list(),
  tech: [],
  featured: false,
});

writeFileSync(FILE, JSON.stringify(projects, null, 2) + "\n");
console.log(`Added ${code} "${id}" to src/data/projects.json (draft).
Next:
  1. Fill in the texts (${SITE.langs.join(", ")}), period ("MM/YYYY — Present" for ongoing), company, tech.
  2. Optional image: save it as src/images/originals/assets/images/pictpro/${code}.png (or .webp), run npm run images.
  3. Remove "draft": true, then: npm run og && npm run build && npm run verify.`);
