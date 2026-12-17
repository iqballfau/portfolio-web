(()=>{var j={de:"data.de.521706b379.js",en:"data.en.0a9a7cdd32.js",id:"data.id.7cad8c200b.js"};var y=["de","en","id"];function U(e){return String(e!=null?e:"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}var s=U;function p(e,t){let n=r(e,"experience.present");return String(t!=null?t:"").replace(/\bPresent\b/,n||"Present")}function r(e,t){return t.split(".").reduce((n,a)=>n&&n[a]!==void 0?n[a]:null,e.ui)}function E(e,t){return`${e}projects/${encodeURIComponent(t.id)}.html`}function k(e){return e.profile.primaryStack.map(t=>`<span class="tag">${s(t)}</span>`).join("")}function A(e){return e.skills.map(t=>`
    <div class="skill-group reveal">
      <h3 class="skill-group-label">${s(t.label)}</h3>
      ${t.context?`<p class="text-sm text-inkmuted mb-3">${s(t.context)}</p>`:""}
      <div class="skill-tags">
        ${t.items.map(n=>`<span class="tag">${s(n)}</span>`).join("")}
      </div>
    </div>`).join("")}function L(e,t=!0){let n=a=>s(a).replace(/[^\s]*-[^\s]*/g,'<span class="whitespace-nowrap">$&</span>');return e.map(([a,i])=>t?`<strong>${s(a)}</strong>${i?`: ${n(i)}`:""}`:s([a,i].filter(Boolean).join(" "))).join(t?" \xB7 ":"; ")}function S(e){return`
    <table class="hardware-table">
      <thead>
        <tr>
          <th scope="col">${s(r(e,"skills.hardwareDomain"))}</th>
          <th scope="col">${s(r(e,"skills.hardwareBrands"))}</th>
        </tr>
      </thead>
      <tbody>
        ${e.hardware.map(t=>`
        <tr>
          <th scope="row">${s(t.domain)}</th>
          <td><ul>${t.lines.map(n=>`<li>${L(n)}</li>`).join("")}</ul></td>
        </tr>`).join("")}
      </tbody>
    </table>`}function P(e){return e.experience.map(t=>`
    <div class="timeline-item reveal">
      <div class="timeline-node ${t.current?"is-current":""}"></div>
      <div class="timeline-content">
        <div class="timeline-meta">
          <span class="mono-tag">${s(p(e,t.period))}</span>
          ${t.current?`<span class="badge-current">${s(r(e,"experience.current"))}</span>`:""}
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
    </div>`).join("")}function f(e,t,n,a=3,i=!1){return`
    <a href="${s(E(n,t))}" class="card-project reveal">
      <span class="card-tag">${s(t.code)}</span>
      <span class="mono-tag card-period">${s(p(e,t.period))}</span>
      <h${a} class="card-title">${s(t.title)}</h${a}>
      <p class="card-summary">${s(t.summary)}</p>
      ${i?"":`<div class="skill-tags">
        ${t.tech.slice(0,4).map(c=>`<span class="tag tag-sm">${s(c)}</span>`).join("")}
      </div>`}
      <span class="card-link">${s(r(e,"projects.viewDetail"))}</span>
    </a>`}function I(e,t){return e.projects.filter(n=>n.featured).map(n=>f(e,n,t)).join("")}function T(e,t){let n=e.projects.filter(i=>i.featured),a=e.projects.filter(i=>!i.featured);return!n.length||!a.length?`<div class="grid md:grid-cols-2 gap-6">${e.projects.map(i=>f(e,i,t,2)).join("")}</div>`:`
    <h2 class="font-display text-xl md:text-2xl font-medium mb-6">${s(r(e,"projects.heading"))}</h2>
    <div class="grid md:grid-cols-2 gap-6 mb-16">${n.map(i=>f(e,i,t,3)).join("")}</div>
    <h2 class="font-display text-xl md:text-2xl font-medium mb-6">${s(r(e,"projects.otherHeading"))}</h2>
    <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">${a.map(i=>f(e,i,t,3,!0)).join("")}</div>`}function z(e,t){let n=e.image;if(!n)return"";let a=n.variants.map(c=>`${t}${c.src} ${c.width}w`).join(", "),i=n.variants[n.variants.length-1];return`
    <figure class="detail-image-frame reveal">
      <picture>
        <img
          src="${s(t+i.src)}"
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
    <h1 class="detail-title">${s(r(e,"projects.notFoundTitle"))}</h1>
    <p class="text-inkmuted">${s(r(e,"projects.notFound"))}</p>
    <p class="mt-6"><a href="${s(t)}projects.html" class="link-arrow">${s(r(e,"projects.backToProjects"))}</a></p>`}function o(e,t){return t?`
    <div class="detail-section reveal">
      <h2 class="section-sublabel">${s(e)}</h2>
      ${t}
    </div>`:""}var l=e=>e?`<p>${s(e)}</p>`:"",w=(e,t="ul")=>Array.isArray(e)&&e.length?`<${t} class="timeline-bullets">${e.map(n=>`<li>${s(n)}</li>`).join("")}</${t}>`:"";function K(e,t){return[o(r(e,"projects.cs.context"),l(t.context)),o(r(e,"projects.cs.architecture"),l(t.architecture)),o(r(e,"projects.cs.flow"),w(t.flow,"ol")),o(r(e,"projects.cs.decisions"),w(t.decisions)),o(r(e,"projects.cs.outcome"),l(t.outcome))].join("")}function V(e,t){return[o(r(e,"projects.brief.problem"),l(t.problem)),o(r(e,"projects.brief.solution"),l(t.solution)),o(r(e,"projects.brief.outcome"),l(t.outcome))].join("")}function W(e,t){return o(r(e,"projects.responsibilities"),w(t.responsibilities))}function B(e,t,n){let a=e.projects.findIndex(b=>b.id===t),i=e.projects[a];if(!i)return null;let c=e.projects[(a+1)%e.projects.length];return`
    <span class="card-tag">${s(i.code)}</span>
    <h1 class="detail-title reveal">${s(i.title)}</h1>
    ${z(i,n)}

    <div class="detail-meta reveal">
      <div><span class="meta-label">${s(r(e,"projects.company"))}</span><span>${s(i.company)}</span></div>
      <div><span class="meta-label">${s(r(e,"projects.role"))}</span><span>${s(i.role)}</span></div>
      <div><span class="meta-label">${s(r(e,"projects.period"))}</span><span class="mono-tag">${s(p(e,i.period))}</span></div>
    </div>

    ${i.brief&&!i.caseStudy?"":o(r(e,"projects.description"),l(i.description))}

    ${i.caseStudy?K(e,i.caseStudy):i.brief?V(e,i.brief):W(e,i)}

    <div class="detail-section reveal">
      <h2 class="section-sublabel">${s(r(e,i.caseStudy?"projects.cs.techStack":"projects.technologies"))}</h2>
      <div class="skill-tags">
        ${i.tech.map(b=>`<span class="tag">${s(b)}</span>`).join("")}
      </div>
    </div>

    <nav class="detail-nav reveal" aria-label="${s(r(e,"projects.pagination"))}">
      <a href="${s(n)}projects.html" class="link-arrow">${s(r(e,"projects.backToProjects"))}</a>
      <a href="${s(E(n,c))}" class="link-arrow">${s(r(e,"projects.nextProject"))}</a>
    </nav>
  `}function D(e){return`
    <section class="cv-block">
      <h2 class="section-sublabel">${s(r(e,"about.heading"))}</h2>
      <p>${s(e.profile.about)}</p>
      ${e.profile.status?`<p class="cv-entry-note"><strong>${s(r(e,"about.statusLabel"))}:</strong> ${s(e.profile.status)}</p>`:""}
    </section>

    <section class="cv-block">
      <h2 class="section-sublabel">${s(r(e,"experience.heading"))}</h2>
      ${e.experience.map(t=>`
        <div class="cv-entry">
          <div class="cv-entry-head">
            <strong>${s(t.role)}</strong>
            <span class="mono-tag">${s(p(e,t.period))}</span>
          </div>
          <p class="cv-entry-sub">${s(t.company)} \u2014 ${s(t.location)}</p>
          <ul>${t.bullets.map(n=>`<li>${s(n)}</li>`).join("")}</ul>
        </div>`).join("")}
    </section>

    <section class="cv-block">
      <h2 class="section-sublabel">${s(r(e,"education.heading"))}</h2>
      <div class="cv-entry">
        <div class="cv-entry-head">
          <strong>${s(e.education.degree)}</strong>
          <span class="mono-tag">${s(p(e,e.education.period))}</span>
        </div>
        <p class="cv-entry-sub">${s(e.education.school)} \u2014 ${s(e.education.location)}</p>
        <ul>${e.education.bullets.map(t=>`<li>${s(t)}</li>`).join("")}</ul>
      </div>
    </section>

    <section class="cv-block">
      <h2 class="section-sublabel">${s(r(e,"certifications.heading"))}</h2>
      <ul class="cv-list">
        ${e.certifications.map(t=>`<li><span class="mono-tag">${s(t.year)}</span> ${s(t.title)}${t.org?` \u2014 ${s(t.org)}`:""}</li>`).join("")}
      </ul>
    </section>

    <section class="cv-block">
      <h2 class="section-sublabel">${s(r(e,"skills.heading"))}</h2>
      ${e.skills.map(t=>`<p><strong>${s(t.label)}:</strong> ${s(t.items.join(", "))}</p>`).join("")}
    </section>

    <section class="cv-block">
      <h2 class="section-sublabel">${s(r(e,"skills.hardwareHeading"))}</h2>
      ${e.hardware.map(t=>`<p><strong>${s(t.domain)}:</strong> ${t.lines.map(n=>L(n,!1)).join("; ")}</p>`).join("")}
    </section>

    <section class="cv-block">
      <h2 class="section-sublabel">${s(r(e,"languages.heading"))}</h2>
      <ul class="cv-list">
        ${e.languages.map(t=>`<li>${s(t.name)} \u2014 ${s(t.level)}</li>`).join("")}
      </ul>
    </section>
  `}var Y=j,$=y,v="de",C="lang",u=document.documentElement,m=u.dataset.root||"",q=u.dataset.prerenderedLang||v;function Z(){try{let e=localStorage.getItem(C);return $.includes(e)?e:null}catch{return null}}function J(e){try{localStorage.setItem(C,e)}catch{}}function Q(){let e=Z();if(e)return e;let n=(navigator.languages&&navigator.languages[0]||navigator.language||"").toLowerCase().split("-")[0];return n==="in"&&(n="id"),$.includes(n)?n:n&&$.includes("en")?"en":v}var g={};function X(e){return window.PF_DATA=window.PF_DATA||{},window.PF_DATA[e]?Promise.resolve(window.PF_DATA[e]):(g[e]||(g[e]=new Promise((t,n)=>{let a=document.createElement("script");a.src=`${m}assets/js/${Y[e]}`,a.async=!0,a.onload=()=>window.PF_DATA[e]?t(window.PF_DATA[e]):n(new Error(`no data for ${e}`)),a.onerror=()=>n(new Error(`failed to load data for ${e}`)),document.head.appendChild(a)})),g[e])}var x=q;function ee(e){document.querySelectorAll("[data-i18n]").forEach(t=>{let n=r(e,t.getAttribute("data-i18n"));n!==null&&(t.textContent=n)}),document.querySelectorAll("[data-i18n-attr]").forEach(t=>{t.getAttribute("data-i18n-attr").split(";").forEach(n=>{let[a,i]=n.split(":"),c=r(e,i);a&&c!==null&&t.setAttribute(a,c)})}),document.querySelectorAll("[data-lang-href]").forEach(t=>{let n=t.getAttribute("data-lang-href");t.setAttribute("href",n.replace("{lang}",e.lang).replace("{LANG}",e.lang.toUpperCase()))})}function d(e,t){let n=document.getElementById(e);n&&t!==null&&(n.innerHTML=t)}function te(){let e=document.getElementById("project-detail");return e?e.dataset.projectId||new URLSearchParams(window.location.search).get("id"):null}function ne(e){document.querySelectorAll(".js-about-text").forEach(n=>n.textContent=e.profile.about),document.querySelectorAll(".js-primary-stack").forEach(n=>n.innerHTML=k(e)),d("skills-groups",document.getElementById("skills-groups")&&A(e)),d("hardware-table",document.getElementById("hardware-table")&&S(e)),d("experience-timeline",document.getElementById("experience-timeline")&&P(e)),d("featured-projects",document.getElementById("featured-projects")&&I(e,m)),d("projects-list",document.getElementById("projects-list")&&T(e,m)),d("cv-content",document.getElementById("cv-content")&&D(e));let t=document.getElementById("project-detail");if(t){let n=te(),a=B(e,n,m);if(a===null)t.innerHTML=_(e,m),document.title=`${r(e,"projects.notFoundTitle")} \u2014 ${e.profile.name}`,se();else{t.innerHTML=a;let i=e.projects.find(c=>c.id===n);document.title=`${i.title} \u2014 ${e.profile.name}`}}else{let n=u.dataset.titleKey,a=n&&r(e,n);a&&(document.title=a)}R(),O()}function se(){if(document.querySelector('meta[name="robots"]'))return;let e=document.createElement("meta");e.name="robots",e.content="noindex",document.head.appendChild(e)}function H(){document.querySelectorAll(".lang-btn").forEach(e=>{let t=e.dataset.lang===x;e.classList.toggle("is-active",t),e.setAttribute("aria-pressed",String(t))})}async function N(e,{persist:t=!0,force:n=!1}={}){if($.includes(e)||(e=v),t&&J(e),!(e===x&&!n)){try{let a=await X(e);x=e,u.lang=e,ee(a),ne(a)}catch(a){console.warn(a)}H()}}function ae(){document.querySelectorAll(".lang-btn").forEach(e=>{e.addEventListener("click",()=>N(e.dataset.lang))}),H()}function R(){document.querySelectorAll("img[data-fallback]").forEach(e=>{let t=e.closest(".photo-frame, .detail-image-frame");if(!t)return;let n=()=>t.classList.add(e.dataset.fallback);e.complete&&e.naturalWidth===0&&e.currentSrc?n():e.addEventListener("error",n,{once:!0})})}var h=null;function O(){let e=document.querySelectorAll(".reveal:not(.is-visible)");if(!("IntersectionObserver"in window)||window.matchMedia("(prefers-reduced-motion: reduce)").matches){e.forEach(t=>t.classList.add("is-visible"));return}h||(h=new IntersectionObserver(t=>{t.forEach(n=>{n.isIntersecting&&(n.target.classList.add("is-visible"),h.unobserve(n.target))})},{threshold:.12,rootMargin:"0px 0px -40px 0px"})),e.forEach(t=>h.observe(t))}function re(){let e=document.getElementById("nav-toggle"),t=document.getElementById("nav-menu");if(!e||!t)return;let n=a=>{t.classList.toggle("is-open",a),e.setAttribute("aria-expanded",String(a))};e.addEventListener("click",()=>n(!t.classList.contains("is-open"))),t.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>n(!1))),document.addEventListener("keydown",a=>{a.key==="Escape"&&t.classList.contains("is-open")&&(n(!1),e.focus())})}function ie(e){try{let t=atob(e),n=Uint8Array.from(t,a=>a.charCodeAt(0));return[...new TextDecoder().decode(n)].reverse().join("")}catch{return""}}function ce(){document.querySelectorAll("[data-contact]").forEach(e=>{let t=ie(e.dataset.contact);if(!t)return;let n=e.dataset.kind==="email"?`mailto:${t}`:`tel:${t.replace(/[^+\d]/g,"")}`;if(e.dataset.hrefOnly){e.setAttribute("href",n);return}e.textContent=t,e.dataset.link&&e.setAttribute("href",n)})}function oe(){document.querySelectorAll("[data-action='print']").forEach(e=>e.addEventListener("click",()=>window.print()))}function F(){document.querySelectorAll(".reveal").forEach(n=>{n.getBoundingClientRect().top<window.innerHeight&&n.classList.add("is-visible")}),u.classList.add("js"),ae(),re(),oe(),ce(),R(),O();let e=Q(),t=!!document.getElementById("project-detail")&&!u.dataset.projectStatic;(e!==q||t)&&N(e,{persist:!1,force:!0})}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",F):F();})();
