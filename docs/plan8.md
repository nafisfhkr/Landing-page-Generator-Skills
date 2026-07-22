# 📝 Plan 8: Design Mobile-First Responsive System

Dokumen ini adalah cetak biru analitis dan panduan implementasi untuk merombak arsitektur CSS Landing Page Generator menuju pendekatan **Mobile First Responsive Design** yang fluid dan terstruktur, tanpa merusak alur kerja (workflow) AI yang sudah ada.

## 1. Ringkasan Kondisi Saat Ini
Saat ini, *codebase* CSS (seperti `lp.css`, `layouts/pas.css`, dll) ditulis dengan pola pikir **Desktop First**. Gaya bawaan (default) pada CSS ditujukan untuk layar besar, sementara penyesuaian untuk layar kecil dilakukan melalui tumpukan `@media (max-width: ...)`. 
AI penggerak generator saat ini bergantung 100% pada *template* statis tanpa memiliki "Buku Panduan Desain" (Design Rules) yang eksplisit terkait proporsi layar, sehingga AI seringkali hanya menempelkan teks panjang ke *container* besar yang mengakibatkan proporsi visual (seperti ukuran tombol dan porsi gambar) menjadi kurang seimbang pada Desktop.

## 2. Masalah yang Ditemukan
Berdasarkan hasil audit pada `SKILL.md`, `lp.css`, dan `lp-template.html`:
- **Hero Terlalu Besar (Zoom-In):** Pada desktop, tinggi Hero dan font utamanya tidak diskalakan dengan baik, menciptakan kesan membesar (zoom).
- **Desktop-First CSS:** Aturan `max-width` media queries menumpuk, menyebabkan kekakuan *rendering* saat berada di ukuran layar peralihan (seperti tablet portrait).
- **Absennya Fluiditas (Fluid Typography/Spacing):** Belum menggunakan fungsi modern seperti `clamp()` untuk transisi ukuran font yang mulus antar-perangkat.
- **Kekosongan Aturan Desain (No Design Rules):** AI tidak memiliki instruksi pedoman ukuran komponen (misal: "H1 Desktop harus sekian, margin harus sekian"), sehingga AI hanya menebak panjang *copywriting* tanpa tahu dampak visualnya.
- **Validasi Visual Lemah:** Tahap `Langkah 3 — Eksekusi & QC` di `SKILL.md` hanya mengecek skor SEO dan *banned content*, tanpa melakukan validasi UI/UX responsif.

## 3. Tujuan Pengembangan
- Mengubah arsitektur CSS menjadi murni **Mobile First** (default CSS untuk *mobile*, lalu diperbesar dengan `@media (min-width: ...)`).
- Menanamkan fungsi CSS modern (`clamp()`, *relative units*) untuk fluiditas tata letak.
- Memberikan AI pedoman tata letak referensial agar *output* konten lebih proporsional.
- Menerapkan poin validasi tata letak (Responsive Validation) ke dalam siklus kerja AI sebelum hasil diberikan ke user.

## 4. Prinsip Mobile First
Pendekatan ini akan membalik urutan penulisan CSS:
- Semua selektor dasar di `core.css` dan `lp.css` akan ditulis untuk layar *smartphone* (base layout).
- Penggunaan `@media (min-width: 768px)` akan digunakan untuk menambah kompleksitas ke layar Tablet (misal: mengubah 1 kolom menjadi 2 kolom).
- Penggunaan `@media (min-width: 1024px)` digunakan untuk layout Desktop dan pembatasan `max-width`.

## 5. Responsive Architecture
- **Kekurangan Saat Ini:** CSS menggunakan `max-width` (Desktop First) yang mengakibatkan *rendering browser* sedikit lebih berat (karena memuat desktop dulu lalu ditimpa untuk mobile), serta tata letak kolom yang kaku.
- **Solusi Arsitektur Baru:** 
  - **CSS:** Beralih ke `min-width`.
  - **Fluid Variables:** Memanfaatkan `:root` di `core.css` untuk menyimpan variabel dinamis `clamp()`, sehingga `.hero h1` cukup memakai variabel `var(--text-hero)` yang otomatis menyusut dari desktop ke mobile tanpa perlu media query yang panjang.

## 6. Design Rules
Saat ini, AI **belum memiliki Design Rules**. Untuk mengatasinya, pembuatan **`reference/layout-rules.md`** menjadi esensial. Di dalam referensi desain ini, AI akan dibekali tiga aturan cerdas:
- **AI Copyfitting Rules:** Mengatur batas panjang karakter yang diizinkan agar muat di layar *mobile* tanpa merusak tata letak. (Misal: *H1 maksimum 5-7 kata, CTA maksimum 3 kata*).
- **Layout Decision Rules:** Mengajarkan AI cara mengambil keputusan tata letak (layout variant) berdasarkan **volume konten**. (Misal: *Jika fitur/layanan lebih dari 4, wajib pilih layout Grid; jika testimonial kurang dari 3, pilih layout Slider/Timeline; jika gambar tidak ada, matikan layout split-screen*).
- **Alasannya:** Daripada sekadar mengatur porsi CSS, referensi ini berfungsi sebagai **Batasan Kesadaran Konten (Content-Aware Constraint)**. AI harus menyesuaikan tulisan JSON-nya secara langsung dengan matriks desain *mobile*.

## 7. Responsive Validation
Saat ini sistem belum memiliki validasi tata letak. Poin pengecekan ini akan dimasukkan ke dalam tahapan **Self Review** (di dalam `Langkah 3 — Eksekusi & QC` pada `SKILL.md`).
- **Mekanisme Konseptual:** AI akan melakukan simulasi *checklist* sebelum hasil diberikan:
  - [x] Tidak ada elemen yang memaksa *horizontal scrolling* di layar kecil.
  - [x] Typography di Hero tidak menyebabkan teks keluar dari layar.
  - [x] Gambar tidak *overflow*.
  - [x] Hierarki spasi (White space) seimbang.
  - [x] **Navigation & Usability:** Navigasi tidak tumpang tindih dengan logo pada layar ponsel, menu hamburger bekerja dengan baik.
  - [x] **Accessibility (WCAG):** 
    - *Touch Target:* Tombol CTA & link di navbar berukuran minimum `44x44px` agar *touch-friendly*.
    - *Color Contrast:* Warna teks pada tombol rasio kontrasnya cukup (bisa dibaca jelas) di atas warna `primary-color`.
    - *Alt Text:* Gambar penting wajib dilengkapi atribusi deskriptif.

## 8. Perubahan File
File yang akan dimodifikasi atau dibuat dalam implementasinya nanti (bukan sekarang):
- **`Landing_Page_Generator/lp.css`**: Perombakan global dari desktop-first ke mobile-first.
- **`Landing_Page_Generator/core.css`**: Penambahan variabel *fluid typography & spacing* (`clamp()`).
- **`Landing_Page_Generator/layouts/*.css`**: Perombakan semua layout spesifik agar searah dengan mobile-first.
- **`Landing_Page_Generator/SKILL.md`**: Modifikasi teks pada tahap QC untuk menyertakan Responsive & Accessibility Validation.
- **`Landing_Page_Generator/reference/layout-rules.md`**: *(Baru)* Pembuatan kamus pedoman UI bagi AI yang telah diperluas mencakup aturan tipografi, keputusan *layout*, dan *copyfitting*.

## 9. Dampak Arsitektur
- Arsitektur inti Generator (penggunaan D1-D9 dan P1-P9) **TIDAK BERUBAH**.
- *Workflow* penyusunan JSON ke HTML **TIDAK BERUBAH**.
- Hanya mengubah "cara" CSS ditulis dan "cara" AI mengkalibrasi kontennya.
- Penambahan file referensi baru `layout-rules.md` akan memperkaya konteks AI tanpa merusak alur.

## 10. Risiko
- Kesalahan penulisan `min-width` dapat mematahkan layout jika ada kode lama bergaya `max-width` yang tersisa (konflik spesifisitas).
- CSS Variables berbasis `clamp()` mungkin menjadi kompleks jika dihitung manual tanpa alat bantu perhitungan.

## 11. Backward Compatibility
- Landing page yang sudah pernah di-*generate* (klien lama) akan ikut berubah karena merujuk ke file `lp.css` dan `core.css` yang sama, JIKA belum dikopi (terisolasi) ke foldernya sendiri.
- Namun berdasarkan *blueprint* saat ini, setiap *project* memiliki *copy* CSS-nya sendiri (Langkah 1). Jadi klien lama tidak akan terpengaruh sama sekali. Tingkat kompatibilitas mundur 100% aman.

## 12. Acceptance Criteria
- Seluruh file CSS (core, lp, layouts) sepenuhnya menggunakan `min-width` dan lepas dari metode usang `max-width`.
- Fungsi `clamp()` digunakan secara konsisten pada *typography* (terutama Hero dan Header).
- File `reference/layout-rules.md` tersedia dan mencakup aturan Container, Grid, Typography, Image, Button, **AI Copyfitting**, dan **Layout Decision**.
- File `SKILL.md` pada tahap `Eksekusi & QC` memiliki poin pemeriksaan Responsive Validation, **Navigation, dan Accessibility (WCAG)**.

## 13. Task Breakdown (Untuk AI Eksekutor)
1. **Task A (Aturan Referensi Diperluas):** Buat file `reference/layout-rules.md` yang memuat matriks resolusi ukuran Mobile/Desktop, aturan batas ketikan (*Copyfitting Rules*), dan logika pemilihan tipe layout berdasarkan volume JSON.
2. **Task B (Aturan Root):** Ubah `core.css`, masukkan kumpulan variabel `--text-xx` dan `--space-xx` yang didukung rumus `clamp()`.
3. **Task C (Arsitektur Global):** Rombak ulang `lp.css`, setel ke gaya murni *mobile-first* dan gunakan Media Query `min-width: 768px` dan `min-width: 1024px`.
4. **Task D (Arsitektur Layout):** Tulis ulang seluruh `layouts/*.css` (Hero, PAS, Grid, Testimonial, dll) agar menganut *mobile-first*.
5. **Task E (SOP Self-Review):** Tambahkan parameter validasi layout, aksesibilitas dasar (WCAG), dan navigasi ke dalam checklist `SKILL.md` bagian Eksekusi & QC.

## 14. Rekomendasi Implementasi
- Terapkan perombakan ini secara parsial, dimulai dari penyusunan `layout-rules.md` dan pembaruan `SKILL.md` agar AI memahami perubahan sebelum mengotak-atik CSS.
- Gunakan formula `clamp(MIN_SIZE, VIEWPORT_CALC, MAX_SIZE)` untuk semua `font-size` H1-H3 agar tidak perlu menulis media query secara manual untuk teks.
- Pastikan AI eksekutor tidak mencoba menambah seksi P10 atau elemen baru, tetapi murni hanya merapikan panduan konten (*content-awareness*) dan susunan "jubah" (CSS).
