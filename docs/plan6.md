# 📝 Rencana Eksekusi Tahap 6: Tipografi Dinamis, Proporsi UI & Pemisahan Portfolio

Dokumen ini berisi cetak biru (blueprint) penyelesaian masalah proporsi elemen yang terlalu besar ("bfezoom") dan pemisahan arsitektur Portfolio dari Testimonial.

## 📐 Tahap 1: Resizing & Proporsi (Fix "Bfezoom")
Kita akan mengubah skala absolut menjadi skala dinamis yang responsif terhadap ukuran layar.
### Tindakan:
1. **Pembaruan Spacing (`core.css`):**
   - Ubah `--space-xl` dari `4rem` menjadi `3.5rem`.
   - Ubah `--space-xxl` dari `6rem` menjadi `5rem` (jika ada).
2. **Pembaruan Typography (`lp.css` & `hero.css`):**
   - Di `lp.css`: Ubah `.section-title` dari `2.5rem` menjadi `2.25rem`.
   - Di `layouts/hero.css`: Ubah `.hero h1` dari `4rem` menjadi `clamp(2.5rem, 5vw, 3.5rem)` agar teks menyusut halus di layar kecil tanpa perlu media query yang kaku.

## 🎛️ Tahap 2: Pengecilan Tombol (Button)
### Tindakan:
1. **Pembaruan CSS Tombol (`lp.css`):**
   - Modifikasi properti `.btn-large`.
   - Ubah padding dari `1.1rem 3rem` menjadi `0.85rem 2rem`.
   - Ubah font-size dari `1.25rem` menjadi `1.1rem`.

## 🖼️ Tahap 3: Pemisahan & Pembuatan Seksi Portfolio (P9)
Testimoni (teks/ulasan) akan dibiarkan di P5, sementara kita akan membangun komponen murni galeri gambar (Portfolio) sebagai seksi terpisah (P9).
### Tindakan:
1. **Pembaruan HTML Template (`lp-template.html`):**
   - Tambahkan `<section id="portfolio" class="section portfolio scroll-reveal">` tepat sebelum atau sesudah seksi Testimonial.
   - Sertakan `<div id="portfolio-grid" class="portfolio-grid"></div>` untuk wadah galeri.
   - Tambahkan link referensi `<link rel="stylesheet" href="layouts/portfolio.css">` di bagian `<head>`.
2. **Pembaruan Skema (`schema.json`):**
   - Tambahkan objek `"portfolio"` di bawah `"testimonial"` yang menampung `"section_title"`, `"section_subtitle"`, dan array `"items"` (berisi `"image_url"` dan `"project_name"`).
3. **Pembaruan Logika JS (`lp.js`):**
   - Tambahkan blok logika `// P9: Portfolio` untuk me-*looping* array portfolio dan merendernya sebagai grid gambar (menggunakan elemen `<img>` dan kepsyen di bawah/di atasnya).
4. **Pembaruan Gaya (`layouts/portfolio.css`):**
   - Buat file CSS baru `layouts/portfolio.css` yang mendefinisikan layout grid elegan (`display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr))`) lengkap dengan efek *hover* pada gambar (zoom-in/overlay kepsyen).
5. **Pembaruan SOP AI (`SKILL.md` & `section-sop.md`):**
   - Masukkan pedoman `[P9] Portfolio` ke dalam struktur baku.
   - Arahkan AI untuk menanyakan apakah klien membutuhkan galeri foto hasil karya, dan jika iya, isi objek JSON `"portfolio"`.
