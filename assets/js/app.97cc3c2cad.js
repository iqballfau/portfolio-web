(()=>{var g={de:"data.de.2b45719049.js",en:"data.en.0e61b7d19e.js",id:"data.id.2121e58235.js"};var v=["de","en","id"];function R(e){return String(e!=null?e:"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}var a=R;function d(e,t){let n=i(e,"experience.present");return String(t!=null?t:"").replace(/\bPresent\b/,n||"Present")}function i(e,t){return t.split(".").reduce((n,s)=>n&&n[s]!==void 0?n[s]:null,e.ui)}function b(e,t){return`${e}projects/${encodeURIComponent(t.id)}.html`}function j(e){return e.profile.primaryStack.map(t=>`<span class="tag">${a(t)}</span>`).join("")}function y(e){return e.skills.map(t=>`
    <div class="skill-group reveal">
      <h3 class="skill-group-label">${a(t.label)}</h3>
      <div class="skill-tags">
        ${t.items.map(n=>`<span class="tag">${a(n)}</span>`).join("")}
      </div>
    </div>`).join("")}function E(e){return e.experience.map(t=>`
    <div class="timeline-item reveal">
      <div class="timeline-node ${t.current?"is-current":""}"></div>
      <div class="timeline-content">
        <div class="timeline-meta">
          <span class="mono-tag">${a(d(e,t.period))}</span>
          ${t.current?`<span class="badge-current">${a(i(e,"experience.current"))}</span>`:""}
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
    </div>`).join("")}function A(e,t,n,s=3){return`
    <a href="${a(b(n,t))}" class="card-project reveal">
      <span class="card-tag">${a(t.code)}</span>
      <span class="mono-tag card-period">${a(d(e,t.period))}</span>
      <h${s} class="card-title">${a(t.title)}</h${s}>
      <p class="card-summary">${a(t.summary)}</p>
      <div class="skill-tags">
        ${t.tech.slice(0,4).map(r=>`<span class="tag tag-sm">${a(r)}</span>`).join("")}
      </div>
      <span class="card-link">${a(i(e,"projects.viewDetail"))}</span>
    </a>`}function k(e,t){return e.projects.filter(n=>n.featured).map(n=>A(e,n,t)).join("")}function L(e,t){return e.projects.map(n=>A(e,n,t,2)).join("")}function O(e,t){let n=e.image;if(!n)return"";let s=n.variants.map(c=>`${t}${c.src} ${c.width}w`).join(", "),r=n.variants[n.variants.length-1];return`
    <figure class="detail-image-frame reveal">
      <picture>
        <img
          src="${a(t+r.src)}"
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
    </figure>`}function w(e,t){return`
    <span class="card-tag">404</span>
    <h1 class="detail-title">${a(i(e,"projects.notFoundTitle"))}</h1>
    <p class="text-inkmuted">${a(i(e,"projects.notFound"))}</p>
    <p class="mt-6"><a href="${a(t)}projects.html" class="link-arrow">${a(i(e,"projects.backToProjects"))}</a></p>`}function x(e,t,n){let s=e.projects.findIndex(l=>l.id===t),r=e.projects[s];if(!r)return null;let c=e.projects[(s+1)%e.projects.length];return`
    <span class="card-tag">${a(r.code)}</span>
    <h1 class="detail-title reveal">${a(r.title)}</h1>
    ${O(r,n)}

    <div class="detail-meta reveal">
      <div><span class="meta-label">${a(i(e,"projects.company"))}</span><span>${a(r.company)}</span></div>
      <div><span class="meta-label">${a(i(e,"projects.role"))}</span><span>${a(r.role)}</span></div>
      <div><span class="meta-label">${a(i(e,"projects.period"))}</span><span class="mono-tag">${a(d(e,r.period))}</span></div>
    </div>

    <div class="detail-section reveal">
      <h2 class="section-sublabel">${a(i(e,"projects.description"))}</h2>
      <p>${a(r.description)}</p>
    </div>

    <div class="detail-section reveal">
      <h2 class="section-sublabel">${a(i(e,"projects.responsibilities"))}</h2>
      <ul class="timeline-bullets">
        ${r.responsibilities.map(l=>`<li>${a(l)}</li>`).join("")}
      </ul>
    </div>

    <div class="detail-section reveal">
      <h2 class="section-sublabel">${a(i(e,"projects.technologies"))}</h2>
      <div class="skill-tags">
        ${r.tech.map(l=>`<span class="tag">${a(l)}</span>`).join("")}
      </div>
    </div>

    <nav class="detail-nav reveal" aria-label="${a(i(e,"projects.pagination"))}">
      <a href="${a(n)}projects.html" class="link-arrow">${a(i(e,"projects.backToProjects"))}</a>
      <a href="${a(b(n,c))}" class="link-arrow">${a(i(e,"projects.nextProject"))}</a>
    </nav>
  `}function S(e){return`
    <section class="cv-block">
      <h2 class="section-sublabel">${a(i(e,"about.heading"))}</h2>
      <p>${a(e.profile.about)}</p>
    </section>

    <section class="cv-block">
      <h2 class="section-sublabel">${a(i(e,"experience.heading"))}</h2>
      ${e.experience.map(t=>`
        <div class="cv-entry">
          <div class="cv-entry-head">
            <strong>${a(t.role)}</strong>
            <span class="mono-tag">${a(d(e,t.period))}</span>
          </div>
          <p class="cv-entry-sub">${a(t.company)} \u2014 ${a(t.location)}</p>
          <ul>${t.bullets.map(n=>`<li>${a(n)}</li>`).join("")}</ul>
        </div>`).join("")}
    </section>

    <section class="cv-block">
      <h2 class="section-sublabel">${a(i(e,"education.heading"))}</h2>
      <div class="cv-entry">
        <div class="cv-entry-head">
          <strong>${a(e.education.degree)}</strong>
          <span class="mono-tag">${a(d(e,e.education.period))}</span>
        </div>
        <p class="cv-entry-sub">${a(e.education.school)} \u2014 ${a(e.education.location)}</p>
        <ul>${e.education.bullets.map(t=>`<li>${a(t)}</li>`).join("")}</ul>
      </div>
    </section>

    <section class="cv-block">
      <h2 class="section-sublabel">${a(i(e,"certifications.heading"))}</h2>
      <ul class="cv-list">
        ${e.certifications.map(t=>`<li><span class="mono-tag">${a(t.year)}</span> ${a(t.title)} \u2014 ${a(t.org)}</li>`).join("")}
      </ul>
    </section>

    <section class="cv-block">
      <h2 class="section-sublabel">${a(i(e,"skills.heading"))}</h2>
      ${e.skills.map(t=>`<p><strong>${a(t.label)}:</strong> ${a(t.items.join(", "))}</p>`).join("")}
    </section>

    <section class="cv-block">
      <h2 class="section-sublabel">${a(i(e,"languages.heading"))}</h2>
      <ul class="cv-list">
        ${e.languages.map(t=>`<li>${a(t.name)} \u2014 ${a(t.level)}</li>`).join("")}
      </ul>
    </section>
  `}var G=g,I=v,$="de",_="lang",o=document.documentElement,p=o.dataset.root||"",T=o.dataset.prerenderedLang||$;function H(){try{let e=localStorage.getItem(_);return I.includes(e)?e:null}catch{return null}}function M(e){try{localStorage.setItem(_,e)}catch{}}function U(){let e=H();if(e)return e;let n=(navigator.languages&&navigator.languages[0]||navigator.language||"").toLowerCase();return n.startsWith("de")?"de":n.startsWith("id")||n.startsWith("in")?"id":n?"en":$}var m={};function W(e){return window.PF_DATA=window.PF_DATA||{},window.PF_DATA[e]?Promise.resolve(window.PF_DATA[e]):(m[e]||(m[e]=new Promise((t,n)=>{let s=document.createElement("script");s.src=`${p}assets/js/${G[e]}`,s.async=!0,s.onload=()=>window.PF_DATA[e]?t(window.PF_DATA[e]):n(new Error(`no data for ${e}`)),s.onerror=()=>n(new Error(`failed to load data for ${e}`)),document.head.appendChild(s)})),m[e])}var h=T;function K(e){document.querySelectorAll("[data-i18n]").forEach(t=>{let n=i(e,t.getAttribute("data-i18n"));n!==null&&(t.textContent=n)}),document.querySelectorAll("[data-i18n-attr]").forEach(t=>{t.getAttribute("data-i18n-attr").split(";").forEach(n=>{let[s,r]=n.split(":"),c=i(e,r);s&&c!==null&&t.setAttribute(s,c)})}),document.querySelectorAll("[data-lang-href]").forEach(t=>{let n=t.getAttribute("data-lang-href");t.setAttribute("href",n.replace("{lang}",e.lang).replace("{LANG}",e.lang.toUpperCase()))})}function u(e,t){let n=document.getElementById(e);n&&t!==null&&(n.innerHTML=t)}function V(){let e=document.getElementById("project-detail");return e?e.dataset.projectId||new URLSearchParams(window.location.search).get("id"):null}function z(e){document.querySelectorAll(".js-about-text").forEach(n=>n.textContent=e.profile.about),document.querySelectorAll(".js-primary-stack").forEach(n=>n.innerHTML=j(e)),u("skills-groups",document.getElementById("skills-groups")&&y(e)),u("experience-timeline",document.getElementById("experience-timeline")&&E(e)),u("featured-projects",document.getElementById("featured-projects")&&k(e,p)),u("projects-list",document.getElementById("projects-list")&&L(e,p)),u("cv-content",document.getElementById("cv-content")&&S(e));let t=document.getElementById("project-detail");if(t){let n=V(),s=x(e,n,p);if(s===null)t.innerHTML=w(e,p),document.title=`${i(e,"projects.notFoundTitle")} \u2014 ${e.profile.name}`,Y();else{t.innerHTML=s;let r=e.projects.find(c=>c.id===n);document.title=`${r.title} \u2014 ${e.profile.name}`}}else{let n=o.dataset.titleKey,s=n&&i(e,n);s&&(document.title=s)}C(),q()}function Y(){if(document.querySelector('meta[name="robots"]'))return;let e=document.createElement("meta");e.name="robots",e.content="noindex",document.head.appendChild(e)}function F(){document.querySelectorAll(".lang-btn").forEach(e=>{let t=e.dataset.lang===h;e.classList.toggle("is-active",t),e.setAttribute("aria-pressed",String(t))})}async function D(e,{persist:t=!0,force:n=!1}={}){if(I.includes(e)||(e=$),t&&M(e),!(e===h&&!n)){try{let s=await W(e);h=e,o.lang=e,K(s),z(s)}catch(s){console.warn(s)}F()}}function J(){document.querySelectorAll(".lang-btn").forEach(e=>{e.addEventListener("click",()=>D(e.dataset.lang))}),F()}function C(){document.querySelectorAll("img[data-fallback]").forEach(e=>{let t=e.closest(".photo-frame, .detail-image-frame");if(!t)return;let n=()=>t.classList.add(e.dataset.fallback);e.complete&&e.naturalWidth===0&&e.currentSrc?n():e.addEventListener("error",n,{once:!0})})}var f=null;function q(){let e=document.querySelectorAll(".reveal:not(.is-visible)");if(!("IntersectionObserver"in window)||window.matchMedia("(prefers-reduced-motion: reduce)").matches){e.forEach(t=>t.classList.add("is-visible"));return}f||(f=new IntersectionObserver(t=>{t.forEach(n=>{n.isIntersecting&&(n.target.classList.add("is-visible"),f.unobserve(n.target))})},{threshold:.12,rootMargin:"0px 0px -40px 0px"})),e.forEach(t=>f.observe(t))}function Q(){let e=document.getElementById("nav-toggle"),t=document.getElementById("nav-menu");if(!e||!t)return;let n=s=>{t.classList.toggle("is-open",s),e.setAttribute("aria-expanded",String(s))};e.addEventListener("click",()=>n(!t.classList.contains("is-open"))),t.querySelectorAll("a").forEach(s=>s.addEventListener("click",()=>n(!1))),document.addEventListener("keydown",s=>{s.key==="Escape"&&t.classList.contains("is-open")&&(n(!1),e.focus())})}function X(e){try{let t=atob(e),n=Uint8Array.from(t,s=>s.charCodeAt(0));return[...new TextDecoder().decode(n)].reverse().join("")}catch{return""}}function Z(){document.querySelectorAll("[data-contact]").forEach(e=>{let t=X(e.dataset.contact);if(!t)return;let n=e.dataset.kind==="email"?`mailto:${t}`:`tel:${t.replace(/[^+\d]/g,"")}`;if(e.dataset.hrefOnly){e.setAttribute("href",n);return}e.textContent=t,e.dataset.link&&e.setAttribute("href",n)})}function ee(){document.querySelectorAll("[data-action='print']").forEach(e=>e.addEventListener("click",()=>window.print()))}function P(){document.querySelectorAll(".reveal").forEach(n=>{n.getBoundingClientRect().top<window.innerHeight&&n.classList.add("is-visible")}),o.classList.add("js"),J(),Q(),ee(),Z(),C(),q();let e=U(),t=!!document.getElementById("project-detail")&&!o.dataset.projectStatic;(e!==T||t)&&D(e,{persist:!1,force:!0})}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",P):P();})();
