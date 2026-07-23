# Panduan Developer: Landing Page Generator Skill

Direktori ini (`.agents/skills/landing_page_generator/`) berisi otak dan dokumentasi referensi bagi *AI Agent* untuk beroperasi. File di sini **bukanlah** tempat kode *template* berada. Seluruh referensi di sini ditujukan murni untuk merangkai teks prompt (System Prompt) yang akan mengarahkan AI untuk membangun JSON.

## Peta File (File Map)

Berikut adalah fungsi spesifik dari masing-masing *file* yang menggerakkan *skill* ini:

- `SKILL.md`: **Otak Utama**. Berisi tata cara operasional tingkat tinggi (Modul 1-5). Jika Anda ingin mengubah urutan kerja AI secara makro, ubahlah file ini.
- `reference/`
  - `intake.md`: Panduan ekstraksi data yang digunakan AI pada *Gate 0*. Mengandung 9 elemen data fundamental (Q1-Q9) yang diekstrak dari Company Profile (PDF).
  - `schema.json`: Kontrak konfigurasi mutlak (*Configuration Contract*). AI tidak boleh merancang JSON di luar bidang (*fields*) yang diizinkan skema ini.
  - `section-sop.md`: Standar Operasional Prosedur (SOP) Copywriting. Menuntun AI agar tidak *halu*, berisi aturan gaya penulisan, batas kalimat, dan variasi komponen (P1-P8).
  - `layout-rules.md`: Pedoman estetika dan ukuran pembatas teks. Mengontrol logika pengambilan keputusan tata letak (*layout*) berdasarkan batas ruang di *mobile*.

## Cara Memodifikasi Perilaku AI (How to Update)

Jangan menambahkan *file* pendukung baru tanpa menyambungkannya ke dalam ekosistem. Jika Anda perlu mengubah atau menambah kapabilitas, ikuti rute berikut:

### 1. Mengubah Skema Ekstraksi Data (Intake)
Jika Anda membutuhkan data tambahan dari dokumen Company Profile (PDF) sebelum *landing page* dibuat (misal: "Apakah Anda melayani pengiriman luar kota?"):
- Edit **`reference/intake.md`**.
- Jelaskan pada AI untuk mengekstrak data tersebut dan menaruhnya di seksi yang tepat.

### 2. Menambah Seksi Komponen Baru (Misal: `P9_Pricing`)
Proyek ini mengadopsi struktur *Factory Pattern*. Untuk menambah komponen baru, Anda **wajib** mengubah lapisan secara berurutan:
1. **Edit Skema:** Tambahkan objek `pricing: { ... }` ke dalam `reference/schema.json`.
2. **Edit Template Types:** Buka repositori *root*, masuk ke `template/src/types/config.ts`, tambahkan `export interface PricingConfig`.
3. **Bangun Komponen React:** Buat file `template/src/components/sections/P9_Pricing.tsx` yang me-render JSON konfigurasi tersebut.
4. **Render Komponen:** Panggil `<P9_Pricing data={config.sections.pricing} />` pada `template/src/app/page.tsx`.
5. **Update SOP Copywriting:** Terakhir, perbarui panduan AI dengan menambahkan dokumentasi ke dalam `reference/section-sop.md` mengenai cara AI harus menyusun kalimat untuk komponen `P9`.

### 3. Mengubah Gaya Penulisan (Tone of Voice)
- Anda tidak perlu memodifikasi kode. Cukup sempurnakan paragraf pengantar di `reference/section-sop.md` untuk menginstruksikan gaya bahasa baru (misal: lebih kasual, agresif, dsb).

---
*(Dokumen ini dikhususkan untuk developer/engineer manusia. AI tidak membaca file ini secara mandiri kecuali diperintahkan).*
