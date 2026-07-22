# 📝 Rencana Eksekusi Tahap 4: Variasi List, Galeri Gambar, Logo & Final CTA

Dokumen ini adalah cetak biru untuk mengimplementasikan permintaan penyesuaian tahap akhir, termasuk manajemen variasi *list*, dukungan multi-gambar (galeri), injeksi gambar di Final CTA, dan panduan form aset logo. 

## 🔄 Tahap 1: Pembaruan Form Intake & Skema (Fase Persiapan)
AI perlu menanyakan dengan detail preferensi gambar, bentuk logo, dan variasi *list*.

### Tindakan:
1. **Pembaruan Form Intake (`Landing_Page_Generator/reference/intake.md`):**
   - Modifikasi **[D10] Aset Logo**: Tambahkan kalimat instruksi "Jika tidak memiliki logo, tawarkan apakah user ingin menggunakan teks tulisan saja atau meminta AI mencarikan/membuatkan ikon logo sederhana".
   - Tambahkan **[D11] Preferensi Visual & Galeri**: "Apakah Anda ingin menyisipkan gambar pada bagian bawah sebelum footer (Final CTA)? Lalu, apakah Anda butuh galeri/kumpulan foto (minimal 3 foto) di seksi di bawah Hero? (Jika user setuju tapi tidak punya gambar, AI akan mencarikan gambar yang sesuai)."
2. **Pembaruan Skema JSON (`Landing_Page_Generator/reference/schema.json`):**
   - **`pas` & `why_us`**: Ubah spesifikasi agar dapat menerima satu gambar (`"image_url"`) atau koleksi gambar untuk galeri (`"image_urls": ["url1", "url2", "url3"]`).
   - **`why_us`**: Tambahkan properti `"list_style": "bullets | checkmarks | numbers"` dan `"image_position": "left | right"`.
   - **`final_cta`**: Tambahkan `"image_url"` dan `"image_position"`.

---

## 🎨 Tahap 2: Variasi List & Gambar pada "Why Us"
Menghindari tampilan daftar teks monoton ("*slop*") saat disandingkan dengan gambar.

### Tindakan:
1. **HTML Kerangka (`lp-template.html`):**
   - Rombak struktur `<section id="why-us">` agar membungkus konten teks/list ke dalam `<div class="why-us-content-wrapper">`, dan sediakan tempat khusus `<div class="why-us-image-wrapper">`.
2. **Logika JS (`lp.js`):**
   - Saat merender iterasi item `why_us`, baca `"list_style"`. 
   - Jika `"checkmarks"`, tambahkan ikon Phosphor (`<i class="ph ph-check-circle"></i>`) sebelum teks. Jika `"bullets"` atau `"numbers"`, atur rendering list yang sesuai.
3. **Pembaruan CSS:**
   - Styling list agar rapi dan tidak terlihat membosankan. Terapkan CSS flexbox (kiri-kanan) di `#why-us` mirip dengan pengaturan CSS di seksi PAS, sehingga *list* bisa diletakkan berdampingan dengan gambar.

---

## 📸 Tahap 3: Implementasi Galeri Gambar Dinamis (Multi-Foto)
Mendukung render kolase atau kumpulan grid foto (min 3) jika user tidak hanya menginginkan 1 gambar.

### Tindakan:
1. **Logika JS (`lp.js`):**
   - Pada bagian perenderan gambar di `pas` dan `why_us`, buat pengecekan tipe properti. Jika AI mengeluarkan `"image_urls"` (sebagai *array* dari beberapa link gambar), render kumpulan gambar tersebut ke dalam kontainer berkelas `<div class="image-gallery">`.
2. **Pembaruan CSS:**
   - Tambahkan *rules* untuk `.image-gallery` menggunakan *CSS Grid*, misalnya:
     ```css
     .image-gallery {
       display: grid;
       grid-template-columns: repeat(2, 1fr); /* Akan disesuaikan jumlah fotonya */
       gap: 12px;
     }
     /* Tambahkan pseudo-class cantik jika fotonya tepat 3 (misal 1 besar, 2 kecil) */
     ```

---

## 📢 Tahap 4: Injeksi Gambar pada Final CTA
Memberikan kemampuan agar bagian Final (sebelum Footer) memiliki ilustrasi/gambar panggilan aksi.

### Tindakan:
1. **HTML Kerangka (`lp-template.html`):**
   - Sisipkan tempat `<div class="cta-image-wrapper">` di bagian `#cta`.
2. **Logika JS (`lp.js`):**
   - Ekstrak nilai `sections.final_cta.image_url`. Jika terisi, tampilkan gambar, tambahkan kelas `.has-image`, dan cek `image_position` untuk meletakkannya di kiri atau kanan (*Z-Pattern*).
3. **Pembaruan CSS:**
   - Tambahkan *layout override* di bagian Final CTA agar tombol CTA dan *Headline* tidak tergencet jika disandingkan dengan gambar (menggunakan metode flex yang sama dengan *Crash Layout* PAS pada tahap sebelumnya).
