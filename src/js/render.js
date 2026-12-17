/* =========================================================
   Shared render functions.
   Used twice: by scripts/build.mjs (Node) to pre-render every
   page in the default language, and by the browser bundle
   (src/js/main.js) to re-render on a language switch.
   Every function takes `d`, the content resolved for ONE language
   (see resolveLang in scripts/lib/data.mjs), and returns HTML.
   ========================================================= */

/* Escapes text for safe use in HTML text and attribute values. */
export function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
const e = escapeHtml;

/* Localises the open end of a period ("01/2025 — Present") with the
   UI key experience.present. Content keeps the English word as its
   neutral marker; only that word is translated, the rest stays as is. */
export function formatPeriod(d, period) {
  const present = t(d, "experience.present");
  return String(period ?? "").replace(/\bPresent\b/, present || "Present");
}

/* YouTube video id from a watch/short/embed URL, or null. Anything else,
   including the placeholder YOUTUBE_URL_PLACEHOLDER, gives null, so the
   video block is simply not rendered. */
export function youtubeId(url) {
  const m = /^https:\/\/(?:www\.|m\.)?(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/)|youtube-nocookie\.com\/embed\/|youtu\.be\/)([A-Za-z0-9_-]{11})(?:[?&#].*)?$/.exec(
    String(url ?? "").trim(),
  );
  return m ? m[1] : null;
}

/* Looks up a dotted UI key ("projects.viewAll") in the UI dictionary. */
export function t(d, path) {
  return path
    .split(".")
    .reduce(
      (acc, key) => (acc && acc[key] !== undefined ? acc[key] : null),
      d.ui,
    );
}

export function projectUrl(root, p) {
  return `${root}projects/${encodeURIComponent(p.id)}.html`;
}

export function renderPrimaryStack(d) {
  return d.profile.primaryStack
    .map((s) => `<span class="tag">${e(s)}</span>`)
    .join("");
}

export function renderSkills(d) {
  return d.skills
    .map(
      (group) => `
    <div class="skill-group reveal">
      <h3 class="skill-group-label">${e(group.label)}</h3>
      ${group.context ? `<p class="text-sm text-inkmuted mb-3">${e(group.context)}</p>` : ""}
      <div class="skill-tags">
        ${group.items.map((item) => `<span class="tag">${e(item)}</span>`).join("")}
      </div>
    </div>`,
    )
    .join("");
}

/* One line of the hardware list: [[brand, models], …]. The CV uses plain
   text lines instead of the table, so PDF text extraction (ATS) keeps the order. */
function hardwareLine(line, rich = true) {
  // keep model names such as S7-1200 on one line on narrow screens
  const keep = (s) => e(s).replace(/[^\s]*-[^\s]*/g, '<span class="whitespace-nowrap">$&</span>');
  return line
    .map(([brand, models]) =>
      rich
        ? `<strong>${e(brand)}</strong>${models ? `: ${keep(models)}` : ""}`
        : e([brand, models].filter(Boolean).join(" ")),
    )
    .join(rich ? " · " : "; ");
}

export function renderHardwareTable(d) {
  return `
    <table class="hardware-table">
      <thead>
        <tr>
          <th scope="col">${e(t(d, "skills.hardwareDomain"))}</th>
          <th scope="col">${e(t(d, "skills.hardwareBrands"))}</th>
        </tr>
      </thead>
      <tbody>
        ${d.hardware
          .map(
            (row) => `
        <tr>
          <th scope="row">${e(row.domain)}</th>
          <td><ul>${row.lines.map((l) => `<li>${hardwareLine(l)}</li>`).join("")}</ul></td>
        </tr>`,
          )
          .join("")}
      </tbody>
    </table>`;
}

export function renderExperienceTimeline(d) {
  return d.experience
    .map(
      (job) => `
    <div class="timeline-item reveal">
      <div class="timeline-node ${job.current ? "is-current" : ""}"></div>
      <div class="timeline-content">
        <div class="timeline-meta">
          <span class="mono-tag">${e(formatPeriod(d, job.period))}</span>
          ${job.current ? `<span class="badge-current">${e(t(d, "experience.current"))}</span>` : ""}
        </div>
        <h3 class="timeline-role">${e(job.role)}</h3>
        <p class="timeline-company">${e(job.company)} — ${e(job.location)}</p>
        <ul class="timeline-bullets">
          ${job.bullets.map((b) => `<li>${e(b)}</li>`).join("")}
        </ul>
        <div class="skill-tags">
          ${job.stack.map((s) => `<span class="tag tag-sm">${e(s)}</span>`).join("")}
        </div>
      </div>
    </div>`,
    )
    .join("");
}

/* level: heading level of the card title (2 on /projects, where the
   cards sit directly under the page h1; 3 under a section h2). */
export function renderProjectCard(d, p, root, level = 3, compact = false) {
  return `
    <a href="${e(projectUrl(root, p))}" class="card-project reveal">
      <span class="card-tag">${e(p.code)}</span>
      <span class="mono-tag card-period">${e(formatPeriod(d, p.period))}</span>
      <h${level} class="card-title">${e(p.title)}</h${level}>
      <p class="card-summary">${e(p.summary)}</p>
      ${compact ? "" : `<div class="skill-tags">
        ${p.tech
          .slice(0, 4)
          .map((s) => `<span class="tag tag-sm">${e(s)}</span>`)
          .join("")}
      </div>`}
      <span class="card-link">${e(t(d, "projects.viewDetail"))}</span>
    </a>`;
}

export function renderFeaturedProjects(d, root) {
  return d.projects
    .filter((p) => p.featured)
    .map((p) => renderProjectCard(d, p, root))
    .join("");
}

/* /projects: case studies (featured) first, then the other projects as
   smaller cards without tech tags. Without featured projects (or
   without others) it falls back to one flat grid. */
export function renderProjectsList(d, root) {
  const featured = d.projects.filter((p) => p.featured);
  const others = d.projects.filter((p) => !p.featured);
  if (!featured.length || !others.length) {
    return `<div class="grid md:grid-cols-2 gap-6">${d.projects.map((p) => renderProjectCard(d, p, root, 2)).join("")}</div>`;
  }
  return `
    <h2 class="font-display text-xl md:text-2xl font-medium mb-6">${e(t(d, "projects.heading"))}</h2>
    <div class="grid md:grid-cols-2 gap-6 mb-16">${featured.map((p) => renderProjectCard(d, p, root, 3)).join("")}</div>
    <h2 class="font-display text-xl md:text-2xl font-medium mb-6">${e(t(d, "projects.otherHeading"))}</h2>
    <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">${others.map((p) => renderProjectCard(d, p, root, 3, true)).join("")}</div>`;
}

/* Responsive <picture> for a project image (variants listed by the build
   in p.image). Returns "" when the project has no image yet. */
function projectFigure(p, root) {
  const img = p.image;
  if (!img) return "";
  const srcset = img.variants
    .map((v) => `${root}${v.src} ${v.width}w`)
    .join(", ");
  const largest = img.variants[img.variants.length - 1];
  return `
    <figure class="detail-image-frame reveal">
      <picture>
        <img
          src="${e(root + largest.src)}"
          srcset="${e(srcset)}"
          sizes="(min-width: 816px) 766px, calc(100vw - 50px)"
          width="${img.width}"
          height="${img.height}"
          alt="${e(p.title)}"
          class="detail-image"
          decoding="async"
          fetchpriority="high"
          data-fallback="detail-image-frame--empty"
        />
      </picture>
      <span class="detail-image-tag mono-tag">${e(p.code)}</span>
    </figure>`;
}

export function renderProjectNotFound(d, root) {
  return `
    <span class="card-tag">404</span>
    <h1 class="detail-title">${e(t(d, "projects.notFoundTitle"))}</h1>
    <p class="text-inkmuted">${e(t(d, "projects.notFound"))}</p>
    <p class="mt-6"><a href="${e(root)}projects.html" class="link-arrow">${e(t(d, "projects.backToProjects"))}</a></p>`;
}

/* One titled block of a project page; "" when there is no content. */
function detailSection(title, inner) {
  if (!inner) return "";
  return `
    <div class="detail-section reveal">
      <h2 class="section-sublabel">${e(title)}</h2>
      ${inner}
    </div>`;
}
const para = (v) => (v ? `<p>${e(v)}</p>` : "");
const list = (items, tag = "ul") =>
  Array.isArray(items) && items.length
    ? `<${tag} class="timeline-bullets">${items.map((b) => `<li>${e(b)}</li>`).join("")}</${tag}>`
    : "";

/* Featured projects: context, architecture (+ data flow), decisions,
   outcome. Every part is optional, so a partial entry still renders. */
function renderCaseStudy(d, cs) {
  return [
    detailSection(t(d, "projects.cs.context"), para(cs.context)),
    detailSection(t(d, "projects.cs.architecture"), para(cs.architecture)),
    detailSection(t(d, "projects.cs.flow"), list(cs.flow, "ol")),
    detailSection(t(d, "projects.cs.decisions"), list(cs.decisions)),
    detailSection(t(d, "projects.cs.outcome"), para(cs.outcome)),
  ].join("");
}

/* Supporting projects: problem, solution, outcome (role is in the meta row). */
function renderBrief(d, b) {
  return [
    detailSection(t(d, "projects.brief.problem"), para(b.problem)),
    detailSection(t(d, "projects.brief.solution"), para(b.solution)),
    detailSection(t(d, "projects.brief.outcome"), para(b.outcome)),
  ].join("");
}

/* Entries without caseStudy or brief: the task list (original format). */
function renderTaskList(d, project) {
  return detailSection(t(d, "projects.responsibilities"), list(project.responsibilities));
}

export function renderProjectDetail(d, id, root) {
  const index = d.projects.findIndex((p) => p.id === id);
  const project = d.projects[index];
  if (!project) return null;
  const next = d.projects[(index + 1) % d.projects.length];

  return `
    <span class="card-tag">${e(project.code)}</span>
    <h1 class="detail-title reveal">${e(project.title)}</h1>
    ${projectFigure(project, root)}

    <div class="detail-meta reveal">
      <div><span class="meta-label">${e(t(d, "projects.company"))}</span><span>${e(project.company)}</span></div>
      <div><span class="meta-label">${e(t(d, "projects.role"))}</span><span>${e(project.role)}</span></div>
      <div><span class="meta-label">${e(t(d, "projects.period"))}</span><span class="mono-tag">${e(formatPeriod(d, project.period))}</span></div>
    </div>

    ${project.brief && !project.caseStudy ? "" : detailSection(t(d, "projects.description"), para(project.description))}

    ${project.caseStudy ? renderCaseStudy(d, project.caseStudy) : project.brief ? renderBrief(d, project.brief) : renderTaskList(d, project)}

    <div class="detail-section reveal">
      <h2 class="section-sublabel">${e(t(d, project.caseStudy ? "projects.cs.techStack" : "projects.technologies"))}</h2>
      <div class="skill-tags">
        ${project.tech.map((s) => `<span class="tag">${e(s)}</span>`).join("")}
      </div>
    </div>

    <nav class="detail-nav reveal" aria-label="${e(t(d, "projects.pagination"))}">
      <a href="${e(root)}projects.html" class="link-arrow">${e(t(d, "projects.backToProjects"))}</a>
      <a href="${e(projectUrl(root, next))}" class="link-arrow">${e(t(d, "projects.nextProject"))}</a>
    </nav>
  `;
}

export function renderCV(d) {
  return `
    <section class="cv-block">
      <h2 class="section-sublabel">${e(t(d, "about.heading"))}</h2>
      <p>${e(d.profile.about)}</p>
      ${d.profile.status ? `<p class="cv-entry-note"><strong>${e(t(d, "about.statusLabel"))}:</strong> ${e(d.profile.status)}</p>` : ""}
    </section>

    <section class="cv-block">
      <h2 class="section-sublabel">${e(t(d, "experience.heading"))}</h2>
      ${d.experience
        .map(
          (job) => `
        <div class="cv-entry">
          <div class="cv-entry-head">
            <strong>${e(job.role)}</strong>
            <span class="mono-tag">${e(formatPeriod(d, job.period))}</span>
          </div>
          <p class="cv-entry-sub">${e(job.company)} — ${e(job.location)}</p>
          <ul>${job.bullets.map((b) => `<li>${e(b)}</li>`).join("")}</ul>
        </div>`,
        )
        .join("")}
    </section>

    <section class="cv-block">
      <h2 class="section-sublabel">${e(t(d, "education.heading"))}</h2>
      <div class="cv-entry">
        <div class="cv-entry-head">
          <strong>${e(d.education.degree)}</strong>
          <span class="mono-tag">${e(formatPeriod(d, d.education.period))}</span>
        </div>
        <p class="cv-entry-sub">${e(d.education.school)} — ${e(d.education.location)}</p>
        <ul>${d.education.bullets.map((b) => `<li>${e(b)}</li>`).join("")}</ul>
      </div>
    </section>

    <section class="cv-block">
      <h2 class="section-sublabel">${e(t(d, "certifications.heading"))}</h2>
      <ul class="cv-list">
        ${d.certifications.map((c) => `<li><span class="mono-tag">${e(c.year)}</span> ${e(c.title)}${c.org ? ` — ${e(c.org)}` : ""}</li>`).join("")}
      </ul>
    </section>

    <section class="cv-block">
      <h2 class="section-sublabel">${e(t(d, "skills.heading"))}</h2>
      ${d.skills.map((g) => `<p><strong>${e(g.label)}:</strong> ${e(g.items.join(", "))}</p>`).join("")}
    </section>

    <section class="cv-block">
      <h2 class="section-sublabel">${e(t(d, "skills.hardwareHeading"))}</h2>
      ${d.hardware.map((row) => `<p><strong>${e(row.domain)}:</strong> ${row.lines.map((l) => hardwareLine(l, false)).join("; ")}</p>`).join("")}
    </section>

    <section class="cv-block">
      <h2 class="section-sublabel">${e(t(d, "languages.heading"))}</h2>
      <ul class="cv-list">
        ${d.languages.map((l) => `<li>${e(l.name)} — ${e(l.level)}</li>`).join("")}
      </ul>
    </section>
  `;
}
