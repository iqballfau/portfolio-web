# CONTENT_TODO: pertanyaan konfirmasi konten

Tidak ikut deploy (`*.md` dikecualikan, `/CONTENT_TODO.md` dialihkan ke `/404`).
Setiap item berisi lokasi, teks asli, masalahnya, pertanyaan tertutup, dan versi aman yang
sekarang tayang. Jawab pertanyaannya, lalu sumber (`src/data/*.json`) diperbarui.

## Umum

1. **Ignition SCADA**
   - Lokasi: `src/data/profile.json` → `primaryStack`; `src/data/skills.json` → kelompok "SCADA & visualisation".
   - Teks asli: tidak ada di repo; hanya positioning Upwork yang menyebut Ignition.
   - Masalah: tidak ada proyek di repo yang membuktikan pemakaian Ignition; dashboard MAC tidak tercatat sebagai Ignition.
   - Pertanyaan: Apakah dashboard MAC (PRJ-01/02/03/05) dibangun dengan Ignition? **Ya / Tidak**. Jika tidak: tetap tampilkan Ignition di stack? **Ya / Tidak**
   - Tayang sekarang: Ignition hanya di stack/skills, tidak disebut di proyek mana pun.
2. **Prinsip read-only / non-intrusive**
   - Lokasi: `profile.about`, studi kasus.
   - Masalah: tidak ada sumber bahwa koneksi mesin selalu hanya membaca (PRJ-03 bahkan mengonfigurasi S7-1200 sebagai OPC UA server).
   - Pertanyaan: Apakah "akses baca tanpa mengubah program mesin produksi" adalah prinsip proyek Anda? **Ya / Tidak / hanya di proyek: …**
   - Tayang sekarang: tidak ada janji read-only.
3. **Nama perusahaan vs. anonimitas Upwork**
   - Lokasi: `projects.json` → `company` (PRJ-01…08 "PT Musashi Auto Parts Indonesia"), judul PRJ-01 "MAC – Musashi Active Connection".
   - Masalah: Upwork menyebut proyek yang sama secara anonim ("a multinational auto-parts plant"). Di situs, nama pemberi kerja sudah publik, jadi dibiarkan; teks baru (About, studi kasus) tidak menyebut namanya.
   - Pertanyaan: Anonimkan halaman proyek (field perusahaan → "Pabrik komponen otomotif multinasional", MAC tanpa kepanjangan)? **Ya / Tidak**
   - Tayang sekarang: nama perusahaan hanya di baris "Perusahaan" dan judul PRJ-01.
4. **"PT" vs "PT."**
   - Lokasi: `projects.json` (`PT Musashi…`) vs `experience.json` (`PT. Musashi…`).
   - Pertanyaan: Seragamkan ke **"PT"** atau **"PT."**?
   - Tayang sekarang: tidak diubah (dua ejaan).
5. **Kata "Present" di periode**
   - Lokasi: `period` di `experience.json`/`projects.json`; DE tampil "heute".
   - Pertanyaan: DE lebih baik **"heute"** atau **"bis heute"**?
   - Tayang sekarang: "heute".

## PRJ-01 MAC

1. **"Platform acuan standar untuk evaluasi produksi mingguan"**
   - Lokasi: studi kasus → Hasil; `experience.json` (musashi-iot, poin 1). Sumber: teks lama experience.
   - Pertanyaan: Masih benar dan boleh tampil publik? **Ya / Tidak**
   - Tayang sekarang: tampil.
2. **Sub-project MAC**
   - Masalah: sumber menyebut forging, heat treatment, energi, material handling; tidak jelas apakah PRJ-06 (AMR), PRJ-07 (wireless), PRJ-08 (AGV) termasuk MAC.
   - Pertanyaan: PRJ-06 termasuk MAC? **Ya / Tidak**. PRJ-07? **Ya / Tidak**. PRJ-08? **Ya / Tidak**
   - Tayang sekarang: "antara lain forging, heat treatment, energi".

## PRJ-02 Press forging

1. **33 parameter**
   - Lokasi: ringkasan, studi kasus, `experience.json`.
   - Teks asli: ringkasan "33 parameters per machine", daftar tugas "up to 33".
   - Masalah: bertentangan ("tepat 33" vs "hingga 33").
   - Pertanyaan: Semua 13 mesin punya 33 parameter (**a**) atau hingga 33 tergantung mesin (**b**)?
   - Tayang sekarang: "hingga 33" (benar untuk a maupun b).
2. **Alasan set parameter seragam**
   - Masalah: alasan "supaya sebanding di dashboard" diturunkan dari "standardized data acquisition", tidak tertulis eksplisit.
   - Pertanyaan: Alasan ini benar? **Ya / Tidak**
   - Tayang sekarang: alasan tersebut tampil di "Keputusan teknis".

## PRJ-03 Hatebur OPC UA

1. **Kondisi awal**
   - Masalah: "belum punya interface terstandar" dan "komunikasi mengalami gangguan" disimpulkan dari "standardizing…" dan "troubleshot communication issues".
   - Pertanyaan: Keduanya menggambarkan kondisi sebelum proyek dengan benar? **Ya / Tidak**
   - Tayang sekarang: tampil sebagai "Masalah".

## PRJ-04 Monitoring energi

1. **Deteksi anomali**
   - Teks asli: "anomaly detection" (daftar tugas, semua bahasa).
   - Masalah: aturan Upwork: tanpa klaim mirip AI; alert hanya "rule-based".
   - Pertanyaan: Apakah itu batas threshold rule-based di dashboard? **Ya / Tidak**. Jika ya, tambahkan "batas threshold rule-based untuk konsumsi tidak wajar"? **Ya / Tidak**
   - Tayang sekarang: dihapus.
2. **~2 jam pencatatan meter manual per hari**
   - Sumber: `experience.json` lama (disebut bersama proyek wireless).
   - Pertanyaan: Penghematan ini hanya dari monitoring energi? **Ya / Tidak**. Diukur (**a**) atau perkiraan (**b**)?
   - Tayang sekarang: "sekitar 2 jam per hari" di hasil PRJ-04 dan experience.
3. **RS-485**
   - Masalah: disimpulkan dari "Modbus RTU" (bus serial), tidak tertulis di sumber.
   - Pertanyaan: Meter Modbus RTU memakai RS-485? **Ya / Tidak**. Konversi ke TCP lewat perangkat apa? **…**
   - Tayang sekarang: "Modbus RTU (serial, RS-485)" di alur data.
4. **Kondisi awal "dicatat manual"**
   - Masalah: disimpulkan dari "eliminating ~2 hours/day of manual meter-reading".
   - Pertanyaan: Benar bahwa sebelumnya meter dicatat manual? **Ya / Tidak**

## PRJ-05 Heat treatment

1. **Alasan Keyence KV-8000 sebagai polling station terpusat**
   - Masalah: sumber hanya menyebut fungsinya, bukan alasannya.
   - Pertanyaan: Alasannya (**a**) membaca berbagai model Mitsubishi dan recorder secara seragam, (**b**) membatasi beban/akses langsung ke jaringan pabrik, (**c**) lain: …
   - Tayang sekarang: hanya fungsi, tanpa alasan.
2. **Alasan gateway USR di mesin**
   - Pertanyaan: Alasannya (**a**) koneksi wireless mesin, (**b**) konversi protokol, (**c**) lain: …
   - Tayang sekarang: hanya fungsi.

## PRJ-06 AMR dan PRJ-08 AGV

1. **Kondisi awal**
   - Masalah: "sampel QC dibawa staf" dan "dispatch diatur manual oleh PPC" disimpulkan dari pengurangan beban kerja.
   - Pertanyaan: PRJ-06 benar? **Ya / Tidak**. PRJ-08 benar? **Ya / Tidak**
2. **~10% (QC) dan ~20% (PPC)**
   - Sumber: `experience.json` lama.
   - Pertanyaan: Angka diukur (**a**) atau perkiraan (**b**)? Tetap ditampilkan? **Ya / Tidak**
   - Tayang sekarang: "sekitar 10%" / "sekitar 20%".

## PRJ-12 Drainase kompresor

1. **~1 jam kerja manual per hari**
   - Sumber: `experience.json` lama.
   - Pertanyaan: Diukur (**a**) atau perkiraan (**b**)? Tetap ditampilkan? **Ya / Tidak**

## Experience

1. **Klaim yang dilunakkan** (tanpa angka di sumber)
   - Samudra: "reducing entry-point queuing", "reducing document retrieval time" → dihapus; Continental: "reducing manufacturing errors and waste" → "menjaga pemakaian material efisien untuk menghindari…"; Mekar: "reducing risk of … unplanned downtime" → dihapus; "predictive/preventive maintenance" → "preventive maintenance".
   - Pertanyaan: Ada angka terukur untuk salah satunya? **Ya (sebutkan) / Tidak**
2. **IULB: "ensuring high availability and secure data flow"**
   - Masalah: klaim tanpa bukti.
   - Pertanyaan: Kembalikan? **Ya / Tidak**
   - Tayang sekarang: dihapus.
