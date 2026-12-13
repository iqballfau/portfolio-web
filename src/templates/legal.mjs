/* =========================================================
   Legal pages for the German market: Impressum (§ 5 DDG) and
   Datenschutzerklärung (DSGVO). Body text is German only (the
   legally relevant version); navigation and footer still follow
   the selected language.

   ⚠ TEMPLATE — every [PLATZHALTER …] must be completed by the site
   owner and the text should be reviewed before publishing. This is
   not legal advice. The technical statements (hosting, no cookies,
   self-hosted fonts, localStorage) describe this codebase as built.
   ========================================================= */
import { escapeHtml as e, t } from "../js/render.js";
import { i18n } from "./layout.mjs";
import { contactLink } from "./contact.mjs";

const ph = (text) => `<mark class="placeholder">[PLATZHALTER: ${e(text)}]</mark>`;

function legalShell(d, ctx, { label, headingKey, body }) {
  return `
    <main id="main" tabindex="-1">
      <section class="relative overflow-hidden">
        <div class="grid-blueprint absolute inset-0 h-full pointer-events-none" aria-hidden="true"></div>
        <div class="relative max-w-3xl mx-auto px-6 pt-20 pb-24 md:pt-28 md:pb-32">
          <span class="section-label">${e(label)}</span>
          ${i18n(d, headingKey, "h1", 'class="font-display text-3xl md:text-5xl font-medium mb-4"')}
          ${i18n(d, "legal.note", "p", 'class="text-sm text-inkmuted mb-10"')}
          <div class="legal" lang="de">
            <p class="legal-draft">${ph("Vorlage — vor Veröffentlichung alle Platzhalter ausfüllen und Text prüfen lassen; danach diesen Hinweis entfernen")}</p>
            ${body}
          </div>
        </div>
      </section>
    </main>`;
}

function impressum(d, ctx) {
  const p = d.profile;
  return {
    titleKey: "meta.imprint.title",
    title: t(d, "meta.imprint.title"),
    description: t(d, "meta.imprint.description"),
    body: legalShell(d, ctx, {
      label: "LEGAL.01 — IMPRESSUM",
      headingKey: "footer.imprint",
      body: `
            <h2>Angaben gemäß § 5 DDG</h2>
            <p>
              ${e(p.name)}<br />
              ${ph("Straße und Hausnummer")}<br />
              ${ph("PLZ und Ort")}<br />
              ${ph("Land")}
            </p>

            <h2>Kontakt</h2>
            <p>
              E-Mail: ${contactLink("email", p.email)}<br />
              Telefon: ${ph("optional — Telefonnummer oder Zeile entfernen")}
            </p>

            <h2>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h2>
            <p>${e(p.name)}, Anschrift wie oben</p>

            <h2>Haftung für Links</h2>
            <p>
              Diese Website enthält Links zu externen Websites Dritter (z. B. GitHub, LinkedIn), auf deren
              Inhalte ich keinen Einfluss habe. Für die Inhalte der verlinkten Seiten ist stets der jeweilige
              Anbieter oder Betreiber verantwortlich. Bei Bekanntwerden von Rechtsverletzungen werden derartige
              Links umgehend entfernt.
            </p>`,
    }),
  };
}

function datenschutz(d, ctx) {
  const p = d.profile;
  return {
    titleKey: "meta.privacy.title",
    title: t(d, "meta.privacy.title"),
    description: t(d, "meta.privacy.description"),
    body: legalShell(d, ctx, {
      label: "LEGAL.02 — DATENSCHUTZ",
      headingKey: "meta.privacy.heading",
      body: `
            <h2>1. Verantwortlicher</h2>
            <p>
              ${e(p.name)}<br />
              ${ph("Anschrift wie im Impressum")}<br />
              E-Mail: ${contactLink("email", p.email)}
            </p>

            <h2>2. Hosting und Server-Logfiles</h2>
            <p>
              Diese Website wird über Cloudflare (Cloudflare, Inc., 101 Townsend St., San Francisco, CA 94107, USA)
              ausgeliefert. Beim Aufruf der Seiten verarbeitet Cloudflare technisch notwendige Verbindungsdaten
              (insbesondere IP-Adresse, Datum und Uhrzeit, aufgerufene URL, Referrer, Browser-Kennung), um die Website
              auszuliefern und vor Angriffen zu schützen. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO
              (berechtigtes Interesse an einer sicheren und stabilen Bereitstellung). Eine Übermittlung in die USA
              erfolgt auf Grundlage des EU-US Data Privacy Framework, ${ph("Zertifizierung von Cloudflare und Auftragsverarbeitungsvertrag (DPA) prüfen")}.
            </p>
            <p>${ph("Angeben, ob Cloudflare Web Analytics oder andere Statistikdienste aktiviert sind — sonst diesen Satz entfernen")}</p>

            <h2>3. Keine Cookies, kein Tracking</h2>
            <p>
              Diese Website setzt keine Cookies und verwendet keine Analyse- oder Tracking-Dienste. Die gewählte
              Anzeigesprache wird ausschließlich lokal in Ihrem Browser (localStorage, Schlüssel „lang“) gespeichert
              und nicht an einen Server übertragen. Die Speicherung ist für die von Ihnen gewünschte Sprachwahl
              unbedingt erforderlich (§ 25 Abs. 2 Nr. 2 TDDDG). Sie können den Eintrag jederzeit über die
              Browsereinstellungen löschen.
            </p>

            <h2>4. Schriftarten</h2>
            <p>
              Alle Schriftarten werden lokal von diesem Server geladen. Es findet keine Verbindung zu Servern von
              Google oder anderen Schriftanbietern statt.
            </p>

            <h2>5. Kontakt per E-Mail</h2>
            <p>
              Wenn Sie mich per E-Mail kontaktieren, werden Ihre Angaben zur Bearbeitung der Anfrage verarbeitet
              (Art. 6 Abs. 1 lit. b DSGVO bei Anfragen zu einer Zusammenarbeit oder Anstellung, sonst lit. f) und
              gelöscht, sobald sie nicht mehr erforderlich sind und keine gesetzlichen Aufbewahrungspflichten
              entgegenstehen.
            </p>

            <h2>6. Externe Links</h2>
            <p>
              Links zu GitHub und LinkedIn werden erst beim Anklicken aufgerufen; erst dann werden Daten an den
              jeweiligen Anbieter übertragen. Es gelten dessen Datenschutzbestimmungen.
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
  { file: "impressum.html", page: "imprint", path: "/impressum", fn: impressum, noindex: true },
  { file: "datenschutz.html", page: "privacy", path: "/datenschutz", fn: datenschutz, noindex: true },
];
