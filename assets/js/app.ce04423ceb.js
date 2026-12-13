(()=>{var f={de:"data.de.ca323cf79f.js",en:"data.en.da440f0476.js",id:"data.id.5d95d370e7.js"};var g=["de","en","id"];function N(e){return String(e!=null?e:"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}var s=N;function i(e,t){return t.split(".").reduce((n,a)=>n&&n[a]!==void 0?n[a]:null,e.ui)}function $(e,t){return`${e}projects/${encodeURIComponent(t.id)}.html`}function j(e){return e.profile.primaryStack.map(t=>`<span class="tag">${s(t)}</span>`).join("")}function b(e){return e.skills.map(t=>`
    <div class="skill-group reveal">
      <h3 class="skill-group-label">${s(t.label)}</h3>
      <div class="skill-tags">
        ${t.items.map(n=>`<span class="tag">${s(n)}</span>`).join("")}
      </div>
    </div>`).join("")}function y(e){return e.experience.map(t=>`
    <div class="timeline-item reveal">
      <div class="timeline-node ${t.current?"is-current":""}"></div>
      <div class="timeline-content">
        <div class="timeline-meta">
          <span class="mono-tag">${s(t.period)}</span>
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
    </div>`).join("")}function E(e,t,n){return`
    <a href="${s($(n,t))}" class="card-project reveal">
      <span class="card-tag">${s(t.code)}</span>
      <span class="mono-tag card-period">${s(t.period)}</span>
      <h3 class="card-title">${s(t.title)}</h3>
      <p class="card-summary">${s(t.summary)}</p>
      <div class="skill-tags">
        ${t.tech.slice(0,4).map(a=>`<span class="tag tag-sm">${s(a)}</span>`).join("")}
      </div>
      <span class="card-link">${s(i(e,"projects.viewDetail"))}</span>
    </a>`}function A(e,t){return e.projects.filter(n=>n.featured).map(n=>E(e,n,t)).join("")}function L(e,t){return e.projects.map(n=>E(e,n,t)).join("")}function R(e,t){let n=e.image;if(!n)return"";let a=n.variants.map(c=>`${t}${c.src} ${c.width}w`).join(", "),r=n.variants[n.variants.length-1];return`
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
    </figure>`}function k(e,t){return`
    <span class="card-tag">404</span>
    <h1 class="detail-title">${s(i(e,"projects.notFoundTitle"))}</h1>
    <p class="text-inkmuted">${s(i(e,"projects.notFound"))}</p>
    <p class="mt-6"><a href="${s(t)}projects.html" class="link-arrow">${s(i(e,"projects.backToProjects"))}</a></p>`}function w(e,t,n){let a=e.projects.findIndex(l=>l.id===t),r=e.projects[a];if(!r)return null;let c=e.projects[(a+1)%e.projects.length];return`
    <span class="card-tag">${s(r.code)}</span>
    <h1 class="detail-title reveal">${s(r.title)}</h1>
    ${R(r,n)}

    <div class="detail-meta reveal">
      <div><span class="meta-label">${s(i(e,"projects.company"))}</span><span>${s(r.company)}</span></div>
      <div><span class="meta-label">${s(i(e,"projects.role"))}</span><span>${s(r.role)}</span></div>
      <div><span class="meta-label">${s(i(e,"projects.period"))}</span><span class="mono-tag">${s(r.period)}</span></div>
    </div>

    <div class="detail-section reveal">
      <h2 class="section-sublabel">${s(i(e,"projects.description"))}</h2>
      <p>${s(r.description)}</p>
    </div>

    <div class="detail-section reveal">
      <h2 class="section-sublabel">${s(i(e,"projects.responsibilities"))}</h2>
      <ul class="timeline-bullets">
        ${r.responsibilities.map(l=>`<li>${s(l)}</li>`).join("")}
      </ul>
    </div>

    <div class="detail-section reveal">
      <h2 class="section-sublabel">${s(i(e,"projects.technologies"))}</h2>
      <div class="skill-tags">
        ${r.tech.map(l=>`<span class="tag">${s(l)}</span>`).join("")}
      </div>
    </div>

    <nav class="detail-nav reveal" aria-label="${s(i(e,"projects.pagination"))}">
      <a href="${s(n)}projects.html" class="link-arrow">${s(i(e,"projects.backToProjects"))}</a>
      <a href="${s($(n,c))}" class="link-arrow">${s(i(e,"projects.nextProject"))}</a>
    </nav>
  `}function x(e){return`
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
            <span class="mono-tag">${s(t.period)}</span>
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
          <span class="mono-tag">${s(e.education.period)}</span>
        </div>
        <p class="cv-entry-sub">${s(e.education.school)} \u2014 ${s(e.education.location)}</p>
        <ul>${e.education.bullets.map(t=>`<li>${s(t)}</li>`).join("")}</ul>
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
  `}var O=f,P=g,h="de",I="lang",o=document.documentElement,u=o.dataset.root||"",_=o.dataset.prerenderedLang||h;function G(){try{let e=localStorage.getItem(I);return P.includes(e)?e:null}catch{return null}}function H(e){try{localStorage.setItem(I,e)}catch{}}function M(){let e=G();if(e)return e;let n=(navigator.languages&&navigator.languages[0]||navigator.language||"").toLowerCase();return n.startsWith("de")?"de":n.startsWith("id")||n.startsWith("in")?"id":n?"en":h}var p={};function U(e){return window.PF_DATA=window.PF_DATA||{},window.PF_DATA[e]?Promise.resolve(window.PF_DATA[e]):(p[e]||(p[e]=new Promise((t,n)=>{let a=document.createElement("script");a.src=`${u}assets/js/${O[e]}`,a.async=!0,a.onload=()=>window.PF_DATA[e]?t(window.PF_DATA[e]):n(new Error(`no data for ${e}`)),a.onerror=()=>n(new Error(`failed to load data for ${e}`)),document.head.appendChild(a)})),p[e])}var v=_;function W(e){document.querySelectorAll("[data-i18n]").forEach(t=>{let n=i(e,t.getAttribute("data-i18n"));n!==null&&(t.textContent=n)}),document.querySelectorAll("[data-i18n-attr]").forEach(t=>{t.getAttribute("data-i18n-attr").split(";").forEach(n=>{let[a,r]=n.split(":"),c=i(e,r);a&&c!==null&&t.setAttribute(a,c)})}),document.querySelectorAll("[data-lang-href]").forEach(t=>{let n=t.getAttribute("data-lang-href");t.setAttribute("href",n.replace("{lang}",e.lang).replace("{LANG}",e.lang.toUpperCase()))})}function d(e,t){let n=document.getElementById(e);n&&t!==null&&(n.innerHTML=t)}function K(){let e=document.getElementById("project-detail");return e?e.dataset.projectId||new URLSearchParams(window.location.search).get("id"):null}function V(e){document.querySelectorAll(".js-about-text").forEach(n=>n.textContent=e.profile.about),document.querySelectorAll(".js-primary-stack").forEach(n=>n.innerHTML=j(e)),d("skills-groups",document.getElementById("skills-groups")&&b(e)),d("experience-timeline",document.getElementById("experience-timeline")&&y(e)),d("featured-projects",document.getElementById("featured-projects")&&A(e,u)),d("projects-list",document.getElementById("projects-list")&&L(e,u)),d("cv-content",document.getElementById("cv-content")&&x(e));let t=document.getElementById("project-detail");if(t){let n=K(),a=w(e,n,u);if(a===null)t.innerHTML=k(e,u),document.title=`${i(e,"projects.notFoundTitle")} \u2014 ${e.profile.name}`,z();else{t.innerHTML=a;let r=e.projects.find(c=>c.id===n);document.title=`${r.title} \u2014 ${e.profile.name}`}}else{let n=o.dataset.titleKey,a=n&&i(e,n);a&&(document.title=a)}D(),B()}function z(){if(document.querySelector('meta[name="robots"]'))return;let e=document.createElement("meta");e.name="robots",e.content="noindex",document.head.appendChild(e)}function T(){document.querySelectorAll(".lang-btn").forEach(e=>{let t=e.dataset.lang===v;e.classList.toggle("is-active",t),e.setAttribute("aria-pressed",String(t))})}async function F(e,{persist:t=!0,force:n=!1}={}){if(P.includes(e)||(e=h),t&&H(e),!(e===v&&!n)){try{let a=await U(e);v=e,o.lang=e,W(a),V(a)}catch(a){console.warn(a)}T()}}function Y(){document.querySelectorAll(".lang-btn").forEach(e=>{e.addEventListener("click",()=>F(e.dataset.lang))}),T()}function D(){document.querySelectorAll("img[data-fallback]").forEach(e=>{let t=e.closest(".photo-frame, .detail-image-frame");if(!t)return;let n=()=>t.classList.add(e.dataset.fallback);e.complete&&e.naturalWidth===0&&e.currentSrc?n():e.addEventListener("error",n,{once:!0})})}var m=null;function B(){let e=document.querySelectorAll(".reveal:not(.is-visible)");if(!("IntersectionObserver"in window)||window.matchMedia("(prefers-reduced-motion: reduce)").matches){e.forEach(t=>t.classList.add("is-visible"));return}m||(m=new IntersectionObserver(t=>{t.forEach(n=>{n.isIntersecting&&(n.target.classList.add("is-visible"),m.unobserve(n.target))})},{threshold:.12,rootMargin:"0px 0px -40px 0px"})),e.forEach(t=>m.observe(t))}function J(){let e=document.getElementById("nav-toggle"),t=document.getElementById("nav-menu");if(!e||!t)return;let n=a=>{t.classList.toggle("is-open",a),e.setAttribute("aria-expanded",String(a))};e.addEventListener("click",()=>n(!t.classList.contains("is-open"))),t.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>n(!1))),document.addEventListener("keydown",a=>{a.key==="Escape"&&t.classList.contains("is-open")&&(n(!1),e.focus())})}function Q(){document.querySelectorAll("[data-action='print']").forEach(e=>e.addEventListener("click",()=>window.print()))}function S(){document.querySelectorAll(".reveal").forEach(n=>{n.getBoundingClientRect().top<window.innerHeight&&n.classList.add("is-visible")}),o.classList.add("js"),Y(),J(),Q(),D(),B();let e=M(),t=!!document.getElementById("project-detail")&&!o.dataset.projectStatic;(e!==_||t)&&F(e,{persist:!1,force:!0})}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",S):S();})();
