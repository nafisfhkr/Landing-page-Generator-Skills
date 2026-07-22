# 📝 Plan 9: SEO Engine Architecture

Dokumen ini adalah cetak biru untuk mengubah **Landing Page Generator** dari sekadar pembuat halaman pasif menjadi sebuah **SEO Content Engine** yang cerdas. Arsitektur ini dirancang untuk memenuhi standar audit SEO tanpa merusak kerangka tata letak komponen (P1-P8) yang sudah ada.

## 1. Pemisahan Tanggung Jawab (Separation of Concerns)

Berdasarkan analisis silang terhadap audit SEO mentor dan arsitektur kita saat ini, kita mengklasifikasikan poin SEO ke dalam dua batas tanggung jawab:

| Modul | Tanggung Jawab Generator (AI) | Tanggung Jawab Eksternal (User) |
| :--- | :--- | :--- |
| **On-Page SEO & Content** | Menulis H1, Meta, Copywriting berbasis riset keyword. | - |
| **Keyword Research** | Mengekstraksi dan melakukan _clustering_ LSI dari data yang diberikan. | Memberikan raw data dari Google Search Console (jika ada). |
| **Off-Page (Backlink)** | Memberikan panduan/rekomendasi jumlah dan jenis anchor text backlink. | Membuat dan mem-publish artikel di `wajibaca.com` dll. |
| **Video SMO** | Mengalokasikan ruang (opsional) atau memberikan saran pembuatan aset video. | Memproduksi video riil dan meng-uploadnya ke YouTube/TikTok. |

## 2. Paradigma Baru Alur Kerja AI (Workflow Shift)

Saat ini AI menggunakan pola: *Tanya Data -> Generate JSON -> Audit*.
Pola tersebut akan diubah menjadi **5 Modul Fase Terstruktur**:

### Modul 1: Company Profile Analyzer
AI membaca profil perusahaan pengguna dan mengekstraksi fundamental bisnis: Value Proposition, USP, Target Market, Tone of Voice, dan Buying Intent.
- **Output:** Dokumen memori internal AI tentang brand klien.

### Modul 2: SEO Keyword Planner (Dual-Mode)
AI memetakan strategi kata kunci sebelum menulis halaman.
- **Mode 1 (Data-Driven):** Jika user memiliki data Google Search Console / Keyword Planner, AI akan menganalisis data tersebut untuk memprioritaskan *Opportunity Keywords* (Impression tinggi, CTR rendah).
- **Mode 2 (AI-Assumed):** Jika user tidak memiliki data, AI akan meng-generate asumsi *Buying Keyword*, *Informational*, dan *LSI Keyword* terbaik berdasarkan Modul 1, lalu menandainya sebagai "Estimasi".
- **Output:** Peta Strategi Keyword (Primary, LSI, Opportunity).

### Modul 3: Landing Page SEO Planner
AI merancang kerangka SEO untuk halaman tersebut menggunakan data dari Modul 2:
- Penentuan URL Slug (Wajib *Buying Keyword*).
- Penentuan Title Tag (<= 55 Karakter, 2-3 Keyword Utama).
- Penentuan Meta Description (<= 155 Karakter, sisa LSI Keyword, CTR-Oriented).
- Penentuan H1 dan distribusi H2.
- **Output:** Blueprint SEO khusus untuk URL tersebut.

### Modul 4: Generate Landing Page
AI menyusun `config.json` menggunakan struktur **P1-P8** yang sudah baku.
- **Keamanan Struktur:** Pada fase ini, arsitektur `schema.json` dan `lp-template.html` **SAMA SEKALI TIDAK BERUBAH**. AI hanya "mengisi" form JSON tersebut dengan konten yang jauh lebih kaya dan terkalibrasi dari Modul 3. 

### Modul 5: SEO Audit & Reporting
Setelah konfigurasi selesai, AI mensimulasikan audit SEO akhir dan mencetak laporannya kepada user. Di tahap inilah AI menyertakan *Post-Generation Recommendations*:
- Saran pembuatan 3 artikel Backlink (Off-Page).
- Saran produksi 1 video konten SMO per keyword.

## 3. Berkas yang Terdampak (File Changes)

Untuk merealisasikan arsitektur ini, perubahan difokuskan murni pada SOP/prompting AI, **bukan pada template HTML atau CSS**.

1. **`Landing_Page_Generator/SKILL.md`**
   - Akan dirombak total pembagian langkah kerjanya menjadi 5 Modul di atas. Ini mengubah cara AI merespons pengguna.
2. **`Landing_Page_Generator/reference/intake.md`**
   - Penambahan pertanyaan di Fase Gate 0 terkait kepemilikan data Google Search Console atau target spesifik keyword.
3. **`Landing_Page_Generator/reference/schema.json`**
   - Tidak ada perubahan radikal. Hanya penyempurnaan tipe/deskripsi pada objek `"seo"` untuk mengakomodir meta title/desc yang lebih ketat.

## 4. Mode Fleksibilitas (GSC vs Non-GSC)
Integrasi *Dual-Mode* ini menyelesaikan masalah ketiadaan akses AI ke sistem Google. AI akan bertindak sebagai konsultan:
- "Apakah Anda memiliki data ekspor 3 bulan terakhir dari Search Console? Jika ya, lampirkan (copy-paste) di sini."
- "Jika tidak, saya akan merumuskan perkiraan *buying keyword* terbaik berdasarkan profil perusahaan Anda."

## 5. Kesimpulan Kesiapan Arsitektur
Arsitektur baru ini **Sangat Aman** (Bulletproof) terhadap struktur yang sudah ada karena kita hanya memindahkan kompleksitas pemikiran (kognitif) AI ke fase "Perencanaan", membiarkan fase "Eksekusi HTML/CSS/JSON" tetap berjalan sesuai rel yang sudah matang dari perbaikan Tahap 1 hingga Tahap 8.

---

## 6. Execution Plan untuk Junior AI (EXACT INSTRUCTIONS)

> **PERHATIAN UNTUK JUNIOR AI:**
> DILARANG KERAS mengarang kode atau memodifikasi file CSS/HTML! Anda hanya perlu mengeksekusi penggantian teks (*replace content*) di bawah ini secara persis pada file yang ditentukan.

### A. Modifikasi `Landing_Page_Generator/reference/intake.md`

**Target File:** `d:\Project Venturo\compro\Landing_Page_Generator\reference\intake.md`
**Instruksi:** Gunakan tool **`replace_file_content`** atau **`multi_replace_file_content`** sesuai blok di bawah.

**Teks Lama (TargetContent):**
```markdown
## Daftar Pertanyaan Wajib (D1 - D9)

Ajukan pertanyaan ini kepada klien/user untuk mengumpulkan data:
```
**Teks Baru (ReplacementContent):**
```markdown
## Daftar Pertanyaan Wajib (D1 - D12)

Ajukan pertanyaan ini kepada klien/user untuk mengumpulkan data:
```

**Teks Lama (TargetContent):**
```markdown
11. **[D11] Preferensi Visual & Galeri:** Apakah Anda ingin menyisipkan gambar orang/produk di bagian bawah sebelum footer (Final CTA)? Berapa jumlah foto yang ingin disisipkan di seksi bawah Hero (minimal 3 foto)? Jika Anda tidak memiliki foto sendiri, apakah setuju jika AI mencarikan/men-generate foto yang relevan secara otomatis dari Unsplash?

---
*Setelah user melengkapi formulir ini, AI berhak melanjutkan ke Fase Konstruksi JSON.*
```
**Teks Baru (ReplacementContent):**
```markdown
11. **[D11] Preferensi Visual & Galeri:** Apakah Anda ingin menyisipkan gambar orang/produk di bagian bawah sebelum footer (Final CTA)? Berapa jumlah foto yang ingin disisipkan di seksi bawah Hero (minimal 3 foto)? Jika Anda tidak memiliki foto sendiri, apakah setuju jika AI mencarikan/men-generate foto yang relevan secara otomatis dari Unsplash?
12. **[D12] Data Riset Keyword (SEO):** Apakah Anda memiliki data ekspor dari Google Search Console atau Keyword Planner terkait *Buying Keyword* dan *LSI Keywords*? Jika YA, mohon lampirkan datanya. Jika TIDAK ADA, sampaikan "Tidak Ada" agar AI yang merumuskannya untuk Anda (Asumsi AI).

---
*Setelah user melengkapi formulir ini, AI berhak melanjutkan ke Fase 1 (Company Profile Analyzer).*
```

### B. Modifikasi `Landing_Page_Generator/SKILL.md`

**Target File:** `d:\Project Venturo\compro\Landing_Page_Generator\SKILL.md`
**Instruksi:** Gunakan tool **`multi_replace_file_content`** (karena ada lebih dari 1 blok pada file yang sama).

**Chunk 1:**
**Teks Lama (TargetContent):**
```markdown
## Workflow Eksekusi AI
### GATE 0 — INTAKE
- Tanyakan 9 poin data (D1-D9) berdasarkan panduan `reference/intake.md` kepada user. Tunggu konfirmasi.

### Langkah 1 — Setup Folder Target
- Buat folder proyek khusus `landing_pages/<seo-friendly-slug-brand>/` (slug wajib berformat *kebab-case*, misalnya `EcoNest` -> `econest` atau `Solaris Finance` -> `solaris-finance`).
- Copy template blueprint ini (HTML, JS, CSS) ke folder tujuan.

### Langkah 2 — Konstruksi JSON (Fase Kritis)
```
**Teks Baru (ReplacementContent):**
```markdown
## Workflow Eksekusi AI (SEO Engine Mode)

### GATE 0 — INTAKE FORM
- Tanyakan 12 poin data (D1-D12) berdasarkan panduan `reference/intake.md` kepada user. Tunggu konfirmasi. DILARANG melangkah ke Modul 1 sebelum data lengkap.

### MODUL 1 — Company Profile Analyzer
- Analisis profil bisnis dari data D1-D11: Ekstrak Value Proposition, USP, Target Market, dan Tone of Voice. Pahami *buying intent* audiens.

### MODUL 2 — SEO Keyword Planner (Dual-Mode)
- **Cek Data D12:**
  - Jika user memberikan raw data (GSC/Keyword Planner): Prioritaskan *Opportunity Keywords* (CTR rendah/Impression tinggi).
  - Jika user TIDAK ADA data: Hasilkan perkiraan *Primary Buying Keyword* dan 5-10 *LSI Keywords* berdasarkan industri klien. Tandai ini sebagai "Estimasi AI".
- Output: Sajikan rumusan strategi keyword Anda ke user.

### MODUL 3 — Landing Page SEO Planner
- Rancang blueprint SEO Halaman sebelum coding:
  1. Tentukan **URL Slug** (Wajib memuat Primary Buying Keyword berformat *kebab-case*).
  2. Tentukan **Meta Title** (Wajib 2-3 Keyword Utama, CTR-oriented, maksimal **55 Karakter**).
  3. Tentukan **Meta Description** (Wajib LSI Keyword, benefit/urgency, maksimal **155 Karakter**).
  4. Tentukan **H1** dan sebaran **H2**.
- Output: Sajikan blueprint (Title, Meta, URL, H1) ini ke user.

### MODUL 4 — Setup Folder & JSON Generator (Fase Kritis)
- Buat folder proyek `landing_pages/<seo-slug>/` lalu copy blueprint (HTML, JS, CSS).
```

**Chunk 2:**
**Teks Lama (TargetContent):**
```markdown
### Langkah 3 — Eksekusi & QC
- Verifikasi tidak ada Banned Content pada *config.json*.
- Sistem/AI akan membaca *config.json* lalu menyuntikkannya ke dalam *layout* HTML template.
- **Wajib menjalankan SEO & Responsive UI Audit (Skor 0-100)** secara mandiri dan cetak laporannya ke *chat user* dengan poin pemeriksaan berikut:
  - [ ] Meta Title & Description sesuai standar panjang karakter (Title <= 60, Desc <= 160)?
```
**Teks Baru (ReplacementContent):**
```markdown
### MODUL 5 — Eksekusi, QC, & Post-Generation Report
- Verifikasi tidak ada Banned Content pada *config.json*.
- Sistem/AI akan membaca *config.json* lalu menyuntikkannya ke dalam HTML template.
- **Wajib menjalankan Final SEO & UI Audit (Skor 0-100)** dengan poin pemeriksaan berikut:
  - [ ] Meta Title <= 55 Karakter & Meta Description <= 155 Karakter? (SUPER KETAT)
```

**Chunk 3:**
**Teks Lama (TargetContent):**
```markdown
  - [ ] Accessibility (WCAG): Touch target link/tombol minimal 44x44px, kontras warna teks di atas primary-color terbaca jelas, dan alt-text terpasang pada gambar penting.
- Tampilkan kepada user hasil `<brand>/index.html` berserta aset-aset pendukungnya.
```
**Teks Baru (ReplacementContent):**
```markdown
  - [ ] Accessibility (WCAG): Touch target link/tombol minimal 44x44px, kontras warna teks jelas, dan alt-text terpasang.
- Tampilkan lokasi hasil `<brand>/index.html` kepada user.
- **Post-Generation Advice (Off-Page & SMO):** Ingatkan user secara tertulis bahwa untuk hasil SEO maksimal, mereka harus:
  1. Membuat 3 artikel Backlink dengan Anchor Text (*Primary Keyword*) dan mempublishnya di website eksternal yang berkualitas (seperti `wajibaca.com`).
  2. Memproduksi minimal 1 Video Short/Reels untuk diunggah di platform sosial media guna mengoptimalkan SMO (Social Media Optimization).
```
