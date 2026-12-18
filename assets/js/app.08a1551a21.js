(()=>{var y={de:"data.de.69a482866d.js",en:"data.en.99fb01cd7d.js",id:"data.id.c3f95fec0a.js"};var x=["de","en","id"];function U(e){return String(e!=null?e:"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}var s=U;function m(e,t){let n=i(e,"experience.present");return String(t!=null?t:"").replace(/\bPresent\b/,n||"Present")}function i(e,t){return t.split(".").reduce((n,a)=>n&&n[a]!==void 0?n[a]:null,e.ui)}function k(e,t){return`${e}projects/${encodeURIComponent(t.id)}.html`}function w(e){return e.profile.primaryStack.map(t=>`<span class="tag">${s(t)}</span>`).join("")}function z(e){if(!(e!=null&&e.length))return"";let t=n=>s(n).replace(/[^\s(),]*-[^\s(),]*/g,'<span class="whitespace-nowrap">$&</span>');return`
      <dl class="skill-hardware">
        ${e.map(n=>`<div><dt>${s(n.type)}</dt><dd>${n.brands.map(t).join(", ")}</dd></div>`).join("")}
      </dl>`}function L(e){return e.skills.map(t=>`
    <div class="skill-group reveal">
      <h3 class="skill-group-label">${s(t.label)}</h3>
      ${t.context?`<p class="text-sm text-inkmuted mb-3">${s(t.context)}</p>`:""}
      <div class="skill-tags">
        ${t.items.map(n=>`<span class="tag">${s(n)}</span>`).join("")}
      </div>${z(t.hardware)}
    </div>`).join("")}function S(e){return e.experience.map(t=>`
    <div class="timeline-item reveal">
      <div class="timeline-node ${t.current?"is-current":""}"></div>
      <div class="timeline-content">
        <div class="timeline-meta">
          <span class="mono-tag">${s(m(e,t.period))}</span>
          ${t.current?`<span class="badge-current">${s(i(e,"experience.current"))}</span>`:""}
        </div>
        <h3 class="timeline-role">${s(t.role)}</h3>
        <p class="timeline-company">${s(t.company)} \u2014 ${s(t.location)}</p>
        <ul class="timeline-bullets">
          ${t.bullets.map(n=>`<li>${s(n)}</li>`).join("")}
        </ul>
        <div class="skill-tags">
          ${t.stack.map(n=>`<span class="tag tag-sm">${s(n)}</span>`).join("")}
        </div>
      </div>
    </div>`).join("")}function $(e,t,n,a=3,r=!1){return`
    <a href="${s(k(n,t))}" class="card-project reveal">
      <span class="card-tag">${s(t.code)}</span>
      <span class="mono-tag card-period">${s(m(e,t.period))}</span>
      <h${a} class="card-title">${s(t.title)}</h${a}>
      <p class="card-summary">${s(t.summary)}</p>
      ${r?"":`<div class="skill-tags">
        ${t.tech.slice(0,4).map(c=>`<span class="tag tag-sm">${s(c)}</span>`).join("")}
      </div>`}
      <span class="card-link">${s(i(e,"projects.viewDetail"))}</span>
    </a>`}function P(e,t){return e.projects.filter(n=>n.featured).map(n=>$(e,n,t)).join("")}function I(e,t){let n=e.projects.filter(o=>o.featured),a=e.projects.filter(o=>!o.featured),r=a.filter(o=>o.group==="intralogistics"),c=a.filter(o=>o.group!=="intralogistics"),u=o=>`<div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">${o.map(O=>$(e,O,t,3,!0)).join("")}</div>`;return!n.length||!a.length?`<div class="grid md:grid-cols-2 gap-6">${e.projects.map(o=>$(e,o,t,2)).join("")}</div>`:`
    <h2 class="font-display text-xl md:text-2xl font-medium mb-6">${s(i(e,"projects.heading"))}</h2>
    <div class="grid md:grid-cols-2 gap-6 mb-16">${n.map(o=>$(e,o,t,3)).join("")}</div>
${r.length?`    <h2 class="font-display text-xl md:text-2xl font-medium mb-6">${s(i(e,"projects.intralogisticsHeading"))}</h2>
    <div class="mb-16">${u(r)}</div>`:""}
    <h2 class="font-display text-xl md:text-2xl font-medium mb-6">${s(i(e,"projects.otherHeading"))}</h2>
    ${u(c)}`}function K(e,t){let n=e.image;if(!n)return"";let a=n.variants.map(c=>`${t}${c.src} ${c.width}w`).join(", "),r=n.variants[n.variants.length-1];return`
    <figure class="detail-image-frame reveal">
      <picture>
        <img
          src="${s(t+r.src)}"
          srcset="${s(a)}"
          sizes="(min-width: 816px) 766px, calc(100vw - 50px)"
          width="${n.width}"
          height="${n.height}"
          alt="${s(e.title)}"
          class="detail-image"
          decoding="async"
          fetchpriority="high"
          data-fallback="detail-image-frame--empty"
        />
      </picture>
      <span class="detail-image-tag mono-tag">${s(e.code)}</span>
    </figure>`}function _(e,t){return`
    <span class="card-tag">404</span>
    <h1 class="detail-title">${s(i(e,"projects.notFoundTitle"))}</h1>
    <p class="text-inkmuted">${s(i(e,"projects.notFound"))}</p>
    <p class="mt-6"><a href="${s(t)}projects.html" class="link-arrow">${s(i(e,"projects.backToProjects"))}</a></p>`}function l(e,t){return t?`
    <div class="detail-section reveal">
      <h2 class="section-sublabel">${s(e)}</h2>
      ${t}
    </div>`:""}var d=e=>e?`<p>${s(e)}</p>`:"",A=(e,t="ul")=>Array.isArray(e)&&e.length?`<${t} class="timeline-bullets">${e.map(n=>`<li>${s(n)}</li>`).join("")}</${t}>`:"";function V(e,t){return[l(i(e,"projects.cs.context"),d(t.context)),l(i(e,"projects.cs.architecture"),d(t.architecture)),l(i(e,"projects.cs.flow"),A(t.flow,"ol")),l(i(e,"projects.cs.decisions"),A(t.decisions)),l(i(e,"projects.cs.outcome"),d(t.outcome))].join("")}function W(e,t){return[l(i(e,"projects.brief.problem"),d(t.problem)),l(i(e,"projects.brief.solution"),d(t.solution)),l(i(e,"projects.brief.outcome"),d(t.outcome))].join("")}function Y(e,t){return l(i(e,"projects.responsibilities"),A(t.responsibilities))}function T(e,t,n){let a=e.projects.findIndex(u=>u.id===t),r=e.projects[a];if(!r)return null;let c=e.projects[(a+1)%e.projects.length];return`
    <span class="card-tag">${s(r.code)}</span>
    <h1 class="detail-title reveal">${s(r.title)}</h1>
    ${K(r,n)}

    <div class="detail-meta reveal">
      <div><span class="meta-label">${s(i(e,"projects.company"))}</span><span>${s(r.company)}</span></div>
      <div><span class="meta-label">${s(i(e,"projects.role"))}</span><span>${s(r.role)}</span></div>
      <div><span class="meta-label">${s(i(e,"projects.period"))}</span><span class="mono-tag">${s(m(e,r.period))}</span></div>
    </div>

    ${r.brief&&!r.caseStudy?"":l(i(e,"projects.description"),d(r.description))}

    ${r.caseStudy?V(e,r.caseStudy):r.brief?W(e,r.brief):Y(e,r)}

    <div class="detail-section reveal">
      <h2 class="section-sublabel">${s(i(e,r.caseStudy?"projects.cs.techStack":"projects.technologies"))}</h2>
      <div class="skill-tags">
        ${r.tech.map(u=>`<span class="tag">${s(u)}</span>`).join("")}
      </div>
    </div>

    <nav class="detail-nav reveal" aria-label="${s(i(e,"projects.pagination"))}">
      <a href="${s(n)}projects.html" class="link-arrow">${s(i(e,"projects.backToProjects"))}</a>
      <a href="${s(k(n,c))}" class="link-arrow">${s(i(e,"projects.nextProject"))}</a>
    </nav>
  `}function F(e){return`
    <section class="cv-block">
      <h2 class="section-sublabel">${s(i(e,"about.heading"))}</h2>
      <p>${s(e.profile.about)}</p>
      ${e.profile.status?`<p class="cv-entry-note"><strong>${s(i(e,"about.statusLabel"))}:</strong> ${s(e.profile.status)}</p>`:""}
    </section>

    <section class="cv-block">
      <h2 class="section-sublabel">${s(i(e,"experience.heading"))}</h2>
      ${e.experience.map(t=>`
        <div class="cv-entry">
          <div class="cv-entry-head">
            <strong>${s(t.role)}</strong>
            <span class="mono-tag">${s(m(e,t.period))}</span>
          </div>
          <p class="cv-entry-sub">${s(t.company)} \u2014 ${s(t.location)}</p>
          <ul>${t.bullets.map(n=>`<li>${s(n)}</li>`).join("")}</ul>
        </div>`).join("")}
    </section>

    <section class="cv-block">
      <h2 class="section-sublabel">${s(i(e,"education.heading"))}</h2>
      <div class="cv-entry">
        <div class="cv-entry-head">
          <strong>${s(e.education.degree)}</strong>
          <span class="mono-tag">${s(m(e,e.education.period))}</span>
        </div>
        <p class="cv-entry-sub">${s(e.education.school)} \u2014 ${s(e.education.location)}</p>
        <ul>${e.education.bullets.map(t=>`<li>${s(t)}</li>`).join("")}</ul>
      </div>
    </section>

    <section class="cv-block">
      <h2 class="section-sublabel">${s(i(e,"certifications.heading"))}</h2>
      <ul class="cv-list">
        ${e.certifications.map(t=>`<li><span class="mono-tag">${s(t.year)}</span> ${s(t.title)}${t.org?` \u2014 ${s(t.org)}`:""}</li>`).join("")}
      </ul>
    </section>

    <section class="cv-block">
      <h2 class="section-sublabel">${s(i(e,"skills.heading"))}</h2>
      ${e.skills.map(t=>{var n;return`<p><strong>${s(t.label)}:</strong> ${s(t.items.join(", "))}</p>${((n=t.hardware)!=null?n:[]).map(a=>`<p class="cv-skill-hardware"><em>${s(a.type)}:</em> ${s(a.brands.join(", "))}</p>`).join("")}`}).join("")}
    </section>

    <section class="cv-block">
      <h2 class="section-sublabel">${s(i(e,"languages.heading"))}</h2>
      <ul class="cv-list">
        ${e.languages.map(t=>`<li>${s(t.name)} \u2014 ${s(t.level)}</li>`).join("")}
      </ul>
    </section>
  `}var Z=y,j=x,b="de",C="lang",p=document.documentElement,g=p.dataset.root||"",B=p.dataset.prerenderedLang||b;function J(){try{let e=localStorage.getItem(C);return j.includes(e)?e:null}catch{return null}}function Q(e){try{localStorage.setItem(C,e)}catch{}}function X(){let e=J();if(e)return e;let n=(navigator.languages&&navigator.languages[0]||navigator.language||"").toLowerCase().split("-")[0];return n==="in"&&(n="id"),j.includes(n)?n:n&&j.includes("en")?"en":b}var h={};function ee(e){return window.PF_DATA=window.PF_DATA||{},window.PF_DATA[e]?Promise.resolve(window.PF_DATA[e]):(h[e]||(h[e]=new Promise((t,n)=>{let a=document.createElement("script");a.src=`${g}assets/js/${Z[e]}`,a.async=!0,a.onload=()=>window.PF_DATA[e]?t(window.PF_DATA[e]):n(new Error(`no data for ${e}`)),a.onerror=()=>n(new Error(`failed to load data for ${e}`)),document.head.appendChild(a)})),h[e])}var E=B;function te(e){document.querySelectorAll("[data-i18n]").forEach(t=>{let n=i(e,t.getAttribute("data-i18n"));n!==null&&(t.textContent=n)}),document.querySelectorAll("[data-i18n-attr]").forEach(t=>{t.getAttribute("data-i18n-attr").split(";").forEach(n=>{let[a,r]=n.split(":"),c=i(e,r);a&&c!==null&&t.setAttribute(a,c)})}),document.querySelectorAll("[data-lang-href]").forEach(t=>{let n=t.getAttribute("data-lang-href");t.setAttribute("href",n.replace("{lang}",e.lang).replace("{LANG}",e.lang.toUpperCase()))})}function f(e,t){let n=document.getElementById(e);n&&t!==null&&(n.innerHTML=t)}function ne(){let e=document.getElementById("project-detail");return e?e.dataset.projectId||new URLSearchParams(window.location.search).get("id"):null}function se(e){document.querySelectorAll(".js-about-text").forEach(n=>n.textContent=e.profile.about),document.querySelectorAll(".js-primary-stack").forEach(n=>n.innerHTML=w(e)),f("skills-groups",document.getElementById("skills-groups")&&L(e)),f("experience-timeline",document.getElementById("experience-timeline")&&S(e)),f("featured-projects",document.getElementById("featured-projects")&&P(e,g)),f("projects-list",document.getElementById("projects-list")&&I(e,g)),f("cv-content",document.getElementById("cv-content")&&F(e));let t=document.getElementById("project-detail");if(t){let n=ne(),a=T(e,n,g);if(a===null)t.innerHTML=_(e,g),document.title=`${i(e,"projects.notFoundTitle")} \u2014 ${e.profile.name}`,ae();else{t.innerHTML=a;let r=e.projects.find(c=>c.id===n);document.title=`${r.title} \u2014 ${e.profile.name}`}}else{let n=p.dataset.titleKey,a=n&&i(e,n);a&&(document.title=a)}H(),R()}function ae(){if(document.querySelector('meta[name="robots"]'))return;let e=document.createElement("meta");e.name="robots",e.content="noindex",document.head.appendChild(e)}function q(){document.querySelectorAll(".lang-btn").forEach(e=>{let t=e.dataset.lang===E;e.classList.toggle("is-active",t),e.setAttribute("aria-pressed",String(t))})}async function N(e,{persist:t=!0,force:n=!1}={}){if(j.includes(e)||(e=b),t&&Q(e),!(e===E&&!n)){try{let a=await ee(e);E=e,p.lang=e,te(a),se(a)}catch(a){console.warn(a)}q()}}function ie(){document.querySelectorAll(".lang-btn").forEach(e=>{e.addEventListener("click",()=>N(e.dataset.lang))}),q()}function H(){document.querySelectorAll("img[data-fallback]").forEach(e=>{let t=e.closest(".photo-frame, .detail-image-frame");if(!t)return;let n=()=>t.classList.add(e.dataset.fallback);e.complete&&e.naturalWidth===0&&e.currentSrc?n():e.addEventListener("error",n,{once:!0})})}var v=null;function R(){let e=document.querySelectorAll(".reveal:not(.is-visible)");if(!("IntersectionObserver"in window)||window.matchMedia("(prefers-reduced-motion: reduce)").matches){e.forEach(t=>t.classList.add("is-visible"));return}v||(v=new IntersectionObserver(t=>{t.forEach(n=>{n.isIntersecting&&(n.target.classList.add("is-visible"),v.unobserve(n.target))})},{threshold:.12,rootMargin:"0px 0px -40px 0px"})),e.forEach(t=>v.observe(t))}function re(){let e=document.getElementById("nav-toggle"),t=document.getElementById("nav-menu");if(!e||!t)return;let n=a=>{t.classList.toggle("is-open",a),e.setAttribute("aria-expanded",String(a))};e.addEventListener("click",()=>n(!t.classList.contains("is-open"))),t.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>n(!1))),document.addEventListener("keydown",a=>{a.key==="Escape"&&t.classList.contains("is-open")&&(n(!1),e.focus())})}function ce(e){try{let t=atob(e),n=Uint8Array.from(t,a=>a.charCodeAt(0));return[...new TextDecoder().decode(n)].reverse().join("")}catch{return""}}function oe(){document.querySelectorAll("[data-contact]").forEach(e=>{let t=ce(e.dataset.contact);if(!t)return;let n=e.dataset.kind==="email"?`mailto:${t}`:`tel:${t.replace(/[^+\d]/g,"")}`;if(e.dataset.hrefOnly){e.setAttribute("href",n);return}e.textContent=t,e.dataset.link&&e.setAttribute("href",n)})}function le(){document.querySelectorAll("[data-action='print']").forEach(e=>e.addEventListener("click",()=>window.print()))}function D(){document.querySelectorAll(".reveal").forEach(n=>{n.getBoundingClientRect().top<window.innerHeight&&n.classList.add("is-visible")}),p.classList.add("js"),ie(),re(),le(),oe(),H(),R();let e=X(),t=!!document.getElementById("project-detail")&&!p.dataset.projectStatic;(e!==B||t)&&N(e,{persist:!1,force:!0})}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",D):D();})();
