document.addEventListener("DOMContentLoaded", () => {
  /* =========================================
     1. SCROLL REVEAL (IntersectionObserver)
     ========================================= */
  const revealElements = document.querySelectorAll(".scroll-reveal");

  const revealOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
  };

  const revealOnScroll = new IntersectionObserver(function(entries, observer) {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("visible");
      observer.unobserve(entry.target); // Hanya animasi 1x
    });
  }, revealOptions);

  revealElements.forEach(el => {
    revealOnScroll.observe(el);
  });

  /* =========================================
     2. HAMBURGER MENU INTERACTIVE
     ========================================= */
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const navLinks = document.getElementById('nav-links');
  if (hamburgerBtn && navLinks) {
    hamburgerBtn.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });

    // Tutup menu otomatis jika salah satu tautan diklik
    const links = navLinks.querySelectorAll('a');
    links.forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
      });
    });
  }

  /* =========================================
     3. RENDER JSON CONFIG TO HTML
     ========================================= */
  // Objek landingConfig di-inject oleh AI di script config.js sebelum file ini dipanggil.
  if (typeof landingConfig !== 'undefined') {
    renderLandingPage(landingConfig);
  }
});

// Helper to render either single image or multiple images (gallery grid)
function renderImageOrGallery(container, singleUrl, multiUrls) {
  if (!container) return false;
  
  if (Array.isArray(multiUrls) && multiUrls.length > 0) {
    container.innerHTML = `
      <div class="image-gallery gallery-${multiUrls.length}">
        ${multiUrls.map((url, idx) => `<img class="gallery-img img-${idx}" src="${url}" alt="Gallery Asset ${idx + 1}" loading="lazy" decoding="async">`).join('')}
      </div>
    `;
    container.style.display = "";
    return true;
  } else if (singleUrl && singleUrl !== "") {
    container.innerHTML = `<img src="${singleUrl}" alt="Visual Asset" loading="lazy" decoding="async">`;
    container.style.display = "";
    return true;
  } else {
    container.innerHTML = "";
    container.style.display = "none";
    return false;
  }
}

function renderLandingPage(config) {
  // Theme Injection (:root)
  if(config.theme) {
    const root = document.documentElement;
    if(config.theme.primary_color) root.style.setProperty('--primary-color', config.theme.primary_color);
    if(config.theme.secondary_color) root.style.setProperty('--secondary-color', config.theme.secondary_color);
    if(config.theme.font_family) root.style.setProperty('--font-main', config.theme.font_family);
    if(config.theme.button_style) document.body.classList.add("btn-style-" + config.theme.button_style);
    
    // Logo / Navbar injection
    const logoContainer = document.getElementById("brand-logo-container");
    if(logoContainer) {
      if(config.theme.logo_url && config.theme.logo_url !== "") {
        logoContainer.innerHTML = `<img src="${config.theme.logo_url}" alt="${config.brand || 'Logo Brand'}">`;
      } else if (config.theme.logo_icon && config.theme.logo_icon !== "") {
        // Gabungkan ikon Phosphor dengan teks nama brand
        logoContainer.innerHTML = `<span class="logo-icon-fallback"><i class="${config.theme.logo_icon.startsWith('ph ') ? config.theme.logo_icon : 'ph ph-' + config.theme.logo_icon}"></i> ${config.brand || "Nama Brand"}</span>`;
      } else {
        logoContainer.textContent = config.brand || "Nama Brand";
      }
    }
  }

  // Meta SEO & Social Sharing Injection
  if (config.seo) {
    if (config.seo.meta_title && document.getElementById("meta-title")) {
      document.getElementById("meta-title").textContent = config.seo.meta_title;
    } else if (config.brand && document.getElementById("meta-title")) {
      document.getElementById("meta-title").textContent = config.brand + " | " + (config.tagline || "Landing Page");
    }

    const setMeta = (id, content) => {
      const el = document.getElementById(id);
      if (el && content) el.setAttribute("content", content);
    };

    setMeta("meta-desc", config.seo.meta_description);
    setMeta("meta-keywords", config.seo.keywords);
    setMeta("meta-author", config.seo.author || config.brand);
    setMeta("meta-robots", config.seo.robots);

    const canonicalLink = document.getElementById("canonical-link");
    if (canonicalLink && config.seo.canonical_url) {
      canonicalLink.setAttribute("href", config.seo.canonical_url);
    }

    // Open Graph
    setMeta("og-title", config.seo.meta_title || config.brand);
    setMeta("og-desc", config.seo.meta_description);
    setMeta("og-image", config.seo.og_image);
    const ogUrl = document.getElementById("og-url");
    if (ogUrl && config.seo.canonical_url) ogUrl.setAttribute("content", config.seo.canonical_url);
    setMeta("og-site-name", config.brand);

    // Twitter Card
    setMeta("twitter-title", config.seo.meta_title || config.brand);
    setMeta("twitter-desc", config.seo.meta_description);
    setMeta("twitter-image", config.seo.og_image);

    // Preload hero image
    const preloadHero = document.getElementById("preload-hero");
    if (preloadHero && config.seo.og_image) {
      preloadHero.setAttribute("href", config.seo.og_image);
    }
  } else {
    if (config.brand && document.getElementById("meta-title")) {
      document.getElementById("meta-title").textContent = config.brand + " | " + (config.tagline || "Landing Page");
    }
  }

  const renderSectionHeader = (sectionKey, sectionObj, defaultTitle) => {
    const titleEl = document.getElementById(sectionKey + "-title");
    const subtitleEl = document.getElementById(sectionKey + "-subtitle");
    
    if (titleEl) {
      titleEl.innerHTML = (sectionObj && sectionObj.section_title) || defaultTitle;
    }
    
    if (subtitleEl) {
      if (sectionObj && sectionObj.section_subtitle) {
        subtitleEl.innerHTML = sectionObj.section_subtitle;
        subtitleEl.style.display = "";
      } else {
        subtitleEl.style.display = "none";
      }
    }
  };

  const sections = config.sections;
  if(!sections) return;

  // P1: Hero
  if (sections.hero) {
    if(document.getElementById("hero-headline")) {
      // Mengubah pattern "<span>" untuk Highlight warna primer
      document.getElementById("hero-headline").innerHTML = sections.hero.headline || "";
    }
    if(document.getElementById("hero-subheadline")) document.getElementById("hero-subheadline").textContent = sections.hero.subheadline || "";
    if(document.getElementById("hero-cta")) document.getElementById("hero-cta").textContent = sections.hero.cta_text || "Mulai Sekarang";
    
    // Inject Image (jika ada)
    if(document.getElementById("hero-image") && sections.hero.image_url) {
      document.getElementById("hero-image").src = sections.hero.image_url;
    }

    // Inject Layout Variant
    if(sections.hero.layout_variant) {
      const heroSec = document.getElementById("hero");
      if(heroSec) heroSec.classList.add("hero--" + sections.hero.layout_variant);
    }

    // Inject Stats (Venturo style)
    if (sections.hero.stats && Array.isArray(sections.hero.stats) && document.getElementById("hero-stats")) {
      const statsContainer = document.getElementById("hero-stats");
      statsContainer.innerHTML = sections.hero.stats.map(stat => `
        <div class="stat-item">
          <div class="stat-icon">${stat.icon || ''}</div>
          <div class="stat-value">${stat.value || ''}</div>
          <div class="stat-label">${stat.label || ''}</div>
        </div>
      `).join('');
    }
  }

  // P2: PAS
  if (sections.pas) {
    renderSectionHeader("pas", sections.pas, "Analisis Masalah & Solusi");
    if(document.getElementById("pas-problem")) document.getElementById("pas-problem").textContent = sections.pas.problem || "";
    if(document.getElementById("pas-agitation")) document.getElementById("pas-agitation").textContent = sections.pas.agitation || "";
    if(document.getElementById("pas-solution")) document.getElementById("pas-solution").textContent = sections.pas.solution || "";
    
    const pasSec = document.getElementById("pas");
    const pasImgContainer = document.getElementById("pas-image-container");
    const hasPasImage = renderImageOrGallery(pasImgContainer, sections.pas.image_url, sections.pas.image_urls);
    if (hasPasImage && pasSec) {
      pasSec.classList.add("has-image");
    } else if (pasSec) {
      pasSec.classList.remove("has-image");
    }

    // Inject Image Position (Z-Pattern)
    if (sections.pas.image_position === "left" && pasSec) {
      pasSec.classList.add("pas--image-left");
    }

    // Inject Layout Variant
    if(sections.pas.layout_variant && pasSec) {
      pasSec.classList.add("pas--" + sections.pas.layout_variant);
    }
  }

  // P3: Grid Layanan
  if (sections.grid_layanan) {
    let gridItems = [];
    let gridVariant = "";
    if (Array.isArray(sections.grid_layanan)) {
      gridItems = sections.grid_layanan;
      renderSectionHeader("layanan", null, "Layanan Kami");
    } else {
      gridItems = sections.grid_layanan.items || [];
      gridVariant = sections.grid_layanan.layout_variant || "";
      renderSectionHeader("layanan", sections.grid_layanan, "Layanan Kami");
    }

    const gridContainer = document.getElementById("grid-container");
    if(gridContainer && gridItems.length > 0) {
      gridContainer.innerHTML = gridItems.map(item => `
        <div class="grid-item">
          <div class="grid-icon">${item.icon}</div>
          <h3>${item.title}</h3>
          <p>${item.description}</p>
        </div>
      `).join('');

      if(gridVariant) {
        gridContainer.className = "grid grid--" + gridVariant;
      }
    }
  }

  // P4: Why Us
  if (sections.why_us) {
    let whyUsItems = [];
    let listStyle = "checkmarks";
    if (Array.isArray(sections.why_us)) {
      whyUsItems = sections.why_us;
      renderSectionHeader("why-us", null, "Kenapa Memilih Kami?");
    } else {
      whyUsItems = sections.why_us.items || [];
      listStyle = sections.why_us.list_style || "checkmarks";
      renderSectionHeader("why-us", sections.why_us, "Kenapa Memilih Kami?");
    }
    const whyUsList = document.getElementById("why-us-list");
    if(whyUsList && whyUsItems.length > 0) {
      whyUsList.className = "usp-list style-" + listStyle;
      whyUsList.innerHTML = whyUsItems.map((item, idx) => {
        let indicatorHtml = '<span class="checkmark"><i class="ph ph-check-circle"></i></span>';
        if (listStyle === "bullets") {
          indicatorHtml = '<span class="bullet-dot">•</span>';
        } else if (listStyle === "numbers") {
          indicatorHtml = `<span class="number-index">${idx + 1}.</span>`;
        }
        return `
          <li>
            ${indicatorHtml}
            <span class="usp-text">${item}</span>
          </li>
        `;
      }).join('');
    }

    const whyUsSec = document.getElementById("why-us");
    const whyUsImgContainer = document.getElementById("why-us-image-container");
    if (!Array.isArray(sections.why_us) && whyUsImgContainer) {
      const hasWhyUsImg = renderImageOrGallery(whyUsImgContainer, sections.why_us.image_url, sections.why_us.image_urls);
      if (hasWhyUsImg && whyUsSec) {
        whyUsSec.classList.add("has-image");
      } else if (whyUsSec) {
        whyUsSec.classList.remove("has-image");
      }
      if (sections.why_us.image_position === "left" && whyUsSec) {
        whyUsSec.classList.add("why-us--image-left");
      }
    }
  }

  // P9: Portfolio
  if (sections.portfolio) {
    let portfolioItems = [];
    if (Array.isArray(sections.portfolio)) {
      portfolioItems = sections.portfolio;
      renderSectionHeader("portfolio", null, "Portofolio Karya");
    } else {
      portfolioItems = sections.portfolio.items || [];
      renderSectionHeader("portfolio", sections.portfolio, "Portofolio Karya");
    }
    const portfolioContainer = document.getElementById("portfolio-container");
    const portfolioSec = document.getElementById("portfolio");
    if(portfolioContainer && portfolioItems.length > 0 && portfolioSec) {
      portfolioSec.style.display = "";
      portfolioContainer.innerHTML = portfolioItems.map(item => `
        <div class="portfolio-item">
          ${item.image_url && item.image_url !== "" ? `<img src="${item.image_url}" alt="${item.project_name || 'Project'}">` : ''}
          <div class="portfolio-overlay">
            <h3>${item.project_name || 'Karya Seni'}</h3>
          </div>
        </div>
      `).join('');
    } else if (portfolioSec) {
      portfolioSec.style.display = "none";
    }
  }

  // P5: Testimonial
  if (sections.testimonial) {
    let testiItems = [];
    if (Array.isArray(sections.testimonial)) {
      testiItems = sections.testimonial;
      renderSectionHeader("testimonial", null, "Apa Kata Klien Kami");
    } else {
      testiItems = sections.testimonial.items || [];
      renderSectionHeader("testimonial", sections.testimonial, "Apa Kata Klien Kami");
    }
    const testiContainer = document.getElementById("testimonial-container");
    if(testiContainer && testiItems.length > 0) {
      testiContainer.innerHTML = testiItems.map(item => `
        <div class="testi-card">
          <p class="feedback">"${item.feedback}"</p>
          <div class="testi-user">
            ${item.avatar_url && item.avatar_url !== "" ? `<img class="testi-avatar" src="${item.avatar_url}" alt="${item.name}">` : ''}
            <p class="name">${item.name}</p>
          </div>
        </div>
      `).join('');
    }
  }

  // P6: FAQ
  if (sections.faq) {
    let faqItems = [];
    let iconStyle = "plus";
    if (Array.isArray(sections.faq)) {
      faqItems = sections.faq;
      renderSectionHeader("faq", null, "Pertanyaan Umum");
    } else {
      faqItems = sections.faq.items || [];
      iconStyle = sections.faq.icon_style || "plus";
      renderSectionHeader("faq", sections.faq, "Pertanyaan Umum");
    }
    
    // Determine icon html based on style
    let iconHtml = '<i class="ph ph-plus"></i>';
    if (iconStyle === "caret") {
      iconHtml = '<i class="ph ph-caret-down"></i>';
    } else if (iconStyle === "arrow-circle") {
      iconHtml = '<i class="ph ph-arrow-circle-down"></i>';
    }

    const faqContainer = document.getElementById("faq-container");
    if(faqContainer && faqItems.length > 0) {
      faqContainer.innerHTML = faqItems.map(item => `
        <div class="faq-item">
          <button class="faq-question">
            ${item.question}
            <span class="faq-icon">${iconHtml}</span>
          </button>
          <div class="faq-answer">
            <p>${item.answer}</p>
          </div>
        </div>
      `).join('');
      
      // Attach event listeners for Accordion
      const faqQuestions = document.querySelectorAll(".faq-question");
      faqQuestions.forEach(btn => {
        btn.addEventListener("click", function() {
          this.classList.toggle("active");
          const answer = this.nextElementSibling;
          if (answer.style.maxHeight) {
            answer.style.maxHeight = null;
          } else {
            answer.style.maxHeight = answer.scrollHeight + "px";
          }
        });
      });
    }
  }

  // P7: Final CTA
  if (sections.final_cta) {
    if(document.getElementById("cta-headline")) document.getElementById("cta-headline").textContent = sections.final_cta.headline || "";
    if(document.getElementById("cta-btn")) document.getElementById("cta-btn").textContent = sections.final_cta.cta_text || "";
    
    const ctaSec = document.getElementById("cta");
    const ctaImgContainer = document.getElementById("cta-image-container");
    const ctaImg = document.getElementById("cta-image");
    
    if (ctaImg && ctaImgContainer) {
      if (sections.final_cta.image_url && sections.final_cta.image_url !== "") {
        ctaImg.src = sections.final_cta.image_url;
        ctaImgContainer.style.display = "";
        if (ctaSec) ctaSec.classList.add("has-image");
      } else {
        ctaImgContainer.style.display = "none";
        if (ctaSec) ctaSec.classList.remove("has-image");
      }
    }

    if (sections.final_cta.image_position === "left" && ctaSec) {
      ctaSec.classList.add("cta--image-left");
    }
  }

  // P8: Footer / Trust Badge
  if (sections.footer) {
    const trustBadgeEl = document.getElementById("trust-badge");
    if (trustBadgeEl) {
      if (sections.footer.trust_badge && sections.footer.trust_badge !== "") {
        trustBadgeEl.textContent = sections.footer.trust_badge;
        trustBadgeEl.style.display = "";
      } else {
        trustBadgeEl.style.display = "none";
      }
    }
    if(document.getElementById("copyright")) document.getElementById("copyright").textContent = sections.footer.copyright || "";
  }

  // Structured Data (JSON-LD) Injection
  if (config.seo && config.seo.json_ld_schema_type) {
    const schemaScript = document.createElement("script");
    schemaScript.type = "application/ld+json";

    const schemaData = {
      "@context": "https://schema.org",
      "@type": config.seo.json_ld_schema_type,
      "name": config.brand,
      "description": config.seo.meta_description || config.tagline,
      "url": config.seo.canonical_url || window.location.href
    };

    if (config.theme && config.theme.logo_url) {
      schemaData.logo = config.theme.logo_url;
    }

    schemaScript.text = JSON.stringify(schemaData);
    document.head.appendChild(schemaScript);
  }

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
    if (img.id !== "hero-image") {
      img.setAttribute("loading", "lazy");
    }
    img.setAttribute("decoding", "async");
  });
}
