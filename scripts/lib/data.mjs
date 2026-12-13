/* Content loading and per-language resolution. */
import { readFileSync } from "node:fs";
import { join } from "node:path";

const NAMES = [
  "ui",
  "profile",
  "skills",
  "experience",
  "projects",
  "education",
  "certifications",
  "languages",
];

export function loadContent(dir) {
  const out = {};
  for (const n of NAMES) out[n] = JSON.parse(readFileSync(join(dir, `${n}.json`), "utf8"));
  return out;
}

/* A translatable field is an object whose keys are exactly the site
   languages ({ en, de, id }). Replace each with the value for `lang`. */
function isTranslatable(v, langs) {
  if (!v || typeof v !== "object" || Array.isArray(v)) return false;
  const keys = Object.keys(v);
  return keys.length === langs.length && langs.every((l) => keys.includes(l));
}

export function resolveLang(value, lang, langs) {
  if (Array.isArray(value)) return value.map((v) => resolveLang(v, lang, langs));
  if (isTranslatable(value, langs)) return resolveLang(value[lang], lang, langs);
  if (value && typeof value === "object") {
    const out = {};
    for (const [k, v] of Object.entries(value)) out[k] = resolveLang(v, lang, langs);
    return out;
  }
  return value;
}

/* Content for one language, shaped for render.js. */
export function contentFor(content, lang, langs, images) {
  const r = (v) => resolveLang(v, lang, langs);
  return {
    lang,
    ui: content.ui[lang],
    profile: r(content.profile),
    skills: r(content.skills),
    experience: r(content.experience),
    projects: r(content.projects).map((p) => ({ ...p, image: images.projects[p.code] || null })),
    education: r(content.education),
    certifications: r(content.certifications),
    languages: r(content.languages),
  };
}

/* What the browser needs to re-render (drops fields only used at build
   time, e.g. phone/date of birth, so they are not shipped twice). */
export function clientData(d) {
  const { name, about, primaryStack, email, githubUrl, linkedinUrl } = d.profile;
  return {
    ...d,
    profile: { name, about, primaryStack, email, githubUrl, linkedinUrl },
  };
}
