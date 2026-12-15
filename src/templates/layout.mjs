/* =========================================================
   Shared page shell: <head>, nav, footer.
   Rendered at build time; every visible UI string carries
   data-i18n so the browser can switch language without reload.
   ========================================================= */
import { escapeHtml as e, t } from "../js/render.js";

/* Text node with i18n hook: <tag data-i18n="key">value</tag> */
export function i18n(d, key, tag = "span", attrs = "") {
  return `<${tag}${attrs ? " " + attrs : ""} data-i18n="${e(key)}">${e(t(d, key))}</${tag}>`;
}

function navLink(d, ctx, { key, href, id }) {
  const active = ctx.active === id;
  return `<a class="nav-link${active ? " is-active" : ""}" href="${e(href)}" data-i18n="${key}"${active ? ' aria-current="page"' : ""}>${e(t(d, key))}</a>`;
}

export function nav(d, ctx) {
  const r = ctx.root;
  const home = ctx.page === "home" ? "" : `${r}index.html`;
  const links = [
    { key: "nav.about", href: `${home}#about`, id: "about" },
    { key: "nav.projects", href: ctx.page === "home" ? "#projects" : `${r}projects.html`, id: "projects" },
    { key: "nav.experience", href: `${home}#experience`, id: "experience" },
    { key: "nav.skills", href: `${home}#skills`, id: "skills" },
    { key: "nav.cv", href: `${r}cv.html`, id: "cv" },
    { key: "nav.contact", href: `${home}#contact`, id: "contact" },
  ];
  const langButtons = ctx.langs
    .map(
      (l) =>
        `<button type="button" class="lang-btn${l === d.lang ? " is-active" : ""}" data-lang="${l}" lang="${l}" aria-pressed="${l === d.lang}">${l.toUpperCase()}<span class="sr-only"> – ${e(ctx.langNames[l])}</span></button>`,
    )
    .join("\n            ");
  return `
    <a class="skip-link" href="#main" data-i18n="nav.skip">${e(t(d, "nav.skip"))}</a>
    <nav class="site-nav no-print" aria-label="${e(t(d, "nav.label"))}" data-i18n-attr="aria-label:nav.label">
      <div class="max-w-5xl mx-auto px-6 flex items-center justify-between h-16">
        <a href="${r}index.html" class="font-display font-medium text-lg">Iqbal Fauzan<span class="text-blueprint">.</span></a>
        <button
          id="nav-toggle"
          type="button"
          class="md:hidden nav-toggle"
          aria-label="${e(t(d, "nav.menu"))}"
          data-i18n-attr="aria-label:nav.menu"
          aria-expanded="false"
          aria-controls="nav-menu"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true" focusable="false">
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>
        <div id="nav-menu" class="md:flex md:items-center md:gap-7">
          ${links.map((l) => navLink(d, ctx, l)).join("\n          ")}
          <div class="lang-switch flex gap-1" role="group" aria-label="${e(t(d, "nav.language"))}" data-i18n-attr="aria-label:nav.language">
            ${langButtons}
          </div>
        </div>
      </div>
    </nav>`;
}

export function footer(d, ctx) {
  const r = ctx.root;
  return `
    <footer class="title-block no-print">
      <div class="max-w-5xl mx-auto title-block-grid">
        <div class="title-block-cell">
          ${i18n(d, "footer.drawnBy", "span", 'class="title-block-label"')}
          <span class="title-block-value">Iqbal Fauzan</span>
        </div>
        <div class="title-block-cell">
          ${i18n(d, "footer.date", "span", 'class="title-block-label"')}
          <span class="title-block-value"><time datetime="${ctx.buildDate}">${ctx.buildDate}</time></span>
        </div>
        <div class="title-block-cell">
          ${i18n(d, "footer.rev", "span", 'class="title-block-label"')}
          <span class="title-block-value">A</span>
        </div>
        <div class="title-block-cell">
          <span class="title-block-label">&copy; ${ctx.buildYear}</span>
          ${i18n(d, "footer.rights", "span", 'class="title-block-value"')}
        </div>
        ${ctx.features.legal ? `<div class="title-block-cell">
          ${i18n(d, "footer.legal", "span", 'class="title-block-label"')}
          <span class="title-block-value title-block-links">
            <a href="${r}impressum.html" data-i18n="footer.imprint">${e(t(d, "footer.imprint"))}</a>
            <a href="${r}datenschutz.html" data-i18n="footer.privacy">${e(t(d, "footer.privacy"))}</a>
          </span>
        </div>` : ""}
      </div>
    </footer>`;
}

/* Full HTML document. ctx: { page, root, active, titleKey, title,
   description, canonical, noindex, head (extra), body, assets, ... } */
export function layout(d, ctx) {
  const r = ctx.root;
  const a = ctx.assets;
  const attrs = [
    `lang="${d.lang}"`,
    `data-root="${r}"`,
    `data-prerendered-lang="${d.lang}"`,
    ctx.titleKey ? `data-title-key="${ctx.titleKey}"` : "",
    ctx.projectStatic ? `data-project-static="true"` : "",
  ]
    .filter(Boolean)
    .join(" ");
  return `<!doctype html>
<html ${attrs}>
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${e(ctx.title)}</title>
    <meta name="description" content="${e(ctx.description)}" />
${ctx.noindex ? '    <meta name="robots" content="noindex" />\n' : ""}${ctx.seoHead || ""}    <link rel="icon" href="${r}favicon.ico" sizes="any" />
${a.preloadFonts.map((f) => `    <link rel="preload" href="${r}${f}" as="font" type="font/woff2" crossorigin />`).join("\n")}
    <link rel="stylesheet" href="${r}${a.css}" />
    <script src="${r}${a.js}" defer></script>
${ctx.head || ""}  </head>
  <body class="font-body bg-paper text-ink">
${nav(d, ctx)}

${ctx.body}
${footer(d, ctx)}
  </body>
</html>
`;
}
