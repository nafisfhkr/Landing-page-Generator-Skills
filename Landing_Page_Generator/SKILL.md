---
name: landing_page_generator
description: Generate landing page vertikal modern beranimasi scroll. Pakai saat user minta buatkan landing page. Wajib merender struktur 8 komponen baku (P1-P8) dan dipicu oleh data Q1-Q7. Format output JSON config lalu disuntik ke HTML template.
---

# Landing Page Generator

Skill agentik untuk men-generate **Landing Page bisnis/brand** modern bergaya *scroll* vertikal, berbasis data (Q1-Q7) dan komposisi kaku (P1-P8). 

## Prinsip (Jangan Dilanggar)
1. **Satu Identitas Visual:** Semua seksi harus melink ke `core.css` yang terikat oleh `--primary-color` dan `--secondary-color`.
2. **Scroll Vertikal Murni:** Jangan merender format presentasi atau memanggil library PPT (deck.js). Gunakan layout web vertikal dengan *IntersectionObserver*.
3. **Data-Driven (GATE 0):** DILARANG memulai jika 7 elemen fundamental data Q1-Q7 belum terkumpul.
4. **Output DI LUAR folder skill:** Output JSON config dan landing page HTML diletakkan di `<project>/landing_pages/<brand>/`.

## Pola Komposisi Wajib (Struktur Baku)
Pola P1-P9 wajib berurutan secara ketat dari atas ke bawah:
1. **[P1] Hero Section:** Tagline, CTA awal, Hook.
2. **[P2] Problem-Agitation-Solution (PAS):** Penyelesaian masalah target audiens.
3. **[P3] Layanan / Grid:** Array fitur/servis.
4. **[P4] Why Us / Keunggulan:** Visi/Misi dan USP.
5. **[P9] Portfolio:** Galeri visual karya / proyek selesai (Opsional, kosongkan jika tidak ada portofolio).
6. **[P5] Testimonial:** Social proof berupa ulasan teks dari klien.
7. **[P6] FAQ:** Daftar pertanyaan (Akordion).
8. **[P7] Final CTA:** Ajakan agresif.
9. **[P8] Trust Badge:** Logo jaminan.

## Struktur Blueprint Skill
- `core.css`: Token warna & font (:root).
- `lp.css` & `lp.js`: Mesin scrolling & interaksi.
- `lp-template.html`: Skeleton wadah rendering.
- `layouts/*.css`: Styling khusus per komponen.
- `reference/`: Kumpulan form wawancara (intake), SOP bahasa (section-sop), dan skema (schema.json).

## Workflow Eksekusi AI (SEO Engine Mode)

### GATE 0 — INTAKE FORM
- Tanyakan 7 poin data fundamental bisnis (Q1-Q7) berdasarkan panduan `reference/intake.md` kepada user. Tunggu konfirmasi. DILARANG melangkah ke Modul 1 sebelum data lengkap. AI diwajibkan untuk mengotomatisasikan properti teknis (Font, Copyright, HEX Color, Default CTA) secara mandiri.

### MODUL 1 — Company Profile Analyzer
- Analisis profil bisnis dari data Q1-Q6: Ekstrak Value Proposition, USP, Target Market, dan tentukan Tone of Voice secara otonom berdasarkan audiens target.

### MODUL 2 — SEO Keyword Planner (Dual-Mode)
- **Cek Data Q7:**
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
- Susun *copywriting* dan data secara berurutan sesuai pedoman `reference/section-sop.md` dan panduan batas karakter/keputusan tata letak di `reference/layout-rules.md`.
- Wajib menambahkan objek `"seo"` pada JSON config dengan meta tag lengkap, slug, dan Structured Data type (JSON-LD).
- **Desain & Spacing Dinamis (Anti-AI-Slop):** 
  - AI wajib menentukan properti `"layout_variant"` pada seksi Hero, PAS, dan Grid Layanan dengan memilih secara variatif.
  - AI wajib merumuskan `"section_title"` dan `"section_subtitle"` yang kreatif dan spesifik untuk setiap seksi P2 hingga P6 berdasarkan karakteristik bisnis klien.
  - **Z-Pattern Layout & Gambar:** Wajib menggunakan **Phosphor Icons** (`ph ph-[icon-name]`) secara global. Atur tata letak gambar pada seksi PAS (P2), Why Us (P4), dan Final CTA (P7) secara menyilang bergantian posisi (kiri/kanan) lewat properti `"image_position"` (left/right) untuk membentuk pola-Z visual yang dinamis.
  - **Aturan Aset Gambar (PENTING):** AI wajib menanyakan ketersediaan gambar pribadi terlebih dahulu. Jika user tidak memiliki gambar, tawarkan pilihan: mencarikan dari Unsplash atau men-generate gambar AI. DILARANG KERAS menggunakan `source.unsplash.com` (karena sudah ditutup/blank). AI wajib menggunakan format URL terverifikasi `https://images.unsplash.com/photo-[ID]?q=80&w=1080` atau placeholder andal `https://picsum.photos/1080/720?random=[1-10]`.
  - **Multi-Gambar (Galeri):** Jika seksi PAS (P2) atau Why Us (P4) menyetujui galeri (minimal 3 foto), gunakan properti `"image_urls": ["url1", "url2", "url3"]` alih-alih `"image_url"`.
  - **Variasi List:** Seksi Why Us (P4) wajib menentukan properti `"list_style"` (bullets / checkmarks / numbers) secara acak atau disesuaikan untuk menghindari kesamaan desain list yang kaku.
  - **Logo Fallback:** Jika user tidak memiliki logo, AI wajib menawarkan opsi logo berbasis teks elegan di bagian navigasi atau ikon logo Phosphor.
  - **Dinamika FAQ:** Wajib menyetel `"icon_style"` (plus / caret / arrow-circle) pada FAQ (P6) secara bervariasi agar tampilan akordion tidak seragam/membosankan.
- Export data tersebut ke dalam file `config.json` (format harus strictly mematuhi `reference/schema.json`).

### MODUL 5 — Eksekusi, QC, & Post-Generation Report
- Verifikasi tidak ada Banned Content pada *config.json*.
- Sistem/AI akan membaca *config.json* lalu menyuntikkannya ke dalam HTML template.
- **Wajib menjalankan Final SEO & UI Audit (Skor 0-100)** dengan poin pemeriksaan berikut:
  - [ ] Meta Title <= 55 Karakter & Meta Description <= 155 Karakter? (SUPER KETAT)
  - [ ] URL Slug menggunakan kebab-case?
  - [ ] Semantic HTML terpasang (<main>, <nav>, etc.) & hanya satu H1?
  - [ ] Structured Data (JSON-LD) terpilih dengan tepat sesuai bidang bisnis?
  - [ ] Image SEO diaktifkan (Alt, Lazy loading, Async)?
  - [ ] Responsive Layout: Tidak ada horizontal scrolling di mobile/tablet, visual Hero tidak terlalu raksasa (zoom-in), dan white space seimbang.
  - [ ] Navigation & Usability: Menu navigasi/hamburger bekerja dengan baik di mobile, tidak bertabrakan dengan logo.
  - [ ] Accessibility (WCAG): Touch target link/tombol minimal 44x44px, kontras warna teks jelas, dan alt-text terpasang.
- Tampilkan lokasi hasil `<brand>/index.html` kepada user.
- **Post-Generation Advice (Off-Page & SMO):** Ingatkan user secara tertulis bahwa untuk hasil SEO maksimal, mereka harus:
  1. Membuat 3 artikel Backlink dengan Anchor Text (*Primary Keyword*) dan mempublishnya di website eksternal yang berkualitas (seperti `wajibaca.com`).
  2. Memproduksi minimal 1 Video Short/Reels untuk diunggah di platform sosial media guna mengoptimalkan SMO (Social Media Optimization).
