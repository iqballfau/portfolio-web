# CONTENT_TODO: pekerjaan pemilik dan pertanyaan konfirmasi

Tidak ikut deploy (`*.md` dikecualikan, `/CONTENT_TODO.md` dialihkan ke `/404`).
Status: **MENUNGGU SAYA** (menunggu pemilik), **DITUNDA**, **SELESAI**. Tanggal = perubahan status terakhir.
Setiap item berisi lokasi, masalah, langkah atau pertanyaan tertutup, dan versi aman yang sekarang tayang.

## A. Menunggu aksi atau file dari Anda

1. **Tutup akses file pribadi di Google Drive** · MENUNGGU SAYA · 2026-12-16 (segera)
   - Situs tidak lagi menautkan ijazah, sertifikat, atau surat penyetaraan, tetapi file di Drive masih "anyone with the link" dan URL-nya masih ada di riwayat git repo publik ini. Ubah berbagi kelima file itu (ijazah, surat penyetaraan, dua sertifikat BNSP, KRAI) menjadi "Restricted" (scan ijazah memuat NIK dan data lahir).
2. **Teks di dalam gambar proyek** · MENUNGGU SAYA · 2026-12-18
   - Status: gambar baru PRJ-01 s.d. PRJ-13 dari pemilik sudah dipasang (original 2304x1728 di `src/images/originals/assets/images/pictpro/PRJ-xx.png`, varian 768/1535 di `assets/images/pictpro/`, kartu OG ikut diperbarui).
   - Tinjau ulang teks di dalam gambar (tidak bisa diperiksa otomatis oleh `verify`):
     - PRJ-01: salah ketik ("Mitaubishi", "Reyence", "Grobal HQ (Jepan)", dll.); "MQTT Broker" di jalur utama, sedangkan teks proyek menyebut Node-RED; "HQ Japan" dapat mengarah ke identitas perusahaan.
     - PRJ-02: kata "predictive" (istilah terlarang di situs).
     - PRJ-03: "13 Forging Machines" untuk Hatebur belum dikonfirmasi sumber; tidak ada Node-RED.
     - PRJ-04: salah ketik ("Furging, hesting", "machinary clasters").
     - PRJ-05: "IO-Link" dan "custom middleware" tidak ada di sumber (teks proyek: Node-RED).
     - PRJ-06: "AMR Fleet Management", "4 active AMRs", pelatihan operator tidak ada di sumber.
     - PRJ-07: "<50ms roaming", "Zero dropped packets", "IP30/68" tidak ada di sumber.
     - PRJ-08: label "PRJ07", "2 AGV types", "gate integration", "6.4h / shift" (sumber: per hari), salah ketik.
   - Langkah setelah gambar diperbaiki: ganti original di `src/images/originals/assets/images/pictpro/PRJ-xx.png`, lalu `npm run images && npm run og && npm run build && npm run verify`.
3. **Gambar proyek yang belum ada** · SELESAI · 2026-12-18
   - Semua 13 proyek kini punya gambar (PRJ-05, 07, 08, 10, 12, 13 ditambahkan).
4. **Perbaikan di sisi profil Upwork** · MENUNGGU SAYA · 2026-12-15 (dicatat di `docs/upwork-reference.md`)
   - Overview Upwork menyebut **Node-RED** (terlarang di situs) dan **Python edge gateways** (belum ada sumber proyek di situs). MQTT kini bersumber dari CV dan tampil di situs.
   - "22+ machines (33 parameters each)": heat treatment punya 28 parameter per mesin (KONFLIK; CV: "22 production machines").
   - Title Upwork "Industrial IoT Engineer …" vs headline CV/situs "OT/IT Integration Engineer": samakan di Upwork bila diinginkan.
   - Nama kampus di Upwork "Politeknik Manufaktur Negeri Bandung (PMS-ITB)"; situs kini mengikuti CV: "Politeknik Manufaktur Bandung".
   - Sertifikat BNSP "Electrical Maintenance Junior Engineer": Upwork mencatat 12/2021, dokumen 17.10.2022 (situs: 2022). Kedua sertifikat BNSP berlaku 3 tahun sejak terbit (dokumen); di Upwork tercatat "expired".
   - KRAI: situs kini sesuai dokumen dan Upwork (Juara Harapan, 2019). CV PDF di Drive masih menulis "Runner-Up … 2020".
5. **Video sample dan PDF katalog A/B/C** · MENUNGGU SAYA · 2026-12-15
   - Lokasi: `docs/upwork-reference.md` → Catalog. Dibutuhkan hanya bila katalog ditampilkan di situs (lihat Ditunda).

## B. Menunggu konfirmasi konten

### PRJ-02 Press forging

1. **Alasan set parameter seragam** · MENUNGGU SAYA · 2026-12-15
   - Pertanyaan: alasan "supaya sebanding di dashboard" benar? **Ya / Tidak**
2. **Data Gateway di PRJ-02** · MENUNGGU SAYA · 2026-12-15
   - Pertanyaan: data forging melewati Data Gateway → MSSQL? **Ya / Tidak**. Tayang sekarang: "data pipeline MAC".

### PRJ-03 Hatebur OPC UA

1. **Kondisi awal** · MENUNGGU SAYA · 2026-12-15
   - Pertanyaan: "belum ada interface terstandar" dan "ada gangguan komunikasi" benar? **Ya / Tidak**

### PRJ-04 Monitoring energi

1. **Perangkat konversi RS-485 → TCP** · MENUNGGU SAYA · 2026-12-15 (opsional)
   - Pertanyaan: lewat perangkat apa? **…**. Tayang sekarang: tanpa nama perangkat.

### PRJ-05 Heat treatment

1. **Letak Modbus TCP** · MENUNGGU SAYA · 2026-12-15
   - Diterapkan (asumsi agen): KV-8000 membaca 28 parameter per mesin lewat Modbus TCP (Ethernet) antara mesin, gateway USR, dan KV-8000; tanpa konversi serial.
   - Ditambah keputusan ke-5 "(alasan desain)": Modbus TCP sebagai protokol terbuka yang didukung PLC Mitsubishi dan KV-8000, sehingga satu polling station bisa membaca model PLC berbeda tanpa driver khusus vendor; konsekuensi: pemetaan register per model.
   - Pertanyaan: asumsi dan alasan tersebut benar? **Ya / koreksi: …**. Recorder TR-W1000 juga dibaca via Modbus TCP? **Ya / Tidak**

### PRJ-06 AMR, PRJ-08 AGV, PRJ-12 Drainase

1. **Kondisi awal dan angka** · MENUNGGU SAYA · 2026-12-15
   - PRJ-06 "sampel QC dibawa staf" benar? **Ya / Tidak**. PRJ-08 "dispatch diatur manual oleh PPC" benar? **Ya / Tidak**
   - Angka kini mengikuti CV (2026-12-15): PRJ-06 waktu per putaran QC 20 → 10 menit (sebelumnya "~10%"), PRJ-08 beban PPC 8 → 6,4 jam/hari (sebelumnya "~20%"), PRJ-12 ~1 jam/hari. Diukur (**a**) atau perkiraan (**b**)?

### Experience

1. **Klaim dari CV** · MENUNGGU SAYA · 2026-12-15
   - Sejak sinkron CV, Experience memuat lagi klaim CV: "document retrieval time 10 → 5 minutes" (juga PRJ-10), "avoid waste and production errors" (Continental), "reduce the risk of weld defects and unplanned downtime" (Mekar, sebagai tujuan, bukan hasil ukur). Pertanyaan: tetap tampil? **Ya / Tidak**

### Sinkron CV (cv-master v1.0.0, 3111362)

1. **Istilah CV yang tetap tidak tampil** · MENUNGGU SAYA · 2026-12-16
   - Node-RED kini tampil (lihat D.27). **"preventive and predictive maintenance"** (Mekar) tetap istilah terlarang di situs (Mekar: "Preventive maintenance" saja); standar profil menandainya prioritas rendah. Buka istilah ini? **Ya / Tidak**
   - CV menulis "MAC (Musashi Active Connection)" dan "case study at PT Biggy Cemerlang"; situs tetap "MAC" dan "studi kasus di perusahaan injection molding" (nama tersembunyi). Tetap? **Ya / Tidak**
2. **33 parameter (pembalikan keputusan)** · MENUNGGU SAYA · 2026-12-15
   - Keputusan sebelumnya "lebih dari 33" diganti "33" sesuai CV (juga sama dengan Upwork). Benar? **Ya / Tidak**
3. **"Platform acuan standar" dihapus** · MENUNGGU SAYA · 2026-12-15
   - PRJ-01 kini: "dipakai untuk evaluasi produksi mingguan" (wording CV). Kembalikan "platform acuan standar"? **Ya / Tidak**
4. **Peran "Lead Integrator" dihapus** · MENUNGGU SAYA · 2026-12-15
   - Peran di Experience dan PRJ-01–08 kini "IoT Engineer" (CV); PRJ-01 menyebut "tim dua orang". Benar? **Ya / Tidak**
5. **Data Gateway** · MENUNGGU SAYA · 2026-12-16
   - PRJ-01/03/05 kini memakai Node-RED (PROJECT_HISTORY); "Data Gateway" hanya tersisa di PRJ-04, sesuai STANDAR_PROFIL (PROJECT_HISTORY tidak menyebut gateway untuk PRJ-04). Gateway di PRJ-04 itu Node-RED juga? **Ya / Tidak**
6. **Baris visa/ketersediaan** · MENUNGGU SAYA · 2026-12-15
   - Hero (2026-12-17): "Umzugsbereit innerhalb Deutschlands", tanpa tanggal; halaman CV dan PDF: plus "Benötigt ein Arbeitsvisum für Deutschland". Visa juga di hero? **Ya / Tidak**
7. **Tipe PLC per proyek** · SELESAI · 2026-12-17
   - Dikonfirmasi: PRJ-03 (Hatebur) memakai Siemens SIMATIC S7-1500 sebagai OPC UA server; tertulis di PRJ-03 dan experience (DE/EN/ID). Narasi proyek lain tetap menyebut merek PLC saja; model ada di tabel hardware.
   - Gambar PRJ-03 baru (2026-12-18) sudah menampilkan S7-1500.
8. **Tipe perangkat di tabel hardware** · SELESAI · 2026-12-17
   - Dikonfirmasi: LiDAR Hokuyo UST-30LC-X01, kamera Keyence IV-HG300CA. Semua perangkat lain di tabel tetap dicantumkan.

## C. Ditunda

1. **Katalog layanan A/B/C di situs** · DITUNDA · 2026-12-15
   - Situs belum punya bagian layanan; nama katalog dan konteks kolaborasi ada di `docs/upwork-reference.md`.
2. **Embed video (bukan link)** · DITUNDA · 2026-12-15
   - Embed `youtube-nocookie.com` butuh `frame-src` di CSP (`_headers`) dan paragraf baru di Datenschutzerklärung. Sekarang dipakai thumbnail yang di-host sendiri plus link ke YouTube, jadi tidak ada request pihak ketiga.

## D. Selesai

1. **Sinkronisasi setelah PR #2** · SELESAI · 2026-12-15. `content/case-studies` di-fast-forward ke `main` (`572387d`); `release:pr`, `check:upwork-terms`, dan CI tetap kompatibel.
2. **Prinsip read-only ditampilkan** · SELESAI · 2026-12-15. PRJ-01 → keputusan pertama (DE/EN/ID); dijaga sebagai istilah wajib oleh `check:upwork-terms`. Butir disetujui 2026-12-15.
3. **Anonimisasi nama perusahaan di halaman proyek** · SELESAI · 2026-12-15. Field `company` di `projects.json` jadi teks anonim per bahasa; judul PRJ-01 tanpa "Musashi Active Connection"; `sourceOrganization` dihapus dari data terstruktur proyek; gambar OG proyek dibuat ulang; nama dijaga oleh "Hidden names (project pages)". Label disetujui 2026-12-15.
4. **DE "heute"** · SELESAI · 2026-12-15. Periode berjalan tampil "… — heute" (tidak ada "bis heute").
5. **PRJ-01 MAC = hasil akhir / central dashboard** · SELESAI · 2026-12-15. Deskripsi dan hasil (DE/EN/ID); istilah "platform acuan standar untuk evaluasi produksi mingguan" dipertahankan.
6. **PRJ-02 "lebih dari 33"** · SELESAI · 2026-12-15. Ringkasan, tanggung jawab, alur, hasil, dan experience (DE "mehr als 33", EN "more than 33"). Konflik dengan Upwork dicatat (A4).
7. **PRJ-04 dikonfirmasi** · SELESAI · 2026-12-15. Threshold rule-based ditambahkan (alur dan hasil), Data Gateway di alur, arsitektur, dan tech, RS-485 dipertahankan, "dicatat manual" dan "sekitar 2 jam per hari" dipertahankan (= Upwork "~2 hrs/day").
8. **PRJ-05 Modbus TCP dan alasan KV-8000/USR** · SELESAI (ditulis) · 2026-12-15. Lihat B-PRJ-05 untuk tinjauan.
9. **"High availability" dihapus** · SELESAI · 2026-12-15. Tidak ada di situs; sekarang istilah terlarang di checker. Nama institusi diselaraskan dengan Upwork: "Universitas Logistik dan Bisnis Internasional (ULBI)".
10. **Video perkenalan dengan thumbnail** · SELESAI · 2026-12-15. `https://youtu.be/AKFCfyCZTvQ` (parameter `?is=` dibuang); thumbnail di-host sendiri (`assets/images/video/intro-thumb-{640,1280}.webp`), tanpa embed dan tanpa request ke YouTube; verify mengeceknya.
11. **Tautan profil Upwork** · SELESAI · 2026-12-15. Tombol di bagian Kontak dan `sameAs` (data terstruktur).
12. **Acuan Upwork diisi** · SELESAI · 2026-12-15. Title, ringkasan overview, fokus dan model kolaborasi, nama tersembunyi, angka resmi (13, 130, 25, ~2 jam = cocok; 33 dan "22+" = KONFLIK).
13. **Pratinjau sosial (OG) tampil tanpa gaya** · SELESAI · 2026-12-15. Penyebab: server lokal `npm run og` memakai CSP situs yang memblokir style inline. Gambar OG dan ikon dibuat ulang.
14. **Ignition, "PT.", PRJ-01 platform acuan, istilah terlarang, gambar hilang tidak merusak build** · SELESAI · 2026-12-15 (PR #2).
15. **Tautan surat penyetaraan** · DIGANTI · 2026-12-16. Dihapus seluruhnya dari situs (lihat D.26).
16. **Prinsip read-only** · SELESAI · 2026-12-15. Butir yang tayang disetujui; tidak ada butir tambahan.
17. **Label anonim Samudra, Biggy, Mekar** · SELESAI · 2026-12-15. Disetujui.
18. **Nama pemberi kerja di Pengalaman** · DIGANTI · 2026-12-15. Keputusan terbaru: nama asli dikembalikan (lihat 21). Riwayat sebelumnya: `experience.json` → `company` anonim per bahasa (juga ID internal yang memuat nama); pendidikan: "studi kasus di perusahaan injection molding"; `worksFor` dihapus dari data terstruktur; semua nama kini dijaga di seluruh situs oleh "Hidden names" di `docs/upwork-reference.md`; PDF placeholder dicetak ulang.
19. **PRJ-06/07/08 bagian dari MAC** · SELESAI · 2026-12-15. PRJ-01 (deskripsi dan keputusan roll-out) menyebut AMR, WLAN, AGV; deskripsi PRJ-06/07/08 + "Teilprojekt von MAC (PRJ-01)" / "Sub-project of MAC" / "Sub-project MAC".
20. **Layout About** · SELESAI · 2026-12-15. Kolom kiri: teks, Primary stack, Degree recognition; kolom kanan: hanya video. Dicek di desktop (1280 px) dan mobile (iPhone 13).
21. **Nama perusahaan asli di Experience** · SELESAI · 2026-12-15. `experience.json`: PT. Musashi Auto Parts Indonesia, Universitas Logistik dan Bisnis Internasional (ULBI), PT. Samudra Teknologi Pertiwi, Continental Kft., PT. Mekar Armada Jaya; `worksFor` kembali di data terstruktur; nama tetap disembunyikan di halaman proyek (`check:upwork-terms`, "Hidden names (project pages)"); Biggy Cemerlang dan "Musashi Active Connection" tetap disembunyikan di seluruh situs.
22. **Tautan sertifikat** · DIGANTI 2026-12-16 (dihapus, lihat D.26) · · 2026-12-15. BNSP Junior Electrical (2022), BNSP Industrial Electrical (2020), KRAI (2019): semua publik (viewer, dicek lewat izin Drive), tampil di halaman CV dengan "Dokument ansehen / View document / Lihat dokumen".
23. **Data sertifikat dan gelar dikoreksi sesuai dokumen** · SELESAI · 2026-12-15. KRAI: "Juara Harapan" 2019 (sebelumnya "Runner-Up" 2020); BNSP 2022: "Electrical Maintenance Junior Engineer"; penerbit LSP dicantumkan; gelar: "Sarjana Terapan Teknik (S.Tr.T), D4 Teknologi Rekayasa Otomasi" (kemudian diselaraskan dengan CV, lihat D.25).
24. **PDF CV (DE/EN/ID) final** · SELESAI · 2026-12-15. Isi situs disinkronkan ke CV `cv-master` (v1.0.0); PDF dicetak dari `cv.html` (`npm run pdf -- --overwrite`), `cvPdfPlaceholder: false`. Dicek dengan `pdftotext`: tanpa tanggal/tempat lahir, NIK/NIM, alamat rumah, atau istilah terlarang. Kontak (telepon, e-mail) sama seperti sebelumnya. PDF/DOCX `cv-master` sendiri tidak dipasang (memuat Node-RED, nama tersembunyi).
25. **Sinkron konten ke CV OT/IT** · SELESAI · 2026-12-15. Headline "OT/IT Integration Engineer" (meta, hero, OG), About, primary stack, Experience (peran, bullet, metrik, stack), skill 6 grup, pendidikan (Politeknik Manufaktur Bandung, 08/2018 — 09/2022), sertifikat (BNSP + masa berlaku; KRAI "team award"), bahasa (CEFR), metrik proyek (PRJ-02/06/08/10). DE/EN/ID.
26. **Privasi situs publik** · SELESAI · 2026-12-16. Telepon dihapus dari `profile.json`, halaman CV, PDF CV, dan Impressum (`legal.json` → `phone: null`); surat penyetaraan tidak disebut atau ditautkan di mana pun; ijazah dan sertifikat tidak ditautkan (hanya nama, tahun, masa berlaku). `npm run verify` kini menolak nomor telepon, tautan Google Drive di data, dan penyebutan penyetaraan di halaman, data, dan PDF.
27. **Studi kasus OT/IT** · SELESAI · 2026-12-16. Sumber: `STANDAR_PROFIL.md` dan `PROJECT_HISTORY.md` (`cv-master` 7346385). Studi kasus: PRJ-01, PRJ-03 (baru, OPC UA), PRJ-04, PRJ-05; PRJ-02 jadi format ringkas. Node-RED di PRJ-01/03/05, profil, skill, dan teknologi Musashi; hasil tambahan dari PROJECT_HISTORY (PRJ-02, 03, 05, 07, 13). Judul section: tantangan bisnis & shop floor, arsitektur & implementasi OT-ke-IT, dampak terukur, tech stack terverifikasi. DE: "Engineer" alih-alih "Ingenieur"; "PT" tanpa titik.
28. **Tabel hardware dan istilah OT/IT** · SELESAI · 2026-12-17. Tabel "System Domain / Brands & Hardware" di bagian Skills (data: `src/data/hardware.json`), versi baris teks di halaman CV dan PDF; model PLC dihapus dari narasi proyek dan pengalaman (kecuali S7-1500 di PRJ-03, lihat B.7); Node-RED dihapus dari About (tetap di skill dan proyek); hero tanpa tanggal ketersediaan. Selaras dengan CV v1.1.0.
29. **Skills dilebur dan scope MAC** · SELESAI · 2026-12-17. Tabel hardware (butir 28) dihapus; merek dan model kini di bawah 4 kategori skill + "Additional Tools & Earlier Projects" (data: `src/data/skills.json`, field `hardware`). PRJ-01 dan experience: MAC sebagai inisiatif digitalisasi global yang dipimpin HQ Jepang, peran sebatas integrasi plant lokal dan koordinasi dengan HQ; kepanjangan MAC tidak ditulis di situs. Selaras dengan CV v1.2.0.
30. **MAC hanya KPI produksi; AGV/AMR terpisah** · SELESAI · 2026-12-17. PRJ-01 dan experience: KPI produksi, akses lintas pabrik; AGV/AMR, WLAN, dan energi tidak lagi bagian dari MAC (membatalkan butir 19). PRJ-03/04/05: fokus kondisi mesin dan energi (angka tetap: forging 33, heat treatment 28). PRJ-06/08 di grup "AGV & AMR Fleet Management / Intralogistics" (`group` di `projects.json`). Selaras dengan CV v1.3.0.
