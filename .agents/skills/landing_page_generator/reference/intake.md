# Panduan Ekstraksi Data (Gate 0 - AI Internal Mapping)

Sebelum agen AI memproduksi *Landing Page*, AI **wajib** meminta file Company Profile (PDF) dari user dan memetakan (ekstrak) isinya ke dalam 9 elemen data fundamental (Q1-Q9) berikut sebagai *internal checklist* di memori internal AI.

### [Q1] Brand & Bisnis
- Ekstrak nama Brand / Bisnis dan ringkasan 1-2 kalimat mengenai profil bisnis atau produk utama.

### [Q2] Target Audience & Pain Points
- Ekstrak target pasar spesifik dan **masalah/keluhan terbesar** (*pain points*) yang dihadapi audiens.
  *(Data ini wajib diekstrak untuk mengisi seksi P2_PAS agar terasa relevan dan mendesak).*

### [Q3] Solusi & Fitur Utama
- Ekstrak solusi konkret dan daftar fitur unggulan (*Unique Selling Proposition*) dari produk/layanan.
  *(Data ini akan dipakai untuk mengisi seksi P3_Grid dan P4_WhyUs).*

### [Q4] Social Proof & Pencapaian
- Ekstrak data statistik pencapaian (jumlah pelanggan, tahun pengalaman, total cabang) atau daftar klien ternama / *Social Proof* nyata.
  *(Data ini akan dipakai untuk meracik Hero Stats di P1 dan Testimonial/Social Proof di P6).*

### [Q5] Penawaran Spesial & Promo
- Ekstrak penawaran spesial, diskon terbatas, garansi mutlak, atau bonus pemicu FOMO jika tercantum dalam dokumen.
  *(Data ini sangat penting untuk meracik tajuk (headline) penawaran agresif di seksi P8_FinalCTA).*

### [Q6] Kontak & Call to Action
- Ekstrak informasi kontak (nomor WhatsApp, email, alamat, halaman pembayaran, atau tautan aplikasi).
  *(Data ini mutlak diperlukan untuk mengisi properti `cta_link` pada tombol CTA di P1 dan P8, serta kebutuhan Footer).*

### [Q7] Warna Brand
- Simpulkan tema/warna dasar yang dominan dari *layout* atau identitas visual PDF jika memungkinkan. Jika tidak terdeteksi, AI meracik palet warna harmonis secara otomatis sebelum meminta konfirmasi user.
- **Aturan Kontras Wajib (Hard Rule):** Saat mengekstrak skema warna dari PDF, Anda WAJIB memastikan rasio kontras. Jika `primary_color` (background) bernuansa gelap, maka `secondary_color` (teks) HARUS diatur ke warna sangat terang atau putih (misal `#FFFFFF`), begitupun sebaliknya. JANGAN memetakan dua warna gelap sekaligus!

### [Q8] Aset Grafis & Logo
- Pilih logo dan gambar pendukung dari daftar path lokal hasil ekstraksi script `extract_assets.py`. Jika script gagal mengekstrak apapun atau PDF murni teks, Anda **wajib** langsung menggunakan Logo Teks (Nama Brand + Phosphor Icon) sebagai fallback awal (user dapat memberikan logonya nanti secara terpisah). Gunakan *placeholder* gambar untuk visual lainnya hanya jika diperlukan.

### [Q9] Data SEO (Opsional)
- Ekstrak target kata kunci pencarian (SEO) jika tercantum pada dokumen.
  *(Jika tidak ada, AI akan otomatis membuatkan strategi Meta Title dan Description).*
