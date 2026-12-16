# Upwork reference (source of truth for wording on the site)

Read by `npm run check:upwork-terms` (`scripts/check-upwork-terms.mjs`). Keep the section
headings and the list/table format; the checker parses them. Values marked `MENUNGGU`
are still waiting for the owner, values marked `KONFLIK` are documented conflicts (both
are reported as warnings, not errors); `—` means "not stated on Upwork" (not checked).
No scraping: this file is maintained by hand. The Upwork values below were read once from
the owner's own Upwork profile on 2026-12-15 and summarised here, not copied into the site.

Status: 2026-12-15.

CV sync (2026-12-15): the site content (headline, About, experience, skills, education,
certificates, languages, project metrics) follows the owner's CV in the private repository
`cv-master` (`cv/CV_Iqbal_Fauzan_OT-IT.docx` = `cv/cv-a-public.json`, v1.0.0, commit
3111362). Where the CV and this file differ, the CV wins for facts and numbers; the site
rules below (forbidden terms, hidden names) still apply. Kept off the site although in the
CV: "predictive maintenance", "PT Biggy Cemerlang", the expansion of "MAC". Node-RED is shown
since 2026-12-16 (profile standard `STANDAR_PROFIL.md` and `PROJECT_HISTORY.md` in `cv-master`:
PRJ-01, PRJ-03, PRJ-05). Phone number, certificate files and the credential-evaluation letter
are not published anywhere on the site.

## Profile

| Field | Value |
|---|---|
| Profile URL | https://www.upwork.com/freelancers/~01a6890c4b106bbdfa (linked in the site's contact section and in `sameAs`) |
| Title | Industrial IoT Engineer, PLC to Dashboard, OPC UA, Modbus, MQTT (as on Upwork, 2026-12-15) |
| Overview | Summary: connects Siemens S7, Mitsubishi FX5U and Keyence KV-8000 machines to live dashboards without replacing the existing equipment; results from a multinational auto-parts plant; small first steps (integration plan, PLC → gateway → database, dashboard MVP). |
| Positioning | Industrial IoT (IIoT), PLC programming (Siemens S7, Mitsubishi FX5U, Keyence), OT/IT integration, dashboards |
| Client wording | anonymous: "a multinational auto-parts plant" on project pages; employer names only in the experience section and on the CV |
| Main focus | Full-time role first; the freelance side is built up step by step. |
| Freelance services | PLC-to-dashboard integration; machine data acquisition and monitoring; alerts and workflows; integration planning. |
| Collaboration model | Remote. The partner prepares the PLC side and the database interface; I take over from the gateway onwards: gateway → database → dashboard → alerts. |

Credentials (site follows the documents, 2026-12-15): KRAI honorable mention 2019 (same
as Upwork); BNSP "Electrical Maintenance Junior Engineer" issued 17.10.2022 (Upwork:
12/2021, fix on Upwork); BNSP Complex Industrial Electrical Maintenance 2020 (same as Upwork).

Differences between the Upwork overview and the site (decide on the Upwork side, not here):
Upwork lists Python edge gateways (no project source on
the site yet) and "22+ machines (33 parameters each)" (see Official numbers). MQTT now has a
source (CV: technologies at the current employer and at the IoT/automation role 11/2023–05/2024)
and is shown on the site. Upwork title "Industrial IoT Engineer …" vs. site/CV headline
"OT/IT Integration Engineer": align on Upwork if wanted.

## Catalog

| Key | Name | Sample video | PDF |
|---|---|---|---|
| A | PLC/Meter Data → Live Dashboard | MENUNGGU | MENUNGGU |
| B | PLC-to-Dashboard Integration Plan | MENUNGGU | MENUNGGU |
| C | Rule-Based PLC Machine Alerts | MENUNGGU | MENUNGGU |

The catalog is not shown on the site yet. If it is added, use exactly these names.

## Required terms

Each must appear somewhere in the site content (`re:` = regular expression).

- `Data Gateway`
- `re:/rule-based|regelbasiert/i`
- `re:/read-only/i`
- `upwork.com/freelancers/~01a6890c4b106bbdfa`

## Forbidden terms

None of these may appear in the site content (case-insensitive unless a `re:` pattern
says otherwise). Legal pages (Impressum, Datenschutz) are not scanned.

- `anomaly detection`
- `Anomalieerkennung`
- `deteksi anomali`
- `predictive maintenance`
- `prädiktive Instandhaltung`
- `vorausschauende Instandhaltung`
- `perawatan prediktif`
- `re:/\bAI\b/`
- `re:/\bKI\b/`
- `artificial intelligence`
- `künstliche Intelligenz`
- `kecerdasan buatan`
- `machine learning`
- `high availability`
- `Hochverfügbarkeit`
- `re:/\bpric(e|es|ing)\b/i`
- `re:/\bPreise?\b/`
- `re:/\bharga\b/i`
- `re:/\btarif(e)?\b/i`
- `re:/\bUSD\b|\bEUR\b|\bIDR\b|\$\s?\d|\d\s?€|€\s?\d|\bRp\.?\s?\d/`

## Hidden names

Names that must never appear anywhere on the site. Legal pages are not scanned.

- Biggy Cemerlang
- Musashi Active Connection

## Hidden names (project pages)

Hidden as on Upwork (owner decision 2026-12-15: "iya sembunyikan"). Checked in
`src/data/projects.json` and the project pages only. The employer names in the experience
section and on the CV are real data and stay public (owner decision 2026-12-15, after the
go-live of PR #3).

- Musashi
- Samudra Teknologi
- Mekar Armada
- `re:/\bContinental\b/`
- `re:/\bULBI\b/`
- Universitas Logistik
- International University of Logistics

## Official numbers

Numbers as they are stated on Upwork. When `Upwork value` is a value, the checker requires
it to appear in the site content and to equal `Site value`. `KONFLIK` = documented in
`CONTENT_TODO.md`, the site follows the owner's decision. `Upwork wording` is for reference.

| Key | Site value | Upwork value | Upwork wording |
|---|---|---|---|
| Forging machines (PRJ-02) | 13 | 13 | "13 forging machines" |
| Parameters per forging machine (PRJ-02) | 33 | 33 | "33 parameters each" (also CV v1.0.0) |
| External sensors (PRJ-02) | 13 | — | |
| Heat treatment machines (PRJ-05) | 9 | — | |
| Parameters per heat treatment machine (PRJ-05) | 28 | — | |
| Machines on one dashboard | 13 forging + 9 heat treatment | KONFLIK: Upwork "22+ machines (33 parameters each)", heat treatment has 28 each (CV: "22 production machines", 13 × 33 + 9 × 28) | "22+ machines (33 parameters each)" |
| Energy measurement points (PRJ-04) | 130 | 130 | "130-point plant-wide energy monitoring" |
| Wireless access points (PRJ-07) | 25 | 25 | "25-AP industrial wireless network" |
| Manual meter reading saved (PRJ-04) | 2 h/day | 2 h/day | "~2 hrs/day" (CV: "2 h/day") |
