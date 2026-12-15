(()=>{var j={de:"data.de.0763818ba0.js",en:"data.en.714e54e8ce.js",id:"data.id.43c3ce1419.js"};var y=["de","en","id"];function G(e){return String(e!=null?e:"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}var s=G;function d(e,t){let n=i(e,"experience.present");return String(t!=null?t:"").replace(/\bPresent\b/,n||"Present")}function i(e,t){return t.split(".").reduce((n,a)=>n&&n[a]!==void 0?n[a]:null,e.ui)}function E(e,t){return`${e}projects/${encodeURIComponent(t.id)}.html`}function k(e){return e.profile.primaryStack.map(t=>`<span class="tag">${s(t)}</span>`).join("")}function w(e){return e.skills.map(t=>`
    <div class="skill-group reveal">
      <h3 class="skill-group-label">${s(t.label)}</h3>
      ${t.context?`<p class="text-sm text-inkmuted mb-3">${s(t.context)}</p>`:""}
      <div class="skill-tags">
        ${t.items.map(n=>`<span class="tag">${s(n)}</span>`).join("")}
      </div>
    </div>`).join("")}function L(e){return e.experience.map(t=>`
    <div class="timeline-item reveal">
      <div class="timeline-node ${t.current?"is-current":""}"></div>
      <div class="timeline-content">
        <div class="timeline-meta">
          <span class="mono-tag">${s(d(e,t.period))}</span>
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
    </div>`).join("")}function f(e,t,n,a=3,r=!1){return`
    <a href="${s(E(n,t))}" class="card-project reveal">
      <span class="card-tag">${s(t.code)}</span>
      <span class="mono-tag card-period">${s(d(e,t.period))}</span>
      <h${a} class="card-title">${s(t.title)}</h${a}>
      <p class="card-summary">${s(t.summary)}</p>
      ${r?"":`<div class="skill-tags">
        ${t.tech.slice(0,4).map(c=>`<span class="tag tag-sm">${s(c)}</span>`).join("")}
      </div>`}
      <span class="card-link">${s(i(e,"projects.viewDetail"))}</span>
    </a>`}function S(e,t){return e.projects.filter(n=>n.featured).map(n=>f(e,n,t)).join("")}function P(e,t){let n=e.projects.filter(r=>r.featured),a=e.projects.filter(r=>!r.featured);return!n.length||!a.length?`<div class="grid md:grid-cols-2 gap-6">${e.projects.map(r=>f(e,r,t,2)).join("")}</div>`:`
    <h2 class="font-display text-xl md:text-2xl font-medium mb-6">${s(i(e,"projects.heading"))}</h2>
    <div class="grid md:grid-cols-2 gap-6 mb-16">${n.map(r=>f(e,r,t,3)).join("")}</div>
    <h2 class="font-display text-xl md:text-2xl font-medium mb-6">${s(i(e,"projects.otherHeading"))}</h2>
    <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">${a.map(r=>f(e,r,t,3,!0)).join("")}</div>`}function M(e,t){let n=e.image;if(!n)return"";let a=n.variants.map(c=>`${t}${c.src} ${c.width}w`).join(", "),r=n.variants[n.variants.length-1];return`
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
    <p class="mt-6"><a href="${s(t)}projects.html" class="link-arrow">${s(i(e,"projects.backToProjects"))}</a></p>`}function o(e,t){return t?`
    <div class="detail-section reveal">
      <h2 class="section-sublabel">${s(e)}</h2>
      ${t}
    </div>`:""}var l=e=>e?`<p>${s(e)}</p>`:"",x=(e,t="ul")=>Array.isArray(e)&&e.length?`<${t} class="timeline-bullets">${e.map(n=>`<li>${s(n)}</li>`).join("")}</${t}>`:"";function U(e,t){return[o(i(e,"projects.cs.context"),l(t.context)),o(i(e,"projects.cs.architecture"),l(t.architecture)),o(i(e,"projects.cs.flow"),x(t.flow,"ol")),o(i(e,"projects.cs.decisions"),x(t.decisions)),o(i(e,"projects.cs.outcome"),l(t.outcome))].join("")}function z(e,t){return[o(i(e,"projects.brief.problem"),l(t.problem)),o(i(e,"projects.brief.solution"),l(t.solution)),o(i(e,"projects.cs.outcome"),l(t.outcome))].join("")}function K(e,t){return o(i(e,"projects.responsibilities"),x(t.responsibilities))}function I(e,t,n){let a=e.projects.findIndex(b=>b.id===t),r=e.projects[a];if(!r)return null;let c=e.projects[(a+1)%e.projects.length];return`
    <span class="card-tag">${s(r.code)}</span>
    <h1 class="detail-title reveal">${s(r.title)}</h1>
    ${M(r,n)}

    <div class="detail-meta reveal">
      <div><span class="meta-label">${s(i(e,"projects.company"))}</span><span>${s(r.company)}</span></div>
      <div><span class="meta-label">${s(i(e,"projects.role"))}</span><span>${s(r.role)}</span></div>
      <div><span class="meta-label">${s(i(e,"projects.period"))}</span><span class="mono-tag">${s(d(e,r.period))}</span></div>
    </div>

    ${r.brief&&!r.caseStudy?"":o(i(e,"projects.description"),l(r.description))}

    ${r.caseStudy?U(e,r.caseStudy):r.brief?z(e,r.brief):K(e,r)}

    <div class="detail-section reveal">
      <h2 class="section-sublabel">${s(i(e,"projects.technologies"))}</h2>
      <div class="skill-tags">
        ${r.tech.map(b=>`<span class="tag">${s(b)}</span>`).join("")}
      </div>
    </div>

    <nav class="detail-nav reveal" aria-label="${s(i(e,"projects.pagination"))}">
      <a href="${s(n)}projects.html" class="link-arrow">${s(i(e,"projects.backToProjects"))}</a>
      <a href="${s(E(n,c))}" class="link-arrow">${s(i(e,"projects.nextProject"))}</a>
    </nav>
  `}function T(e){return`
    <section class="cv-block">
      <h2 class="section-sublabel">${s(i(e,"about.heading"))}</h2>
      <p>${s(e.profile.about)}</p>
    </section>

    <section class="cv-block">
      <h2 class="section-sublabel">${s(i(e,"experience.heading"))}</h2>
      ${e.experience.map(t=>`
        <div class="cv-entry">
          <div class="cv-entry-head">
            <strong>${s(t.role)}</strong>
            <span class="mono-tag">${s(d(e,t.period))}</span>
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
          <span class="mono-tag">${s(d(e,e.education.period))}</span>
        </div>
        <p class="cv-entry-sub">${s(e.education.school)} \u2014 ${s(e.education.location)}</p>
        <ul>${e.education.bullets.map(t=>`<li>${s(t)}</li>`).join("")}</ul>
        ${e.education.recognition?`<p class="cv-entry-note"><strong>${s(i(e,"education.recognitionLabel"))}:</strong> ${s(e.education.recognition.text)}${e.education.recognition.linkPublic&&e.education.recognition.url?` <a href="${s(e.education.recognition.url)}" target="_blank" rel="noopener">${s(i(e,"education.recognitionLink"))}</a>`:""}</p>`:""}
      </div>
    </section>

    <section class="cv-block">
      <h2 class="section-sublabel">${s(i(e,"certifications.heading"))}</h2>
      <ul class="cv-list">
        ${e.certifications.map(t=>`<li><span class="mono-tag">${s(t.year)}</span> ${s(t.title)} \u2014 ${s(t.org)}</li>`).join("")}
      </ul>
    </section>

    <section class="cv-block">
      <h2 class="section-sublabel">${s(i(e,"skills.heading"))}</h2>
      ${e.skills.map(t=>`<p><strong>${s(t.label)}:</strong> ${s(t.items.join(", "))}</p>`).join("")}
    </section>

    <section class="cv-block">
      <h2 class="section-sublabel">${s(i(e,"languages.heading"))}</h2>
      <ul class="cv-list">
        ${e.languages.map(t=>`<li>${s(t.name)} \u2014 ${s(t.level)}</li>`).join("")}
      </ul>
    </section>
  `}var V=j,h=y,v="de",C="lang",u=document.documentElement,m=u.dataset.root||"",D=u.dataset.prerenderedLang||v;function W(){try{let e=localStorage.getItem(C);return h.includes(e)?e:null}catch{return null}}function Y(e){try{localStorage.setItem(C,e)}catch{}}function Z(){let e=W();if(e)return e;let n=(navigator.languages&&navigator.languages[0]||navigator.language||"").toLowerCase().split("-")[0];return n==="in"&&(n="id"),h.includes(n)?n:n&&h.includes("en")?"en":v}var g={};function J(e){return window.PF_DATA=window.PF_DATA||{},window.PF_DATA[e]?Promise.resolve(window.PF_DATA[e]):(g[e]||(g[e]=new Promise((t,n)=>{let a=document.createElement("script");a.src=`${m}assets/js/${V[e]}`,a.async=!0,a.onload=()=>window.PF_DATA[e]?t(window.PF_DATA[e]):n(new Error(`no data for ${e}`)),a.onerror=()=>n(new Error(`failed to load data for ${e}`)),document.head.appendChild(a)})),g[e])}var A=D;function Q(e){document.querySelectorAll("[data-i18n]").forEach(t=>{let n=i(e,t.getAttribute("data-i18n"));n!==null&&(t.textContent=n)}),document.querySelectorAll("[data-i18n-attr]").forEach(t=>{t.getAttribute("data-i18n-attr").split(";").forEach(n=>{let[a,r]=n.split(":"),c=i(e,r);a&&c!==null&&t.setAttribute(a,c)})}),document.querySelectorAll("[data-lang-href]").forEach(t=>{let n=t.getAttribute("data-lang-href");t.setAttribute("href",n.replace("{lang}",e.lang).replace("{LANG}",e.lang.toUpperCase()))})}function p(e,t){let n=document.getElementById(e);n&&t!==null&&(n.innerHTML=t)}function X(){let e=document.getElementById("project-detail");return e?e.dataset.projectId||new URLSearchParams(window.location.search).get("id"):null}function ee(e){document.querySelectorAll(".js-about-text").forEach(n=>n.textContent=e.profile.about),document.querySelectorAll(".js-primary-stack").forEach(n=>n.innerHTML=k(e)),document.querySelectorAll(".js-recognition-text").forEach(n=>{var a,r;return n.textContent=(r=(a=e.education.recognition)==null?void 0:a.text)!=null?r:""}),p("skills-groups",document.getElementById("skills-groups")&&w(e)),p("experience-timeline",document.getElementById("experience-timeline")&&L(e)),p("featured-projects",document.getElementById("featured-projects")&&S(e,m)),p("projects-list",document.getElementById("projects-list")&&P(e,m)),p("cv-content",document.getElementById("cv-content")&&T(e));let t=document.getElementById("project-detail");if(t){let n=X(),a=I(e,n,m);if(a===null)t.innerHTML=_(e,m),document.title=`${i(e,"projects.notFoundTitle")} \u2014 ${e.profile.name}`,te();else{t.innerHTML=a;let r=e.projects.find(c=>c.id===n);document.title=`${r.title} \u2014 ${e.profile.name}`}}else{let n=u.dataset.titleKey,a=n&&i(e,n);a&&(document.title=a)}N(),R()}function te(){if(document.querySelector('meta[name="robots"]'))return;let e=document.createElement("meta");e.name="robots",e.content="noindex",document.head.appendChild(e)}function q(){document.querySelectorAll(".lang-btn").forEach(e=>{let t=e.dataset.lang===A;e.classList.toggle("is-active",t),e.setAttribute("aria-pressed",String(t))})}async function B(e,{persist:t=!0,force:n=!1}={}){if(h.includes(e)||(e=v),t&&Y(e),!(e===A&&!n)){try{let a=await J(e);A=e,u.lang=e,Q(a),ee(a)}catch(a){console.warn(a)}q()}}function ne(){document.querySelectorAll(".lang-btn").forEach(e=>{e.addEventListener("click",()=>B(e.dataset.lang))}),q()}function N(){document.querySelectorAll("img[data-fallback]").forEach(e=>{let t=e.closest(".photo-frame, .detail-image-frame");if(!t)return;let n=()=>t.classList.add(e.dataset.fallback);e.complete&&e.naturalWidth===0&&e.currentSrc?n():e.addEventListener("error",n,{once:!0})})}var $=null;function R(){let e=document.querySelectorAll(".reveal:not(.is-visible)");if(!("IntersectionObserver"in window)||window.matchMedia("(prefers-reduced-motion: reduce)").matches){e.forEach(t=>t.classList.add("is-visible"));return}$||($=new IntersectionObserver(t=>{t.forEach(n=>{n.isIntersecting&&(n.target.classList.add("is-visible"),$.unobserve(n.target))})},{threshold:.12,rootMargin:"0px 0px -40px 0px"})),e.forEach(t=>$.observe(t))}function se(){let e=document.getElementById("nav-toggle"),t=document.getElementById("nav-menu");if(!e||!t)return;let n=a=>{t.classList.toggle("is-open",a),e.setAttribute("aria-expanded",String(a))};e.addEventListener("click",()=>n(!t.classList.contains("is-open"))),t.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>n(!1))),document.addEventListener("keydown",a=>{a.key==="Escape"&&t.classList.contains("is-open")&&(n(!1),e.focus())})}function ae(e){try{let t=atob(e),n=Uint8Array.from(t,a=>a.charCodeAt(0));return[...new TextDecoder().decode(n)].reverse().join("")}catch{return""}}function ie(){document.querySelectorAll("[data-contact]").forEach(e=>{let t=ae(e.dataset.contact);if(!t)return;let n=e.dataset.kind==="email"?`mailto:${t}`:`tel:${t.replace(/[^+\d]/g,"")}`;if(e.dataset.hrefOnly){e.setAttribute("href",n);return}e.textContent=t,e.dataset.link&&e.setAttribute("href",n)})}function re(){document.querySelectorAll("[data-action='print']").forEach(e=>e.addEventListener("click",()=>window.print()))}function F(){document.querySelectorAll(".reveal").forEach(n=>{n.getBoundingClientRect().top<window.innerHeight&&n.classList.add("is-visible")}),u.classList.add("js"),ne(),se(),re(),ie(),N(),R();let e=Z(),t=!!document.getElementById("project-detail")&&!u.dataset.projectStatic;(e!==D||t)&&B(e,{persist:!1,force:!0})}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",F):F();})();
