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

/* Projects with "draft": true (e.g. fresh from `npm run new-project`)
   are kept in the JSON but left out of every page, sitemap and image. */
export function loadContent(dir) {
  const out = {};
  for (const n of NAMES) out[n] = JSON.parse(readFileSync(join(dir, `${n}.json`), "utf8"));
  out.draftProjects = out.projects.filter((p) => p.draft).map((p) => p.id);
  out.projects = out.projects.filter((p) => !p.draft);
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
   time, e.g. phone and e-mail, which are only rendered obfuscated). */
export function clientData(d) {
  const { name, about, status, primaryStack, githubUrl, linkedinUrl, upworkUrl } = d.profile;
  // Document URLs (recognition, diploma) are only shipped once they may be linked.
  const rec = d.education.recognition;
  const dip = d.education.diploma;
  const education = {
    ...d.education,
    ...(rec && !rec.linkPublic ? { recognition: { text: rec.text, linkPublic: false } } : {}),
    ...(dip && !dip.linkPublic ? { diploma: { linkPublic: false } } : {}),
  };
  return {
    ...d,
    profile: { name, about, status, primaryStack, githubUrl, linkedinUrl, upworkUrl },
    education,
  };
}
