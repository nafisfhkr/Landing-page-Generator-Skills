# Landing Page Generator Skill

Proyek ini adalah sebuah generator arsitektur **Factory Pattern** berbasis agen cerdas (AI). Tujuan repositori ini adalah menyediakan kerangka dasar ( *Blueprint Template*) kokoh berbasis **Next.js (App Router)** yang dapat dengan mudah diduplikasi dan disuntikkan konfigurasi JSON murni oleh sistem agen AI secara otonom untuk menghasilkan *landing page* vertikal yang indah dan stabil.

Berbeda dengan sistem klasik yang memaksa AI menulis kode HTML/CSS dari nol secara mentah, repositori ini memisahkan secara tegas urusan rendering (DOM) dari urusan data, menjamin hasil *landing page* yang 100% bebas dari kesalahan *markup* atau *styling* kotor (AI Slop).

---

## 🏗️ Struktur Arsitektur Repositori

Repositori ini tersusun dari 3 komponen besar dengan batas tanggung jawab (*Separation of Concerns*) yang tegas:

### 1. `template/` (Pabrik / The Factory)
Ini adalah kerangka dasar proyek Next.js (App Router). Di sinilah seluruh React Components, *Layout*, dan pengaturan CSS berada. Template ini sudah mencakup 8 struktur komponen baku (P1-P8). Semua elemen di dalam sini telah ditautkan pada tipe data Typescript yang ketat (`src/types/config.ts`). **AI tidak akan menyentuh *source code* di sini.**

### 2. `.agents/` (Otak Pekerja / AI Skill Blueprint)
Ini adalah direktori instruksi (SOP) internal milik AI. Di sinilah tersimpan kecerdasan buatan, termasuk rumusan skema (`schema.json`), aturan *copywriting*, dan instruksi alur kerja (wawancara hingga *generate* JSON). *Developer* AI dapat mengutak-atik perilaku agen melalui sub-folder ini tanpa membahayakan *source code* proyek utama.

### 3. `landing-pages/` (Gudang Output)
Ini adalah lokasi keluaran (*output*) hasil duplikasi *factory* yang sudah di-inject dengan data pelanggan. Proyek yang sudah siap di-deploy secara lokal atau ke *server* (seperti Vercel) berada di dalam folder ini.

---

## 🔄 Hubungan Siklus Alur Kerja

Ketika agen AI diaktifkan untuk memenuhi permintaan dari *user*, ia akan bekerja di bawah payung **Next.js Factory Pattern** dengan alur interaksi antardirektori berikut:

1. **Wawancara (Intake):** AI mengambil data bisnis dan profil pengguna.
2. **Generasi Konfigurasi:** AI merumuskan susunan data dan menyimpannya dalam wujud `config.json` sesuai kontrak *schema*.
3. **Duplikasi Template:** AI otomatis menyalin struktur `template/` secara penuh dan menaruhnya ke `landing-pages/<slug>/`.
4. **Injeksi Data:** AI akan memasukkan `config.json` yang baru saja diciptakan ke dalam folder `landing-pages/<slug>/config/config.json`. 
5. **Finalisasi:** Folder `landing-pages/<slug>` tersebut kini telah berwujud satu proyek aplikasi Next.js utuh yang siap diluncurkan.

Karena kode pabrik (`template/`) statis, *bug* UI/UX pada hasil keluaran sangatlah minim!

---

## 🚀 Cara Memulai (Getting Started)

### Syarat Pemasangan Prasyarat
Pastikan mesin Anda telah memasang:
- [Node.js](https://nodejs.org/en/) (Versi LTS)
- Package Manager bawaan `npm`.

### Menjalankan Template secara Langsung (Mode Pengembangan)
Jika Anda adalah seorang *developer* yang ingin mengubah gaya atau kerangka dasar pabrik tanpa melibatkan AI, Anda dapat menjalankan *template* ini menggunakan data contoh (dummy config):

```bash
cd template
npm install
npm run dev
```
Halaman dapat diakses secara lokal pada tautan `http://localhost:3000`. Jika Anda ingin mengubah warna, komponen UI, atau menata *styling*, Anda berhak memodifikasinya di dalam direktori `template/`.

### Menggunakan AI untuk Membuat Halaman Baru
1. Cukup buka ekstensi atau panel AI di terminal Anda.
2. Perintahkan: *"Tolong buatkan saya sebuah landing page baru."*
3. AI akan mewawancarai Anda. Jawab pertanyaannya secara interaktif.
4. AI akan menyalin pabrik, men-generate JSON, dan memberitahu Anda nama folder hasil akhirnya.
5. Anda cukup menavigasikan *terminal* ke folder proyek yang baru saja dibuat tersebut (`cd landing-pages/[slug]`), lalu menjalankan `npm install && npm run dev` untuk melihat hasil *landing page* spesifik bisnis Anda.

---
