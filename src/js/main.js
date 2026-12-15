/* =========================================================
   IQBAL FAUZAN — PORTFOLIO BROWSER SCRIPT
   Bundled by scripts/build.mjs (esbuild, IIFE) into
   assets/js/app.<hash>.js. Classic script (not a module) so the
   site also works when opened from file://.

   Pages arrive pre-rendered in the default language (see
   <html data-prerendered-lang>). Content for another language is
   loaded on demand from assets/js/data.<lang>.<hash>.js, which
   registers itself on window.PF_DATA.
   ========================================================= */
import {
  t,
  renderPrimaryStack,
  renderSkills,
  renderExperienceTimeline,
  renderFeaturedProjects,
  renderProjectsList,
  renderProjectDetail,
  renderProjectNotFound,
  renderCV,
} from "./render.js";

/* Injected by the build: { de: "data.de.<hash>.js", en: …, id: … } */
/* global __DATA_FILES__, __LANGS__, __DEFAULT_LANG__ */
const DATA_FILES = __DATA_FILES__;
const LANGS = __LANGS__;
const DEFAULT_LANG = __DEFAULT_LANG__;
const STORAGE_KEY = "lang";

const html = document.documentElement;
const ROOT = html.dataset.root || "";
const PRERENDERED_LANG = html.dataset.prerenderedLang || DEFAULT_LANG;

/* ---------------------------------------------------------
   1. LANGUAGE DETECTION
   localStorage (if valid) → navigator.language → default.
--------------------------------------------------------- */
function readStoredLang() {
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    return LANGS.includes(v) ? v : null;
  } catch {
    return null; // storage blocked (privacy mode)
  }
}

function storeLang(lang) {
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    /* ignore */
  }
}

function detectLang() {
  const stored = readStoredLang();
  if (stored) return stored;
  const nav = (navigator.languages && navigator.languages[0]) || navigator.language || "";
  let base = nav.toLowerCase().split("-")[0];
  if (base === "in") base = "id"; // legacy code for Indonesian
  if (LANGS.includes(base)) return base;
  if (base) return LANGS.includes("en") ? "en" : DEFAULT_LANG;
  return DEFAULT_LANG;
}

/* ---------------------------------------------------------
   2. DATA LOADING (classic <script> injection, works on file://)
--------------------------------------------------------- */
const pending = {};
function loadData(lang) {
  window.PF_DATA = window.PF_DATA || {};
  if (window.PF_DATA[lang]) return Promise.resolve(window.PF_DATA[lang]);
  if (pending[lang]) return pending[lang];
  pending[lang] = new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = `${ROOT}assets/js/${DATA_FILES[lang]}`;
    s.async = true;
    s.onload = () =>
      window.PF_DATA[lang] ? resolve(window.PF_DATA[lang]) : reject(new Error(`no data for ${lang}`));
    s.onerror = () => reject(new Error(`failed to load data for ${lang}`));
    document.head.appendChild(s);
  });
  return pending[lang];
}

/* ---------------------------------------------------------
   3. I18N + RENDER
--------------------------------------------------------- */
let currentLang = PRERENDERED_LANG;

function applyStaticI18n(d) {
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const value = t(d, el.getAttribute("data-i18n"));
    if (value !== null) el.textContent = value;
  });
  document.querySelectorAll("[data-i18n-attr]").forEach((el) => {
    el.getAttribute("data-i18n-attr")
      .split(";")
      .forEach((pair) => {
        const [attr, path] = pair.split(":");
        const value = t(d, path);
        if (attr && value !== null) el.setAttribute(attr, value);
      });
  });
  document.querySelectorAll("[data-lang-href]").forEach((el) => {
    const tpl = el.getAttribute("data-lang-href");
    el.setAttribute("href", tpl.replace("{lang}", d.lang).replace("{LANG}", d.lang.toUpperCase()));
  });
}

function setHtml(id, markup) {
  const el = document.getElementById(id);
  if (el && markup !== null) el.innerHTML = markup;
}

function currentProjectId() {
  const el = document.getElementById("project-detail");
  if (!el) return null;
  return el.dataset.projectId || new URLSearchParams(window.location.search).get("id");
}

function renderPage(d) {
  document.querySelectorAll(".js-about-text").forEach((el) => (el.textContent = d.profile.about));
  document.querySelectorAll(".js-primary-stack").forEach((el) => (el.innerHTML = renderPrimaryStack(d)));
  document.querySelectorAll(".js-recognition-text").forEach((el) => (el.textContent = d.education.recognition?.text ?? ""));
  setHtml("skills-groups", document.getElementById("skills-groups") && renderSkills(d));
  setHtml("experience-timeline", document.getElementById("experience-timeline") && renderExperienceTimeline(d));
  setHtml("featured-projects", document.getElementById("featured-projects") && renderFeaturedProjects(d, ROOT));
  setHtml("projects-list", document.getElementById("projects-list") && renderProjectsList(d, ROOT));
  setHtml("cv-content", document.getElementById("cv-content") && renderCV(d));

  const detail = document.getElementById("project-detail");
  if (detail) {
    const id = currentProjectId();
    const markup = renderProjectDetail(d, id, ROOT);
    if (markup === null) {
      detail.innerHTML = renderProjectNotFound(d, ROOT);
      document.title = `${t(d, "projects.notFoundTitle")} — ${d.profile.name}`;
      ensureNoindex();
    } else {
      detail.innerHTML = markup;
      const p = d.projects.find((x) => x.id === id);
      document.title = `${p.title} — ${d.profile.name}`;
    }
  } else {
    const key = html.dataset.titleKey;
    const title = key && t(d, key);
    if (title) document.title = title;
  }
  initImageFallbacks();
  initReveal();
}

function ensureNoindex() {
  if (document.querySelector('meta[name="robots"]')) return;
  const m = document.createElement("meta");
  m.name = "robots";
  m.content = "noindex";
  document.head.appendChild(m);
}

function updateLangButtons() {
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    const active = btn.dataset.lang === currentLang;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", String(active));
  });
}

async function setLang(lang, { persist = true, force = false } = {}) {
  if (!LANGS.includes(lang)) lang = DEFAULT_LANG;
  if (persist) storeLang(lang);
  if (lang === currentLang && !force) return;
  try {
    const d = await loadData(lang);
    currentLang = lang;
    html.lang = lang;
    applyStaticI18n(d);
    renderPage(d);
  } catch (err) {
    // Keep the pre-rendered content if a language file cannot be loaded.
    console.warn(err);
  }
  updateLangButtons();
}

function initLangButtons() {
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => setLang(btn.dataset.lang));
  });
  updateLangButtons();
}

/* ---------------------------------------------------------
   4. IMAGE FALLBACK (replaces inline onerror, CSP-safe)
   <img data-fallback="class"> adds that class to the closest
   frame (.photo-frame / .detail-image-frame) if the image fails.
--------------------------------------------------------- */
function initImageFallbacks() {
  document.querySelectorAll("img[data-fallback]").forEach((img) => {
    const frame = img.closest(".photo-frame, .detail-image-frame");
    if (!frame) return;
    const fail = () => frame.classList.add(img.dataset.fallback);
    if (img.complete && img.naturalWidth === 0 && img.currentSrc) fail();
    else img.addEventListener("error", fail, { once: true });
  });
}

/* ---------------------------------------------------------
   5. SCROLL REVEAL
--------------------------------------------------------- */
let revealObserver = null;
function initReveal() {
  const items = document.querySelectorAll(".reveal:not(.is-visible)");
  if (
    !("IntersectionObserver" in window) ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  if (!revealObserver) {
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
  }
  items.forEach((el) => revealObserver.observe(el));
}

/* ---------------------------------------------------------
   6. NAV
--------------------------------------------------------- */
function initNav() {
  const toggle = document.getElementById("nav-toggle");
  const menu = document.getElementById("nav-menu");
  if (!toggle || !menu) return;
  const setOpen = (open) => {
    menu.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
  };
  toggle.addEventListener("click", () => setOpen(!menu.classList.contains("is-open")));
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setOpen(false)));
  document.addEventListener("keydown", (ev) => {
    if (ev.key === "Escape" && menu.classList.contains("is-open")) {
      setOpen(false);
      toggle.focus();
    }
  });
}

/* Decode obfuscated contacts (see src/templates/contact.mjs). */
function decodeContact(s) {
  try {
    const bin = atob(s);
    const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
    return [...new TextDecoder().decode(bytes)].reverse().join("");
  } catch {
    return "";
  }
}

function initContacts() {
  document.querySelectorAll("[data-contact]").forEach((el) => {
    const value = decodeContact(el.dataset.contact);
    if (!value) return;
    const href = el.dataset.kind === "email" ? `mailto:${value}` : `tel:${value.replace(/[^+\d]/g, "")}`;
    if (el.dataset.hrefOnly) {
      el.setAttribute("href", href);
      return;
    }
    el.textContent = value;
    if (el.dataset.link) el.setAttribute("href", href);
  });
}

function initPrintButtons() {
  document.querySelectorAll("[data-action='print']").forEach((btn) =>
    btn.addEventListener("click", () => window.print()),
  );
}

/* ---------------------------------------------------------
   7. INIT
--------------------------------------------------------- */
function init() {
  // Elements already on screen are shown immediately (no flash of
  // hidden content); the rest fade in on scroll. Without JS, .reveal
  // content simply stays visible (see .js .reveal in the CSS).
  document.querySelectorAll(".reveal").forEach((el) => {
    if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add("is-visible");
  });
  html.classList.add("js");
  initLangButtons();
  initNav();
  initPrintButtons();
  initContacts();
  initImageFallbacks();
  initReveal();

  const lang = detectLang();
  // The generic project.html?id= page has no pre-rendered project, so it
  // always renders client-side.
  const needsRender = !!document.getElementById("project-detail") && !html.dataset.projectStatic;
  if (lang !== PRERENDERED_LANG || needsRender) {
    setLang(lang, { persist: false, force: true });
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
