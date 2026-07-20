---
name: landing_page_generator
description: Generate landing page vertikal modern beranimasi scroll. Pakai saat user minta buatkan landing page. Wajib merender struktur 8 komponen baku (P1-P8) dan dipicu oleh data D1-D9. Format output JSON config lalu disuntik ke HTML template.
---

# Landing Page Generator

Skill agentik untuk men-generate **Landing Page bisnis/brand** modern bergaya *scroll* vertikal, berbasis data (D1-D9) dan komposisi kaku (P1-P8). 

## Prinsip (Jangan Dilanggar)
1. **Satu Identitas Visual:** Semua seksi harus melink ke `core.css` yang terikat oleh `--primary-color` dan `--secondary-color`.
2. **Scroll Vertikal Murni:** Jangan merender format presentasi atau memanggil library PPT (deck.js). Gunakan layout web vertikal dengan *IntersectionObserver*.
3. **Data-Driven (GATE 0):** DILARANG memulai jika 9 elemen data D1-D9 belum terkumpul.
4. **Output DI LUAR folder skill:** Output JSON config dan landing page HTML diletakkan di `<project>/landing_pages/<brand>/`.

## Pola Komposisi Wajib (Struktur Baku)
Pola P1-P8 wajib berurutan secara ketat dari atas ke bawah:
1. **[P1] Hero Section:** Tagline, CTA awal, Hook.
2. **[P2] Problem-Agitation-Solution (PAS):** Penyelesaian masalah target audiens.
3. **[P3] Layanan / Grid:** Array fitur/servis.
4. **[P4] Why Us / Keunggulan:** Visi/Misi dan USP.
5. **[P5] Testimonial & Portfolio:** Social proof.
6. **[P6] FAQ:** Daftar pertanyaan (Akordion).
7. **[P7] Final CTA:** Ajakan agresif.
8. **[P8] Trust Badge:** Logo jaminan.

## Struktur Blueprint Skill
- `core.css`: Token warna & font (:root).
- `lp.css` & `lp.js`: Mesin scrolling & interaksi.
- `lp-template.html`: Skeleton wadah rendering.
- `layouts/*.css`: Styling khusus per komponen.
- `reference/`: Kumpulan form wawancara (intake), SOP bahasa (section-sop), dan skema (schema.json).

## Workflow Eksekusi AI
### GATE 0 — INTAKE
- Tanyakan 9 poin data (D1-D9) berdasarkan panduan `reference/intake.md` kepada user. Tunggu konfirmasi.

### Langkah 1 — Setup Folder Target
- Buat folder proyek khusus `landing_pages/<seo-friendly-slug-brand>/` (slug wajib berformat *kebab-case*, misalnya `EcoNest` -> `econest` atau `Solaris Finance` -> `solaris-finance`).
- Copy template blueprint ini (HTML, JS, CSS) ke folder tujuan.

### Langkah 2 — Konstruksi JSON (Fase Kritis)
- Susun *copywriting* dan data secara berurutan sesuai pedoman `reference/section-sop.md`.
- Wajib menambahkan objek `"seo"` pada JSON config dengan meta tag lengkap, slug, dan Structured Data type (JSON-LD).
- **Desain & Spacing Dinamis (Anti-AI-Slop):** 
  - AI wajib menentukan properti `"layout_variant"` pada seksi Hero, PAS, dan Grid Layanan dengan memilih secara variatif (acak atau disesuaikan dengan jenis industri). DILARANG menggunakan varian default yang sama secara berturut-turut untuk proyek yang berbeda.
  - AI wajib merumuskan `"section_title"` dan `"section_subtitle"` yang kreatif dan spesifik untuk setiap seksi P2 hingga P6 (PAS, Layanan, Why Us, Testimonial, FAQ) berdasarkan karakteristik bisnis klien.
  - **Z-Pattern Layout & Gambar:** Wajib menggunakan **Phosphor Icons** (`ph ph-[icon-name]`) secara global. Untuk gambar PAS (P2), wajib menyertakan `"image_url"` dan menyetel `"image_position"` (left / right) berlawanan dengan posisi gambar Hero agar membentuk tata letak Z-Pattern menyilang yang dinamis. Testimonial (P5) wajib diisi `"avatar_url"`.
  - **Dinamika FAQ:** Wajib menyetel `"icon_style"` (plus / caret / arrow-circle) pada FAQ (P6) secara bervariasi agar tampilan akordion tidak seragam/membosankan.
- Export data tersebut ke dalam file `config.json` (format harus strictly mematuhi `reference/schema.json`).

### Langkah 3 — Eksekusi & QC
- Verifikasi tidak ada Banned Content pada *config.json*.
- Sistem/AI akan membaca *config.json* lalu menyuntikkannya ke dalam *layout* HTML template.
- **Wajib menjalankan SEO Audit (Skor 0-100)** secara mandiri dan cetak laporannya ke *chat user* dengan poin pemeriksaan berikut:
  - [ ] Meta Title & Description sesuai standar panjang karakter (Title <= 60, Desc <= 160)?
  - [ ] URL Slug menggunakan kebab-case?
  - [ ] Semantic HTML terpasang (<main>, <nav>, etc.) & hanya satu H1?
  - [ ] Structured Data (JSON-LD) terpilih dengan tepat sesuai bidang bisnis?
  - [ ] Image SEO diaktifkan (Alt, Lazy loading, Async)?
- Tampilkan kepada user hasil `<brand>/index.html` berserta aset-aset pendukungnya.
