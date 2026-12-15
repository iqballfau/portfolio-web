/* =========================================================
   npm run check:upwork-terms
   Checks the site content against docs/upwork-reference.md:
   - forbidden terms must not appear (error),
   - required terms must appear (error),
   - hidden names must not appear (error): "Hidden names" on the whole
     site, "Hidden names (project pages)" in projects.json and the
     project pages only (the employer names in the CV stay public),
   - official numbers with an Upwork value must appear (error),
   - fields still marked MENUNGGU, and documented conflicts (KONFLIK),
     are listed (warning); "—" = not stated on Upwork (no check).
   Scans src/data/*.json (except legal.json) and the text of the built
   pages (except the legal pages). Local only: no network, no secrets.
   ========================================================= */
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const REF = join(ROOT, "docs/upwork-reference.md");
const PENDING = "MENUNGGU";
const CONFLICT = /^KONFLIK\b/;
const NOT_STATED = "—";
const isProjectDoc = (file) => file === "src/data/projects.json" || /^projects?\.html$|^projects\//.test(file);

const errors = [];
const warnings = [];

/* ---------- Reference file ---------- */
function sections(md) {
  const out = {};
  let name = null;
  for (const line of md.split("\n")) {
    const h = /^##\s+(.+?)\s*$/.exec(line);
    if (h) {
      name = h[1].toLowerCase();
      out[name] = [];
    } else if (name) out[name].push(line);
  }
  return out;
}
const listItems = (lines = []) =>
  lines
    .map((l) => /^\s*-\s+`?(.+?)`?\s*$/.exec(l)?.[1])
    .filter(Boolean);
const tableRows = (lines = []) =>
  lines
    .filter((l) => /^\s*\|/.test(l) && !/^\s*\|\s*-/.test(l))
    .map((l) => l.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim()))
    .slice(1); // header

/* "re:/pattern/flags" → RegExp; anything else → case-insensitive literal. */
function matcher(item) {
  const re = /^re:\/(.+)\/([a-z]*)$/.exec(item);
  if (re) return { label: item, re: new RegExp(re[1], re[2].includes("g") ? re[2] : re[2] + "g") };
  const esc = item.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return { label: item, re: new RegExp(esc, "gi") };
}

/* ---------- Site content ---------- */
function htmlText(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}
function corpus() {
  const docs = [];
  const dataDir = join(ROOT, "src/data");
  for (const f of readdirSync(dataDir).filter((f) => f.endsWith(".json") && f !== "legal.json")) {
    docs.push({ file: `src/data/${f}`, text: readFileSync(join(dataDir, f), "utf8") });
  }
  const pages = [
    ...readdirSync(ROOT).filter((f) => f.endsWith(".html")),
    ...(existsSync(join(ROOT, "projects")) ? readdirSync(join(ROOT, "projects")).filter((f) => f.endsWith(".html")).map((f) => `projects/${f}`) : []),
  ].filter((f) => !/^(impressum|datenschutz)\.html$/.test(f));
  for (const f of pages) docs.push({ file: f, text: htmlText(readFileSync(join(ROOT, f), "utf8")) });
  return docs;
}

/* ---------- Checks ---------- */
if (!existsSync(REF)) {
  console.error(`missing ${relative(ROOT, REF)}`);
  process.exit(1);
}
const ref = sections(readFileSync(REF, "utf8"));
const docs = corpus();
const all = docs.map((d) => d.text).join("\n");

for (const item of listItems(ref["forbidden terms"])) {
  const { label, re } = matcher(item);
  for (const d of docs) {
    const hits = d.text.match(re);
    if (hits) errors.push(`forbidden "${label}" in ${d.file}: ${[...new Set(hits)].slice(0, 3).join(", ")}`);
  }
}
for (const item of listItems(ref["required terms"])) {
  const { label, re } = matcher(item);
  if (!re.test(all)) errors.push(`required term "${label}" not found in the site content`);
}
for (const [section, scope] of [
  ["hidden names", () => true],
  ["hidden names (project pages)", isProjectDoc],
]) {
  for (const name of listItems(ref[section])) {
    if (name === NOT_STATED) continue;
    if (name === PENDING) {
      warnings.push(`${section}: none listed yet (MENUNGGU)`);
      continue;
    }
    const { re } = matcher(name);
    for (const d of docs.filter((d) => scope(d.file))) {
      re.lastIndex = 0;
      if (re.test(d.text)) errors.push(`hidden name "${name}" in ${d.file}`);
    }
  }
}
for (const [key, site, upwork] of tableRows(ref["official numbers"])) {
  if (upwork === NOT_STATED) continue;
  if (!upwork || upwork === PENDING) {
    warnings.push(`official number "${key}": Upwork value MENUNGGU (site: ${site})`);
    continue;
  }
  if (CONFLICT.test(upwork)) {
    warnings.push(`official number "${key}": ${upwork} (site: ${site}; see CONTENT_TODO.md)`);
    continue;
  }
  if (!all.includes(upwork)) errors.push(`official number "${key}": Upwork value "${upwork}" not found on the site`);
  if (site && upwork !== site) errors.push(`official number "${key}": site "${site}" ≠ Upwork "${upwork}" (record in CONTENT_TODO.md)`);
}
for (const [field, value] of tableRows(ref["profile"])) {
  if (value === PENDING) warnings.push(`profile ${field}: MENUNGGU`);
}
for (const [key, , video, pdf] of tableRows(ref["catalog"])) {
  if (video === PENDING || pdf === PENDING) warnings.push(`catalog ${key}: sample video/PDF MENUNGGU`);
}

for (const w of warnings) console.log("  ⚠", w);
for (const e of errors) console.log("  ✗", e);
console.log(
  `\ncheck:upwork-terms: ${docs.length} files scanned, ${errors.length} errors, ${warnings.length} warnings (pending owner data)`,
);
process.exit(errors.length ? 1 : 0);
