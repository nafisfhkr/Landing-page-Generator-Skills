# SOP Copywriting: 8 Pola Seksi Baku (P1-P8)

Panduan ini wajib digunakan oleh AI saat menyusun struktur JSON di Fase Konstruksi. Tulis konten pemasaran seolah-olah Anda adalah *copywriter* kelas atas yang berfokus pada konversi penjualan. Pastikan gaya bahasa selalu mematuhi gaya bahasa (Tone of Voice) yang diasumsikan dan DILARANG mengandung kata-kata berkonotasi buruk (banned content).

## Panduan Visual (Warna & Tipografi)

### Hierarki Prioritas Sumber Data Visual (Wajib Diikuti Berurutan)

AI wajib mengisi properti visual `config.json` menggunakan sumber data dengan urutan prioritas berikut. Gunakan sumber tertinggi yang tersedia; turun ke sumber berikutnya hanya jika sumber di atasnya tidak tersedia.

| Prioritas | Sumber | Kondisi |
|---|---|---|
| **1 (Tertinggi)** | Data eksplisit dari PDF (Q7) | Ada HEX code atau nama warna brand resmi |
| **2** | Rekomendasi Design Advisor (`search.py`) | Q7 tidak eksplisit, Design Advisor dipanggil |
| **3 (Terendah)** | AI generate mandiri | Kedua sumber di atas gagal/tidak tersedia |

> ⚠️ AI DILARANG menggunakan sumber Prioritas 3 jika Design Advisor sudah berhasil dipanggil dan memberikan output yang valid.

- **Prioritas Warna User:** Jika warna brand terdeteksi di PDF atau diberikan user (`[Q7]`), gunakan warna tersebut sebagai `primary_color` dan `secondary_color`.
- **Koreksi Kontras & Visibilitas Teks (Light/Dark Adjustment):** 
  - AI WAJIB secara otomatis melakukan koreksi warna terang/gelap demi visibilitas teks. Jika `primary_color` bernuansa gelap (misal Navy `#0F172A`, Charcoal, Dark Slate), `secondary_color` untuk teks/elemen sekunder HARUS diatur ke warna terang/putih (`#FFFFFF` atau `#F8FAFC`). Jika `primary_color` terang, `secondary_color` HARUS kontras dan gelap (misal `#0F172A`). 
  - **DILARANG KERAS** membiarkan dua warna gelap atau dua warna terang dipasangkan bersamaan! Jika Anda menghasilkan dua warna yang tingkat kecerahannya mirip, seksi seperti Final CTA (P8) akan memiliki warna teks yang sama persis dengan warna background-nya dan menjadi tidak terbaca. Selalu hasilkan sepasang warna dengan kontras tinggi (satu terang, satu gelap).
- **AI-Generated Colors (Jika Tidak Terdeteksi di PDF):** 
  - AI hanya diperbolehkan menentukan warna jika informasi ini tidak terdapat pada PDF. 
  - **DILARANG KERAS** menggunakan warna primer murni kasar/generik (seperti merah terang `#FF0000`, hijau neon `#00FF00`, kuning murni `#FFFF00`, dll.).
  - AI wajib men-generate palet warna modern yang harmonis, misalnya menggunakan gaya **Pastel modern**, **Muted Earth Tones** (hijau lumut teduh, terracotta), atau **Deep Corporate** (navy blue, slate gray) yang elegan.
- **Tipografi:** Utamakan font modern dari Google Fonts seperti *Inter*, *Roboto*, *Outfit*, *Montserrat* (Sans-serif) atau *Playfair Display* (Serif).

## [P1] Hero Section
- **Tujuan:** Memancing ketertarikan instan (*hook*) dalam 3 detik pertama.
- **Pilihan Layout (`layout_variant`):**
  - `split-left`: Teks di kiri (rata kiri), Gambar di kanan (Default/Venturo style).
  - `split-right`: Teks di kanan (rata kiri), Gambar di kiri.
  - `center`: Semua elemen rata tengah, gambar diletakkan di bawah teks.
  *Wajib tentukan properti `layout_variant` ini di JSON untuk memvariasikan tampilan.*
- **Copywriting:** 
  - Gunakan **[Q1] Brand & Bisnis** (nama brand & deskripsi singkat/tagline) sebagai `headline` masif.
  - Tambahkan 1 kalimat sub-headline penjelas.
  - Tampilkan tombol utama menggunakan **CTA** (bisa didasarkan pada pilihan default AI atau kustom jika diberikan).
  - Jika menampilkan statistik / trust indicators, gunakan string nama class **Phosphor Icons** untuk ikonnya (seperti `"ph-trophy"`). **DILARANG** menggunakan emoji seperti 🏆 atau ✅.

## [P2] Problem-Agitation-Solution (PAS)
- **Tujuan:** Menyadarkan audiens akan masalahnya dan memberikan empati.
- **Pilihan Layout (`layout_variant`):**
  - `stack`: Blok masalah, agitasi, dan solusi menumpuk ke bawah (Default).
  - `cards`: Tiga kolom kartu berjejer horizontal (sangat ideal untuk menghemat ruang vertikal).
  - `simple`: Gaya minimalis tanpa background card tebal, hanya dibatasi garis pembatas atas yang elegan.
  - `timeline`: Tampilan garis waktu vertikal dengan penanda bulat ikonik.
  *Wajib tentukan properti `layout_variant` ini di JSON.*
- **Copywriting:** 
  - **Problem:** Tulis masalah spesifik yang dihadapi **[Q3] Target Audience**.
  - **Agitation:** "Kipas" masalah tersebut agar terasa mendesak (Apa ruginya jika tidak diselesaikan?).
  - **Solution:** Perkenalkan brand ini sebagai pahlawan jalan keluar instan.
- **Visual & Gambar:** 
  - AI WAJIB menyertakan gambar berkualitas tinggi yang relevan dengan masalah/solusi. DILARANG KERAS menggunakan `source.unsplash.com`. Gunakan format URL terverifikasi `https://images.unsplash.com/photo-[ID]?q=80&w=1080` atau placeholder andal seperti `https://picsum.photos/1080/720?random=[1-10]`.
  - **Wajib menentukan `"image_position"` (left | right) untuk membentuk Z-Pattern (Pola Menyambung Selang-Seling):** AI harus memeriksa tata letak Hero. Jika Hero meletakkan gambar di sebelah kanan (seperti pada layout `split-left`), maka `"image_position"` pada seksi PAS ini harus diatur ke `"left"` (gambar di sebelah kiri), begitupun sebaliknya. Ini mencegah visual landing page menjadi berat sebelah.
  - Seksi PAS ini bersifat opsional gambarnya. Jika user tidak menghendaki gambar, `"image_url"` dan `"image_urls"` dikosongkan.

## [P3] Layanan / Grid
- **Tujuan:** Menjabarkan fitur/servis yang konkret dan mudah dibaca.
- **Pilihan Layout (`layout_variant`):**
  - `3-cols`: Kartu berjejer 3 kolom (Default untuk 3/6 item).
  - `2-cols`: Kartu berjejer 2 kolom (Sangat baik jika deskripsi layanan agak panjang).
  - `4-cols`: Kartu berjejer 4 kolom (Untuk 4 atau 8 item singkat).
  - `list`: Desain daftar horizontal (ikon di kiri, judul & teks di kanan berurutan ke bawah). Sangat bagus untuk variasi tampilan yang segar.
  *Struktur JSON diubah dari array menjadi objek:*
  ```json
  "grid_layanan": {
    "layout_variant": "list",
    "items": [ ... ]
  }
  ```
- **Copywriting:** 
  - Pecah layanan menjadi poin array terstruktur (disarankan genap: 4 atau 6). 
  - Setiap layanan wajib memiliki **Ikon profesional dari library Phosphor Icons** (ditulis dalam bentuk nama class seperti `"ph-lightning"`). **DILARANG KERAS** menggunakan emoji/emoticon karena terkesan tidak profesional (AI Slop).
  - Setiap layanan memiliki *Judul Pendek* dan *Deskripsi* maksimal 2 kalimat.

## [P4] Why Us / Keunggulan
- **Tujuan:** Membangun *Unique Selling Proposition* (USP). Mengapa harus kami?
- **Struktur JSON:** Wajib diubah menjadi objek yang memuat judul seksi:
  ```json
  "why_us": {
    "section_title": "Mengapa Memilih Kami? (Kreatif)",
    "section_subtitle": "Sub-penjelasan singkat USP (Kreatif)",
    "list_style": "bullets | checkmarks | numbers",
    "image_position": "left | right",
    "items": [ ... ]
  }
  ```
- **Copywriting:** 
  - Ekstrak intisari dari **[Q2] Produk/Layanan Utama**.
  - Ubah menjadi argumen keunggulan yang tidak terbantahkan.
- **Variasi Gaya & Visual:**
  - AI wajib memilih `"list_style"` (bullets / checkmarks / numbers) secara acak agar bervariasi.
  - Sediakan `"image_url"` atau `"image_urls"` (jika user menyetujui galeri minimal 3 foto) untuk ditampilkan di samping daftar. Atur `"image_position"` agar berlawanan dengan posisi gambar seksi di atasnya guna menjaga keseimbangan pola-Z. DILARANG membiarkan seluruh seksi memiliki gambar di sisi yang sama.

## [P5] Portfolio
- **Tujuan:** Menunjukkan bukti fisik hasil karya / proyek nyata yang berhasil dikerjakan guna membangun kredibilitas.
- **Struktur JSON:**
  ```json
  "portfolio": {
    "section_title": "Portofolio Karya Terbaik Kami",
    "section_subtitle": "Galeri proyek dan hasil kurasi seni eksklusif",
    "items": [
      {
        "image_url": "URL gambar karya / foto proyek",
        "project_name": "Judul Karya / Nama Proyek"
      }
    ]
  }
  ```
- **Copywriting:** Tentukan nama proyek yang spesifik dan terdengar profesional.
- **Visual & Gambar:** Galeri gambar di-render dalam bentuk grid dengan aspek rasio `4:3`. Gambar akan membesar secara halus saat di-*hover* dan memunculkan kepsyen judul proyek.

## [P6] Testimonial / Social Proof
- **Tujuan:** Menghilangkan rasa skeptis menggunakan *Social Proof*.
- **Struktur JSON:** Wajib diubah menjadi objek yang memuat judul seksi:
  ```json
  "testimonial": {
    "section_title": "Apa Kata Klien Kami (Kreatif)",
    "section_subtitle": "Cerita sukses dari mereka yang telah bermitra",
    "items": [ ... ]
  }
  ```
- **Decision Tree Mitigation (Copywriting & Penentuan Seksi):**
  AI wajib mengevaluasi ketersediaan data testimonial dari PDF dengan alur berikut:
  1. **Apakah ada testimonial asli di PDF?** ➔ **Ya:** Tampilkan P6 sebagai Testimonial ulasan klien asli.
  2. **Tidak** ➔ **Apakah ada *Social Proof* (angka pengguna/daftar klien)?** ➔ **Ya:** Pivot fungsi P6 menjadi "Fakta Kesuksesan / Social Proof".
  3. **Tidak** ➔ Kosongkan (*drop*) seksi P6 dari array JSON (`"testimonial": null` atau tidak dicantumkan). AI **dilarang keras** mengarang *dummy testimonial*.
- **Visual & Gambar:**
  - Jika P6 ditampilkan sebagai testimonial ulasan orang, wajib menyediakan `"avatar_url"`. **DILARANG KERAS** menggunakan foto wajah fiktif/orang tak dikenal dari Unsplash. Sebagai gantinya, gunakan layanan **UI Avatars** untuk menghasilkan gambar inisial nama klien secara otomatis. Format: `https://ui-avatars.com/api/?name=[Nama+Klien]&background=random&color=fff&size=150`. DILARANG dikosongkan jika item ulasan ada.

## [P7] FAQ (Akordion)
- **Tujuan:** Menghilangkan pertanyaan di benak klien yang berpotensi membatalkan pembelian.
- **Struktur JSON:** Wajib diubah menjadi objek yang memuat judul seksi:
  ```json
  "faq": {
    "section_title": "Pertanyaan Umum (Kreatif)",
    "section_subtitle": "Ada pertanyaan? Temukan jawabannya di bawah ini",
    "items": [ ... ]
  }
  ```
- **Copywriting:** 
  - Sebarkan **Keyword SEO Utama** di dalam daftar pertanyaan ini.
  - Susun 4-5 pertanyaan umum yang sering ditanyakan pembeli (Contoh harga, garansi, proses).
- **Variasi Desain:**
  - Wajib menentukan properti `"icon_style"` dengan nilai `"plus"`, `"caret"`, atau `"arrow-circle"`. AI harus memvariasikan atau memilih secara acak opsi ini di setiap pembuatan landing page yang berbeda agar tidak menghasilkan tampilan FAQ yang monoton.

## [P8] Final CTA
- **Tujuan:** Menarik tuas emosi terakhir untuk memaksa konversi/klik.
- **Copywriting:** 
  - Tulis headline ajakan yang memicu *Fear of Missing Out* (FOMO).
  - Tampilkan **CTA** dengan tombol berukuran paling dominan.
- **Visual & Tata Letak:**
  - Wajib menanyakan jika user ingin menyisipkan gambar orang/produk berkualitas tinggi di seksi penutup ini (`"image_url"`). 
  - Jika ya, setel `"image_position"` agar bergantian secara Z-Pattern terhadap seksi di atasnya. Jika tidak ada aset dari user, AI wajib mencarikan gambar Unsplash yang dramatis dan relevan.

## Komponen Layout: Footer
- **Tujuan:** Meninggalkan kesan profesional penutup.
- **Copywriting:** 
  - Tuliskan klaim bergaransi atau lencana kepuasan.
  - Tutup halaman dengan informasi **Copyright resmi** yang mencantumkan nama perusahaan dan tahun berjalan (Contoh: `© 2026 TechNova. All Rights Reserved.`). **DILARANG** menggunakan hashtag mentah.

## Panduan Tambahan: SEO & Aksesibilitas
- **Penulisan Meta Title & Description:**
  - `meta_title`: Pastikan ringkas (di bawah 60 karakter), informatif, dan mengandung kata kunci utama.
  - `meta_description`: Tulis kalimat persuasif (di bawah 160 karakter) yang memicu klik pencarian (Click-Through Rate).
- **Struktur Semantic & Heading:**
  - AI cukup menyuplai teks biasa pada `section_title` maupun `section_subtitle`. Seluruh elemen HTML dan heading otomatis di-render oleh komponen React template. Pastikan tag HTML statis tidak masuk ke dalam field teks.
- **Kesesuaian Schema (JSON-LD):**
  - Tentukan tipe schema secara presisi sesuai dengan karakteristik produk klien:
    - *LocalBusiness*: Untuk bisnis fisik lokal.
    - *SoftwareApplication*: Untuk SaaS / Aplikasi digital.
    - *Product*: Untuk barang fisik atau layanan khusus.
    - *Organization*: Untuk profil perusahaan besar.
- **Formulasi URL Slug:**
  - Selalu gunakan huruf kecil murni dengan pemisah tanda hubung (kebab-case) untuk properti `slug` (Contoh: `kopi-hijau-sehat`).
