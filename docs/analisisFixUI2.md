# 🔍 Analisis Lanjutan UI: Presisi Gambar PAS, Variasi Card, dan Efek "Zoomed-In"

Berdasarkan keluhan dan gambar (*screenshot*) terbaru Anda, berikut adalah hasil investigasi saya (sebagai AI Architect) mengenai apa yang menyebabkan masalah tersebut pada komponen *generator* kita:

## 1. Masalah: Tulisan & Gambar Tidak Presisi (Rata Atas/Bawah) di Section 2 (PAS)
**Penyebab:**
- Pada file `layouts/pas.css`, kontainer utama yang membungkus gambar dan tulisan (`.pas-content-wrapper`) menggunakan aturan Flexbox: **`align-items: center;`**.
- Aturan `center` ini memaksa blok teks (yang mungkin berisi 3 kotak masalah/solusi) dan gambar untuk selalu berada di tengah-tengah secara vertikal. Akibatnya, jika tinggi tumpukan teks berbeda dengan tinggi gambar, bagian ujung atas dan bawahnya tidak akan sejajar secara presisi.

**Solusi yang Dibutuhkan:**
- Mengubah `align-items: center;` menjadi **`align-items: stretch;`** atau **`align-items: flex-start;`** pada `.pas-content-wrapper`.
- Jika menggunakan `stretch`, kita juga harus memastikan gambar (`.pas-image-wrapper img`) menggunakan `height: 100%` agar dapat meregang secara seragam menyamai tinggi total blok teks, sehingga presisi ujung-ke-ujungnya sempurna.

## 2. Masalah: Filter Layout PAS Selalu Mirip "Cards"
**Penyebab:**
- Secara bawaan, elemen `.pas-block` (blok problem, agitation, solution) selalu diberikan *background color* (merah muda, oranye muda, hijau muda) beserta *border-left* yang tebal (lihat kode `layouts/pas.css` baris 39-52).
- Ketika AI mencoba mengubah layout menjadi `pas--cards` atau `pas--timeline`, modifikasi yang terjadi hanya pada **susunan tata letak** grid-nya, BUKAN pada **gaya (*style*)** blok teksnya. Akibatnya, bagaimanapun letaknya disusun, tampilannya tetap berupa 3 kartu berwarna dengan *border-left*. Ini membuat hasil akhir terasa sangat monoton (selalu berbentuk "kartu").

**Solusi yang Dibutuhkan:**
- Kita harus membuat **Visual Variant** pada level blok (`.pas-block`), bukan cuma layout-nya.
- Saat kelas `.pas--timeline` aktif, hilangkan *background color* dan *border-left* berwarnanya, sisakan teks murni dengan ikon bulat penanda garis waktu.
- Tambahkan varian **`pas--minimalist`** atau perbaiki **`pas--simple`** agar benar-benar tampil tanpa blok kotak (hanya teks dengan *heading* yang ditekankan), sehingga menghilangkan kesan "AI-Slop Card Template".

## 3. Masalah: Tombol Masih Terkesan Sangat Besar
**Penyebab:**
- Pada perbaikan sebelumnya, kita hanya mengecilkan `.btn-large`. Namun, tombol default (`.btn`) di `lp.css` (yang mungkin digunakan oleh seksi lain) masih memiliki *padding* `0.75rem 1.75rem` (12px atas-bawah, 28px kiri-kanan).
- Ditambah, ukuran `font-size` pada body tidak diset (otomatis 16px standar browser), dan tombol `.btn` mewarisi ukuran ini ditambah beban dari ketebalan huruf `font-weight: 600`.

**Solusi yang Dibutuhkan:**
- Kecilkan padding `.btn` menjadi `0.6rem 1.25rem`.
- Set font-size spesifik pada `.btn` menjadi `0.95rem` atau `15px` agar terlihat elegan seperti *web design* modern, bukan seperti tombol aplikasi lawas.

## 4. Masalah: Kesan Halaman Selalu "Ngezoom-Ngezoom" (Oversized)
**Penyebab:**
- **Jarak Antar Baris (Line Height):** Di `lp.css`, aturan global `body { line-height: 1.6; }` menyebabkan jarak antar baris teks terlalu renggang.
- **Ukuran Base Font:** Browser secara default me-render teks `1rem` sebesar `16px`. Desain premium biasanya merender *base font* di kisaran `14px - 15px` agar teks pendukung tidak terasa mendominasi.
- **Container Padding:** Di `.pas-block` dan seksi lainnya, masih terdapat padding internal `var(--space-md)` (sekitar 16px) dan margin bawah `var(--space-lg)` (sekitar 32px) yang memperparah pembengkakan layar.

**Solusi yang Dibutuhkan:**
- Set `body { font-size: 15px; line-height: 1.5; }` di `lp.css`.
- Turunkan ukuran `.section-subtitle` dari `1.15rem` menjadi `1.05rem`.
- Rampingkan ruang vertikal: Ubah margin bawah komponen teks agar lebih rapat.

---
**Kesimpulan:**
Analisis telah mengidentifikasi akar masalah CSS dari ketidakpresisian gambar, kebosanan gaya kartu, dan skala elemen yang terlalu besar. Jika Anda setuju dengan temuan ini, tolong perintahkan saya untuk membuat **Plan Tahap 7** agar perbaikannya bisa segera dieksekusi!
