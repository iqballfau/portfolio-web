/* =========================================================
   Legal pages for the German market: Impressum (§ 5 DDG) and
   Datenschutzerklärung (DSGVO). All owner-specific values come
   from src/data/legal.json — fill that file, not this template.

   Body text is German only (the legally relevant version);
   navigation and footer follow the selected language. Technical
   statements describe this codebase as built: Cloudflare hosting,
   no cookies, no tracking unless declared in legal.json, self-
   hosted fonts, localStorage used only for the language choice.
   This is not legal advice; have the text reviewed before go-live.
   ========================================================= */
import { escapeHtml as e, t } from "../js/render.js";
import { i18n } from "./layout.mjs";
import { contactLink, contactText } from "./contact.mjs";

/* Required fields of legal.json (dotted paths). phone is optional. */
export const LEGAL_REQUIRED = [
  "name",
  "address.street",
  "address.postalCodeCity",
  "address.country",
  "email",
  "analytics",
  "hosting.provider",
  "hosting.address",
];

const get = (obj, path) => path.split(".").reduce((a, k) => (a == null ? a : a[k]), obj);
const isMissing = (v) => v == null || String(v).trim() === "" || /PLATZHALTER/i.test(String(v));

export function missingLegalFields(legal) {
  return LEGAL_REQUIRED.filter((f) => isMissing(get(legal, f)));
}

/* Value or a visible placeholder marker. */
function v(legal, path, hint) {
  const val = get(legal, path);
  return isMissing(val)
    ? `<mark class="placeholder">[PLATZHALTER: ${e(hint)} — src/data/legal.json → ${e(path)}]</mark>`
    : e(val);
}

function legalShell(d, ctx, legal, { label, headingKey, body }) {
  const draft = missingLegalFields(legal).length > 0;
  return `
    <main id="main" tabindex="-1">
      <section class="relative overflow-hidden">
        <div class="grid-blueprint absolute inset-0 h-full pointer-events-none" aria-hidden="true"></div>
        <div class="relative max-w-3xl mx-auto px-6 pt-20 pb-24 md:pt-28 md:pb-32">
          <span class="section-label">${e(label)}</span>
          ${i18n(d, headingKey, "h1", 'class="font-display text-3xl md:text-5xl font-medium mb-4"')}
          ${i18n(d, "legal.note", "p", 'class="text-sm text-inkmuted mb-10"')}
          <div class="legal" lang="de">
            ${draft ? `<p class="legal-draft"><mark class="placeholder">[ENTWURF: Platzhalter in src/data/legal.json ausfüllen, dann npm run build:production]</mark></p>` : ""}
            ${body}
          </div>
        </div>
      </section>
    </main>`;
}

function emailLine(legal) {
  return isMissing(legal.email) ? v(legal, "email", "E-Mail-Adresse") : contactLink("email", legal.email);
}

function impressum(d, ctx, legal) {
  return {
    titleKey: "meta.imprint.title",
    title: t(d, "meta.imprint.title"),
    description: t(d, "meta.imprint.description"),
    noindex: missingLegalFields(legal).length > 0,
    body: legalShell(d, ctx, legal, {
      label: "LEGAL.01 — IMPRESSUM",
      headingKey: "footer.imprint",
      body: `
            <h2>Angaben gemäß § 5 DDG</h2>
            <p>
              ${v(legal, "name", "Vor- und Nachname")}<br />
              ${v(legal, "address.street", "Straße und Hausnummer")}<br />
              ${v(legal, "address.postalCodeCity", "PLZ und Ort")}<br />
              ${v(legal, "address.country", "Land")}
            </p>

            <h2>Kontakt</h2>
            <p>
              E-Mail: ${emailLine(legal)}${legal.phone ? `<br />\n              Telefon: ${contactText("phone", legal.phone)}` : ""}
            </p>

            <h2>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h2>
            <p>${v(legal, "name", "Vor- und Nachname")}, Anschrift wie oben</p>

            <h2>Haftung für Links</h2>
            <p>
              Diese Website enthält Links zu externen Websites Dritter (z. B. GitHub, LinkedIn), auf deren
              Inhalte ich keinen Einfluss habe. Für die Inhalte der verlinkten Seiten ist stets der jeweilige
              Anbieter oder Betreiber verantwortlich.
            </p>`,
    }),
  };
}

function analyticsParagraph(legal) {
  const a = legal.analytics;
  if (isMissing(a)) return `<p>${v(legal, "analytics", '"none" oder Name des Statistikdienstes')}</p>`;
  if (/^none$/i.test(String(a).trim())) {
    return `<p>Diese Website setzt keine Cookies und verwendet keine Analyse- oder Tracking-Dienste.</p>`;
  }
  return `<p>
              Diese Website setzt keine Cookies. Zur Reichweitenmessung wird ${e(a)} eingesetzt; Einzelheiten
              entnehmen Sie bitte der Datenschutzerklärung des Anbieters.
            </p>`;
}

function datenschutz(d, ctx, legal) {
  return {
    titleKey: "meta.privacy.title",
    title: t(d, "meta.privacy.title"),
    description: t(d, "meta.privacy.description"),
    noindex: missingLegalFields(legal).length > 0,
    body: legalShell(d, ctx, legal, {
      label: "LEGAL.02 — DATENSCHUTZ",
      headingKey: "meta.privacy.heading",
      body: `
            <h2>1. Verantwortlicher</h2>
            <p>
              ${v(legal, "name", "Vor- und Nachname")}<br />
              ${v(legal, "address.street", "Straße und Hausnummer")}, ${v(legal, "address.postalCodeCity", "PLZ und Ort")}, ${v(legal, "address.country", "Land")}<br />
              E-Mail: ${emailLine(legal)}
            </p>

            <h2>2. Hosting und Server-Logfiles</h2>
            <p>
              Diese Website wird als statische Website über ${v(legal, "hosting.provider", "Hosting-Anbieter")}
              (${v(legal, "hosting.address", "Anschrift des Hosting-Anbieters")}) ausgeliefert. Beim Aufruf einer Seite
              verarbeitet der Anbieter technisch notwendige Verbindungsdaten (insbesondere IP-Adresse, Datum und
              Uhrzeit, aufgerufene URL, Referrer und Browser-Kennung), um die Seite auszuliefern und vor Missbrauch
              zu schützen. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Der Anbieter kann diese Daten auch
              außerhalb der EU, insbesondere in den USA, verarbeiten.
            </p>

            <h2>3. Cookies, Analyse und lokale Speicherung</h2>
            ${analyticsParagraph(legal)}
            <p>
              Die gewählte Anzeigesprache wird ausschließlich lokal in Ihrem Browser (localStorage, Schlüssel
              „lang“) gespeichert und nicht an einen Server übertragen. Sie können den Eintrag jederzeit über die
              Browsereinstellungen löschen.
            </p>

            <h2>4. Schriftarten</h2>
            <p>
              Alle Schriftarten werden von diesem Server geladen. Es werden keine Verbindungen zu Servern von
              Google oder anderen Schriftanbietern aufgebaut.
            </p>

            <h2>5. Kontakt per E-Mail</h2>
            <p>
              Wenn Sie mich per E-Mail kontaktieren, werden Ihre Angaben zur Bearbeitung der Anfrage verarbeitet
              (Art. 6 Abs. 1 lit. b bzw. lit. f DSGVO) und gelöscht, sobald sie dafür nicht mehr erforderlich sind.
            </p>

            <h2>6. Externe Links</h2>
            <p>
              Links zu GitHub und LinkedIn werden erst beim Anklicken aufgerufen; erst dann werden Daten an den
              jeweiligen Anbieter übertragen.
            </p>

            <h2>7. Ihre Rechte</h2>
            <p>
              Sie haben das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung (Art. 16), Löschung (Art. 17),
              Einschränkung der Verarbeitung (Art. 18), Datenübertragbarkeit (Art. 20) und Widerspruch (Art. 21)
              sowie das Recht auf Beschwerde bei einer Datenschutz-Aufsichtsbehörde (Art. 77 DSGVO).
            </p>

            <p class="text-sm text-inkmuted">Stand: <time datetime="${ctx.buildDate}">${ctx.buildDate}</time></p>`,
    }),
  };
}

export const legalPages = [
  { file: "impressum.html", page: "imprint", path: "/impressum", fn: impressum, legal: true },
  { file: "datenschutz.html", page: "privacy", path: "/datenschutz", fn: datenschutz, legal: true },
];
