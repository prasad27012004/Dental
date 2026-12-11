/* ==========================================================================
   DONDAPATI DENTAL & IMPLANTS — Shared Navigation, Footer & Animations
   ========================================================================== */

(function () {
  const navItems = [
    { label: "Home", href: "index.html", key: "home" },
    { label: "About Us", href: "about.html", key: "about" },
    { label: "Services", href: "services.html", key: "services" },
    { label: "Our Blog", href: "blog.html", key: "blog" },
    { label: "Gallery", href: "gallery.html", key: "gallery" },
    { label: "Contact", href: "contact.html", key: "contact" },
    { label: "Book an Appointment", href: "book-appointment.html", key: "book", isCta: true }
  ];

  function renderHeader() {
    const mount = document.getElementById("site-header-mount");
    if (!mount) return;

    const currentPage = document.body.dataset.page || "home";
    const data = window.DONDAPATI_DATA || {};

    const navHtml = navItems
      .map((item) => {
        const isActive = item.key === currentPage;
        if (item.isCta) {
          return `<a href="${item.href}" class="btn-glass btn-glass-plum glass-nav-cta ${isActive ? "active" : ""}">
            <span>&#128197;</span>
            <span>${item.label}</span>
          </a>`;
        }
        return `<a href="${item.href}" class="glass-nav-pill ${isActive ? "active" : ""}">${item.label}</a>`;
      })
      .join("");

    mount.innerHTML = `
      <div class="top-announcement">
        <div class="container top-announcement-inner">
          <div class="top-meta-group">
            <span class="top-meta-item">&#128222; ${data.phone || "+91 98480 45612"}</span>
            <span class="top-meta-item">&#9993; ${data.email || "care@dondapatidental.com"}</span>
          </div>
          <div class="top-meta-group">
            <span class="top-meta-item">&#128338; ${data.hours || "Mon – Sat: 9:30 AM – 8:30 PM"}</span>
          </div>
        </div>
      </div>

      <header class="site-header" id="siteHeader">
        <div class="container header-inner">
          <a href="index.html" class="brand-link" aria-label="Dondapati Dental Clinic Home">
            <div class="brand-logo-ring">
              <img src="assets/images/logo.jpg" alt="Dondapati's Dental & Implants Logo" />
            </div>
            <span class="brand-name">Dondapati Dental Clinic</span>
          </a>

          <button class="mobile-menu-btn" id="mobileMenuBtn" aria-label="Toggle Navigation">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          </button>

          <nav class="main-nav" id="mainNav" aria-label="Primary Navigation">
            ${navHtml}
          </nav>
        </div>
      </header>
    `;

    const menuBtn = document.getElementById("mobileMenuBtn");
    const mainNav = document.getElementById("mainNav");
    if (menuBtn && mainNav) {
      menuBtn.addEventListener("click", () => {
        mainNav.classList.toggle("open");
      });
    }

    const siteHeader = document.getElementById("siteHeader");
    if (siteHeader) {
      window.addEventListener("scroll", () => {
        if (window.scrollY > 18) {
          siteHeader.classList.add("scrolled");
        } else {
          siteHeader.classList.remove("scrolled");
        }
      });
    }
  }

  function renderFooter() {
    const mount = document.getElementById("site-footer-mount");
    if (!mount) return;
    const data = window.DONDAPATI_DATA || {};

    mount.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div>
              <div class="footer-brand">
                <img src="assets/images/logo.jpg" alt="Dondapati's Dental & Implants Crest" />
                <div>
                  <h3>Dondapati Dental Clinic</h3>
                  <small style="color: #F59E42; letter-spacing: 0.08em; text-transform: uppercase;">Dental &amp; Implants</small>
                </div>
              </div>
              <p style="font-size: 0.92rem; line-height: 1.7; color: rgba(255,255,255,0.78); margin-bottom: 18px;">
                Delivering ethical, pain-free specialty dentistry anchored in 3D CBCT diagnostics, precision implantology, laser care, and classic patient hospitality.
              </p>
              <a href="book-appointment.html" class="btn-glass btn-glass-light btn-glass-sm">
                Book Your Visit &rarr;
              </a>
            </div>

            <div>
              <h4 class="footer-heading">Explore Clinic</h4>
              <ul class="footer-links">
                <li><a href="index.html">Home</a></li>
                <li><a href="about.html">About Us</a></li>
                <li><a href="services.html">Services &amp; Treatments</a></li>
                <li><a href="blog.html">Our Blog</a></li>
                <li><a href="gallery.html">Clinic Gallery</a></li>
                <li><a href="contact.html">Contact Us</a></li>
                <li><a href="book-appointment.html">Book an Appointment</a></li>
              </ul>
            </div>

            <div>
              <h4 class="footer-heading">Core Specialties</h4>
              <ul class="footer-links">
                <li><a href="services.html?cat=implants">Dental Implants (CBCT)</a></li>
                <li><a href="services.html?cat=restorative">Single-Visit Root Canal</a></li>
                <li><a href="services.html?cat=cosmetic">Smile Designing &amp; Veneers</a></li>
                <li><a href="services.html?cat=orthodontics">Orthodontics &amp; Aligners</a></li>
                <li><a href="services.html?cat=cosmetic">Laser Dentistry</a></li>
                <li><a href="services.html?cat=pediatric">Pediatric Dentistry</a></li>
              </ul>
            </div>

            <div>
              <h4 class="footer-heading">Visit &amp; Connect</h4>
              <ul class="footer-links" style="gap: 12px;">
                <li>&#128205; ${data.address || "MG Road, Near Benz Circle, Vijayawada"}</li>
                <li>&#128222; ${data.phone || "+91 98480 45612"}</li>
                <li>&#9993; ${data.email || "care@dondapatidental.com"}</li>
                <li>&#128338; ${data.hours || "Mon – Sat: 9:30 AM – 8:30 PM"}</li>
              </ul>
            </div>
          </div>

          <div class="footer-bottom">
            <span>&copy; 2026 Dondapati's Dental &amp; Implants. All Rights Reserved.</span>
            <span>Crafted for Classic Clinical Comfort &amp; Modern Smile Precision.</span>
          </div>
        </div>
      </footer>
    `;
  }

  /* Back-to-Top Floating Button */
  function initScrollTopButton() {
    if (!document.getElementById("scrollTopBtn")) {
      const topBtn = document.createElement("button");
      topBtn.id = "scrollTopBtn";
      topBtn.type = "button";
      topBtn.className = "scroll-top-btn";
      topBtn.setAttribute("aria-label", "Back to top");
      topBtn.innerHTML = "&uarr;";
      topBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
      document.body.appendChild(topBtn);

      window.addEventListener("scroll", () => {
        if ((window.scrollY || document.documentElement.scrollTop) > 360) {
          topBtn.classList.add("visible");
        } else {
          topBtn.classList.remove("visible");
        }
      });
    }
  }

  let revealObserver = null;

  function applyImageRevealAnimations() {
    const targets = document.querySelectorAll(
      ".hero-visual, .media-frame, .side-color-panel, .service-card, .blog-card, .gallery-item, .classic-card, .cta-banner, .form-card, .glass-surface-card, .section-title, .eyebrow, .journey-step, .specialty-ribbon, .intro-logo-wrap, .intro-text-wrap"
    );

    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
      );
    }

    targets.forEach((el, index) => {
      if (!el.classList.contains("img-reveal-target")) {
        el.classList.add("img-reveal-target");
        el.style.transitionDelay = `${Math.min((index % 3) * 90, 220)}ms`;
        revealObserver.observe(el);
      }
    });
  }

  function initInteractiveCards() {
    const cards = document.querySelectorAll(".service-card, .blog-card, .gallery-item");
    cards.forEach((card) => {
      if (card.dataset.tiltBound === "1") return;
      card.dataset.tiltBound = "1";

      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const rx = ((y / rect.height) - 0.5) * -5.5;
        const ry = ((x / rect.width) - 0.5) * 6.5;
        card.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
        card.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
        card.style.setProperty("--mx", `${x.toFixed(0)}px`);
        card.style.setProperty("--my", `${y.toFixed(0)}px`);
      });

      card.addEventListener("mouseleave", () => {
        card.style.setProperty("--rx", "0deg");
        card.style.setProperty("--ry", "0deg");
      });
    });
  }

  window.DONDAPATI_REVEAL = applyImageRevealAnimations;

  document.addEventListener("DOMContentLoaded", () => {
    initScrollTopButton();
    renderHeader();
    renderFooter();
    applyImageRevealAnimations();
    initInteractiveCards();

    // Observe dynamic grids (Services, Blog, Gallery) when filters re-render
    ["servicesGrid", "blogGrid", "galleryGrid"].forEach((id) => {
      const container = document.getElementById(id);
      if (container && "MutationObserver" in window) {
        const mo = new MutationObserver(() => {
          applyImageRevealAnimations();
          initInteractiveCards();
        });
        mo.observe(container, { childList: true });
      }
    });
  });
})();
