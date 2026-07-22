# 📝 Rencana Eksekusi Tahap 7 (Sprint UI Fix 2)

Dokumen ini berisi panduan teknis langkah demi langkah untuk mengeksekusi perbaikan UI berdasarkan temuan di `docs/analisisFixUI2.md`. Kerjakan dengan teliti!

## 1. Presisi Gambar PAS (Rata Atas/Bawah)
**Target File:** `Landing_Page_Generator/layouts/pas.css`
**Instruksi:**
- Cari `.pas-content-wrapper` dan ubah `align-items: center;` menjadi `align-items: stretch;`.
- Cari `.pas-image-wrapper img` dan pastikan ada properti `height: 100%;` (tambahkan jika belum ada) dan `object-fit: cover;`. Ini akan membuat gambar merentang menyamai tinggi teks.

## 2. Variasi Card PAS yang Monoton
**Target File:** `Landing_Page_Generator/layouts/pas.css`
**Instruksi:**
- Tambahkan/modifikasi kelas untuk varian Timeline (`.pas--timeline .pas-block`). Timpa gaya bawaan blok berwarna dengan:
  ```css
  .pas--timeline .pas-block {
    background-color: transparent !important;
    border: none !important;
    padding: 1rem 0 !important;
    margin-bottom: 1.5rem;
  }
  ```
- Tambahkan/modifikasi kelas untuk varian Minimalis (`.pas--minimalist .pas-block`) agar tidak terlihat seperti kartu:
  ```css
  .pas--minimalist .pas-block {
    background-color: transparent !important;
    border-left: 2px solid var(--text-muted) !important;
    padding: 0 0 0 1rem !important;
  }
  ```

## 3. Ukuran Default Tombol (Resizing `.btn`)
**Target File:** `Landing_Page_Generator/lp.css`
**Instruksi:**
- Cari deklarasi `.btn` utama (bukan `.btn-large`).
- Ubah `padding: 0.75rem 1.75rem;` menjadi `padding: 0.6rem 1.25rem;`.
- Tambahkan `font-size: 15px;` agar ukuran font tombol terkontrol dan tidak mewarisi ukuran header/container yang besar.

## 4. Mengurangi Efek "Ngezoom-Ngezoom" (Typografi & Spacing Dasar)
**Target File:** `Landing_Page_Generator/lp.css` & `layouts/pas.css`
**Instruksi:**
- Pada `lp.css`, cari tag `body {`. Ubah (atau tambahkan) `font-size: 15px;` dan turunkan `line-height:` menjadi `1.5;`.
- Pada `lp.css`, cari `.section-subtitle` dan ubah `font-size: 1.15rem;` menjadi `1.05rem;`.
- Pada `layouts/pas.css`, cari `.pas-block {` dan ubah margin bawahnya dari `margin: 0 auto var(--space-lg);` menjadi `margin: 0 auto var(--space-md);`.

---
*Catatan untuk AI Eksekutor: Harap kerjakan menggunakan tool edit (replace_file_content) dan verifikasi bahwa kelas yang ditimpa sudah benar sebelum menyimpan.*
