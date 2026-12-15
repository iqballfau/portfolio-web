(()=>{var j={de:"data.de.327750cced.js",en:"data.en.945fe925cd.js",id:"data.id.58114da9fb.js"};var b=["de","en","id"];function H(e){return String(e!=null?e:"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}var s=H;function d(e,t){let n=r(e,"experience.present");return String(t!=null?t:"").replace(/\bPresent\b/,n||"Present")}function r(e,t){return t.split(".").reduce((n,a)=>n&&n[a]!==void 0?n[a]:null,e.ui)}function A(e,t){return`${e}projects/${encodeURIComponent(t.id)}.html`}function k(e){return e.profile.primaryStack.map(t=>`<span class="tag">${s(t)}</span>`).join("")}function w(e){return e.skills.map(t=>`
    <div class="skill-group reveal">
      <h3 class="skill-group-label">${s(t.label)}</h3>
      <div class="skill-tags">
        ${t.items.map(n=>`<span class="tag">${s(n)}</span>`).join("")}
      </div>
    </div>`).join("")}function x(e){return e.experience.map(t=>`
    <div class="timeline-item reveal">
      <div class="timeline-node ${t.current?"is-current":""}"></div>
      <div class="timeline-content">
        <div class="timeline-meta">
          <span class="mono-tag">${s(d(e,t.period))}</span>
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
    </div>`).join("")}function L(e,t,n,a=3){return`
    <a href="${s(A(n,t))}" class="card-project reveal">
      <span class="card-tag">${s(t.code)}</span>
      <span class="mono-tag card-period">${s(d(e,t.period))}</span>
      <h${a} class="card-title">${s(t.title)}</h${a}>
      <p class="card-summary">${s(t.summary)}</p>
      <div class="skill-tags">
        ${t.tech.slice(0,4).map(c=>`<span class="tag tag-sm">${s(c)}</span>`).join("")}
      </div>
      <span class="card-link">${s(r(e,"projects.viewDetail"))}</span>
    </a>`}function S(e,t){return e.projects.filter(n=>n.featured).map(n=>L(e,n,t)).join("")}function P(e,t){return e.projects.map(n=>L(e,n,t,2)).join("")}function M(e,t){let n=e.image;if(!n)return"";let a=n.variants.map(i=>`${t}${i.src} ${i.width}w`).join(", "),c=n.variants[n.variants.length-1];return`
    <figure class="detail-image-frame reveal">
      <picture>
        <img
          src="${s(t+c.src)}"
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
    </figure>`}function I(e,t){return`
    <span class="card-tag">404</span>
    <h1 class="detail-title">${s(r(e,"projects.notFoundTitle"))}</h1>
    <p class="text-inkmuted">${s(r(e,"projects.notFound"))}</p>
    <p class="mt-6"><a href="${s(t)}projects.html" class="link-arrow">${s(r(e,"projects.backToProjects"))}</a></p>`}function o(e,t){return t?`
    <div class="detail-section reveal">
      <h2 class="section-sublabel">${s(e)}</h2>
      ${t}
    </div>`:""}var m=e=>e?`<p>${s(e)}</p>`:"",y=(e,t="ul")=>Array.isArray(e)&&e.length?`<${t} class="timeline-bullets">${e.map(n=>`<li>${s(n)}</li>`).join("")}</${t}>`:"";function U(e,t){return[o(r(e,"projects.cs.context"),m(t.context)),o(r(e,"projects.cs.architecture"),m(t.architecture)),o(r(e,"projects.cs.flow"),y(t.flow,"ol")),o(r(e,"projects.cs.decisions"),y(t.decisions)),o(r(e,"projects.cs.outcome"),m(t.outcome))].join("")}function K(e,t){return[o(r(e,"projects.responsibilities"),y(t.responsibilities)),o(r(e,"projects.cs.outcome"),m(t.outcome))].join("")}function T(e,t,n){let a=e.projects.findIndex(h=>h.id===t),c=e.projects[a];if(!c)return null;let i=e.projects[(a+1)%e.projects.length];return`
    <span class="card-tag">${s(c.code)}</span>
    <h1 class="detail-title reveal">${s(c.title)}</h1>
    ${M(c,n)}

    <div class="detail-meta reveal">
      <div><span class="meta-label">${s(r(e,"projects.company"))}</span><span>${s(c.company)}</span></div>
      <div><span class="meta-label">${s(r(e,"projects.role"))}</span><span>${s(c.role)}</span></div>
      <div><span class="meta-label">${s(r(e,"projects.period"))}</span><span class="mono-tag">${s(d(e,c.period))}</span></div>
    </div>

    <div class="detail-section reveal">
      <h2 class="section-sublabel">${s(r(e,"projects.description"))}</h2>
      <p>${s(c.description)}</p>
    </div>

    ${c.caseStudy?U(e,c.caseStudy):K(e,c)}

    <div class="detail-section reveal">
      <h2 class="section-sublabel">${s(r(e,"projects.technologies"))}</h2>
      <div class="skill-tags">
        ${c.tech.map(h=>`<span class="tag">${s(h)}</span>`).join("")}
      </div>
    </div>

    <nav class="detail-nav reveal" aria-label="${s(r(e,"projects.pagination"))}">
      <a href="${s(n)}projects.html" class="link-arrow">${s(r(e,"projects.backToProjects"))}</a>
      <a href="${s(A(n,i))}" class="link-arrow">${s(r(e,"projects.nextProject"))}</a>
    </nav>
  `}function _(e){return`
    <section class="cv-block">
      <h2 class="section-sublabel">${s(r(e,"about.heading"))}</h2>
      <p>${s(e.profile.about)}</p>
    </section>

    <section class="cv-block">
      <h2 class="section-sublabel">${s(r(e,"experience.heading"))}</h2>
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
      <h2 class="section-sublabel">${s(r(e,"education.heading"))}</h2>
      <div class="cv-entry">
        <div class="cv-entry-head">
          <strong>${s(e.education.degree)}</strong>
          <span class="mono-tag">${s(d(e,e.education.period))}</span>
        </div>
        <p class="cv-entry-sub">${s(e.education.school)} \u2014 ${s(e.education.location)}</p>
        <ul>${e.education.bullets.map(t=>`<li>${s(t)}</li>`).join("")}</ul>
      </div>
    </section>

    <section class="cv-block">
      <h2 class="section-sublabel">${s(r(e,"certifications.heading"))}</h2>
      <ul class="cv-list">
        ${e.certifications.map(t=>`<li><span class="mono-tag">${s(t.year)}</span> ${s(t.title)} \u2014 ${s(t.org)}</li>`).join("")}
      </ul>
    </section>

    <section class="cv-block">
      <h2 class="section-sublabel">${s(r(e,"skills.heading"))}</h2>
      ${e.skills.map(t=>`<p><strong>${s(t.label)}:</strong> ${s(t.items.join(", "))}</p>`).join("")}
    </section>

    <section class="cv-block">
      <h2 class="section-sublabel">${s(r(e,"languages.heading"))}</h2>
      <ul class="cv-list">
        ${e.languages.map(t=>`<li>${s(t.name)} \u2014 ${s(t.level)}</li>`).join("")}
      </ul>
    </section>
  `}var V=j,v=b,$="de",D="lang",l=document.documentElement,p=l.dataset.root||"",C=l.dataset.prerenderedLang||$;function z(){try{let e=localStorage.getItem(D);return v.includes(e)?e:null}catch{return null}}function W(e){try{localStorage.setItem(D,e)}catch{}}function Y(){let e=z();if(e)return e;let n=(navigator.languages&&navigator.languages[0]||navigator.language||"").toLowerCase().split("-")[0];return n==="in"&&(n="id"),v.includes(n)?n:n&&v.includes("en")?"en":$}var f={};function J(e){return window.PF_DATA=window.PF_DATA||{},window.PF_DATA[e]?Promise.resolve(window.PF_DATA[e]):(f[e]||(f[e]=new Promise((t,n)=>{let a=document.createElement("script");a.src=`${p}assets/js/${V[e]}`,a.async=!0,a.onload=()=>window.PF_DATA[e]?t(window.PF_DATA[e]):n(new Error(`no data for ${e}`)),a.onerror=()=>n(new Error(`failed to load data for ${e}`)),document.head.appendChild(a)})),f[e])}var E=C;function Q(e){document.querySelectorAll("[data-i18n]").forEach(t=>{let n=r(e,t.getAttribute("data-i18n"));n!==null&&(t.textContent=n)}),document.querySelectorAll("[data-i18n-attr]").forEach(t=>{t.getAttribute("data-i18n-attr").split(";").forEach(n=>{let[a,c]=n.split(":"),i=r(e,c);a&&i!==null&&t.setAttribute(a,i)})}),document.querySelectorAll("[data-lang-href]").forEach(t=>{let n=t.getAttribute("data-lang-href");t.setAttribute("href",n.replace("{lang}",e.lang).replace("{LANG}",e.lang.toUpperCase()))})}function u(e,t){let n=document.getElementById(e);n&&t!==null&&(n.innerHTML=t)}function X(){let e=document.getElementById("project-detail");return e?e.dataset.projectId||new URLSearchParams(window.location.search).get("id"):null}function Z(e){document.querySelectorAll(".js-about-text").forEach(n=>n.textContent=e.profile.about),document.querySelectorAll(".js-primary-stack").forEach(n=>n.innerHTML=k(e)),u("skills-groups",document.getElementById("skills-groups")&&w(e)),u("experience-timeline",document.getElementById("experience-timeline")&&x(e)),u("featured-projects",document.getElementById("featured-projects")&&S(e,p)),u("projects-list",document.getElementById("projects-list")&&P(e,p)),u("cv-content",document.getElementById("cv-content")&&_(e));let t=document.getElementById("project-detail");if(t){let n=X(),a=T(e,n,p);if(a===null)t.innerHTML=I(e,p),document.title=`${r(e,"projects.notFoundTitle")} \u2014 ${e.profile.name}`,ee();else{t.innerHTML=a;let c=e.projects.find(i=>i.id===n);document.title=`${c.title} \u2014 ${e.profile.name}`}}else{let n=l.dataset.titleKey,a=n&&r(e,n);a&&(document.title=a)}N(),R()}function ee(){if(document.querySelector('meta[name="robots"]'))return;let e=document.createElement("meta");e.name="robots",e.content="noindex",document.head.appendChild(e)}function q(){document.querySelectorAll(".lang-btn").forEach(e=>{let t=e.dataset.lang===E;e.classList.toggle("is-active",t),e.setAttribute("aria-pressed",String(t))})}async function B(e,{persist:t=!0,force:n=!1}={}){if(v.includes(e)||(e=$),t&&W(e),!(e===E&&!n)){try{let a=await J(e);E=e,l.lang=e,Q(a),Z(a)}catch(a){console.warn(a)}q()}}function te(){document.querySelectorAll(".lang-btn").forEach(e=>{e.addEventListener("click",()=>B(e.dataset.lang))}),q()}function N(){document.querySelectorAll("img[data-fallback]").forEach(e=>{let t=e.closest(".photo-frame, .detail-image-frame");if(!t)return;let n=()=>t.classList.add(e.dataset.fallback);e.complete&&e.naturalWidth===0&&e.currentSrc?n():e.addEventListener("error",n,{once:!0})})}var g=null;function R(){let e=document.querySelectorAll(".reveal:not(.is-visible)");if(!("IntersectionObserver"in window)||window.matchMedia("(prefers-reduced-motion: reduce)").matches){e.forEach(t=>t.classList.add("is-visible"));return}g||(g=new IntersectionObserver(t=>{t.forEach(n=>{n.isIntersecting&&(n.target.classList.add("is-visible"),g.unobserve(n.target))})},{threshold:.12,rootMargin:"0px 0px -40px 0px"})),e.forEach(t=>g.observe(t))}function ne(){let e=document.getElementById("nav-toggle"),t=document.getElementById("nav-menu");if(!e||!t)return;let n=a=>{t.classList.toggle("is-open",a),e.setAttribute("aria-expanded",String(a))};e.addEventListener("click",()=>n(!t.classList.contains("is-open"))),t.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>n(!1))),document.addEventListener("keydown",a=>{a.key==="Escape"&&t.classList.contains("is-open")&&(n(!1),e.focus())})}function se(e){try{let t=atob(e),n=Uint8Array.from(t,a=>a.charCodeAt(0));return[...new TextDecoder().decode(n)].reverse().join("")}catch{return""}}function ae(){document.querySelectorAll("[data-contact]").forEach(e=>{let t=se(e.dataset.contact);if(!t)return;let n=e.dataset.kind==="email"?`mailto:${t}`:`tel:${t.replace(/[^+\d]/g,"")}`;if(e.dataset.hrefOnly){e.setAttribute("href",n);return}e.textContent=t,e.dataset.link&&e.setAttribute("href",n)})}function re(){document.querySelectorAll("[data-action='print']").forEach(e=>e.addEventListener("click",()=>window.print()))}function F(){document.querySelectorAll(".reveal").forEach(n=>{n.getBoundingClientRect().top<window.innerHeight&&n.classList.add("is-visible")}),l.classList.add("js"),te(),ne(),re(),ae(),N(),R();let e=Y(),t=!!document.getElementById("project-detail")&&!l.dataset.projectStatic;(e!==C||t)&&B(e,{persist:!1,force:!0})}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",F):F();})();
