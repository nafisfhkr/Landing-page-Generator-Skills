# 📝 Plan 10: Perbaikan Reponsivitas Mobile & Footer

Berdasarkan tinjauan mentor, terdapat tiga isu utama yang memengaruhi pengalaman pengguna (UX) pada tampilan mobile:
1. **Sticky Navbar Hilang:** Navbar (menu atas) menghilang saat di-*scroll* pada perangkat mobile. Hal ini disebabkan oleh konflik antara `position: sticky` dengan atribut `overflow-x: hidden` pada elemen `body`.
2. **Carousel Mobile (Portfolio & Testimonial):** Daftar portofolio dan ulasan ("Apa Kata Mereka") yang terlalu banyak membuat layar terlalu panjang jika ditumpuk vertikal. Harus diubah menjadi *horizontal scroll* (geser ke samping) pada layar mobile.
3. **Pemisahan Footer:** Teks lencana kepercayaan (*Trust Badge*) masuk ke dalam tag `<footer>` yang sama dengan *Copyright*, sehingga footer terlihat ramai. Klien menginginkan tag `<footer>` hanya berisi *copyright* secara eksklusif.

---

## 🚀 Execution Plan untuk Junior AI (EXACT INSTRUCTIONS)

> **PERHATIAN UNTUK JUNIOR AI:**
> Anda cukup melakukan *copy-paste* perintah penggantian teks (*replace content*) di bawah ini secara persis pada file yang ditentukan. Jangan mengarang CSS/HTML tambahan di luar ini.

### A. Perbaikan Sticky Navbar (`lp.css`)

**Target File:** `Landing_Page_Generator/lp.css`
**Instruksi:** Pindahkan `overflow-x: hidden` dari tag `body` ke tag `html` agar `position: sticky` pada navbar bisa bekerja sempurna di mobile.

**Teks Lama (TargetContent):**
```css
html {
  scroll-behavior: smooth;
}

body {
  font-family: var(--font-main);
  color: var(--text-main);
  font-size: var(--font-size-body);
  line-height: 1.5;
  overflow-x: hidden;
  background-color: #ffffff;
}
```

**Teks Baru (ReplacementContent):**
```css
html {
  scroll-behavior: smooth;
  overflow-x: hidden;
}

body {
  font-family: var(--font-main);
  color: var(--text-main);
  font-size: var(--font-size-body);
  line-height: 1.5;
  background-color: #ffffff;
}
```

### B. Perbaikan Scroll Samping Portofolio Mobile (`portfolio.css`)

**Target File:** `Landing_Page_Generator/layouts/portfolio.css`
**Instruksi:** Tambahkan _media query_ untuk layar mobile (di bawah baris 64 / akhir file) agar grid portofolio menjadi gulir horizontal. Buka file tersebut, lalu sisipkan *media query* ini di baris paling bawah.

**Teks Lama (TargetContent - *cari bagian bawah file*):**
```css
.portfolio-overlay p {
  font-size: 0.9rem;
  opacity: 0.9;
  margin: 0;
}
```

**Teks Baru (ReplacementContent):**
```css
.portfolio-overlay p {
  font-size: 0.9rem;
  opacity: 0.9;
  margin: 0;
}

/* Mobile Horizontal Scroll */
@media (max-width: 768px) {
  .portfolio-grid {
    display: flex;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    -webkit-overflow-scrolling: touch;
    padding-bottom: 1rem;
  }
  .portfolio-item {
    flex: 0 0 85%;
    scroll-snap-align: center;
  }
}
```

### C. Perbaikan Scroll Samping Testimonial Mobile (`testimonial.css`)

**Target File:** `Landing_Page_Generator/layouts/testimonial.css`
**Instruksi:** Tambahkan _media query_ horizontal scroll di paling bawah file.

**Teks Lama (TargetContent - *cari bagian bawah file*):**
```css
.testi-card .name { 
  font-weight: bold; 
  font-style: normal; 
  margin-top: 0; 
  text-align: left; 
  color: var(--primary-color);
}
```

**Teks Baru (ReplacementContent):**
```css
.testi-card .name { 
  font-weight: bold; 
  font-style: normal; 
  margin-top: 0; 
  text-align: left; 
  color: var(--primary-color);
}

/* Mobile Horizontal Scroll */
@media (max-width: 768px) {
  .testimonial-grid {
    display: flex;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    -webkit-overflow-scrolling: touch;
    padding-bottom: 1rem;
  }
  .testi-card {
    flex: 0 0 85%;
    scroll-snap-align: center;
  }
}
```

### D. Pemisahan Footer & Trust Badge (`lp-template.html`)

**Target File:** `Landing_Page_Generator/lp-template.html`
**Instruksi:** Pindahkan `<div id="trust-badge">` ke dalam seksi baru di dalam `<main>`, sehingga `<footer>` hanya berisikan hak cipta (*copyright*).

**Teks Lama (TargetContent):**
```html
    <!-- [P7] Final CTA -->
    <section id="cta" class="section final-cta scroll-reveal">
      <div class="container cta-container">
        <div class="cta-content">
          <h2 id="cta-headline">Headline CTA</h2>
          <button id="cta-btn" class="btn btn-primary btn-large">CTA Text</button>
        </div>
        <div class="cta-image-wrapper" id="cta-image-container" style="display: none;">
          <img id="cta-image" src="" alt="Final Call to Action Visual">
        </div>
      </div>
    </section>

  </main>

  <!-- [P8] Trust Badge & Footer -->
  <footer id="footer" class="section footer scroll-reveal">
    <div class="container">
      <div id="trust-badge" class="trust-badge">Trust Badge</div>
      <div id="copyright" class="copyright">© 2026 Nama Perusahaan.</div>
    </div>
  </footer>
```

**Teks Baru (ReplacementContent):**
```html
    <!-- [P7] Final CTA -->
    <section id="cta" class="section final-cta scroll-reveal">
      <div class="container cta-container">
        <div class="cta-content">
          <h2 id="cta-headline">Headline CTA</h2>
          <button id="cta-btn" class="btn btn-primary btn-large">CTA Text</button>
        </div>
        <div class="cta-image-wrapper" id="cta-image-container" style="display: none;">
          <img id="cta-image" src="" alt="Final Call to Action Visual">
        </div>
      </div>
    </section>

    <!-- [P8] Trust Badge -->
    <section id="trust-badge-section" class="section trust-badge-section scroll-reveal" style="padding-bottom: 0;">
      <div class="container" style="text-align: center;">
        <div id="trust-badge" class="trust-badge">Trust Badge</div>
      </div>
    </section>

  </main>

  <!-- Footer (Strictly Copyright Only) -->
  <footer id="footer" class="section footer">
    <div class="container" style="text-align: center;">
      <div id="copyright" class="copyright">© 2026 Nama Perusahaan.</div>
    </div>
  </footer>
```

### E. Penambahan Atribut Title pada Gambar (`lp.js`)

**Target File:** `Landing_Page_Generator/lp.js`
**Instruksi:** Tambahkan injeksi atribut `title` ke semua gambar agar SEO gambar lebih maksimal sesuai standar mentor. Perlu diketahui bahwa atribut `loading="lazy"` **sudah ada** di dalam `lp.js`, sehingga Anda hanya perlu menambahkan `img.title = img.alt`.

**Teks Lama (TargetContent - *cari fungsi Image SEO Loop di bagian paling bawah lp.js*):**
```javascript
  // Image SEO Loop (Lazy loading, alt tags, async decoding)
  const images = document.querySelectorAll("img");
  images.forEach(img => {
    // Set alt tag yang deskriptif jika kosong
    if (!img.alt || img.alt === "Hero Visual" || img.alt === "Logo Brand" || img.alt === "") {
      img.alt = config.brand + " Visual Asset - " + (config.tagline || "");
    }
    
    // Tambahkan lazy loading ke semua gambar KECUALI hero image
```

**Teks Baru (ReplacementContent):**
```javascript
  // Image SEO Loop (Lazy loading, alt tags, async decoding)
  const images = document.querySelectorAll("img");
  images.forEach(img => {
    // Set alt tag yang deskriptif jika kosong
    if (!img.alt || img.alt === "Hero Visual" || img.alt === "Logo Brand" || img.alt === "") {
      img.alt = config.brand + " Visual Asset - " + (config.tagline || "");
    }
    
    // Wajib set atribut title sama dengan alt untuk panduan SEO mentor
    img.title = img.alt;
    
    // Tambahkan lazy loading ke semua gambar KECUALI hero image
```

---
*Dengan selesainya langkah E di atas, arsitektur responsif, struktur footer, dan SEO gambar (Title & Lazyload) sudah berhasil disempurnakan tanpa merusak sistem JSON Generator.*
