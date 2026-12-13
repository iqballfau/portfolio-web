/* =========================================================
   Contact obfuscation (phone, e-mail).
   Plain values never appear in the generated HTML or JS data:
   the build writes them base64-encoded and reversed into
   data-contact; src/js/main.js decodes them on load. Without JS
   a <noscript> shows a human-readable but obfuscated form
   ("name [at] domain [dot] tld", "+62 · 812 · …").
   Not a security boundary — it only keeps simple scrapers away.
   ========================================================= */
import { escapeHtml as e } from "../js/render.js";

export function encodeContact(value) {
  return Buffer.from([...String(value)].reverse().join(""), "utf8").toString("base64");
}

export function obfuscate(kind, value) {
  const v = String(value);
  if (kind === "email") return v.replace("@", " [at] ").replace(/\./g, " [dot] ");
  return v.trim().split(/\s+/).join(" · ");
}

/* Inline text: <span data-contact=…><noscript>obfuscated</noscript></span> */
export function contactText(kind, value) {
  return `<span class="js-contact" data-contact="${encodeContact(value)}" data-kind="${kind}"><noscript>${e(obfuscate(kind, value))}</noscript></span>`;
}

/* Link whose visible text is the contact itself (mailto:/tel:). */
export function contactLink(kind, value) {
  return `<a class="js-contact" data-contact="${encodeContact(value)}" data-kind="${kind}" data-link="true"><noscript>${e(obfuscate(kind, value))}</noscript></a>`;
}

/* Attributes for a button-like link with its own label; href is set by
   JS (fallback: an in-page anchor showing the <noscript> address). */
export function contactHrefAttrs(kind, value, fallbackHref) {
  return `href="${e(fallbackHref)}" data-contact="${encodeContact(value)}" data-kind="${kind}" data-href-only="true"`;
}
