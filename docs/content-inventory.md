# Content inventory (current state)

Updated: 2026-12-15 (after PR #2 merge), branch `content/case-studies`. Baseline before the content rewrite:
`main` @ `c1378a5` (see git history of this file, commit `449d884`).
Used to audit consistency. Not deployed (`/docs` is blocked).

## Projects (13)

| Code | Id | Period | Company field (EN, anonymised) | Format | Image |
|---|---|---|---|---|---|
| PRJ-01 | mac-centralized-platform | 04/2026 — Present | Multinational automotive parts manufacturer | case study (featured) | yes |
| PRJ-02 | press-forging-monitoring | 01/2026 — 04/2026 | Multinational automotive parts manufacturer | case study (featured) | yes |
| PRJ-03 | hatebur-opcua-monitoring | 11/2025 — 01/2026 | Multinational automotive parts manufacturer | brief | yes |
| PRJ-04 | energy-monitoring-digitalization | 08/2025 — 11/2025 | Multinational automotive parts manufacturer | case study (featured) | yes |
| PRJ-05 | heat-treatment-monitoring | 06/2025 — 09/2025 | Multinational automotive parts manufacturer | case study (featured) | no |
| PRJ-06 | amr-system | 03/2025 — 06/2025 | Multinational automotive parts manufacturer | brief | yes |
| PRJ-07 | wireless-network-infrastructure | 01/2025 — 04/2025 | Multinational automotive parts manufacturer | brief | no |
| PRJ-08 | agv-control-navigation | 01/2025 — 04/2025 | Multinational automotive parts manufacturer | brief | no |
| PRJ-09 | smart-building-access-control | 02/2024 — 05/2024 | Automation and IoT solutions company | brief | yes |
| PRJ-10 | automated-mobile-filing-cabinet | 11/2023 — 02/2024 | Automation and IoT solutions company | brief | no |
| PRJ-11 | digital-twin-injection-molding | 01/2022 — 08/2022 | Injection molding company (academic final project) | brief | yes |
| PRJ-12 | centralized-drainage-system | 06/2021 — 09/2021 | Industrial manufacturing company | brief | no |
| PRJ-13 | spot-welding-temperature-monitoring | 02/2021 — 06/2021 | Industrial manufacturing company | brief | no |

## Numbers on the site (identical in DE/EN/ID)

| Number | Where | Source |
|---|---|---|
| 13 forging machines, more than 33 parameters each, 13 external sensors | PRJ-02, experience | owner decision 2026-12-15 ("lebih dari 33"); Upwork says "33 each" (KONFLIK) |
| 9 heat treatment machines, 28 parameters each | PRJ-05, About, experience | projects.json (baseline) |
| 130 energy measurement points | PRJ-04, About, experience | projects.json (baseline) |
| 25 access points | PRJ-07, skills, experience | projects.json (baseline) |
| about 2 hours/day manual meter reading saved | PRJ-04, experience | experience.json (baseline) |
| about 20 % less daily PPC workload | PRJ-08, experience | experience.json (baseline) |
| about 10 % less daily QC workload | PRJ-06, experience | experience.json (baseline) |
| about 1 hour/day manual work saved | PRJ-12, experience | experience.json (baseline) |
| 10 compressors, 280 kg lock | PRJ-12, PRJ-09, experience | baseline |

Spelling per language: "more than 33" / "mehr als 33" / "lebih dari 33"; "about 2 hours per day" / "rund 2 Stunden pro Tag" / "sekitar 2 jam per hari";
"about 20%" / "etwa 20 %" / "sekitar 20%".

## Terms

| Term | DE | EN | ID |
|---|---|---|---|
| Field level | Feldebene | Field level | Field level |
| Data Gateway (software layer into MSSQL) | Data Gateway | Data Gateway | Data Gateway |
| Polling station (KV-8000) | Abfragestation | polling station | polling station |
| Rule-based alarm (PRJ-13) | regelbasierte Grenzwertlogik | rule-based threshold logic | logika threshold rule-based |
| Reference platform (PRJ-01) | Standard-Referenzplattform … für die wöchentliche Produktionsauswertung | standard reference platform for weekly production evaluation | platform acuan standar … untuk evaluasi produksi mingguan |
| Plant (anonymous, About) | multinationales Automobilzulieferwerk | multinational auto-parts plant | pabrik komponen otomotif multinasional |
| Design rationale marker (PRJ-05) | Designbegründung | design rationale | alasan desain |
| Read-only principle (PRJ-01) | Read-only-Prinzip | Read-only principle | Prinsip read-only |
| Rule-based thresholds (PRJ-04) | regelbasierte Grenzwerte | rule-based thresholds | threshold rule-based |
| Central dashboard (PRJ-01) | zentrales Dashboard | central dashboard | central dashboard |
| Company (project pages, anonymous) | Multinationaler Automobilzulieferer | Multinational automotive parts manufacturer | Pabrik komponen otomotif multinasional |
| Degree recognition | Zeugnisbewertung der ZAB … Berufsfachschulebene | credential evaluation by the ZAB … Berufsfachschule (vocational school) level | penyetaraan ijazah oleh ZAB … jenjang Berufsfachschule |

Protocols and products (same in all languages): OPC UA, Modbus RTU/TCP, RS-485 (PRJ-04), Modbus TCP over
Ethernet (PRJ-05), Siemens S7-1200 (TIA Portal), Mitsubishi FX5U, Mitsubishi
ME96SSHB, PM5500, Keyence KV-8000, Keyence TR-W1000, Keyence IV-3/IV-Navigator, Hokuyo
UST-30LC-X01, USR-EG628-GL, USR-W660, Moxa AWK-3252A, Moxa AWK-1137C, Moxa Turbo Roaming,
MSSQL, Power BI, Raspberry Pi 4, NodeMCU, Haiwell AC16S0R, NEMA 23, FANUC ROBOSHOT α-SiA.

Not on the site (checked by `npm run check:upwork-terms`): Node-RED, anomaly detection,
predictive maintenance, AI claims, "high availability", prices. Ignition SCADA removed (not used
in MAC). Hidden site-wide: Biggy Cemerlang, "Musashi Active Connection". Hidden on project pages:
Musashi, Samudra Teknologi, Mekar Armada, Continental, ULBI / Universitas Logistik.

## Entities

- Employers (experience section and CV, real names): PT. Musashi Auto Parts Indonesia,
  Universitas Logistik dan Bisnis Internasional (ULBI), PT. Samudra Teknologi Pertiwi,
  Continental Kft., PT. Mekar Armada Jaya. Project pages: anonymous labels (Company row).
  Education: Bandung Manufacturing Polytechnic (case study at an injection molding company).
- Credentials (CV page): S.Tr.T diploma (link prepared, not rendered: NIK in scan), ZAB
  evaluation (linked), BNSP 2022 and 2020, KRAI 2019 (linked).
- Platform: MAC (no expansion on the site, the name contains the company name).
- Machine maker named: Hatebur (PRJ-03), Atlas Copco (PRJ-12), FANUC (PRJ-11).
- Degree recognition: ZAB (Zentralstelle für ausländisches Bildungswesen, KMK), Bonn,
  08.07.2026.
- Links: GitHub, LinkedIn, Upwork (`upwork.com/freelancers/~01a6890c4b106bbdfa`).

## Placeholders owned by the site owner

- `assets/documents/Iqbal-Fauzan_CV_{DE,EN,ID}.pdf` placeholders, `cvPdfPlaceholder: true`
  (reprinted from `cv.html` on 2026-12-15; the CV on Google Drive is not used yet, see
  `CONTENT_TODO.md`).
- `docs/upwork-reference.md`: catalog sample video/PDF `MENUNGGU`; two `KONFLIK` rows.
- Project images `assets/images/pictpro/PRJ-*.webp`: embedded text not yet aligned.

Set (no longer a placeholder): `profile.json` → `introVideo.url` = `https://youtu.be/AKFCfyCZTvQ`,
thumbnail `assets/images/video/intro-thumb-{640,1280}.webp`; `education.json` →
`recognition.linkPublic: true` (ZAB document link shown).
