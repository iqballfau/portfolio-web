# Content inventory (baseline before the content rewrite)

Baseline: branch `content/case-studies` from `main` @ `c1378a5`, build date 2026-12-13.
Purpose: reference for the consistency audit (Phase 4). Not deployed (`/docs` is blocked).

## Projects (13)

| Code | Id | Period | Company field | Featured (before) | Image | Numbers in source |
|---|---|---|---|---|---|---|
| PRJ-01 | mac-centralized-platform | 04/2026 — Present | PT Musashi Auto Parts Indonesia | yes | yes | – |
| PRJ-02 | press-forging-monitoring | 01/2026 — 04/2026 | PT Musashi Auto Parts Indonesia | yes | yes | 13 machines, 33 parameters/machine (summary) vs. "up to 33" (responsibilities), 13 external sensors |
| PRJ-03 | hatebur-opcua-monitoring | 11/2025 — 01/2026 | PT Musashi Auto Parts Indonesia | yes | yes | S7-1200 |
| PRJ-04 | energy-monitoring-digitalization | 08/2025 — 11/2025 | PT Musashi Auto Parts Indonesia | yes | yes | 130 measurement points, PM5500, ME96SSHB |
| PRJ-05 | heat-treatment-monitoring | 06/2025 — 09/2025 | PT Musashi Auto Parts Indonesia | no | no | 9 machines, 28 parameters/machine, KV-8000, TR-W1000, USR-EG628-GL, USR-W660, AWK-3252A |
| PRJ-06 | amr-system | 03/2025 — 06/2025 | PT Musashi Auto Parts Indonesia | no | yes | – |
| PRJ-07 | wireless-network-infrastructure | 01/2025 — 04/2025 | PT Musashi Auto Parts Indonesia | no | no | 25 access points, AWK-3252A, AWK-1137C |
| PRJ-08 | agv-control-navigation | 01/2025 — 04/2025 | PT Musashi Auto Parts Indonesia | no | no | KV-8000, FX5U, UST-30LC-X01, IV-3 |
| PRJ-09 | smart-building-access-control | 02/2024 — 05/2024 | PT Samudra Teknologi Pertiwi | no | yes | 280 kg lock, Raspberry Pi 4 |
| PRJ-10 | automated-mobile-filing-cabinet | 11/2023 — 02/2024 | PT Samudra Teknologi Pertiwi | no | no | Haiwell AC16S0R, NEMA 23 |
| PRJ-11 | digital-twin-injection-molding | 01/2022 — 08/2022 | PT Biggy Cemerlang (Academic Final Project) | no | yes | FANUC ROBOSHOT α-SiA |
| PRJ-12 | centralized-drainage-system | 06/2021 — 09/2021 | PT Mekar Armada Jaya | no | no | 10 compressors |
| PRJ-13 | spot-welding-temperature-monitoring | 02/2021 — 06/2021 | PT Mekar Armada Jaya | no | no | – |

Numbers are identical across EN/DE/ID in the baseline (only unit spelling differs:
"280kg"/"280 kg", "~2 hours"/"~2 Stunden"/"~2 jam").

## Experience (5 positions, dates and company names are fixed)

| Id | Company (as written) | Period | Quantitative claims |
|---|---|---|---|
| musashi-iot | PT. Musashi Auto Parts Indonesia | 01/2025 — Present | "now the plant's standard reference platform for weekly production evaluation"; 13 forging machines (33 parameters each); 9 heat treatment machines (28 each); ~20% less daily PPC staff workload (AGV); 25 access points; 130-point energy monitoring; ~2 hours/day manual meter reading eliminated; ~10% less daily QC staff workload (AMR) |
| iulb-it | International University of Logistics and Business | 06/2024 — 12/2024 | – |
| samudra-iot | PT. Samudra Teknologi Pertiwi | 11/2023 — 05/2024 | 280 kg lock; qualitative claims without numbers: "reducing entry-point queuing", "reducing document retrieval time" |
| continental-operator | Continental Kft. | 12/2022 — 11/2023 | qualitative: "reducing manufacturing errors and waste" |
| mekar-maintenance | PT. Mekar Armada Jaya | 02/2021 — 09/2021 | 10 compressors, ~1 hour/day manual work eliminated; "reducing risk of … unplanned downtime"; "predictive/preventive maintenance" |

## Entities and terms

- PLC/controllers: Siemens S7-1200 (TIA Portal), Mitsubishi FX5U, Mitsubishi Ethernet-enabled PLCs, Keyence KV-8000, Haiwell AC16S0R, FANUC ROBOSHOT α-SiA.
- Devices: Keyence TR-W1000 recorder, Keyence IV-3 (IV-Navigator), Hokuyo UST-30LC-X01 LiDAR, PM5500, Mitsubishi ME96SSHB, USR-EG628-GL, USR-W660, Moxa AWK-3252A, Moxa AWK-1137C, Raspberry Pi 4, NodeMCU, NEMA 23, UHF RFID.
- Protocols: OPC UA, Modbus RTU/TCP, TCP/IP, REST API/JSON, Industrial Ethernet, Moxa Turbo Roaming.
- Software: Node-RED, Power BI, MSSQL, MySQL, MongoDB, Firebase, Python, PHP, JavaScript, ReactJS, Unity 3D, WebGL, SolidWorks, Flutter/Dart, Linux.
- Platform name: MAC (Musashi Active Connection).

## Conflicts with the Upwork reference

| Where | Text | Upwork rule |
|---|---|---|
| profile.primaryStack, skills, experience.stack, PRJ-01/03/05 tech + PRJ-05 text | "Node-RED" | do not name it; use "Data Gateway" |
| experience mekar-maintenance | "predictive/preventive maintenance" | no predictive-maintenance claims |
| PRJ-04 responsibilities | "anomaly detection" | alerts are "rule-based"; no AI-like claims |
| everywhere | no mention of Ignition SCADA | Upwork positioning names Ignition SCADA |
| PRJ-01…08 company field, PRJ-01 title, experience | "PT Musashi Auto Parts Indonesia", "Musashi Active Connection" | Upwork catalogue is anonymous ("a multinational auto-parts plant"); on the site the employer name was already public |
| experience samudra/continental/mekar | qualitative impact claims implying measured improvement without numbers | no implied quantitative results |

No AI claims, prices, video/catalogue sections or Upwork export files exist in the repo.

## Other observations

- PRJ-02: "33 parameters per machine" (summary, experience) vs. "up to 33" (responsibilities).
- Company spelled "PT" in projects.json and "PT." in experience.json.
- DE voice mixes "Sie" (UI) and "du" (contact heading "Lass uns in Kontakt treten").
