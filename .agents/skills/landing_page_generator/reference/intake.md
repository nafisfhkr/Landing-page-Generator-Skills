# Wawancara Data Klien (Gate 0 - Intake)

Sebelum agen AI memproduksi *Landing Page*, AI **wajib** mewawancarai *user* (klien) dengan menanyakan 9 data esensial di bawah ini secara interaktif. Tanpa data ini, hasil *generate* JSON akan diwarnai halusinasi. 

Pastikan Anda (AI) mengajukan pertanyaan ini satu per satu atau dalam kelompok kecil agar klien tidak merasa terbebani.

### [Q1] Brand & Bisnis
- Apa nama brand Anda? 
- Tolong berikan ringkasan 1-2 kalimat mengenai bisnis atau produk utama Anda.

### [Q2] Target Audience & Pain Points
- Siapa target pasar spesifik Anda?
- **Apa masalah/keluhan terbesar** (pain points) yang sering mereka hadapi saat ini? 
  *(Data ini wajib diekstrak untuk mengisi seksi P2_PAS agar terasa relevan dan mendesak).*

### [Q3] Solusi & Fitur Utama
- Apa solusi konkret dari Anda untuk menyelesaikan masalah audiens tersebut?
- Sebutkan daftar fitur unggulan (*Unique Selling Proposition*) dari produk/layanan Anda!
  *(Data ini akan dipakai untuk mengisi seksi P3_Grid dan P4_WhyUs).*

### [Q4] Social Proof & Pencapaian
- Apakah Anda memiliki data statistik pencapaian (misalnya: jumlah pelanggan, tahun pengalaman, total cabang)?
- Atau apakah Anda memiliki daftar klien ternama/bukti sosial lainnya untuk meningkatkan kepercayaan?
  *(Data ini akan dipakai untuk meracik Hero Stats di P1 dan Testimonial nyata di P6).*

### [Q5] Penawaran Spesial & Promo
- Apakah ada penawaran spesial, diskon terbatas, garansi mutlak, atau bonus pemicu FOMO?
  *(Data ini sangat penting untuk meracik tajuk (headline) penawaran agresif di seksi P8_FinalCTA).*

### [Q6] Kontak & Call to Action
- Ke mana tautan utama tombol "Beli" atau "Hubungi Kami" harus mengarah?
- Tolong berikan nomor WhatsApp, tautan halaman pembayaran (Checkout), atau tautan unduhan aplikasi (App Store/Play Store) Anda.
  *(Data ini mutlak diperlukan untuk mengisi properti `cta_link` pada tombol CTA di P1 dan P8, serta untuk kebutuhan Footer).*

### [Q7] Warna Brand
- Apa warna utama identitas brand Anda?
  *(Biarkan AI yang secara otomatis meracik perpaduan HEX CSS sekunder berdasarkan warna utama ini).*

### [Q8] Aset Grafis & Logo
- Apakah Anda memiliki aset logo dan foto nyata/tangkapan layar aplikasi sendiri?
- **Catatan AI:** Jika klien belum memiliki logo, tawarkan secara proaktif apakah mereka bersedia agar AI meracikkan logo teks elegan bersanding ikon visual (seperti gaya Phosphor Icon) yang relevan dengan bisnis mereka.

### [Q9] Data SEO (Opsional)
- Apakah Anda memiliki target kata kunci pencarian khusus dari Google (SEO)?
  *(Jika tidak, AI akan otomatis membuatkan strategi Meta Title dan Description).*
