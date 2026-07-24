# 📐 Buku Panduan Desain & Layout (Layout Rules)

Dokumen ini merupakan panduan ukuran, batas karakter (copyfitting), dan logika keputusan tata letak yang harus dipatuhi secara mutlak oleh AI saat merancang konfigurasi landing page (`config.json`).

---

## 1. Matriks Ukuran & Spasi Responsif

| Kategori Elemen | Mobile (<576px) | Tablet (576px - 992px) | Desktop (>992px) |
| :--- | :--- | :--- | :--- |
| **Max Container Width** | 100% | 100% | 1200px |
| **Section Spacing (Padding)** | 60px 0 | 80px 0 | 100px 0 (80px - 120px) |
| **Font H1 (Hero)** | 36px - 40px | 48px | 56px - 64px |
| **Font H2 (Section Title)**| 28px - 32px | 36px | 40px - 44px |
| **Font Body (Paragraph)** | 16px | 18px | 18px - 20px |
| **CTA Button Padding** | 0.6rem 1.2rem | 0.7rem 1.5rem | 0.75rem 1.75rem |
| **Image Width (Side Content)**| 100% | 100% | Max 520px - 560px |

---

## 2. AI Copyfitting Rules (Batas Panjang Karakter)

Untuk mencegah teks tumpah (overflow) atau merusak keindahan tata letak pada perangkat mobile, AI wajib membatasi panjang kalimat copywriting sebagai berikut:

- **Hero Headline (H1):** Maksimal **5 - 7 kata** (25 - 40 karakter). Hindari kalimat majemuk beranak pinak.
- **Hero Subheadline:** Maksimal **2 kalimat pendek** (total 15 - 20 kata).
- **Section Title (H2):** Maksimal **3 - 5 kata** (terarah dan fokus pada esensi bisnis).
- **CTA Button Text:** Maksimal **3 kata** (sangat agresif dan singkat, e.g., *"Coba Gratis Sekarang"*, *"Pesan Sesi Relaksasi"*).
- **Card/Feature Paragraph:** Maksimal **2 kalimat** (maksimal 15 kata).

---

## 3. Layout Decision Rules (Logika Pemilihan Varian Tata Letak)

AI wajib menentukan nilai `"layout_variant"` di dalam `config.json` menggunakan logika berbasis **volume dan keberadaan konten**, bukan secara acak:

### Seksi Hero
- **Split-Screen Layout (`split`):** Dipilih HANYA jika gambar berkualitas tinggi tersedia.
- **Centered Layout (`centered`):** Dipilih jika tidak ada gambar utama yang mumpuni, atau jika bisnis berfokus pada CTA minimalis (e.g. Aura Spa).

### Seksi PAS (Problem-Agitation-Solution)
AI **WAJIB** memilih varian layout secara acak atau merotasi secara adil untuk menghindari desain yang membosankan. Dilarang keras menjadikan salah satu varian sebagai pilihan otomatis (default). Pilihlah berdasarkan panduan berikut:
- **Stack / Cards Variant (`stack` atau `cards`):** Cocok untuk produk teknologi massal atau finansial yang butuh pemaparan kotak-kotak tegas.
- **Minimalist Variant (`minimalist`):** Sangat ideal untuk bisnis bernuansa premium, B2B eksekutif, atau studio kreatif kelas atas. Tanpa kotak warna-warni, hanya tipografi bersih.
- **Timeline Variant (`timeline`):** Wajib dipilih jika narasi masalah-agitasi-solusi dapat disusun runtut seperti sebuah perjalanan/kronologi pelanggan.
- **Simple Variant (`simple`):** Wajib dipilih jika *copywriting* berfokus langsung pada poin rasa sakit audiens (to the point) tanpa narasi panjang.

### Seksi Layanan / Grid
- **Grid Layout:** Wajib jika jumlah item layanan genap (4 atau 6 item).
- **List Layout:** Dipilih jika jumlah item layanan ganjil (3 atau 5 item) untuk menghindari celah kosong di akhir baris grid desktop.

---

## 4. Aksesibilitas Lintas Perangkat (WCAG 2.1)

Setiap elemen interaktif yang dirancang dalam JSON wajib memenuhi kriteria aksesibilitas dasar berikut:
1. **Touch Target Size:** Semua tombol dan link yang dapat diklik wajib memiliki ukuran minimal `44px x 44px` agar mudah disentuh oleh jari pada layar mobile.
2. **Color Contrast:** AI dilarang menggunakan warna teks putih di atas tombol dengan warna latar belakang yang terlalu terang (misal kuning neon atau hijau muda). Kontras rasio teks-latar minimal harus `4.5:1`.
3. **Alt Image Awareness:** Setiap link gambar wajib disertai deskripsi gambar di atribut `alt` secara spesifik, mewakili isi gambar sesungguhnya untuk membantu pembaca layar (*screen reader*).
