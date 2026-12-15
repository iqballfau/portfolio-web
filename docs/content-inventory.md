# Content inventory (current state)

Updated: 2026-12-15, branch `content/case-studies`. Baseline before the content rewrite:
`main` @ `c1378a5` (see git history of this file, commit `449d884`).
Used to audit consistency. Not deployed (`/docs` is blocked).

## Projects (13)

| Code | Id | Period | Company field | Format | Image |
|---|---|---|---|---|---|
| PRJ-01 | mac-centralized-platform | 04/2026 — Present | PT. Musashi Auto Parts Indonesia | case study (featured) | yes |
| PRJ-02 | press-forging-monitoring | 01/2026 — 04/2026 | PT. Musashi Auto Parts Indonesia | case study (featured) | yes |
| PRJ-03 | hatebur-opcua-monitoring | 11/2025 — 01/2026 | PT. Musashi Auto Parts Indonesia | brief | yes |
| PRJ-04 | energy-monitoring-digitalization | 08/2025 — 11/2025 | PT. Musashi Auto Parts Indonesia | case study (featured) | yes |
| PRJ-05 | heat-treatment-monitoring | 06/2025 — 09/2025 | PT. Musashi Auto Parts Indonesia | case study (featured) | no |
| PRJ-06 | amr-system | 03/2025 — 06/2025 | PT. Musashi Auto Parts Indonesia | brief | yes |
| PRJ-07 | wireless-network-infrastructure | 01/2025 — 04/2025 | PT. Musashi Auto Parts Indonesia | brief | no |
| PRJ-08 | agv-control-navigation | 01/2025 — 04/2025 | PT. Musashi Auto Parts Indonesia | brief | no |
| PRJ-09 | smart-building-access-control | 02/2024 — 05/2024 | PT. Samudra Teknologi Pertiwi | brief | yes |
| PRJ-10 | automated-mobile-filing-cabinet | 11/2023 — 02/2024 | PT. Samudra Teknologi Pertiwi | brief | no |
| PRJ-11 | digital-twin-injection-molding | 01/2022 — 08/2022 | PT. Biggy Cemerlang (Academic Final Project) | brief | yes |
| PRJ-12 | centralized-drainage-system | 06/2021 — 09/2021 | PT. Mekar Armada Jaya | brief | no |
| PRJ-13 | spot-welding-temperature-monitoring | 02/2021 — 06/2021 | PT. Mekar Armada Jaya | brief | no |

## Numbers on the site (identical in DE/EN/ID)

| Number | Where | Source |
|---|---|---|
| 13 forging machines, up to 33 parameters each, 13 external sensors | PRJ-02, About, experience | projects.json (baseline) |
| 9 heat treatment machines, 28 parameters each | PRJ-05, About, experience | projects.json (baseline) |
| 130 energy measurement points | PRJ-04, About, experience | projects.json (baseline) |
| 25 access points | PRJ-07, skills, experience | projects.json (baseline) |
| about 2 hours/day manual meter reading saved | PRJ-04, experience | experience.json (baseline) |
| about 20 % less daily PPC workload | PRJ-08, experience | experience.json (baseline) |
| about 10 % less daily QC workload | PRJ-06, experience | experience.json (baseline) |
| about 1 hour/day manual work saved | PRJ-12, experience | experience.json (baseline) |
| 10 compressors, 280 kg lock | PRJ-12, PRJ-09, experience | baseline |

Spelling per language: "about 2 hours per day" / "rund 2 Stunden pro Tag" / "sekitar 2 jam per hari";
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

Protocols and products (same in all languages): OPC UA, Modbus RTU/TCP, RS-485 (PRJ-04,
pending confirmation), Siemens S7-1200 (TIA Portal), Mitsubishi FX5U, Mitsubishi
ME96SSHB, PM5500, Keyence KV-8000, Keyence TR-W1000, Keyence IV-3/IV-Navigator, Hokuyo
UST-30LC-X01, USR-EG628-GL, USR-W660, Moxa AWK-3252A, Moxa AWK-1137C, Moxa Turbo Roaming,
MSSQL, Power BI, Raspberry Pi 4, NodeMCU, Haiwell AC16S0R, NEMA 23, FANUC ROBOSHOT α-SiA.

Not on the site (checked by `npm run check:upwork-terms`): Node-RED, anomaly detection,
predictive maintenance, AI claims, prices. Ignition SCADA removed (not used in MAC).

## Entities

- Employers (experience, unchanged): PT. Musashi Auto Parts Indonesia, International
  University of Logistics and Business, PT. Samudra Teknologi Pertiwi, Continental Kft.,
  PT. Mekar Armada Jaya. Education: Bandung Manufacturing Polytechnic (case study PT. Biggy
  Cemerlang).
- Platform: MAC (Musashi Active Connection).
- Machine maker named: Hatebur (PRJ-03), Atlas Copco (PRJ-12), FANUC (PRJ-11).

## Placeholders owned by the site owner

- `src/data/profile.json` → `introVideo.url` = `YOUTUBE_URL_PLACEHOLDER` (not rendered).
- `assets/documents/Iqbal-Fauzan_CV_{DE,EN,ID}.pdf` placeholders, `cvPdfPlaceholder: true`.
- `docs/upwork-reference.md` fields marked `MENUNGGU`.
