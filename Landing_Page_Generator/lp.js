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

function renderLandingPage(config) {
  // Theme Injection (:root)
  if(config.theme) {
    const root = document.documentElement;
    if(config.theme.primary_color) root.style.setProperty('--primary-color', config.theme.primary_color);
    if(config.theme.secondary_color) root.style.setProperty('--secondary-color', config.theme.secondary_color);
    if(config.theme.font_family) root.style.setProperty('--font-main', config.theme.font_family);
    
    // Logo / Navbar injection
    const logoContainer = document.getElementById("brand-logo-container");
    if(logoContainer) {
      if(config.theme.logo_url && config.theme.logo_url !== "") {
        logoContainer.innerHTML = `<img src="${config.theme.logo_url}" alt="${config.brand || 'Logo Brand'}">`;
      } else {
        logoContainer.textContent = config.brand || "Nama Brand";
      }
    }
  }

  // Meta Title
  if(config.brand && document.getElementById("meta-title")) {
    document.getElementById("meta-title").textContent = config.brand + " | " + (config.tagline || "Landing Page");
  }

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
    if(document.getElementById("pas-problem")) document.getElementById("pas-problem").textContent = sections.pas.problem || "";
    if(document.getElementById("pas-agitation")) document.getElementById("pas-agitation").textContent = sections.pas.agitation || "";
    if(document.getElementById("pas-solution")) document.getElementById("pas-solution").textContent = sections.pas.solution || "";
  }

  // P3: Grid Layanan
  if (sections.grid_layanan && Array.isArray(sections.grid_layanan)) {
    const gridContainer = document.getElementById("grid-container");
    if(gridContainer) {
      gridContainer.innerHTML = sections.grid_layanan.map(item => `
        <div class="grid-item">
          <div class="grid-icon">${item.icon}</div>
          <h3>${item.title}</h3>
          <p>${item.description}</p>
        </div>
      `).join('');
    }
  }

  // P4: Why Us
  if (sections.why_us && Array.isArray(sections.why_us)) {
    const whyUsList = document.getElementById("why-us-list");
    if(whyUsList) {
      whyUsList.innerHTML = sections.why_us.map(item => `
        <li>
          <span class="checkmark">✓</span>
          <span>${item}</span>
        </li>
      `).join('');
    }
  }

  // P5: Testimonial
  if (sections.testimonial && Array.isArray(sections.testimonial)) {
    const testiContainer = document.getElementById("testimonial-container");
    if(testiContainer) {
      testiContainer.innerHTML = sections.testimonial.map(item => `
        <div class="testi-card">
          <p class="feedback">"${item.feedback}"</p>
          <p class="name">- ${item.name}</p>
        </div>
      `).join('');
    }
  }

  // P6: FAQ
  if (sections.faq && Array.isArray(sections.faq)) {
    const faqContainer = document.getElementById("faq-container");
    if(faqContainer) {
      faqContainer.innerHTML = sections.faq.map(item => `
        <div class="faq-item">
          <button class="faq-question">
            ${item.question}
            <span class="faq-icon">+</span>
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
          const icon = this.querySelector(".faq-icon");
          if (answer.style.maxHeight) {
            answer.style.maxHeight = null;
            icon.textContent = "+";
          } else {
            answer.style.maxHeight = answer.scrollHeight + "px";
            icon.textContent = "-";
          }
        });
      });
    }
  }

  // P7: Final CTA
  if (sections.final_cta) {
    if(document.getElementById("cta-headline")) document.getElementById("cta-headline").textContent = sections.final_cta.headline || "";
    if(document.getElementById("cta-btn")) document.getElementById("cta-btn").textContent = sections.final_cta.cta_text || "";
  }

  // P8: Footer / Trust Badge
  if (sections.footer) {
    if(document.getElementById("trust-badge")) document.getElementById("trust-badge").textContent = sections.footer.trust_badge || "";
    if(document.getElementById("copyright")) document.getElementById("copyright").textContent = sections.footer.copyright || "";
  }
}
