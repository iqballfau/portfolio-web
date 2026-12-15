# CONTENT_TODO: pekerjaan pemilik dan pertanyaan konfirmasi

Tidak ikut deploy (`*.md` dikecualikan, `/CONTENT_TODO.md` dialihkan ke `/404`).
Status: **MENUNGGU SAYA** (menunggu pemilik), **DITUNDA**, **SELESAI**. Tanggal = perubahan status terakhir.
Setiap item berisi lokasi, masalah, langkah atau pertanyaan tertutup, dan versi aman yang sekarang tayang.

## A. Menunggu aksi atau file dari Anda

1. **PDF CV final (DE/EN/ID)** · MENUNGGU SAYA · 2026-12-15
   - File di Google Drive (`IqbalFauzan_Curriculum-Vitae.pdf`, Agustus 2026) **belum dipasang**, karena isinya bertentangan dengan aturan situs:
     - memuat **tanggal lahir** (dihapus dari situs atas keputusan Anda; `npm run verify` menolak PDF yang memuatnya);
     - memuat **Node-RED** (3×) dan **"predictive/preventive maintenance"** (istilah terlarang di situs);
     - memuat **"high availability"** di ULBI (keputusan 2026-12-15: dihapus);
     - menulis **"33 parameters each"** (situs: "lebih dari 33") dan nama "International University of Logistics and Business" (situs/Upwork: ULBI).
   - Selain itu: hanya bahasa Inggris (situs punya slot DE/EN/ID), dan file berstatus **privat** di Drive.
   - Langkah: perbaiki poin di atas di dokumen sumber, ekspor PDF, simpan sebagai `assets/documents/Iqbal-Fauzan_CV_{DE,EN,ID}.pdf` (boleh file EN yang sama untuk ketiganya bila belum ada terjemahan), set `cvPdfPlaceholder: false` di `scripts/site.config.mjs`, lalu `npm run build && npm run verify`. Jangan jalankan `npm run pdf` (akan menimpa file).
   - Tayang sekarang: PDF placeholder hasil cetak `cv.html` (verify: peringatan, bukan error).
2. **Tautan dokumen penyetaraan ZAB** · MENUNGGU SAYA · 2026-12-15
   - Teks penyetaraan sudah tayang (About dan halaman CV, DE/EN/ID), dikutip dari dokumen: "Der Abschluss entspricht einem deutschen Abschluss auf Berufsfachschulebene" (Bonn, 08.07.2026).
   - Tautan ke Drive **belum dirender** (`education.json` → `recognition.linkPublic: false`), karena file berstatus privat (pengunjung hanya melihat halaman "minta akses") dan memuat data pribadi: tanggal dan tempat lahir, nomor ijazah, segel digital (ZAB sendiri meminta segel hanya ditunjukkan bila perlu).
   - Pilihan: **a)** bagikan file sebagai "siapa saja yang memiliki link", lalu set `linkPublic: true`; **b)** unggah versi yang disamarkan, ganti `recognition.url`, lalu set `linkPublic: true`; **c)** biarkan teks saja.
   - Konfirmasi: teks "setara jenjang Berufsfachschule" tetap ditampilkan? **Ya / Tidak**
3. **Teks di dalam gambar proyek** · MENUNGGU SAYA · 2026-12-15 (lebih mendesak)
   - Lokasi: `assets/images/pictpro/PRJ-*.webp` (gambar tidak diubah oleh agen).
   - Gambar tampil di halaman proyek **dan** kini juga di kartu pratinjau sosial (`assets/images/og/*.jpg`; sebelumnya kartu itu tampil tanpa gaya karena bug CSP, sudah diperbaiki). Pratinjau PRJ-02 terlihat memuat "…Auto Parts Indonesia" dan "Node-RED", yang bertentangan dengan anonimisasi dan daftar istilah terlarang.
   - Langkah: ganti original di `src/images/originals/assets/images/pictpro/PRJ-xx.png`, lalu `npm run images && npm run og && npm run build && npm run verify`.
4. **Gambar proyek yang belum ada** · MENUNGGU SAYA · 2026-12-15
   - PRJ-05 Heat treatment (studi kasus): diagram PLC Mitsubishi/recorder → gateway USR → KV-8000 (Modbus TCP) → Moxa WLAN → Data Gateway → MSSQL → MAC/Power BI.
   - PRJ-07 Wireless, PRJ-08 AGV, PRJ-10 Lemari arsip, PRJ-12 Drainase kompresor, PRJ-13 Spot welding.
   - Tayang sekarang: tanpa gambar (figure tidak dirender; verify lolos).
5. **Butir spesifik prinsip read-only** · MENUNGGU SAYA · 2026-12-15
   - Brief berisi placeholder "[TEMPELKAN BUTIR-BUTIR …]" yang belum diisi.
   - Tayang sekarang (PRJ-01, keputusan pertama, DE/EN/ID): "lapisan monitoring hanya membaca nilai dari PLC, recorder, dan meter; tidak ada nilai atau perintah yang ditulis ke mesin produksi". Tidak ada klaim lain.
   - Bila ada butir tambahan (misalnya per protokol atau per proyek), kirimkan teksnya.
6. **Perbaikan di sisi profil Upwork** · MENUNGGU SAYA · 2026-12-15 (dicatat di `docs/upwork-reference.md`)
   - Overview Upwork menyebut **Node-RED** (terlarang di situs), **MQTT** dan **Python edge gateways** (belum ada sumber proyek di situs).
   - "33 parameters each" vs keputusan "lebih dari 33" (KONFLIK).
   - "22+ machines (33 parameters each)": heat treatment punya 28 parameter per mesin (KONFLIK).
   - Nama kampus: Upwork "Politeknik Manufaktur Negeri Bandung (PMS-ITB)", dokumen ZAB "Politeknik Manufaktur Bandung", situs "Bandung Manufacturing Polytechnic". Pilih satu: **a) ZAB / b) Upwork / c) tetap**.
   - Sertifikat dan prestasi KRAI berbeda redaksinya antara Upwork dan situs (situs mengikuti CV).
7. **Video sample dan PDF katalog A/B/C** · MENUNGGU SAYA · 2026-12-15
   - Lokasi: `docs/upwork-reference.md` → Catalog. Dibutuhkan hanya bila katalog ditampilkan di situs (lihat Ditunda).

## B. Menunggu konfirmasi konten

### Umum

1. **Label anonim perusahaan** · MENUNGGU SAYA · 2026-12-15
   - Musashi: "Multinational automotive parts manufacturer / Multinationaler Automobilzulieferer / Pabrik komponen otomotif multinasional" (sesuai Upwork "multinational auto-parts plant").
   - Samudra: "Automation and IoT solutions company / Unternehmen für Automatisierungs- und IoT-Lösungen / Perusahaan solusi otomasi dan IoT".
   - Biggy Cemerlang: "Injection molding company (academic final project) / Spritzgießbetrieb (Abschlussprojekt Studium) / Perusahaan injection molding (proyek akhir kuliah)".
   - Mekar Armada Jaya: "Industrial manufacturing company / Industrielles Fertigungsunternehmen / Perusahaan manufaktur industri".
   - Pertanyaan: label Samudra, Biggy, dan Mekar tepat? **Ya / koreksi: …**
   - Catatan: nama pemberi kerja tetap tampil di bagian Pengalaman dan CV (bukan halaman proyek). Sembunyikan juga di sana? **Ya / Tidak**

### PRJ-01 MAC

1. **Keanggotaan PRJ-06/07/08 di MAC** · MENUNGGU SAYA · 2026-12-15
   - Jawaban 2026-12-15 (MAC = hasil akhir / central dashboard) sudah diterapkan. Belum terjawab: PRJ-06 (AMR) termasuk MAC? **Ya / Tidak**. PRJ-07 (wireless)? **Ya / Tidak**. PRJ-08 (AGV)? **Ya / Tidak**
   - Tayang sekarang: "sub-project forging, heat treatment, energi, dan material handling memasok data pipeline bersama".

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
   - ~10% (QC), ~20% (PPC), ~1 jam/hari (PRJ-12): diukur (**a**) atau perkiraan (**b**)? Tetap ditampilkan? **Ya / Tidak**

### Experience

1. **Klaim yang dilunakkan** · MENUNGGU SAYA · 2026-12-15
   - Dihapus/dilunakkan: "reducing entry-point queuing", "reducing document retrieval time", "reducing manufacturing errors and waste", "reducing risk of … unplanned downtime".
   - Pertanyaan: ada angka terukur untuk salah satunya? **Ya (sebutkan) / Tidak**

## C. Ditunda

1. **Katalog layanan A/B/C di situs** · DITUNDA · 2026-12-15
   - Situs belum punya bagian layanan; nama katalog dan konteks kolaborasi ada di `docs/upwork-reference.md`.
2. **Embed video (bukan link)** · DITUNDA · 2026-12-15
   - Embed `youtube-nocookie.com` butuh `frame-src` di CSP (`_headers`) dan paragraf baru di Datenschutzerklärung. Sekarang dipakai thumbnail yang di-host sendiri plus link ke YouTube, jadi tidak ada request pihak ketiga.

## D. Selesai

1. **Sinkronisasi setelah PR #2** · SELESAI · 2026-12-15. `content/case-studies` di-fast-forward ke `main` (`572387d`); `release:pr`, `check:upwork-terms`, dan CI tetap kompatibel.
2. **Prinsip read-only ditampilkan** · SELESAI · 2026-12-15. PRJ-01 → keputusan pertama (DE/EN/ID); dijaga sebagai istilah wajib oleh `check:upwork-terms`. Butir tambahan: lihat A5.
3. **Anonimisasi nama perusahaan di halaman proyek** · SELESAI · 2026-12-15. Field `company` di `projects.json` jadi teks anonim per bahasa; judul PRJ-01 tanpa "Musashi Active Connection"; `sourceOrganization` dihapus dari data terstruktur proyek; gambar OG proyek dibuat ulang; nama dijaga oleh "Hidden names (project pages)". Label: lihat B-Umum-1.
4. **DE "heute"** · SELESAI · 2026-12-15. Periode berjalan tampil "… — heute" (tidak ada "bis heute").
5. **PRJ-01 MAC = hasil akhir / central dashboard** · SELESAI · 2026-12-15. Deskripsi dan hasil (DE/EN/ID); istilah "platform acuan standar untuk evaluasi produksi mingguan" dipertahankan.
6. **PRJ-02 "lebih dari 33"** · SELESAI · 2026-12-15. Ringkasan, tanggung jawab, alur, hasil, dan experience (DE "mehr als 33", EN "more than 33"). Konflik dengan Upwork dicatat (A6).
7. **PRJ-04 dikonfirmasi** · SELESAI · 2026-12-15. Threshold rule-based ditambahkan (alur dan hasil), Data Gateway di alur, arsitektur, dan tech, RS-485 dipertahankan, "dicatat manual" dan "sekitar 2 jam per hari" dipertahankan (= Upwork "~2 hrs/day").
8. **PRJ-05 Modbus TCP dan alasan KV-8000/USR** · SELESAI (ditulis) · 2026-12-15. Lihat B-PRJ-05 untuk tinjauan.
9. **"High availability" dihapus** · SELESAI · 2026-12-15. Tidak ada di situs; sekarang istilah terlarang di checker. Nama institusi diselaraskan dengan Upwork: "Universitas Logistik dan Bisnis Internasional (ULBI)".
10. **Video perkenalan dengan thumbnail** · SELESAI · 2026-12-15. `https://youtu.be/AKFCfyCZTvQ` (parameter `?is=` dibuang); thumbnail di-host sendiri (`assets/images/video/intro-thumb-{640,1280}.webp`), tanpa embed dan tanpa request ke YouTube; verify mengeceknya.
11. **Tautan profil Upwork** · SELESAI · 2026-12-15. Tombol di bagian Kontak dan `sameAs` (data terstruktur).
12. **Acuan Upwork diisi** · SELESAI · 2026-12-15. Title, ringkasan overview, fokus dan model kolaborasi, nama tersembunyi, angka resmi (13, 130, 25, ~2 jam = cocok; 33 dan "22+" = KONFLIK).
13. **Pratinjau sosial (OG) tampil tanpa gaya** · SELESAI · 2026-12-15. Penyebab: server lokal `npm run og` memakai CSP situs yang memblokir style inline. Gambar OG dan ikon dibuat ulang.
14. **Ignition, "PT.", PRJ-01 platform acuan, istilah terlarang, gambar hilang tidak merusak build** · SELESAI · 2026-12-15 (PR #2).
