/* =========================================================
   SEO: canonical, Open Graph / Twitter, JSON-LD, sitemap, robots.
   Everything is emitted in the pre-rendered (default) language.
   ========================================================= */
import { existsSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { escapeHtml as e, t } from "../../src/js/render.js";

const ROOT = fileURLToPath(new URL("../..", import.meta.url));
const LOCALES = { de: "de_DE", en: "en_US", id: "id_ID" };

const abs = (SITE, path) => SITE.origin + path;

function ogImage(SITE, pg) {
  const own = pg.project && `assets/images/og/${pg.project.id}.jpg`;
  if (own && existsSync(join(ROOT, own))) return own;
  return "assets/images/og/default.jpg";
}

function person(d, SITE, images) {
  const p = d.profile;
  const current = d.experience.find((x) => x.current);
  const role = t(d, "meta.home.title").split(" — ")[1] || t(d, "hero.eyebrow");
  return {
    "@type": "Person",
    "@id": `${SITE.origin}/#person`,
    name: p.name,
    url: `${SITE.origin}/`,
    jobTitle: role,
    image: abs(SITE, "/" + images.profile.fallback.src),
    sameAs: [p.githubUrl, p.linkedinUrl],
    address: { "@type": "PostalAddress", addressLocality: p.location.split(",")[0].trim(), addressCountry: "ID" },
    ...(current ? { worksFor: { "@type": "Organization", name: current.company } } : {}),
    alumniOf: { "@type": "CollegeOrUniversity", name: d.education.school },
    knowsAbout: p.primaryStack,
    knowsLanguage: d.languages.map((l) => l.name),
  };
}

function breadcrumbs(SITE, items) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, path], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: abs(SITE, path),
    })),
  };
}

function jsonLd(d, ctx, pg, SITE) {
  const url = pg.path && abs(SITE, pg.path);
  const website = {
    "@type": "WebSite",
    "@id": `${SITE.origin}/#website`,
    url: `${SITE.origin}/`,
    name: d.profile.name,
    inLanguage: SITE.langs,
    publisher: { "@id": `${SITE.origin}/#person` },
  };
  const graph = [];
  if (pg.page === "home") {
    graph.push(website, person(d, SITE, ctx.images), {
      "@type": "ProfilePage",
      "@id": `${url}#page`,
      url,
      name: ctx.title,
      description: ctx.description,
      inLanguage: d.lang,
      isPartOf: { "@id": `${SITE.origin}/#website` },
      mainEntity: { "@id": `${SITE.origin}/#person` },
      dateModified: ctx.buildDate,
    });
  } else if (pg.page === "cv") {
    graph.push(person(d, SITE, ctx.images), {
      "@type": "ProfilePage",
      "@id": `${url}#page`,
      url,
      name: ctx.title,
      description: ctx.description,
      inLanguage: d.lang,
      isPartOf: { "@id": `${SITE.origin}/#website` },
      mainEntity: { "@id": `${SITE.origin}/#person` },
      dateModified: ctx.buildDate,
    });
  } else if (pg.page === "projects") {
    graph.push({
      "@type": "CollectionPage",
      "@id": `${url}#page`,
      url,
      name: ctx.title,
      description: ctx.description,
      inLanguage: d.lang,
      isPartOf: { "@id": `${SITE.origin}/#website` },
      hasPart: d.projects.map((p) => ({ "@id": `${abs(SITE, `/projects/${p.id}`)}#work` })),
    });
    graph.push(breadcrumbs(SITE, [[d.profile.name, "/"], [t(d, "nav.projects"), "/projects"]]));
  } else if (pg.page === "project-static") {
    const p = pg.project;
    graph.push({
      "@type": "CreativeWork",
      "@id": `${url}#work`,
      url,
      name: p.title,
      headline: p.title,
      abstract: p.summary,
      description: p.description,
      inLanguage: d.lang,
      keywords: p.tech.join(", "),
      creator: { "@id": `${SITE.origin}/#person` },
      author: { "@type": "Person", "@id": `${SITE.origin}/#person`, name: d.profile.name },
      sourceOrganization: { "@type": "Organization", name: p.company },
      temporalCoverage: isoPeriod(p.period),
      image: abs(SITE, "/" + ogImage(SITE, pg)),
      isPartOf: { "@id": `${SITE.origin}/#website` },
    });
    graph.push(
      breadcrumbs(SITE, [
        [d.profile.name, "/"],
        [t(d, "nav.projects"), "/projects"],
        [p.title, pg.path],
      ]),
    );
  } else {
    graph.push({
      "@type": "WebPage",
      "@id": `${url}#page`,
      url,
      name: ctx.title,
      description: ctx.description,
      inLanguage: d.lang,
      isPartOf: { "@id": `${SITE.origin}/#website` },
    });
  }
  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
  return `    <script type="application/ld+json">${json}</script>\n`;
}

/* Extra <head> tags for one page. */
export function seoHead(d, ctx, pg, SITE) {
  const r = ctx.root;
  const lines = [];
  const indexable = pg.path && !ctx.noindex;
  if (indexable) lines.push(`<link rel="canonical" href="${e(abs(SITE, pg.path))}" />`);
  lines.push(
    `<meta name="theme-color" content="${SITE.themeColor}" />`,
    `<link rel="apple-touch-icon" href="${r}assets/icons/apple-touch-icon.png" />`,
    `<link rel="manifest" href="${r}site.webmanifest" />`,
  );
  if (indexable) {
    const img = ogImage(SITE, pg);
    const type = pg.page === "home" || pg.page === "cv" ? "profile" : pg.page === "project-static" ? "article" : "website";
    lines.push(
      `<meta property="og:type" content="${type}" />`,
      `<meta property="og:site_name" content="${e(d.profile.name)}" />`,
      `<meta property="og:title" content="${e(ctx.title)}" />`,
      `<meta property="og:description" content="${e(ctx.description)}" />`,
      `<meta property="og:url" content="${e(abs(SITE, pg.path))}" />`,
      `<meta property="og:image" content="${e(abs(SITE, "/" + img))}" />`,
      `<meta property="og:image:type" content="image/jpeg" />`,
      `<meta property="og:image:width" content="1200" />`,
      `<meta property="og:image:height" content="630" />`,
      `<meta property="og:image:alt" content="${e(ctx.title)}" />`,
      `<meta property="og:locale" content="${LOCALES[d.lang]}" />`,
      ...SITE.langs.filter((l) => l !== d.lang).map((l) => `<meta property="og:locale:alternate" content="${LOCALES[l]}" />`),
      `<meta name="twitter:card" content="summary_large_image" />`,
      `<meta name="twitter:title" content="${e(ctx.title)}" />`,
      `<meta name="twitter:description" content="${e(ctx.description)}" />`,
      `<meta name="twitter:image" content="${e(abs(SITE, "/" + img))}" />`,
    );
    if (type === "profile") {
      lines.push(
        `<meta property="profile:first_name" content="${e(d.profile.name.split(" ")[0])}" />`,
        `<meta property="profile:last_name" content="${e(d.profile.name.split(" ").slice(1).join(" "))}" />`,
      );
    }
  }
  return lines.map((l) => `    ${l}\n`).join("") + (indexable ? jsonLd(d, ctx, pg, SITE) : "");
}

export function sitemap(pages, SITE, date) {
  const urls = pages
    .filter((pg) => pg.path && !pg.noindex && !pg.excludeFromSitemap)
    .map(
      (pg) => `  <url>
    <loc>${abs(SITE, pg.path)}</loc>
    <lastmod>${date}</lastmod>
  </url>`,
    )
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
}

export function robots(SITE) {
  return `User-agent: *
Allow: /

Sitemap: ${SITE.origin}/sitemap.xml
`;
}

export function webmanifest(d, SITE) {
  return (
    JSON.stringify(
      {
        name: `${d.profile.name} — ${t(d, "hero.eyebrow")}`,
        short_name: d.profile.name,
        start_url: "/",
        display: "browser",
        background_color: SITE.themeColor,
        theme_color: SITE.themeColor,
        icons: [
          { src: "/assets/icons/icon-192.png", sizes: "192x192", type: "image/png" },
          { src: "/assets/icons/icon-512.png", sizes: "512x512", type: "image/png" },
        ],
      },
      null,
      2,
    ) + "\n"
  );
}

/* "04/2026 — Present" → "2026-04/.." (ISO 8601 interval, open end). */
function isoPeriod(period) {
  const ym = (s) => {
    const m = /^(\d{2})\/(\d{4})$/.exec(s.trim());
    return m ? `${m[2]}-${m[1]}` : null;
  };
  const [from, to = ""] = String(period ?? "").split(/\s*[—–-]\s*/);
  const a = ym(from || "");
  if (!a) return undefined;
  const b = /present/i.test(to) ? ".." : ym(to);
  return b ? `${a}/${b}` : a;
}
