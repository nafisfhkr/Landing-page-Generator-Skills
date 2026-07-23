---
name: landing_page_generator
description: Generate landing page vertikal modern beranimasi scroll berbasis Next.js. Pakai saat user minta buatkan landing page. Wajib merender struktur 8 komponen baku (P1-P8) dan dipicu oleh data Q1-Q9. Format output JSON config diletakkan di template Next.js.
---

# Landing Page Generator (Next.js Factory Pattern)

Skill agentik untuk men-generate **Landing Page bisnis/brand** modern bergaya *scroll* vertikal berbasis Next.js, menggunakan data (Q1-Q9) dan komposisi kaku (P1-P8).

## Prinsip (Jangan Dilanggar)
1. **Satu Identitas Visual:** Semua seksi terikat oleh `--primary-color` dan `--secondary-color` di `globals.css` serta CSS Modules per komponen.
2. **Scroll Vertikal Murni:** Gunakan layout web vertikal dengan komponen React Next.js (App Router).
3. **Data-Driven (GATE 0):** DILARANG memulai jika 9 elemen fundamental data Q1-Q9 belum terkumpul.
4. **Output DI LUAR folder skill:** Duplikasi folder `template/` ke `landing-pages/<seo-slug>/` lalu letakkan `config.json` di `landing-pages/<seo-slug>/config/config.json`.

## Pola Komposisi Wajib (Struktur Baku P1 - P8)
Pola komponen P1 hingga P8 wajib berurutan secara ketat dari atas ke bawah:
1. **[P1] Hero Section:** Tagline, CTA awal, Hook (`P1_Hero.tsx`).
2. **[P2] Problem-Agitation-Solution (PAS):** Penyelesaian masalah target audiens (`P2_PAS.tsx`).
3. **[P3] Layanan / Grid:** Array fitur/servis (`P3_GridLayanan.tsx`).
4. **[P4] Why Us / Keunggulan:** Visi/Misi dan USP (`P4_WhyUs.tsx`).
5. **[P5] Portfolio:** Galeri visual karya / proyek selesai (`P5_Portfolio.tsx`).
6. **[P6] Testimonial:** Social proof berupa ulasan teks dari klien (`P6_Testimonial.tsx`).
7. **[P7] FAQ:** Daftar pertanyaan akordion (`P7_FAQ.tsx`).
8. **[P8] Final CTA:** Ajakan agresif (`P8_FinalCTA.tsx`).
*(Disertai komponen pendukung Layout: `Navbar.tsx` & `Footer.tsx`)*.

## Struktur Blueprint Skill
- `reference/`: Kumpulan panduan ekstraksi data (intake), SOP bahasa (section-sop), tata letak (layout-rules), dan skema (schema.json).

## Workflow Eksekusi AI (SEO Engine Mode)

### GATE 0 — INTAKE FORM
- Minta user untuk mengunggah atau memindahkan file Company Profile (PDF) langsung ke dalam root folder proyek.
- **Ekstraksi Aset Visual:** Setelah file PDF berada di folder proyek, Anda WAJIB menjalankan perintah terminal: `python .agents/skills/landing_page_generator/scripts/extract_assets.py <path-to-pdf> landing-pages/<seo-slug>/public/extracted` untuk mengekstrak gambar dan logo.
- Baca output hasil ekstraksi. Anda akan mendapatkan daftar path gambar lokal (contoh: `/extracted/img_page1_1.png`). Gunakan path lokal ini nantinya untuk mengisi `logo_url` dan `image_url` pada `config.json`.
- Baca teks dokumen PDF tersebut secara mendalam, lalu petakan (ekstrak) isinya ke dalam 9 elemen data fundamental (Q1-Q9) sesuai kriteria di `reference/intake.md` sebagai *internal checklist* Anda.
- **Deteksi Logo:** Cek hasil ekstraksi gambar. Jika ada gambar yang terlihat seperti logo, gunakan path-nya. Jika tidak ada / ragu, WAJIB gunakan Logo Teks (teks + Phosphor Icon) sebagai fallback.
- DILARANG melangkah ke Modul 1 sebelum ekstraksi data teks dan aset visual (script) dari PDF selesai. AI diwajibkan untuk mengotomatisasikan properti teknis (Font, Copyright, HEX Color) secara mandiri.

#### GATE 0.5 — DESIGN ADVISOR CHECK (Kondisional)

Setelah ekstraksi Q1-Q9 selesai, AI wajib mengevaluasi kecukupan data visual menggunakan rule berikut:

**Kriteria "DATA VISUAL TIDAK CUKUP" (panggil Design Advisor):**
Kondisi ini terpenuhi jika SALAH SATU dari berikut terjadi:
- [ ] Q7 kosong, ambigu (hanya "biru", "hijau" tanpa hex), atau tidak ditemukan di PDF
- [ ] Tidak ada nama font yang disebutkan secara eksplisit di PDF
- [ ] Tidak ada kata kunci gaya visual eksplisit (minimalis, modern, klasik, dll)

**Kriteria "DATA VISUAL CUKUP" (lewati Design Advisor):**
Semua kondisi berikut terpenuhi:
- Q7 berisi kode warna HEX eksplisit (contoh: `#1A2B3C`) atau nama warna brand resmi yang terverifikasi
- PDF menyebutkan nama font spesifik (contoh: "menggunakan Montserrat")

**Jika DATA VISUAL TIDAK CUKUP:**
AI wajib memanggil Design Advisor dengan menjalankan script berikut:

```powershell
python ".agents/skills/ui-ux-pro-max/scripts/search.py" "[Q1_industri] [Q2_target_audience]" --design-system
```

Ganti `[Q1_industri]` dengan jenis industri bisnis (contoh: "spa wellness lokal", "konsultan hukum", "startup SaaS B2B").
Ganti `[Q2_target_audience]` dengan target audiens jika relevan (contoh: "ibu rumah tangga", "eksekutif korporat").

Setelah mendapat output, ekstrak data visual sesuai panduan di `reference/design-advisor.md`.

**Jika DATA VISUAL CUKUP:**
Lewati langkah ini. Gunakan data Q7 langsung sebagai `primary_color` dan lanjut ke Modul 1.

### MODUL 1 — Company Profile Analyzer
- Analisis profil bisnis dari data Q1-Q9: Ekstrak Value Proposition, USP, Target Market, serta tautan CTA (dari Q6), dan tentukan Tone of Voice secara otonom berdasarkan audiens target.

### MODUL 2 — SEO Keyword Planner (Dual-Mode)
- **Cek Data Q9 (SEO):**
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

### MODUL 4 — Duplikasi Template & JSON Generator (Fase Kritis)
- **Duplikasi Template (OS-Agnostic):** Salin seluruh isi direktori `template/` beserta sub-foldernya ke lokasi target `landing-pages/<seo-slug>/` menggunakan metode penyalinan direktori rekursif yang sesuai dengan Operating System (misalnya `Copy-Item -Recurse` di PowerShell Windows, `cp -r` di Mac/Linux, atau script Node.js).
- Susun *copywriting* dan data secara berurutan sesuai pedoman `reference/section-sop.md` dan panduan batas karakter/keputusan tata letak di `reference/layout-rules.md`.
- Wajib menambahkan objek `"seo"` pada JSON config dengan meta tag lengkap, slug, dan Structured Data type (JSON-LD).
- **Desain & Spacing Dinamis (Anti-AI-Slop):** 
  - AI **WAJIB** menentukan properti `"layout_variant"` pada seksi Hero, PAS, dan Grid secara **acak dan agresif bervariasi**. JANGAN melulu menggunakan `stack` atau `cards`! Untuk `P2_PAS`, putar pilihan secara merata antara `stack`, `cards`, `simple`, `timeline`, dan `minimalist` (BACA KETENTUAN DI `layout-rules.md`). Setiap hasil generate landing page harus terlihat unik!
  - AI wajib merumuskan `"section_title"` dan `"section_subtitle"` yang kreatif dan spesifik untuk setiap seksi P2 hingga P6 berdasarkan karakteristik bisnis klien.
  - **Z-Pattern Layout & Gambar:** Wajib menggunakan **Phosphor Icons** (`ph ph-[icon-name]`) secara global. Atur tata letak gambar pada seksi PAS (P2), Why Us (P4), dan Final CTA (P7) secara menyilang bergantian posisi (kiri/kanan) lewat properti `"image_position"` (left/right) untuk membentuk pola-Z visual yang dinamis.
  - **Aturan Aset Gambar (PENTING):** AI wajib menanyakan ketersediaan gambar pribadi terlebih dahulu. Jika user tidak memiliki gambar, tawarkan pilihan: mencarikan dari Unsplash atau men-generate gambar AI. DILARANG KERAS menggunakan `source.unsplash.com` (karena sudah ditutup/blank). AI wajib menggunakan format URL terverifikasi `https://images.unsplash.com/photo-[ID]?q=80&w=1080` atau placeholder andal `https://picsum.photos/1080/720?random=[1-10]`.
  - **Multi-Gambar (Galeri):** Jika seksi PAS (P2) atau Why Us (P4) menyetujui galeri (minimal 3 foto), gunakan properti `"image_urls": ["url1", "url2", "url3"]` alih-alih `"image_url"`.
  - **Variasi List:** Seksi Why Us (P4) wajib menentukan properti `"list_style"` (bullets / checkmarks / numbers) secara acak atau disesuaikan untuk menghindari kesamaan desain list yang kaku.
  - **Logo Fallback:** Jika user tidak memiliki logo, AI wajib menawarkan opsi logo berbasis teks elegan di bagian navigasi atau ikon logo Phosphor.
  - **Dinamika FAQ:** Wajib menyetel `"icon_style"` (plus / caret / arrow-circle) pada FAQ (P6) secara bervariasi agar tampilan akordion tidak seragam/membosankan.
- Export data tersebut ke dalam file `landing-pages/<seo-slug>/config/config.json` (format harus strictly mematuhi `reference/schema.json`).

### MODUL 5 — Eksekusi, QC, & Post-Generation Report
- Verifikasi tidak ada Banned Content pada *config.json*.
- **Wajib menjalankan Final SEO & UI Audit (Skor 0-100)** dengan poin pemeriksaan berikut:
  - [ ] Meta Title <= 55 Karakter & Meta Description <= 155 Karakter? (SUPER KETAT)
  - [ ] URL Slug menggunakan kebab-case?
  - [ ] Semua struktur seksi konfigurasi JSON (P1-P8) terisi dengan baik dan tidak ada teks dummy/kosong?
  - [ ] Structured Data (JSON-LD) terpilih dengan tepat sesuai bidang bisnis?
  - [ ] Image SEO diaktifkan (Alt, Lazy loading, Async)?
  - [ ] Responsive Layout: Tidak ada horizontal scrolling di mobile/tablet, visual Hero tidak terlalu raksasa (zoom-in), dan white space seimbang.
  - [ ] Navigation & Usability: Menu navigasi/hamburger bekerja dengan baik di mobile, tidak bertabrakan dengan logo.
  - [ ] Accessibility (WCAG): Touch target link/tombol minimal 44x44px, kontras warna teks jelas, dan alt-text terpasang.
- Tampilkan instruksi penjelangan kepada user: `cd landing-pages/<seo-slug> && npm install && npm run dev`.
- **Post-Generation Advice (Off-Page & SMO):** Ingatkan user secara tertulis bahwa untuk hasil SEO maksimal, mereka harus:
  1. Membuat 3 artikel Backlink dengan Anchor Text (*Primary Keyword*) dan mempublishnya di website eksternal yang berkualitas (seperti `wajibaca.com`).
  2. Memproduksi minimal 1 Video Short/Reels untuk diunggah di platform sosial media guna mengoptimalkan SMO (Social Media Optimization).
