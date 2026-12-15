/* =========================================================
   Page bodies. Each export returns { body, ...ctx overrides }
   for layout(). Markup mirrors the original hand-written pages.
   ========================================================= */
import {
  escapeHtml as e,
  t,
  renderPrimaryStack,
  youtubeId,
  renderSkills,
  renderExperienceTimeline,
  renderFeaturedProjects,
  renderProjectsList,
  renderProjectDetail,
  renderCV,
} from "../js/render.js";
import { i18n } from "./layout.mjs";
import { contactText, contactHrefAttrs, obfuscate } from "./contact.mjs";

/* Introduction video (profile.introVideo.url). Rendered only for a valid
   YouTube URL, as a link to youtube.com with a self-hosted thumbnail
   (profile.introVideo.thumbnail + "-640.webp"/"-1280.webp"): no embed and
   no image from YouTube's servers, so no third-party request, no CSP
   change and nothing new for the privacy policy. */
function introVideo(d, root) {
  const id = youtubeId(d.profile.introVideo?.url);
  if (!id) return "";
  const thumb = d.profile.introVideo.thumbnail;
  const img = thumb
    ? `<img src="${e(root + thumb)}-640.webp" srcset="${e(root + thumb)}-640.webp 640w, ${e(root + thumb)}-1280.webp 1280w" sizes="(min-width: 1024px) 304px, (min-width: 768px) 30vw, calc(100vw - 48px)" width="640" height="360" alt="" class="video-thumb-img" loading="lazy" decoding="async" />
                <span class="video-thumb-play" aria-hidden="true"></span>`
    : "";
  return `
            <div>
              ${i18n(d, "about.video.heading", "p", 'class="meta-label mb-3"')}
              <a class="video-thumb" href="https://www.youtube.com/watch?v=${e(id)}" target="_blank" rel="noopener">
                ${img}
                <span class="video-thumb-cta" data-i18n="about.video.cta">${e(t(d, "about.video.cta"))}</span>
              </a>
              ${i18n(d, "about.video.note", "p", 'class="text-xs text-inkmuted mt-2"')}
            </div>`;
}

/* Degree recognition (education.recognition): the evaluation text, and
   the link to the document only once linkPublic is true (the file must
   be shared publicly first; see CONTENT_TODO.md). */
function recognition(d) {
  const rec = d.education.recognition;
  if (!rec) return "";
  const link = rec.linkPublic && rec.url
    ? ` <a href="${e(rec.url)}" target="_blank" rel="noopener" class="link-arrow" data-i18n="education.recognitionLink">${e(t(d, "education.recognitionLink"))}</a>`
    : "";
  return `
            <div class="mt-8 reveal">
              ${i18n(d, "education.recognitionLabel", "p", 'class="meta-label mb-3"')}
              <p class="text-sm leading-relaxed"><span class="js-recognition-text">${e(rec.text)}</span>${link}</p>
            </div>`;
}

/* "Download CV": the PDF for the page language when PDFs exist
   (ctx.cvDownload), otherwise the HTML CV page. */
function cvLinkAttrs(ctx, root, lang) {
  const dl = ctx.cvDownload;
  if (!dl) return `href="${root}cv.html"`;
  return `href="${e(root + dl.href(lang))}" data-lang-href="${e(root + dl.template)}" download`;
}

/* <picture> for the profile photo from the image manifest. */
function profilePicture(img, root, { cls, sizes, priority, fallback }) {
  const sources = (img.sources || [])
    .map((s) => `<source type="${s.type}" srcset="${e(s.srcset.map((v) => `${root}${v.src} ${v.width}w`).join(", "))}" sizes="${e(sizes)}" />`)
    .join("\n                ");
  const fb = img.fallback;
  return `<picture>
                ${sources}
                <img
                  src="${e(root + fb.src)}"
                  width="${fb.width}"
                  height="${fb.height}"
                  alt="Iqbal Fauzan"
                  class="${cls}"
                  decoding="async"
                  ${priority ? 'fetchpriority="high"' : 'loading="lazy"'}
                  ${fallback ? `data-fallback="${fallback}"` : ""}
                />
              </picture>`;
}

export function homePage(d, ctx) {
  const r = ctx.root;
  const p = d.profile;
  return {
    titleKey: "meta.home.title",
    title: t(d, "meta.home.title"),
    description: t(d, "meta.home.description"),
    body: `
    <main id="main" tabindex="-1">
      <!-- HERO -->
      <section class="relative overflow-hidden">
        <div class="grid-blueprint absolute inset-0 h-full pointer-events-none" aria-hidden="true"></div>

        <div class="relative max-w-5xl mx-auto px-6 pt-16 pb-20 md:pt-24 md:pb-28">
          <div class="relative flex flex-col md:flex-row items-center justify-between bg-paper z-10">
            <!-- Text column -->
            <div class="relative z-10 flex flex-col justify-center w-full md:w-[60%] py-4 md:py-8">
              ${i18n(d, "hero.greeting", "p", 'class="font-display text-2xl md:text-[2.25rem] font-medium text-ink mb-1 md:mb-3"')}

              <h1 class="font-display text-5xl md:text-[5.5rem] font-bold leading-[1] tracking-tight mb-4 text-ink whitespace-nowrap relative z-20">
                Iqbal Fauzan
              </h1>

              ${i18n(d, "hero.eyebrow", "p", 'class="text-base md:text-xl font-display font-medium text-ink mb-1 uppercase tracking-wide"')}
              ${i18n(d, "hero.tagline", "p", 'class="text-sm md:text-base text-inkmuted mb-8"')}

              <div class="flex flex-wrap items-center gap-4 mb-8">
                <a
                  ${cvLinkAttrs(ctx, r, d.lang)}
                  class="btn bg-black text-white border-black hover:bg-white hover:text-black px-6 py-2.5 rounded-md font-medium transition-colors"
                  data-i18n="hero.ctaCV"
                >${e(t(d, "hero.ctaCV"))}</a>
                <a
                  href="${r}projects.html"
                  class="btn bg-transparent text-black border border-black hover:bg-gray-100 px-6 py-2.5 rounded-md font-medium transition-colors"
                  data-i18n="hero.ctaProjects"
                >${e(t(d, "hero.ctaProjects"))}</a>
              </div>

              <div class="inline-flex items-center gap-2.5 px-4 py-2 bg-[#E2F0E9] rounded-full max-w-full shadow-sm relative z-20">
                <span class="w-3 h-3 shrink-0 rounded-full bg-[#1E8F6F]" aria-hidden="true"></span>
                ${i18n(d, "hero.status", "span", 'class="text-xs md:text-sm font-medium text-ink"')}
              </div>
            </div>

            <!-- Image column -->
            <div class="relative z-0 w-full md:w-[50%] md:-ml-12 mt-8 md:mt-0 flex justify-center md:justify-end shrink-0">
              ${profilePicture(ctx.images.profile, r, {
                cls: "hero-img-mask w-full max-w-[360px] md:max-w-[420px] h-auto object-contain object-bottom pointer-events-none",
                sizes: "(min-width: 768px) 420px, min(360px, calc(100vw - 48px))",
                priority: true,
              })}
              <span class="absolute top-4 right-4 md:right-4 bg-paper-alt text-ink font-mono text-[10px] px-2 py-1 rounded-sm border border-hairline font-semibold" aria-hidden="true">ID.01</span>
            </div>
          </div>
        </div>
      </section>

      <!-- ABOUT -->
      <section id="about" class="max-w-5xl mx-auto px-6 py-20 md:py-28 border-t border-hairline">
        ${i18n(d, "about.label", "span", 'class="section-label"')}
        ${i18n(d, "about.heading", "h2", 'class="font-display text-2xl md:text-3xl font-medium mb-8 reveal"')}
        <div class="grid md:grid-cols-3 gap-10">
          <div class="md:col-span-2">
            <p class="text-base leading-relaxed reveal js-about-text">${e(p.about)}</p>
            <div class="mt-8 reveal">
              ${i18n(d, "about.stackLabel", "p", 'class="meta-label mb-3"')}
              <div class="js-primary-stack">${renderPrimaryStack(d)}</div>
            </div>
            ${recognition(d)}
          </div>
          ${introVideo(d, r) ? `<div class="reveal about-video">${introVideo(d, r)}</div>` : ""}
        </div>
      </section>

      <!-- PROJECTS -->
      <section id="projects" class="max-w-5xl mx-auto px-6 py-20 md:py-28 border-t border-hairline">
        ${i18n(d, "projects.label", "span", 'class="section-label"')}
        <div class="flex items-end justify-between flex-wrap gap-4 mb-10">
          ${i18n(d, "projects.heading", "h2", 'class="font-display text-2xl md:text-3xl font-medium reveal"')}
          <a href="${r}projects.html" class="text-sm font-medium text-blueprint" data-i18n="projects.viewAll">${e(t(d, "projects.viewAll"))}</a>
        </div>
        <div id="featured-projects" class="grid md:grid-cols-2 gap-6">${renderFeaturedProjects(d, r)}</div>
      </section>

      <!-- EXPERIENCE -->
      <section id="experience" class="max-w-5xl mx-auto px-6 py-20 md:py-28 border-t border-hairline">
        ${i18n(d, "experience.label", "span", 'class="section-label"')}
        ${i18n(d, "experience.heading", "h2", 'class="font-display text-2xl md:text-3xl font-medium mb-10 reveal"')}
        <div id="experience-timeline">${renderExperienceTimeline(d)}</div>
      </section>

      <!-- SKILLS -->
      <section id="skills" class="max-w-5xl mx-auto px-6 py-20 md:py-28 border-t border-hairline">
        ${i18n(d, "skills.label", "span", 'class="section-label"')}
        ${i18n(d, "skills.heading", "h2", 'class="font-display text-2xl md:text-3xl font-medium mb-6 reveal"')}
        <div id="skills-groups">${renderSkills(d)}</div>
      </section>

      <!-- CONTACT -->
      <section id="contact" class="max-w-5xl mx-auto px-6 py-20 md:py-28 border-t border-hairline">
        ${i18n(d, "contact.label", "span", 'class="section-label"')}
        ${i18n(d, "contact.heading", "h2", 'class="font-display text-2xl md:text-3xl font-medium mb-4 reveal"')}
        ${i18n(d, "contact.body", "p", 'class="text-inkmuted mb-8 max-w-lg reveal"')}
        <div class="flex flex-wrap gap-4 reveal">
          <a class="btn btn-primary" ${contactHrefAttrs("email", p.email, "#contact-email")} data-i18n="contact.emailCta">${e(t(d, "contact.emailCta"))}</a>
          <a class="btn btn-outline" href="${e(p.githubUrl)}" target="_blank" rel="noopener">GitHub</a>
          <a class="btn btn-outline" href="${e(p.linkedinUrl)}" target="_blank" rel="noopener">LinkedIn</a>
          <a class="btn btn-outline" href="${e(p.upworkUrl)}" target="_blank" rel="noopener">Upwork</a>
        </div>
        <noscript><p id="contact-email" class="text-inkmuted mt-6">E-Mail: ${e(obfuscate("email", p.email))}</p></noscript>
      </section>
    </main>`,
  };
}

export function projectsPage(d, ctx) {
  return {
    titleKey: "meta.projects.title",
    title: t(d, "meta.projects.title"),
    description: t(d, "meta.projects.description"),
    body: `
    <main id="main" tabindex="-1">
      <section class="relative overflow-hidden">
        <div class="grid-blueprint absolute inset-0 h-full pointer-events-none" aria-hidden="true"></div>
        <div class="relative max-w-5xl mx-auto px-6 pt-20 pb-14 md:pt-28 md:pb-16">
          ${i18n(d, "projects.label", "span", 'class="section-label"')}
          ${i18n(d, "projects.headingAll", "h1", 'class="font-display text-3xl md:text-5xl font-medium mb-4"')}
          ${i18n(d, "projects.subheadingAll", "p", 'class="text-inkmuted max-w-xl"')}
        </div>
      </section>

      <section class="max-w-5xl mx-auto px-6 pb-24 md:pb-32">
        <div id="projects-list">${renderProjectsList(d, ctx.root)}</div>
      </section>
    </main>`,
  };
}

/* Generic client-rendered detail page (project.html?id=…), kept for
   existing links. The static pages under projects/ are canonical. */
export function projectDynamicPage(d, ctx) {
  return {
    title: t(d, "meta.project.title"),
    description: t(d, "meta.projects.description"),
    body: `
    <main class="max-w-3xl mx-auto px-6 py-16 md:py-24" id="main" tabindex="-1">
      <div id="project-detail">
        <noscript>
          <h1 class="detail-title">${e(t(d, "meta.project.title"))}</h1>
          <p class="text-inkmuted">${e(t(d, "projects.noscript"))}</p>
          <p class="mt-6"><a href="${ctx.root}projects.html" class="link-arrow">${e(t(d, "projects.backToProjects"))}</a></p>
        </noscript>
      </div>
    </main>`,
  };
}

export function projectStaticPage(d, ctx, project) {
  return {
    projectStatic: true,
    title: `${project.title} — ${d.profile.name}`,
    description: project.summary,
    body: `
    <main class="max-w-3xl mx-auto px-6 py-16 md:py-24" id="main" tabindex="-1">
      <article id="project-detail" data-project-id="${e(project.id)}">${renderProjectDetail(d, project.id, ctx.root)}</article>
    </main>`,
  };
}

export function cvPage(d, ctx) {
  const r = ctx.root;
  const p = d.profile;
  const photo = (priority) =>
    profilePicture(ctx.images.profileSmall, r, {
      cls: "photo-frame-img",
      sizes: "84px",
      priority,
      fallback: "photo-frame--fallback",
    });
  return {
    titleKey: "meta.cv.title",
    title: t(d, "meta.cv.title"),
    description: t(d, "meta.cv.description"),
    body: `
    <main class="max-w-3xl mx-auto px-6 py-16 md:py-20" id="main" tabindex="-1">
      <div class="flex flex-wrap items-start justify-between gap-4 mb-2 no-print">
        <div class="flex items-center gap-5">
          <div class="photo-frame photo-frame-sm">
            <div class="photo-frame-ring" aria-hidden="true"></div>
            ${photo(true)}
            <div class="photo-frame-fallback" aria-hidden="true">IF</div>
          </div>
          <div>
            <h1 class="font-display text-3xl font-medium">Iqbal Fauzan</h1>
            <p class="text-inkmuted text-sm mt-1">
              ${e(p.location)} · ${contactText("phone", p.phone)} · ${contactText("email", p.email)}
            </p>
          </div>
        </div>
        <div class="flex flex-wrap gap-3">
          ${ctx.cvDownload ? `<a
            ${cvLinkAttrs(ctx, r, d.lang)}
            class="btn btn-primary"
            data-i18n="cv.download"
          >${e(t(d, "cv.download"))}</a>` : ""}
          <button type="button" data-action="print" class="btn ${ctx.cvDownload ? "btn-outline" : "btn-primary"}" data-i18n="cv.print">${e(t(d, "cv.print"))}</button>
        </div>
      </div>
      ${i18n(d, "cv.hint", "p", 'class="text-xs text-inkmuted mb-10 no-print"')}

      <div class="hidden print:flex items-center gap-5 mb-8">
        <div class="photo-frame photo-frame-sm">
          ${photo(false)}
          <div class="photo-frame-fallback" aria-hidden="true">IF</div>
        </div>
        <div>
          <p class="font-display text-2xl font-medium">Iqbal Fauzan</p>
          <p class="text-xs mt-1">
            ${e(p.location)} · ${contactText("phone", p.phone)} · ${contactText("email", p.email)} ·
            ${e(p.linkedin)}
          </p>
        </div>
      </div>

      <div id="cv-content">${renderCV(d)}</div>
    </main>`,
  };
}

export function notFoundPage(d, ctx) {
  const r = ctx.root;
  return {
    titleKey: "meta.notFound.title",
    title: t(d, "meta.notFound.title"),
    description: t(d, "meta.notFound.description"),
    noindex: true,
    body: `
    <main id="main" tabindex="-1">
      <section class="relative overflow-hidden">
        <div class="grid-blueprint absolute inset-0 h-full pointer-events-none" aria-hidden="true"></div>
        <div class="relative max-w-5xl mx-auto px-6 pt-20 pb-24 md:pt-28 md:pb-32">
          <span class="section-label">ERR.404</span>
          ${i18n(d, "notFound.heading", "h1", 'class="font-display text-3xl md:text-5xl font-medium mb-4"')}
          ${i18n(d, "notFound.body", "p", 'class="text-inkmuted max-w-xl mb-8"')}
          <div class="flex flex-wrap gap-4">
            <a class="btn btn-primary" href="${r}index.html" data-i18n="notFound.home">${e(t(d, "notFound.home"))}</a>
            <a class="btn btn-outline" href="${r}projects.html" data-i18n="notFound.projects">${e(t(d, "notFound.projects"))}</a>
          </div>
        </div>
      </section>
    </main>`,
  };
}
