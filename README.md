# Landing Page Generator (AI Skill Blueprint)

Direktori ini (`landing_page_generator`) bukanlah proyek landing page itu sendiri, melainkan **cetak biru (blueprint)** atau **SOP AI Agent** untuk men-generate landing page modern berbasis *vertical scroll*.

Berbeda dengan proyek `compro` yang merupakan generator *slide presentation*, generator ini difokuskan penuh untuk kebutuhan *marketing* yang terstruktur.

## Struktur Direktori Utama

- `SKILL.md`: "Otak" sistem. Ini adalah *prompt* sistem yang akan dibaca AI untuk mengetahui aturan kerjanya.
- `reference/`: 
  - `intake.md`: Kumpulan 9 pertanyaan wawancara (*GATE 0*) yang wajib diajukan ke klien.
  - `schema.json`: Format data output. Semua konten JSON (P1-P8) mematuhi skema ini.
  - `section-sop.md`: SOP *copywriting* spesifik untuk ke-8 seksi Landing Page (Hero, PAS, dsb).
- `core.css`: Tempat penyimpanan token global (warna, font) berbasis CSS Variable (`:root`).
- `lp.css` & `lp.js`: *Styling* reset global dan skrip untuk efek animasi (*scroll reveal*).
- `lp-template.html`: HTML kosong (skeleton) yang akan di-inject data dari JSON.
- `layouts/`: CSS terpisah untuk me-layout 8 pola seksi (seperti flex hero, grid layanan, akordion FAQ).

## Cara Penggunaan (Panduan Agent)

Setiap kali *user* memicu skill ini (misal: *"Buatkan saya landing page..."*):
1. Mulailah dari `SKILL.md`.
2. Hentikan eksekusi rendering dan mulai mewawancarai *user* untuk menanyakan 9 data wajib di `reference/intake.md`.
3. Setelah lengkap, bangun struktur *folder* di luar tempat ini (misal: `landing_pages/<nama_brand>/`).
4. Hasilkan file konfigurasi `config.json` menggunakan standar penulisan `section-sop.md`.
5. Render (suntik) data JSON ke dalam kerangka HTML yang sudah disediakan.
