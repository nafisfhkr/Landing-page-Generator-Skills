# 📝 Plan Migrasi: Next.js Factory Pattern untuk AI Skill (Revisi Final)

Dokumen ini adalah cetak biru instruksi eksekusi untuk mengonversi arsitektur *Landing Page Generator* dari Vanilla HTML menjadi **Next.js AI Skill Factory**. 

> **PERHATIAN UNTUK AI MODEL (KODE EKSEKUTOR):**  
> Ikuti langkah-langkah di bawah ini secara berurutan dan persis. Tujuan akhirnya adalah membuat repositori publik ini **100% murni** berbasis Next.js, dan membuang versi HTML lama agar tidak mengotori repositori.

---

## 🗺️ Target Directory Structure (Kontrak Implementasi)
AI Model **WAJIB** menghasilkan hierarki struktur folder berikut di akhir migrasi tanpa terkecuali:

```text
my-landing-page-generator/
├── .agents/
│   └── skills/
│       └── landing_page_generator/
│           ├── SKILL.md                 # Otak utama AI (Prompt yang diperbarui)
│           └── reference/               # (intake.md, schema.json, section-sop.md, layout-rules.md)
│
├── template/                            # Cetak Biru Next.js (App Router)
│   ├── src/
│   │   ├── app/
│   │   │   ├── layout.tsx               # Root Layout (Fonts & HTML Structure)
│   │   │   ├── page.tsx                 # Entry point, merender Komponen P1-P8
│   │   │   └── globals.css              # Global styles
│   │   ├── components/
│   │   │   ├── layout/                  # Navbar.tsx, Footer.tsx
│   │   │   └── sections/                # Komponen Utama (Hero.tsx, PAS.tsx, dll) & CSS Modules
│   │   └── lib/
│   │       └── getConfig.ts             # Fungsi pembaca config.json
│   ├── public/
│   ├── package.json
│   ├── next.config.ts
│   └── tailwind.config.ts               # Jika memilih Tailwind
│
├── landing-pages/                       # Output Boilerplate Klien
│   └── .gitkeep
│
└── package.json                         # Root project workspace
```

---

## 🛠️ Fase 1: Restrukturisasi Direktori AI (Membangun "Otak")

AI perlu memisahkan file instruksi (*prompt*) dari *source code* agar repositori menjadi rapi sesuai standar *Antigravity*.

1. **Buat Direktori Utama AI:**
   - Buat folder `.agents/skills/landing_page_generator/` di root proyek.
2. **Pindahkan File Konteks:**
   - Pindahkan file `Landing_Page_Generator/SKILL.md` ke dalam folder `.agents/skills/landing_page_generator/SKILL.md`.
   - Pindahkan seluruh folder `Landing_Page_Generator/reference/` ke dalam folder `.agents/skills/landing_page_generator/reference/`.
3. **Modifikasi Logika `SKILL.md`:**
   - Buka `.agents/skills/landing_page_generator/SKILL.md`.
   - Ubah aturan eksekusi AI di bagian `MODUL 4`. 
   - **Instruksi Baru Penyalinan (OS-Agnostic):** Perintahkan AI untuk: *"Duplikasi seluruh folder `template/` beserta isinya ke dalam direktori `landing-pages/[seo-slug]/` menggunakan metode penyalinan direktori rekursif yang sesuai dengan Operating System (contoh: `Copy-Item -Recurse` di PowerShell Windows, `cp -r` di Mac/Linux, atau Node.js script)."* DILARANG Keras hanya menulis instruksi `cp -r` mutlak.
   - **Lokasi Output Baru:** AI tidak lagi membuat file HTML, melainkan wajib membuat file `config.json` dan meletakkannya di direktori `landing-pages/[seo-slug]/data/config.json`.

*Acceptance Criteria Fase 1:* Folder `.agents/skills/landing_page_generator/` tercipta dengan isi yang lengkap. Aturan salin lintas-platform sudah tertulis di `SKILL.md`.

---

## 🏗️ Fase 2: Inisialisasi Template Next.js (Membangun "Tulang")

Kita akan membuat cetak biru (*boilerplate*) proyek Next.js kosong yang nantinya akan di-copy oleh AI setiap kali mendapat tugas.

1. **Jalankan Instalasi Non-Interaktif:**
   - Jalankan perintah terminal berikut di *root* direktori untuk membuat folder `template/`:
     ```bash
     npx -y create-next-app@latest template --typescript --tailwind --eslint --app --use-npm --src-dir --import-alias "@/*" --yes
     ```
2. **Siapkan Folder Output:**
   - Buat folder kosong bernama `landing-pages/` di *root* repositori. Di sinilah hasil *copy-paste* AI akan mendarat. Tambahkan file `.gitkeep` di dalamnya agar terbaca oleh Git.

*Acceptance Criteria Fase 2:* Folder `template/` tercipta berisi proyek Next.js yang bersih.

---

## ⚛️ Fase 3: Migrasi Kode Vanilla ke React Components (Membangun "Otot")

Bagian ini menuntut ketelitian tinggi untuk mentransformasikan struktur HTML/CSS lama menjadi komponen modern.

1. **Persiapan Data Reader (`lib/`):**
   - Buat file `template/src/lib/getConfig.ts`. Buat fungsi untuk membaca file `data/config.json` menggunakan `fs.readFileSync`.
2. **Migrasi Styles (CSS):**
   - Pindahkan isi `Landing_Page_Generator/core.css` dan `lp.css` ke dalam `template/src/app/globals.css`.
3. **Pecah HTML ke React Components (Wajib CSS Modules):**
   - Buka `Landing_Page_Generator/lp-template.html` lama.
   - Ekstrak setiap tag `<section>` dan ubah menjadi *Functional Components* berekstensi `.tsx` di folder `template/src/components/sections/`. (*Daftar Komponen:* `Hero.tsx`, `PAS.tsx`, `GridLayanan.tsx`, `WhyUs.tsx`, `Portfolio.tsx`, `Testimonial.tsx`, `FAQ.tsx`, `FinalCTA.tsx`).
   - Modifikasi file `.css` lama yang ada di `Landing_Page_Generator/layouts/` menjadi **CSS Modules** murni (misal: `hero.module.css`) dan tautkan (import) ke masing-masing komponen. Jangan gunakan pendekatan global class.
4. **Merakit Halaman Utama (`app/page.tsx`):**
   - Hapus *boilerplate* bawaan Vercel di `page.tsx`.
   - Panggil fungsi dari `getConfig.ts` (*Server-Side*).
   - Render seluruh komponen `<Hero data={config.hero} />`, `<PAS />`, dst.
5. **Migrasi Meta Tags & SEO:**
   - Gunakan API Next.js `export const generateMetadata()` di `app/page.tsx` untuk menginjeksi Meta Title, Meta Description, dan JSON-LD dari `config.json`.

*Acceptance Criteria Fase 3:* Ada 8 komponen `.tsx` dan 8 file `.module.css`. File `getConfig.ts` berhasil mengurai JSON.

---

## 🛡️ Fase 4: Migration Validation & QA (Wajib Sebelum Penghapusan)

Sebagai pengaman (Safeguard) agar migrasi tidak merusak aplikasi, validasi ini harus lulus 100%.

1. Salin folder `template/` menjadi `landing-pages/dummy-test/`.
2. Letakkan file dummy JSON konfigurasi di `landing-pages/dummy-test/data/config.json`.
3. Jalankan `npm install` di dalam folder `dummy-test`.
4. Jalankan perintah `npm run build` di dalam folder `dummy-test`.

*Acceptance Criteria Fase 4:*
- `npm run build` berjalan mulus tanpa error.
- Meta tag (Title/Description) muncul di dalam `<head>`.
- UI Responsif 100% sama dengan versi HTML Vanilla lama.

---

## 🧹 Fase 5: Pembersihan (Destroy Legacy Code)

Jika dan HANYA JIKA **Fase 4** berhasil tanpa error, repositori publik GitHub Anda harus dibersihkan:

1. **Hapus Folder Lama:**
   - Eksekusi perintah penghapusan pada folder `Landing_Page_Generator/` secara permanen, karena semua isi pentingnya sudah dipindah ke `.agents/` dan `template/`.
2. **Update `.gitignore`:**
   - Pastikan Anda menambahkan baris `landing-pages/*` ke dalam `.gitignore` di *root* (tetapi kecualikan `!landing-pages/.gitkeep` agar foldernya tetap terbawa ke GitHub).

*Acceptance Criteria Fase 5:* Folder `Landing_Page_Generator/` lenyap dari repositori Git, menyisakan struktur `template/` murni dan `.agents/` yang rapi.

---
*(End of Plan)*
