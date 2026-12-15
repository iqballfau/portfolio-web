# Upwork reference (source of truth for wording on the site)

Read by `npm run check:upwork-terms` (`scripts/check-upwork-terms.mjs`). Keep the section
headings and the list/table format; the checker parses them. Values marked `MENUNGGU`
are still waiting for the owner and are reported as warnings, not errors.
No scraping, no API: this file is maintained by hand.

Status: 2026-12-15, filled from the owner's brief; fields marked `MENUNGGU` are open.

## Profile

| Field | Value |
|---|---|
| Title | MENUNGGU |
| Overview | MENUNGGU |
| Positioning | Industrial IoT (IIoT), PLC programming (Siemens S7, Mitsubishi FX5U, Keyence), OT/IT integration, dashboards |
| Client wording | anonymous: "a multinational auto-parts plant" (no company or client names) |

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

## Forbidden terms

None of these may appear in the site content (case-insensitive unless a `re:` pattern
says otherwise). Legal pages (Impressum, Datenschutz) are not scanned.

- `Node-RED`
- `NodeRED`
- `re:/node\s+red/i`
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
- `re:/\bpric(e|es|ing)\b/i`
- `re:/\bPreise?\b/`
- `re:/\bharga\b/i`
- `re:/\btarif(e)?\b/i`
- `re:/\bUSD\b|\bEUR\b|\bIDR\b|\$\s?\d|\d\s?€|€\s?\d|\bRp\.?\s?\d/`

## Hidden names

Company or client names that must never appear on the site. One per line; `MENUNGGU`
means the owner has not named any yet (the employer names in the CV/experience are public).

- MENUNGGU

## Official numbers

Numbers as they are stated on Upwork. When `Upwork value` is filled, the checker requires
that exact value to appear in the site content; when it differs from `Site value`, fix the
site or the Upwork profile (record the conflict in `CONTENT_TODO.md`, do not pick one).

| Key | Site value | Upwork value |
|---|---|---|
| Forging machines (PRJ-02) | 13 | MENUNGGU |
| Parameters per forging machine (PRJ-02) | up to 33 | MENUNGGU |
| External sensors (PRJ-02) | 13 | MENUNGGU |
| Heat treatment machines (PRJ-05) | 9 | MENUNGGU |
| Parameters per heat treatment machine (PRJ-05) | 28 | MENUNGGU |
| Energy measurement points (PRJ-04) | 130 | MENUNGGU |
| Wireless access points (PRJ-07) | 25 | MENUNGGU |
| Manual meter reading saved (PRJ-04) | about 2 hours per day | MENUNGGU |
