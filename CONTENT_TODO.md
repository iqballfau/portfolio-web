# CONTENT_TODO: pertanyaan konfirmasi dan pekerjaan pemilik

Tidak ikut deploy (`*.md` dikecualikan, `/CONTENT_TODO.md` dialihkan ke `/404`).
Status: **SELESAI**, **MENUNGGU SAYA** (menunggu pemilik), **DITUNDA**. Tanggal = perubahan status terakhir.
Setiap item berisi lokasi, masalah, pertanyaan tertutup, dan versi aman yang sekarang tayang.

## Menunggu pemilik: aset dan data

1. **URL video perkenalan YouTube** · MENUNGGU SAYA · 2026-12-15
   - Lokasi: `src/data/profile.json` → `introVideo.url` (sekarang `YOUTUBE_URL_PLACEHOLDER`).
   - Langkah: isi URL watch/`youtu.be`/embed, lalu `npm run build && npm run verify`. Link "Auf YouTube ansehen" muncul di bagian About (teks: `ui.json` → `about.video`).
   - Tayang sekarang: tidak ada blok video (placeholder tidak dirender; verify mengeceknya).
2. **PDF CV final (DE/EN/ID)** · MENUNGGU SAYA · 2026-12-15
   - Lokasi: `assets/documents/Iqbal-Fauzan_CV_DE.pdf`, `…_EN.pdf`, `…_ID.pdf`; flag `cvPdfPlaceholder` di `scripts/site.config.mjs`.
   - Langkah: ganti ketiga file dengan nama yang sama, set `cvPdfPlaceholder: false`, jalankan `npm run build && npm run verify` (verify menolak file yang hilang dan memeriksa pola tanggal lahir di PDF), lalu klik "Lebenslauf herunterladen" di DE/EN/ID. Setelah itu jangan jalankan `npm run pdf` (dilindungi, kecuali `-- --overwrite`).
   - Tayang sekarang: PDF placeholder hasil cetak `cv.html` (verify: peringatan, bukan error).
3. **Teks di dalam gambar proyek** · MENUNGGU SAYA · 2026-12-15
   - Lokasi: `assets/images/pictpro/PRJ-*.webp` (infografis dengan teks tertanam; tidak diperiksa oleh agen sesuai arahan).
   - Langkah: setelah teks situs final, periksa apakah gambar memuat Node-RED, nama perusahaan, angka atau istilah yang berbeda dari situs; ganti original di `src/images/originals/assets/images/pictpro/PRJ-xx.png`, lalu `npm run images && npm run build`.
4. **Gambar proyek yang belum ada** · MENUNGGU SAYA · 2026-12-15 (menunggu teks final)
   - PRJ-05 Heat treatment (studi kasus): diagram alur Mitsubishi PLC/recorder → USR gateway → KV-8000 → Moxa WLAN → Data Gateway → MSSQL → MAC/Power BI.
   - PRJ-07 Wireless: denah/topologi access point (tanpa detail jaringan internal).
   - PRJ-08 AGV: foto AGV atau diagram kontrol (KV-8000, LiDAR, IV-3, Line Call).
   - PRJ-10 Lemari arsip: foto mekanisme atau antarmuka web.
   - PRJ-12 Drainase kompresor: foto panel NodeMCU/solenoid valve.
   - PRJ-13 Spot welding: foto sensor/alarm.
   - Tayang sekarang: tanpa gambar (figure tidak dirender; verify lolos).
5. **Acuan Upwork** · MENUNGGU SAYA · 2026-12-15
   - Lokasi: `docs/upwork-reference.md` → Title, Overview, video/PDF katalog A/B/C, nama tersembunyi, kolom "Upwork value" di Official numbers.
   - Langkah: isi dari profil Upwork, jalankan `npm run check:upwork-terms`. Bila angka situs ≠ Upwork, checker gagal; catat konfliknya di sini, jangan memilih sendiri.

## Menunggu pemilik: konfirmasi konten

### Umum

1. **Prinsip read-only / non-intrusive** · MENUNGGU SAYA · 2026-12-15
   - Masalah: tidak ada sumber bahwa koneksi mesin selalu hanya membaca (PRJ-03 mengonfigurasi S7-1200 sebagai OPC UA server).
   - Pertanyaan: "akses baca tanpa mengubah program mesin produksi" adalah prinsip proyek Anda? **Ya / Tidak / hanya di proyek: …**
   - Tayang sekarang: tidak ada janji read-only (rasional PRJ-05 hanya menyebut pemisahan polling).
2. **Anonimkan nama perusahaan di halaman proyek** · MENUNGGU SAYA · 2026-12-15
   - Lokasi: `projects.json` → `company` (PRJ-01…08 "PT. Musashi Auto Parts Indonesia"), judul PRJ-01 "MAC – Musashi Active Connection".
   - Pertanyaan: ganti dengan "Pabrik komponen otomotif multinasional" dan MAC tanpa kepanjangan? **Ya / Tidak**
   - Tayang sekarang: nama perusahaan di baris "Unternehmen" dan judul PRJ-01; teks About/studi kasus anonim.
3. **DE "heute" vs "bis heute"** · MENUNGGU SAYA · 2026-12-15
   - Pertanyaan: **"heute"** atau **"bis heute"**? Tayang sekarang: "heute".

### PRJ-01 MAC

1. **Sub-project MAC** · MENUNGGU SAYA · 2026-12-15
   - Pertanyaan: PRJ-06 (AMR) termasuk MAC? **Ya / Tidak**. PRJ-07 (wireless)? **Ya / Tidak**. PRJ-08 (AGV)? **Ya / Tidak**
   - Tayang sekarang: "antara lain forging, heat treatment, energi".

### PRJ-02 Press forging

1. **33 parameter** · MENUNGGU SAYA · 2026-12-15
   - Masalah: sumber lama "33 per machine" vs "up to 33"; angka Upwork belum ada di `docs/upwork-reference.md`.
   - Pertanyaan: semua 13 mesin tepat 33 parameter (**a**) atau hingga 33 (**b**)? Angka di Upwork: **…**
   - Tayang sekarang: "hingga 33".
2. **Alasan set parameter seragam** · MENUNGGU SAYA · 2026-12-15
   - Pertanyaan: alasan "supaya sebanding di dashboard" benar? **Ya / Tidak**
3. **Data Gateway di PRJ-02** · MENUNGGU SAYA · 2026-12-15
   - Masalah: sumber hanya menyebut "MAC data pipeline"; tidak tercatat apakah data forging lewat Data Gateway.
   - Pertanyaan: data forging melewati Data Gateway → MSSQL? **Ya / Tidak**
   - Tayang sekarang: "data pipeline MAC" tanpa menyebut Data Gateway.

### PRJ-03 Hatebur OPC UA

1. **Kondisi awal** · MENUNGGU SAYA · 2026-12-15
   - Pertanyaan: "belum ada interface terstandar" dan "ada gangguan komunikasi" benar? **Ya / Tidak**

### PRJ-04 Monitoring energi

1. **Rule-based threshold** · MENUNGGU SAYA · 2026-12-15
   - Teks asli "anomaly detection" sudah dihapus (terlarang).
   - Pertanyaan: dashboard memakai batas threshold rule-based untuk konsumsi tidak wajar? **Ya / Tidak**. Jika ya, tambahkan kalimatnya? **Ya / Tidak**
2. **~2 jam pencatatan meter per hari** · MENUNGGU SAYA · 2026-12-15
   - Pertanyaan: hanya dari monitoring energi? **Ya / Tidak**. Diukur (**a**) atau perkiraan (**b**)? Angka di Upwork: **…**
   - Tayang sekarang: "sekitar 2 jam per hari".
3. **RS-485** · MENUNGGU SAYA · 2026-12-15
   - Pertanyaan: meter Modbus RTU memakai RS-485? **Ya / Tidak**. Konversi ke TCP lewat perangkat apa? **…**
   - Tayang sekarang: "Modbus RTU (serial, RS-485)".
4. **Data Gateway di PRJ-04** · MENUNGGU SAYA · 2026-12-15
   - Masalah: sumber menyebut "Power BI data pipeline", bukan Data Gateway.
   - Pertanyaan: data meter melewati Data Gateway? **Ya / Tidak**
   - Tayang sekarang: tanpa Data Gateway.
5. **Kondisi awal "dicatat manual"** · MENUNGGU SAYA · 2026-12-15
   - Pertanyaan: benar? **Ya / Tidak**

### PRJ-05 Heat treatment

1. **Tinjau rasional desain KV-8000 dan USR** · MENUNGGU SAYA · 2026-12-15
   - Lokasi: `projects.json` → PRJ-05 → `caseStudy.decisions` poin 3 dan 4 (DE/EN/ID), bertanda "Designbegründung / design rationale / alasan desain".
   - Isi: KV-8000 memisahkan polling dari logika kontrol (PLC proses tanpa tugas komunikasi tambahan atau perubahan program; semua nilai terkumpul di satu titik). USR = satu modul per titik koneksi yang bisa didiagnosis dan diganti tersendiri. Bukan hasil ukur.
   - Pertanyaan: rasional KV-8000 benar? **Ya / Tidak / koreksi: …**. Rasional USR benar? **Ya / Tidak / koreksi: …**. Ada konversi protokol serial di USR? **Ya / Tidak**

### PRJ-06 AMR dan PRJ-08 AGV

1. **Kondisi awal** · MENUNGGU SAYA · 2026-12-15
   - Pertanyaan: PRJ-06 "sampel QC dibawa staf" benar? **Ya / Tidak**. PRJ-08 "dispatch diatur manual oleh PPC" benar? **Ya / Tidak**
2. **~10% (QC) dan ~20% (PPC)** · MENUNGGU SAYA · 2026-12-15
   - Pertanyaan: diukur (**a**) atau perkiraan (**b**)? Tetap ditampilkan? **Ya / Tidak**

### PRJ-12 Drainase kompresor

1. **~1 jam kerja manual per hari** · MENUNGGU SAYA · 2026-12-15
   - Pertanyaan: diukur (**a**) atau perkiraan (**b**)? Tetap ditampilkan? **Ya / Tidak**

### Experience

1. **Klaim yang dilunakkan** · MENUNGGU SAYA · 2026-12-15
   - Dihapus/dilunakkan: "reducing entry-point queuing", "reducing document retrieval time", "reducing manufacturing errors and waste", "reducing risk of … unplanned downtime", "predictive/preventive maintenance" → "preventive maintenance".
   - Pertanyaan: ada angka terukur untuk salah satunya? **Ya (sebutkan) / Tidak**
2. **IULB "high availability and secure data flow"** · MENUNGGU SAYA · 2026-12-15
   - Pertanyaan: kembalikan? **Ya / Tidak**. Tayang sekarang: dihapus.

## Ditunda

1. **Katalog layanan A/B/C di situs** · DITUNDA · 2026-12-15
   - Situs belum punya bagian layanan; video sample dan PDF katalog belum ada di repo. Nama katalog sudah dicatat di `docs/upwork-reference.md`.
2. **Embed video (bukan link)** · DITUNDA · 2026-12-15
   - Embed `youtube-nocookie.com` butuh `frame-src` di CSP (`_headers`) dan paragraf baru di Datenschutzerklärung (teks sekarang tidak menyebut layanan embed pihak ketiga). Sekarang dipakai link biasa ke YouTube tanpa request pihak ketiga; bagian 6 "Externe Links" di Datenschutzerklärung sudah mencakup link seperti ini.

## Selesai

1. **Ignition SCADA** · SELESAI · 2026-12-15. Keputusan: tidak dipakai di MAC. Dihapus dari `profile.json` → `primaryStack` dan `skills.json` (kelompok SCADA & visualisation); tidak ada sumber lain.
2. **Ejaan "PT."** · SELESAI · 2026-12-15. `projects.json` → `company`: "PT " → "PT. " (13 entri); experience dan education sudah "PT.".
3. **PRJ-01 "platform acuan evaluasi produksi mingguan"** · SELESAI · 2026-12-15. Dikonfirmasi YA; istilah identik di ringkasan, studi kasus, dan experience (DE "Standard-Referenzplattform …", EN "standard reference platform …", ID "platform acuan standar … evaluasi produksi mingguan").
4. **PRJ-05 alasan KV-8000 / USR** · SELESAI (ditulis) · 2026-12-15. Ditambahkan sebagai rasional desain; tinjauan pemilik tetap di atas.
5. **Anomaly detection, Node-RED, predictive maintenance** · SELESAI · 2026-12-15. Tidak ada lagi di konten; dijaga oleh `npm run check:upwork-terms` (juga di CI).
6. **Gambar proyek yang hilang tidak merusak build** · SELESAI · 2026-12-15. Tanpa gambar, figure tidak dirender; verify lolos.
