(()=>{var j={de:"data.de.0813a3885d.js",en:"data.en.ca6d1b16c1.js",id:"data.id.41ff7ac40c.js"};var y=["de","en","id"];function G(e){return String(e!=null?e:"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}var a=G;function d(e,t){let n=r(e,"experience.present");return String(t!=null?t:"").replace(/\bPresent\b/,n||"Present")}function r(e,t){return t.split(".").reduce((n,s)=>n&&n[s]!==void 0?n[s]:null,e.ui)}function A(e,t){return`${e}projects/${encodeURIComponent(t.id)}.html`}function E(e){return e.profile.primaryStack.map(t=>`<span class="tag">${a(t)}</span>`).join("")}function L(e){return e.skills.map(t=>`
    <div class="skill-group reveal">
      <h3 class="skill-group-label">${a(t.label)}</h3>
      ${t.context?`<p class="text-sm text-inkmuted mb-3">${a(t.context)}</p>`:""}
      <div class="skill-tags">
        ${t.items.map(n=>`<span class="tag">${a(n)}</span>`).join("")}
      </div>
    </div>`).join("")}function w(e){return e.experience.map(t=>`
    <div class="timeline-item reveal">
      <div class="timeline-node ${t.current?"is-current":""}"></div>
      <div class="timeline-content">
        <div class="timeline-meta">
          <span class="mono-tag">${a(d(e,t.period))}</span>
          ${t.current?`<span class="badge-current">${a(r(e,"experience.current"))}</span>`:""}
        </div>
        <h3 class="timeline-role">${a(t.role)}</h3>
        <p class="timeline-company">${a(t.company)} \u2014 ${a(t.location)}</p>
        <ul class="timeline-bullets">
          ${t.bullets.map(n=>`<li>${a(n)}</li>`).join("")}
        </ul>
        <div class="skill-tags">
          ${t.stack.map(n=>`<span class="tag tag-sm">${a(n)}</span>`).join("")}
        </div>
      </div>
    </div>`).join("")}function f(e,t,n,s=3,i=!1){return`
    <a href="${a(A(n,t))}" class="card-project reveal">
      <span class="card-tag">${a(t.code)}</span>
      <span class="mono-tag card-period">${a(d(e,t.period))}</span>
      <h${s} class="card-title">${a(t.title)}</h${s}>
      <p class="card-summary">${a(t.summary)}</p>
      ${i?"":`<div class="skill-tags">
        ${t.tech.slice(0,4).map(o=>`<span class="tag tag-sm">${a(o)}</span>`).join("")}
      </div>`}
      <span class="card-link">${a(r(e,"projects.viewDetail"))}</span>
    </a>`}function S(e,t){return e.projects.filter(n=>n.featured).map(n=>f(e,n,t)).join("")}function P(e,t){let n=e.projects.filter(i=>i.featured),s=e.projects.filter(i=>!i.featured);return!n.length||!s.length?`<div class="grid md:grid-cols-2 gap-6">${e.projects.map(i=>f(e,i,t,2)).join("")}</div>`:`
    <h2 class="font-display text-xl md:text-2xl font-medium mb-6">${a(r(e,"projects.heading"))}</h2>
    <div class="grid md:grid-cols-2 gap-6 mb-16">${n.map(i=>f(e,i,t,3)).join("")}</div>
    <h2 class="font-display text-xl md:text-2xl font-medium mb-6">${a(r(e,"projects.otherHeading"))}</h2>
    <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">${s.map(i=>f(e,i,t,3,!0)).join("")}</div>`}function M(e,t){let n=e.image;if(!n)return"";let s=n.variants.map(o=>`${t}${o.src} ${o.width}w`).join(", "),i=n.variants[n.variants.length-1];return`
    <figure class="detail-image-frame reveal">
      <picture>
        <img
          src="${a(t+i.src)}"
          srcset="${a(s)}"
          sizes="(min-width: 816px) 766px, calc(100vw - 50px)"
          width="${n.width}"
          height="${n.height}"
          alt="${a(e.title)}"
          class="detail-image"
          decoding="async"
          fetchpriority="high"
          data-fallback="detail-image-frame--empty"
        />
      </picture>
      <span class="detail-image-tag mono-tag">${a(e.code)}</span>
    </figure>`}function _(e,t){return`
    <span class="card-tag">404</span>
    <h1 class="detail-title">${a(r(e,"projects.notFoundTitle"))}</h1>
    <p class="text-inkmuted">${a(r(e,"projects.notFound"))}</p>
    <p class="mt-6"><a href="${a(t)}projects.html" class="link-arrow">${a(r(e,"projects.backToProjects"))}</a></p>`}function c(e,t){return t?`
    <div class="detail-section reveal">
      <h2 class="section-sublabel">${a(e)}</h2>
      ${t}
    </div>`:""}var l=e=>e?`<p>${a(e)}</p>`:"",x=(e,t="ul")=>Array.isArray(e)&&e.length?`<${t} class="timeline-bullets">${e.map(n=>`<li>${a(n)}</li>`).join("")}</${t}>`:"";function U(e,t){return[c(r(e,"projects.cs.context"),l(t.context)),c(r(e,"projects.cs.architecture"),l(t.architecture)),c(r(e,"projects.cs.flow"),x(t.flow,"ol")),c(r(e,"projects.cs.decisions"),x(t.decisions)),c(r(e,"projects.cs.outcome"),l(t.outcome))].join("")}function z(e,t){return[c(r(e,"projects.brief.problem"),l(t.problem)),c(r(e,"projects.brief.solution"),l(t.solution)),c(r(e,"projects.cs.outcome"),l(t.outcome))].join("")}function K(e,t){return c(r(e,"projects.responsibilities"),x(t.responsibilities))}function I(e,t,n){let s=e.projects.findIndex(b=>b.id===t),i=e.projects[s];if(!i)return null;let o=e.projects[(s+1)%e.projects.length];return`
    <span class="card-tag">${a(i.code)}</span>
    <h1 class="detail-title reveal">${a(i.title)}</h1>
    ${M(i,n)}

    <div class="detail-meta reveal">
      <div><span class="meta-label">${a(r(e,"projects.company"))}</span><span>${a(i.company)}</span></div>
      <div><span class="meta-label">${a(r(e,"projects.role"))}</span><span>${a(i.role)}</span></div>
      <div><span class="meta-label">${a(r(e,"projects.period"))}</span><span class="mono-tag">${a(d(e,i.period))}</span></div>
    </div>

    ${i.brief&&!i.caseStudy?"":c(r(e,"projects.description"),l(i.description))}

    ${i.caseStudy?U(e,i.caseStudy):i.brief?z(e,i.brief):K(e,i)}

    <div class="detail-section reveal">
      <h2 class="section-sublabel">${a(r(e,"projects.technologies"))}</h2>
      <div class="skill-tags">
        ${i.tech.map(b=>`<span class="tag">${a(b)}</span>`).join("")}
      </div>
    </div>

    <nav class="detail-nav reveal" aria-label="${a(r(e,"projects.pagination"))}">
      <a href="${a(n)}projects.html" class="link-arrow">${a(r(e,"projects.backToProjects"))}</a>
      <a href="${a(A(n,o))}" class="link-arrow">${a(r(e,"projects.nextProject"))}</a>
    </nav>
  `}function T(e){var t;return`
    <section class="cv-block">
      <h2 class="section-sublabel">${a(r(e,"about.heading"))}</h2>
      <p>${a(e.profile.about)}</p>
      ${e.profile.status?`<p class="cv-entry-note"><strong>${a(r(e,"about.statusLabel"))}:</strong> ${a(e.profile.status)}</p>`:""}
    </section>

    <section class="cv-block">
      <h2 class="section-sublabel">${a(r(e,"experience.heading"))}</h2>
      ${e.experience.map(n=>`
        <div class="cv-entry">
          <div class="cv-entry-head">
            <strong>${a(n.role)}</strong>
            <span class="mono-tag">${a(d(e,n.period))}</span>
          </div>
          <p class="cv-entry-sub">${a(n.company)} \u2014 ${a(n.location)}</p>
          <ul>${n.bullets.map(s=>`<li>${a(s)}</li>`).join("")}</ul>
        </div>`).join("")}
    </section>

    <section class="cv-block">
      <h2 class="section-sublabel">${a(r(e,"education.heading"))}</h2>
      <div class="cv-entry">
        <div class="cv-entry-head">
          <strong>${a(e.education.degree)}</strong>
          <span class="mono-tag">${a(d(e,e.education.period))}</span>
        </div>
        <p class="cv-entry-sub">${a(e.education.school)} \u2014 ${a(e.education.location)}</p>
        <ul>${e.education.bullets.map(n=>`<li>${a(n)}</li>`).join("")}</ul>
        ${(t=e.education.diploma)!=null&&t.linkPublic&&e.education.diploma.url?`<p class="cv-entry-note"><strong>${a(r(e,"education.diplomaLabel"))}:</strong> <a href="${a(e.education.diploma.url)}" target="_blank" rel="noopener">${a(r(e,"education.diplomaLink"))}</a></p>`:""}
        ${e.education.recognition?`<p class="cv-entry-note"><strong>${a(r(e,"education.recognitionLabel"))}:</strong> ${a(e.education.recognition.text)}${e.education.recognition.linkPublic&&e.education.recognition.url?` <a href="${a(e.education.recognition.url)}" target="_blank" rel="noopener">${a(r(e,"education.recognitionLink"))}</a>`:""}</p>`:""}
      </div>
    </section>

    <section class="cv-block">
      <h2 class="section-sublabel">${a(r(e,"certifications.heading"))}</h2>
      <ul class="cv-list">
        ${e.certifications.map(n=>`<li><span class="mono-tag">${a(n.year)}</span> ${a(n.title)}${n.org?` \u2014 ${a(n.org)}`:""}${n.url?` \xB7 <a href="${a(n.url)}" target="_blank" rel="noopener">${a(r(e,"certifications.link"))}</a>`:""}</li>`).join("")}
      </ul>
    </section>

    <section class="cv-block">
      <h2 class="section-sublabel">${a(r(e,"skills.heading"))}</h2>
      ${e.skills.map(n=>`<p><strong>${a(n.label)}:</strong> ${a(n.items.join(", "))}</p>`).join("")}
    </section>

    <section class="cv-block">
      <h2 class="section-sublabel">${a(r(e,"languages.heading"))}</h2>
      <ul class="cv-list">
        ${e.languages.map(n=>`<li>${a(n.name)} \u2014 ${a(n.level)}</li>`).join("")}
      </ul>
    </section>
  `}var V=j,h=y,v="de",C="lang",u=document.documentElement,m=u.dataset.root||"",D=u.dataset.prerenderedLang||v;function W(){try{let e=localStorage.getItem(C);return h.includes(e)?e:null}catch{return null}}function Y(e){try{localStorage.setItem(C,e)}catch{}}function Z(){let e=W();if(e)return e;let n=(navigator.languages&&navigator.languages[0]||navigator.language||"").toLowerCase().split("-")[0];return n==="in"&&(n="id"),h.includes(n)?n:n&&h.includes("en")?"en":v}var g={};function J(e){return window.PF_DATA=window.PF_DATA||{},window.PF_DATA[e]?Promise.resolve(window.PF_DATA[e]):(g[e]||(g[e]=new Promise((t,n)=>{let s=document.createElement("script");s.src=`${m}assets/js/${V[e]}`,s.async=!0,s.onload=()=>window.PF_DATA[e]?t(window.PF_DATA[e]):n(new Error(`no data for ${e}`)),s.onerror=()=>n(new Error(`failed to load data for ${e}`)),document.head.appendChild(s)})),g[e])}var k=D;function Q(e){document.querySelectorAll("[data-i18n]").forEach(t=>{let n=r(e,t.getAttribute("data-i18n"));n!==null&&(t.textContent=n)}),document.querySelectorAll("[data-i18n-attr]").forEach(t=>{t.getAttribute("data-i18n-attr").split(";").forEach(n=>{let[s,i]=n.split(":"),o=r(e,i);s&&o!==null&&t.setAttribute(s,o)})}),document.querySelectorAll("[data-lang-href]").forEach(t=>{let n=t.getAttribute("data-lang-href");t.setAttribute("href",n.replace("{lang}",e.lang).replace("{LANG}",e.lang.toUpperCase()))})}function p(e,t){let n=document.getElementById(e);n&&t!==null&&(n.innerHTML=t)}function X(){let e=document.getElementById("project-detail");return e?e.dataset.projectId||new URLSearchParams(window.location.search).get("id"):null}function ee(e){document.querySelectorAll(".js-about-text").forEach(n=>n.textContent=e.profile.about),document.querySelectorAll(".js-primary-stack").forEach(n=>n.innerHTML=E(e)),document.querySelectorAll(".js-recognition-text").forEach(n=>{var s,i;return n.textContent=(i=(s=e.education.recognition)==null?void 0:s.text)!=null?i:""}),p("skills-groups",document.getElementById("skills-groups")&&L(e)),p("experience-timeline",document.getElementById("experience-timeline")&&w(e)),p("featured-projects",document.getElementById("featured-projects")&&S(e,m)),p("projects-list",document.getElementById("projects-list")&&P(e,m)),p("cv-content",document.getElementById("cv-content")&&T(e));let t=document.getElementById("project-detail");if(t){let n=X(),s=I(e,n,m);if(s===null)t.innerHTML=_(e,m),document.title=`${r(e,"projects.notFoundTitle")} \u2014 ${e.profile.name}`,te();else{t.innerHTML=s;let i=e.projects.find(o=>o.id===n);document.title=`${i.title} \u2014 ${e.profile.name}`}}else{let n=u.dataset.titleKey,s=n&&r(e,n);s&&(document.title=s)}N(),R()}function te(){if(document.querySelector('meta[name="robots"]'))return;let e=document.createElement("meta");e.name="robots",e.content="noindex",document.head.appendChild(e)}function q(){document.querySelectorAll(".lang-btn").forEach(e=>{let t=e.dataset.lang===k;e.classList.toggle("is-active",t),e.setAttribute("aria-pressed",String(t))})}async function B(e,{persist:t=!0,force:n=!1}={}){if(h.includes(e)||(e=v),t&&Y(e),!(e===k&&!n)){try{let s=await J(e);k=e,u.lang=e,Q(s),ee(s)}catch(s){console.warn(s)}q()}}function ne(){document.querySelectorAll(".lang-btn").forEach(e=>{e.addEventListener("click",()=>B(e.dataset.lang))}),q()}function N(){document.querySelectorAll("img[data-fallback]").forEach(e=>{let t=e.closest(".photo-frame, .detail-image-frame");if(!t)return;let n=()=>t.classList.add(e.dataset.fallback);e.complete&&e.naturalWidth===0&&e.currentSrc?n():e.addEventListener("error",n,{once:!0})})}var $=null;function R(){let e=document.querySelectorAll(".reveal:not(.is-visible)");if(!("IntersectionObserver"in window)||window.matchMedia("(prefers-reduced-motion: reduce)").matches){e.forEach(t=>t.classList.add("is-visible"));return}$||($=new IntersectionObserver(t=>{t.forEach(n=>{n.isIntersecting&&(n.target.classList.add("is-visible"),$.unobserve(n.target))})},{threshold:.12,rootMargin:"0px 0px -40px 0px"})),e.forEach(t=>$.observe(t))}function ae(){let e=document.getElementById("nav-toggle"),t=document.getElementById("nav-menu");if(!e||!t)return;let n=s=>{t.classList.toggle("is-open",s),e.setAttribute("aria-expanded",String(s))};e.addEventListener("click",()=>n(!t.classList.contains("is-open"))),t.querySelectorAll("a").forEach(s=>s.addEventListener("click",()=>n(!1))),document.addEventListener("keydown",s=>{s.key==="Escape"&&t.classList.contains("is-open")&&(n(!1),e.focus())})}function se(e){try{let t=atob(e),n=Uint8Array.from(t,s=>s.charCodeAt(0));return[...new TextDecoder().decode(n)].reverse().join("")}catch{return""}}function re(){document.querySelectorAll("[data-contact]").forEach(e=>{let t=se(e.dataset.contact);if(!t)return;let n=e.dataset.kind==="email"?`mailto:${t}`:`tel:${t.replace(/[^+\d]/g,"")}`;if(e.dataset.hrefOnly){e.setAttribute("href",n);return}e.textContent=t,e.dataset.link&&e.setAttribute("href",n)})}function ie(){document.querySelectorAll("[data-action='print']").forEach(e=>e.addEventListener("click",()=>window.print()))}function F(){document.querySelectorAll(".reveal").forEach(n=>{n.getBoundingClientRect().top<window.innerHeight&&n.classList.add("is-visible")}),u.classList.add("js"),ne(),ae(),ie(),re(),N(),R();let e=Z(),t=!!document.getElementById("project-detail")&&!u.dataset.projectStatic;(e!==D||t)&&B(e,{persist:!1,force:!0})}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",F):F();})();
