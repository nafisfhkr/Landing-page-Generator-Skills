# SOP Copywriting: 8 Pola Seksi Baku (P1-P8)

Panduan ini wajib digunakan oleh AI saat menyusun struktur JSON di Fase Konstruksi. Tulis konten pemasaran seolah-olah Anda adalah *copywriter* kelas atas yang berfokus pada konversi penjualan. Pastikan gaya bahasa selalu mematuhi **[D6] Tone of Voice** dan DILARANG mengandung **[D4] Banned Content**.

## Panduan Visual (Warna & Tipografi)
- **Prioritas Warna User:** Jika klien memberikan warna tertentu (`[D8]`), gunakan warna tersebut sebagai `primary_color` dan `secondary_color`. Selalu pastikan kontras teks di atas warna latar belakang tersebut aman dan mudah dibaca (contrast ratio tinggi).
- **AI-Generated Colors (Jika User Tidak Memberikan Warna):** 
  - AI hanya diperbolehkan menentukan warna jika klien mengosongkannya. 
  - **DILARANG KERAS** menggunakan warna primer murni kasar/generik (seperti merah terang `#FF0000`, hijau neon `#00FF00`, kuning murni `#FFFF00`, dll.).
  - AI wajib men-generate palet warna modern yang harmonis, misalnya menggunakan gaya **Pastel modern**, **Muted Earth Tones** (hijau lumut teduh, terracotta), atau **Deep Corporate** (navy blue, slate gray) yang elegan.
- **Tipografi:** Utamakan font modern dari Google Fonts seperti *Inter*, *Roboto*, *Outfit*, *Montserrat* (Sans-serif) atau *Playfair Display* (Serif).

## [P1] Hero Section
- **Tujuan:** Memancing ketertarikan instan (*hook*) dalam 3 detik pertama.
- **Fleksibilitas Layout (Kreativitas AI):** Secara default gunakan layout Split 2-Kolom (Kiri Teks, Kanan Gambar) seperti struktur baku `hero.css`. Namun, AI diizinkan (bebas) bertanya kepada klien apakah mereka menginginkan layout Center-Aligned (Teks di tengah) atau Split-Kolom, lalu modifikasi properti CSS sesuai pilihan klien (asalkan tetap pada blok `#hero`).
- **Copywriting:** 
  - Gunakan **[D1] Tagline** sebagai `headline` masif.
  - Tambahkan 1 kalimat sub-headline penjelas.
  - Tampilkan tombol utama menggunakan **[D5] Standard CTA**.
  - Jika menampilkan statistik / trust indicators, gunakan tag HTML **FontAwesome** untuk ikonnya (seperti `<i class="fa-solid fa-trophy"></i>`). **DILARANG** menggunakan emoji seperti 🏆 atau ✅.

## [P2] Problem-Agitation-Solution (PAS)
- **Tujuan:** Menyadarkan audiens akan masalahnya dan memberikan empati.
- **Copywriting:** 
  - **Problem:** Tulis masalah spesifik yang dihadapi **[D3] Target Audience**.
  - **Agitation:** "Kipas" masalah tersebut agar terasa mendesak (Apa ruginya jika tidak diselesaikan?).
  - **Solution:** Perkenalkan brand ini sebagai pahlawan jalan keluar instan.

## [P3] Layanan / Grid
- **Tujuan:** Menjabarkan fitur/servis yang konkret dan mudah dibaca.
- **Copywriting:** 
  - Pecah layanan menjadi poin array terstruktur (disarankan genap: 4 atau 6). 
  - Setiap layanan wajib memiliki **Ikon profesional dari library FontAwesome** (ditulis dalam bentuk tag HTML utuh seperti `<i class="fa-solid fa-bolt"></i>`). **DILARANG KERAS** menggunakan emoji/emoticon karena terkesan tidak profesional (AI Slop).
  - Setiap layanan memiliki *Judul Pendek* dan *Deskripsi* maksimal 2 kalimat.

## [P4] Why Us / Keunggulan
- **Tujuan:** Membangun *Unique Selling Proposition* (USP). Mengapa harus kami?
- **Copywriting:** 
  - Ekstrak intisari dari **[D2] Visi & Misi**.
  - Ubah menjadi argumen keunggulan yang tidak terbantahkan.

## [P5] Testimonial & Portfolio
- **Tujuan:** Menghilangkan rasa skeptis menggunakan *Social Proof*.
- **Copywriting:** 
  - Jika klien tidak memberi data asli, buat *dummy* 3-4 testimoni realistis dengan pujian terhadap efektivitas solusi yang ditawarkan.

## [P6] FAQ (Akordion)
- **Tujuan:** Menghilangkan pertanyaan di benak klien yang berpotensi membatalkan pembelian.
- **Copywriting:** 
  - Sebarkan **[D4] Key Vocabulary** di dalam daftar pertanyaan ini.
  - Susun 4-5 pertanyaan umum yang sering ditanyakan pembeli (Contoh harga, garansi, proses).

## [P7] Final CTA
- **Tujuan:** Menarik tuas emosi terakhir untuk memaksa konversi/klik.
- **Copywriting:** 
  - Tulis headline ajakan yang memicu *Fear of Missing Out* (FOMO).
  - Tampilkan **[D5] Standard CTA** dengan tombol berukuran paling dominan.

## [P8] Trust Badge & Footer
- **Tujuan:** Meninggalkan kesan profesional penutup.
- **Copywriting:** 
  - Tuliskan klaim bergaransi atau lencana kepuasan.
  - Tutup halaman dengan informasi **Copyright resmi** yang mencantumkan nama perusahaan dan tahun berjalan (Contoh: `© 2026 TechNova. All Rights Reserved.`). **DILARANG** menggunakan hashtag mentah.

## Panduan Tambahan: SEO & Aksesibilitas
- **Penulisan Meta Title & Description:**
  - `meta_title`: Pastikan ringkas (di bawah 60 karakter), informatif, dan mengandung kata kunci utama.
  - `meta_description`: Tulis kalimat persuasif (di bawah 160 karakter) yang memicu klik pencarian (Click-Through Rate).
- **Struktur Semantic & Heading:**
  - Seluruh seksi di HTML secara otomatis terbungkus `<main>`. AI harus memastikan hanya ada satu `<h1>` (di Hero section). Gunakan `<h2>` untuk judul seksi, dan `<h3>` untuk sub-seksi.
- **Kesesuaian Schema (JSON-LD):**
  - Tentukan tipe schema secara presisi sesuai dengan karakteristik produk klien:
    - *LocalBusiness*: Untuk bisnis fisik lokal.
    - *SoftwareApplication*: Untuk SaaS / Aplikasi digital.
    - *Product*: Untuk barang fisik atau layanan khusus.
    - *Organization*: Untuk profil perusahaan besar.
- **Formulasi URL Slug:**
  - Selalu gunakan huruf kecil murni dengan pemisah tanda hubung (kebab-case) untuk properti `slug` (Contoh: `kopi-hijau-sehat`).
