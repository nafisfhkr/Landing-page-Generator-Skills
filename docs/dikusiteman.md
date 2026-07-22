Menurut saya, setelah melihat checklist dari mentor, **ini bukan lagi sekadar SEO dasar** (meta title, meta description, OG Tag). Yang diminta mentor adalah **SEO Content Engine** untuk Landing Page Generator.

Artinya, AI Skill-mu nantinya bukan hanya membuat landing page, tetapi juga **berpikir seperti SEO Content Strategist**.

Saya akan membagi implementasinya menjadi beberapa fase, jangan langsung mengerjakan semuanya sekaligus.

---

# Analisis Checklist Mentor

Kalau saya kelompokkan, sebenarnya checklist itu terdiri dari **6 modul besar**.

| Modul                     | Cocok untuk Landing Page Generator? | Prioritas |
| ------------------------- | ----------------------------------- | --------- |
| Company Profile Analysis  | ✅ Ya                                | Tinggi    |
| Keyword Strategy          | ✅ Ya                                | Tinggi    |
| On Page SEO               | ✅ Ya                                | Tinggi    |
| New Website SEO Planning  | ✅ Ya                                | Tinggi    |
| Backlink Strategy         | ⚠ Sebagian                          | Rendah    |
| Social Media Optimization | ⚠ Sebagian                          | Sedang    |

Artinya, **tidak semua harus masuk ke generator sekarang**.

---

# Yang Menurut Saya Harus Dibangun Dulu

## Fase 1 (Paling Penting)

Saya akan fokus membuat AI bisa melakukan:

```
Company Profile

↓

Keyword Analysis

↓

Landing Page Planning

↓

SEO Planning

↓

Generate Landing Page
```

Bukan

```
Generate Landing Page

↓

Baru SEO
```

Ini berbeda sekali.

---

## Modul 1

### Company Profile Analyzer

AI membaca company profile kemudian mencari:

* value proposition
* USP
* layanan utama
* target market
* tone
* CTA
* buying intent

Output:

```
company-analysis.md
```

---

## Modul 2

### SEO Keyword Planner

Kalau user punya:

Google Search Console

atau

Keyword Planner

AI akan:

* cluster keyword
* buying keyword
* informational keyword
* navigational keyword
* LSI keyword

Output:

```
seo-keyword-plan.md
```

---

## Modul 3

### Landing Page SEO Planner

AI menentukan

```
Landing Page

↓

Target Keyword

↓

Title

↓

Meta

↓

Slug

↓

H1

↓

CTA

↓

Sections
```

Output

```
landingpage-seo-plan.md
```

---

## Modul 4

### Generate Landing Page

Baru generate HTML.

---

## Modul 5

### SEO Audit

Baru audit.

---

# Yang Saya Tidak Akan Implementasikan Sekarang

Misalnya

```
3 Backlink

```

Karena

Landing Page Generator

bukan

SEO Agency Tool.

Begitu juga

```
Video SMO
```

Saya lebih memilih

AI memberi rekomendasi

```
Video yang disarankan

```

daripada membuat video.

---

# Saya Melihat Ada Satu Masalah

Mentor menulis

```
Keyword berasal dari

Google Search Console

3 bulan
```

Tetapi

Landing Page Generator

tidak memiliki akses ke

Google Search Console.

Jadi menurut saya AI harus memiliki dua mode.

---

## Mode 1

User punya GSC

↓

AI membaca data GSC

↓

SEO berdasarkan data nyata

---

## Mode 2

User tidak punya GSC

↓

AI melakukan keyword planning

↓

menggunakan asumsi terbaik

↓

menandai hasil sebagai estimasi

---

Ini jauh lebih fleksibel.

---

# Menurut Saya Arsitekturnya Harus Menjadi

```
SEO Engine

│

├── Company Profile Analyzer

├── Keyword Planner

├── Keyword Clustering

├── Buying Keyword Detector

├── LSI Keyword Generator

├── Landing Page Planner

├── SEO Metadata Generator

├── SEO Audit

└── SEO Report
```

Lihat bedanya.

Sekarang AI bukan lagi

```
Generate Landing Page
```

Tetapi

```
Planning

↓

Generate

↓

Audit
```

---

# Yang Saya Sarankan Sekarang

**Jangan langsung implementasi SEO berdasarkan checklist mentor.**

Karena checklist tersebut cukup besar dan mencakup beberapa domain yang berbeda (konten, keyword, backlink, dan SMO). Kalau langsung diimplementasikan, AI Skill berisiko menjadi sulit dirawat.

Saya menyarankan membuat **satu dokumen arsitektur baru**, misalnya **`plan9.md`**, yang khusus membahas **SEO Engine Architecture**.

Isi `plan9.md` sebaiknya menjawab pertanyaan-pertanyaan berikut berdasarkan audit codebase dan checklist mentor:

1. Bagian mana dari checklist yang memang menjadi tanggung jawab Landing Page Generator, dan mana yang sebaiknya hanya menjadi rekomendasi.
2. Bagaimana alur kerja AI berubah, misalnya:

   * Analisis Company Profile.
   * Analisis atau pemetaan keyword.
   * Perencanaan SEO halaman.
   * Generate Landing Page.
   * SEO Audit.
   * SEO Report.
3. File apa saja yang perlu diubah (`SKILL.md`, `schema.json`, template HTML, dsb.) tanpa mengubah arsitektur utama.
4. Data baru apa yang perlu ditambahkan ke `schema.json` agar AI bisa menghasilkan output SEO yang lebih lengkap.
5. Bagaimana mendukung dua skenario:

   * User memiliki data Google Search Console/Keyword Planner.
   * User tidak memiliki data tersebut, sehingga AI menggunakan riset dan asumsi terbaik serta menandainya sebagai rekomendasi.

Dengan pendekatan ini, kamu tetap mengikuti arahan mentor, tetapi implementasinya menjadi bertahap, terdokumentasi, dan mudah dikerjakan oleh AI model yang lebih kecil nantinya. Menurut saya, ini jauh lebih kuat daripada langsung menambahkan satu per satu item checklist ke `SKILL.md`.
