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
   - Selain itu: hanya bahasa Inggris (situs punya slot DE/EN/ID). Status Drive: publik (viewer) sejak 2026-12-15, tetapi isi file belum berubah (ukuran sama), jadi tetap tidak dipasang dan tidak ditautkan.
   - Langkah: perbaiki poin di atas di dokumen sumber, ekspor PDF, simpan sebagai `assets/documents/Iqbal-Fauzan_CV_{DE,EN,ID}.pdf` (boleh file EN yang sama untuk ketiganya bila belum ada terjemahan), set `cvPdfPlaceholder: false` di `scripts/site.config.mjs`, lalu `npm run build && npm run verify`. Jangan jalankan `npm run pdf` (akan menimpa file).
   - Tayang sekarang: PDF placeholder dicetak ulang dari `cv.html` (2026-12-15, `npm run pdf -- --overwrite`) agar selaras: "lebih dari 33", nama pemberi kerja anonim, tanpa Ignition, tanpa tanggal lahir atau istilah terlarang (dicek dengan `pdftotext`). Verify: peringatan, bukan error.
2. **Tautan ijazah (S.Tr.T)** · MENUNGGU SAYA · 2026-12-15
   - File Drive `04_IqbalFauzan_AppliedBachelorDiploma.pdf` sudah publik (viewer), tetapi hasil pindainya memuat **NIK**, NIM, serta tempat dan tanggal lahir. Karena itu tautannya disiapkan di `education.json` → `diploma` dengan `linkPublic: false` (tidak dirender, URL tidak dikirim ke browser; verify memberi peringatan).
   - Pilihan: **a)** unggah salinan dengan NIK/NIM/tanggal lahir disamarkan, ganti `diploma.url`, set `linkPublic: true`; **b)** tetap tautkan file sekarang (set `linkPublic: true`) dengan risiko NIK terbuka; **c)** tanpa tautan ijazah (penyetaraan ZAB sudah tertaut).
   - Tidak ada data pribadi dari dokumen yang disalin ke situs; verify kini menolak angka 16 digit di halaman dan data.
3. **Teks di dalam gambar proyek** · MENUNGGU SAYA · 2026-12-15 (lebih mendesak)
   - Lokasi: `assets/images/pictpro/PRJ-*.webp` (gambar tidak diubah oleh agen).
   - Gambar tampil di halaman proyek **dan** kini juga di kartu pratinjau sosial (`assets/images/og/*.jpg`; sebelumnya kartu itu tampil tanpa gaya karena bug CSP, sudah diperbaiki). Pratinjau PRJ-02 terlihat memuat "…Auto Parts Indonesia" dan "Node-RED", yang bertentangan dengan anonimisasi dan daftar istilah terlarang.
   - Langkah: ganti original di `src/images/originals/assets/images/pictpro/PRJ-xx.png`, lalu `npm run images && npm run og && npm run build && npm run verify`.
4. **Gambar proyek yang belum ada** · MENUNGGU SAYA · 2026-12-15
   - PRJ-05 Heat treatment (studi kasus): diagram PLC Mitsubishi/recorder → gateway USR → KV-8000 (Modbus TCP) → Moxa WLAN → Data Gateway → MSSQL → MAC/Power BI.
   - PRJ-07 Wireless, PRJ-08 AGV, PRJ-10 Lemari arsip, PRJ-12 Drainase kompresor, PRJ-13 Spot welding.
   - Tayang sekarang: tanpa gambar (figure tidak dirender; verify lolos).
5. **Perbaikan di sisi profil Upwork** · MENUNGGU SAYA · 2026-12-15 (dicatat di `docs/upwork-reference.md`)
   - Overview Upwork menyebut **Node-RED** (terlarang di situs), **MQTT** dan **Python edge gateways** (belum ada sumber proyek di situs).
   - "33 parameters each" vs keputusan "lebih dari 33" (KONFLIK).
   - "22+ machines (33 parameters each)": heat treatment punya 28 parameter per mesin (KONFLIK).
   - Nama kampus: Upwork "Politeknik Manufaktur Negeri Bandung (PMS-ITB)", dokumen ZAB "Politeknik Manufaktur Bandung", situs "Bandung Manufacturing Polytechnic". Pilih satu: **a) ZAB / b) Upwork / c) tetap**.
   - Sertifikat BNSP "Electrical Maintenance Junior Engineer": Upwork mencatat 12/2021, dokumen 17.10.2022 (situs: 2022). Kedua sertifikat BNSP berlaku 3 tahun sejak terbit (dokumen); di Upwork tercatat "expired".
   - KRAI: situs kini sesuai dokumen dan Upwork (Juara Harapan, 2019). CV PDF di Drive masih menulis "Runner-Up … 2020".
6. **Video sample dan PDF katalog A/B/C** · MENUNGGU SAYA · 2026-12-15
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
15. **Tautan dokumen ZAB aktif** · SELESAI · 2026-12-15. File publik (viewer, dicek lewat izin Drive); `education.json` → `recognition.linkPublic: true`; tautan "Bewertung ansehen (PDF)" tampil di About dan halaman CV (DE/EN/ID); teks penyetaraan dipertahankan.
16. **Prinsip read-only** · SELESAI · 2026-12-15. Butir yang tayang disetujui; tidak ada butir tambahan.
17. **Label anonim Samudra, Biggy, Mekar** · SELESAI · 2026-12-15. Disetujui.
18. **Nama pemberi kerja di Pengalaman** · DIGANTI · 2026-12-15. Keputusan terbaru: nama asli dikembalikan (lihat 21). Riwayat sebelumnya: `experience.json` → `company` anonim per bahasa (juga ID internal yang memuat nama); pendidikan: "studi kasus di perusahaan injection molding"; `worksFor` dihapus dari data terstruktur; semua nama kini dijaga di seluruh situs oleh "Hidden names" di `docs/upwork-reference.md`; PDF placeholder dicetak ulang.
19. **PRJ-06/07/08 bagian dari MAC** · SELESAI · 2026-12-15. PRJ-01 (deskripsi dan keputusan roll-out) menyebut AMR, WLAN, AGV; deskripsi PRJ-06/07/08 + "Teilprojekt von MAC (PRJ-01)" / "Sub-project of MAC" / "Sub-project MAC".
20. **Layout About** · SELESAI · 2026-12-15. Kolom kiri: teks, Primary stack, Degree recognition; kolom kanan: hanya video. Dicek di desktop (1280 px) dan mobile (iPhone 13).
21. **Nama perusahaan asli di Experience** · SELESAI · 2026-12-15. `experience.json`: PT. Musashi Auto Parts Indonesia, Universitas Logistik dan Bisnis Internasional (ULBI), PT. Samudra Teknologi Pertiwi, Continental Kft., PT. Mekar Armada Jaya; `worksFor` kembali di data terstruktur; nama tetap disembunyikan di halaman proyek (`check:upwork-terms`, "Hidden names (project pages)"); Biggy Cemerlang dan "Musashi Active Connection" tetap disembunyikan di seluruh situs.
22. **Tautan sertifikat** · SELESAI · 2026-12-15. BNSP Junior Electrical (2022), BNSP Industrial Electrical (2020), KRAI (2019): semua publik (viewer, dicek lewat izin Drive), tampil di halaman CV dengan "Dokument ansehen / View document / Lihat dokumen".
23. **Data sertifikat dan gelar dikoreksi sesuai dokumen** · SELESAI · 2026-12-15. KRAI: "Juara Harapan" 2019 (sebelumnya "Runner-Up" 2020); BNSP 2022: "Electrical Maintenance Junior Engineer"; penerbit LSP dicantumkan; gelar: "Sarjana Terapan Teknik (S.Tr.T), D4 Teknologi Rekayasa Otomasi" (EN/DE sesuai terjemahan ZAB).
