(function () {
  "use strict";

  const config = window.REXAN_CONFIG || {};
  const testimonialsConfig = window.REXAN_TESTIMONIALS || { showFoundingPlaceholders: true, items: [] };

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* 1. Sync Config Links (Calendly, Instagram, Email) */
  function syncConfigLinks() {
    const igUrl = config.instagramUrl || "https://instagram.com/";
    const email = config.email || "hello@rexanmedia.com";
    const bookingUrl = config.bookingUrl || "https://calendly.com/";

    const founderIg = document.getElementById("founderIgLink");
    const footerIg = document.getElementById("footerIgLink");
    const footerEmail = document.getElementById("footerEmailLink");

    if (founderIg) founderIg.href = igUrl;
    if (footerIg) footerIg.href = igUrl;
    if (footerEmail) {
      footerEmail.href = `mailto:${email}`;
      footerEmail.textContent = email;
    }

    document.querySelectorAll("[data-calendly-link]").forEach((link) => {
      link.href = bookingUrl;
    });
  }

  /* 2. Mobile Navigation Drawer */
  function initMobileMenu() {
    const toggle = document.getElementById("menuToggle");
    const menu = document.getElementById("mobileMenu");
    if (!toggle || !menu) return;

    function setOpen(isOpen) {
      menu.classList.toggle("open", isOpen);
      toggle.setAttribute("aria-expanded", String(isOpen));
      menu.setAttribute("aria-hidden", String(!isOpen));
    }

    toggle.addEventListener("click", () => {
      setOpen(!menu.classList.contains("open"));
    });

    menu.querySelectorAll(".mobile-link").forEach((link) => {
      link.addEventListener("click", () => setOpen(false));
    });
  }

  /* 3. Scroll Reveal */
  function initScrollReveal() {
    const els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    els.forEach((el) => observer.observe(el));
  }

  /* 4. Dynamic Testimonials Renderer */
  function renderTestimonials(filter = "all") {
    const grid = document.getElementById("testimonialsGrid");
    if (!grid) return;

    const allItems = Array.isArray(testimonialsConfig.items) ? testimonialsConfig.items : [];
    const filtered = filter === "all"
      ? allItems
      : allItems.filter((item) => item.category === filter);

    const cards = filtered.map((item) => `
      <article class="testimonial-card">
        <div>
          ${item.result ? `<span class="testimonial-result">${escapeHtml(item.result)}</span>` : ""}
          <p class="testimonial-quote">“${escapeHtml(item.quote)}”</p>
        </div>
        <div class="testimonial-author">
          <div>
            <strong>${escapeHtml(item.name)}</strong>
            <span>${escapeHtml(item.role || "")}${item.handle ? ` • ${escapeHtml(item.handle)}` : ""}</span>
          </div>
          ${item.metricLabel ? `<div class="testimonial-metric">${escapeHtml(item.metricLabel)}</div>` : ""}
        </div>
      </article>
    `);

    if (testimonialsConfig.showFoundingPlaceholders) {
      const bookingUrl = escapeHtml(config.bookingUrl || "https://calendly.com/");
      const placeholderData = [
        {
          tag: "FOUNDING CASE STUDY // 01",
          title: "Online Fitness Coach Slot",
          desc: "Reserved for an existing coach scaling to consistent views, inbound DMs, and booked strategy calls."
        },
        {
          tag: "FOUNDING CASE STUDY // 02",
          title: "Physique-to-Coach Slot",
          desc: "Reserved for a fit creator turning daily gym compliments into their first 3–5 paying online clients."
        },
        {
          tag: "FOUNDING CASE STUDY // 03",
          title: "Partner Growth Slot",
          desc: "Full 1-on-1 attention directly from founder Anas Malik—built to become our next headline win."
        }
      ];

      const neededPlaceholders = Math.max(0, 3 - cards.length);
      for (let i = 0; i < neededPlaceholders; i++) {
        const slot = placeholderData[i];
        cards.push(`
          <article class="testimonial-card placeholder-card">
            <div>
              <span class="mono-tag">${slot.tag}</span>
              <h3>${slot.title}</h3>
              <p>${slot.desc}</p>
            </div>
            <div class="testimonial-author">
              <a href="${bookingUrl}" data-calendly-link target="_blank" rel="noopener noreferrer" class="panel-link">Book a Free Call &rarr;</a>
              <span class="testimonial-metric">Open</span>
            </div>
          </article>
        `);
      }
    }

    if (cards.length === 0) {
      grid.innerHTML = `
        <article class="testimonial-card placeholder-card">
          <div>
            <span class="mono-tag">UPDATING SOON</span>
            <h3>No stories in this category yet.</h3>
            <p>More client case studies are being added as partners complete their first 30-day sprint.</p>
          </div>
        </article>
      `;
      return;
    }

    grid.innerHTML = cards.join("");
  }

  function initTestimonialFilters() {
    const buttons = document.querySelectorAll(".filter-btn");
    if (!buttons.length) return;

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        buttons.forEach((b) => {
          b.classList.remove("active");
          b.setAttribute("aria-selected", "false");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-selected", "true");
        renderTestimonials(btn.dataset.filter || "all");
      });
    });

    renderTestimonials("all");
  }

  /* 5. FAQ Accordion */
  function initFaq() {
    const items = document.querySelectorAll(".faq-item");
    items.forEach((item) => {
      const trigger = item.querySelector(".faq-trigger");
      const panel = item.querySelector(".faq-panel");
      if (!trigger || !panel) return;

      trigger.addEventListener("click", () => {
        const isOpen = item.classList.contains("open");
        items.forEach((other) => {
          other.classList.remove("open");
          const otherTrigger = other.querySelector(".faq-trigger");
          const otherPanel = other.querySelector(".faq-panel");
          if (otherTrigger) otherTrigger.setAttribute("aria-expanded", "false");
          if (otherPanel) otherPanel.style.maxHeight = null;
        });

        if (!isOpen) {
          item.classList.add("open");
          trigger.setAttribute("aria-expanded", "true");
          panel.style.maxHeight = `${panel.scrollHeight}px`;
        }
      });
    });
  }

  syncConfigLinks();
  initMobileMenu();
  initScrollReveal();
  initTestimonialFilters();
  initFaq();
})();
