/* ============================================================
   MOROKOLO SERVICES — SITE BEHAVIOUR
   Nothing in here needs editing. All site content is edited
   in js/config.js and in the HTML files (look for ✏️ comments).
   ============================================================ */

(function () {
  "use strict";

  var C = window.MOROKOLO;
  if (!C) return;

  var doc = document;
  var $  = function (s, c) { return (c || doc).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || doc).querySelectorAll(s)); };

  /* ---------- Icon library (inline SVG) ---------- */

  var ICO = {
    zap:       '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/></svg>',
    droplet:   '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>',
    wrench:    '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>',
    home:      '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/></svg>',
    alert:     '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>',
    briefcase: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>',
    check:     '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',
    whatsapp:  '<svg class="ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/></svg>',
    star:      '<svg class="ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>',
    phone:     '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
    mail:      '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 7L2 7"/></svg>',
    pin:       '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    clock:     '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>',
    arrow:     '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>',
    shield:    '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
    timer:     '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M9 2h6"/></svg>',
    tag:       '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.59 13.41 12 22 2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><circle cx="7" cy="7" r="1.5" fill="currentColor" stroke="none"/></svg>',
    pin2:      '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7z"/><circle cx="12" cy="9" r="2.5"/></svg>',
    shield2:   '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>',
    facebook:  '<svg class="ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>',
    instagram: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>'
  };

  function icon(name) { return ICO[name] || ""; }

  /* ---------- Helpers ---------- */

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function waLink(msg) {
    var m = msg || C.contact.waGreeting;
    return "https://wa.me/" + C.contact.whatsappNumber + "?text=" + encodeURIComponent(m);
  }

  /* Branded SVG placeholder used when a photo isn't set */
  function placeholder(iconName, title) {
    var svg =
      '<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">' +
      '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0" stop-color="#f6ecd6"/><stop offset="1" stop-color="#e8d4a8"/></linearGradient></defs>' +
      '<rect width="1200" height="800" fill="url(#g)"/>' +
      '<g fill="none" stroke="#b38a4d" stroke-width="6" opacity="0.5"><circle cx="1050" cy="140" r="90"/><circle cx="140" cy="680" r="60"/></g>' +
      '<text x="600" y="370" text-anchor="middle" font-family="Arial, sans-serif" font-size="72" font-weight="700" fill="#a4671a">' + esc(title) + '</text>' +
      '<text x="600" y="430" text-anchor="middle" font-family="Arial, sans-serif" font-size="30" fill="#8a6a3a">Photo goes here</text>' +
      '<text x="600" y="720" text-anchor="middle" font-family="Arial, sans-serif" font-size="22" fill="#b38a4d">Add a photo in js/config.js (img field)</text>' +
      '</svg>';
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }

  /* ---------- 1. LocalBusiness structured data ---------- */

  function injectSchema() {
    var hours = (C.hours || []).map(function (h) {
      var days = h.day.replace("–", "-");
      return days + " " + h.time.replace(/–/g, "-");
    });
    var schema = {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      "name": C.brand.name,
      "description": C.brand.intro,
      "founder": C.contact.names,
      "telephone": C.contact.phoneTel,
      "email": C.contact.email,
      "priceRange": "R",
      "areaServed": C.contact.areas,
      "openingHours": hours,
      "url": location.origin
    };
    var s = doc.createElement("script");
    s.type = "application/ld+json";
    s.text = JSON.stringify(schema);
    doc.head.appendChild(s);
  }

  /* ---------- 2. Contact-driven links & text ---------- */

  function applyContact() {
    // Set link targets from config
    $$("[data-whatsapp]").forEach(function (a) {
      a.href = waLink(a.getAttribute("data-whatsapp"));
    });
    $$("[data-tel]").forEach(function (a) { a.href = "tel:" + C.contact.phoneTel; });
    $$("[data-mail]").forEach(function (a) { a.href = "mailto:" + C.contact.email; });
    $$("[data-map]").forEach(function (a) { a.href = C.contact.mapLink; });

    // Fill text/content from config
    $$("[data-fill]").forEach(function (el) {
      var key = el.getAttribute("data-fill");
      if (key === "areas") {
        el.textContent = C.contact.areas.join(", ");
      } else {
        var parts = key.split(".");
        var val = C;
        parts.forEach(function (p) { val = val ? val[p] : undefined; });
        if (val != null) el.textContent = val;
      }
    });

    // Replace icon placeholders
    $$("[data-icon]").forEach(function (el) {
      el.innerHTML = icon(el.getAttribute("data-icon"));
    });

    // Social links (footer)
    var socialMount = $("[data-socials]");
    if (socialMount) {
      socialMount.innerHTML = (C.socials || []).map(function (s) {
        return '<a href="' + esc(s.url) + '" target="_blank" rel="noopener" aria-label="Follow us on ' + esc(s.label) + '">' + icon(s.icon) + '</a>';
      }).join("");
    }

    // Business hours (contact page + footer)
    $$("[data-hours]").forEach(function (mount) {
      mount.innerHTML = (C.hours || []).map(function (h) {
        return '<li class="hours-row"><span>' + esc(h.day) + '</span><b>' + esc(h.time) + '</b></li>';
      }).join("");
    });

    // Service areas tags
    $$("[data-area-tags]").forEach(function (mount) {
      mount.innerHTML = (C.contact.areas || []).map(function (a) {
        return '<li class="tag">' + esc(a) + '</li>';
      }).join("");
    });
  }

  /* ---------- 3. Services ---------- */

  function svcImg(service) {
    var title = esc(service.title);
    if (service.img) {
      return '<img src="' + esc(service.img) + '" alt="' + title + ' work by ' + esc(C.brand.name) + '" loading="lazy" width="1200" height="800">';
    }
    return '<img class="img-ph" src="' + placeholder(service.icon, service.title) + '" alt="" loading="lazy" width="1200" height="800" aria-hidden="true">';
  }

  function renderServices() {
    // Home preview
    var preview = $("[data-services='preview']");
    if (preview) {
      preview.innerHTML = C.services.map(function (s) {
        return (
          '<article class="service-card reveal">' +
            '<span class="service-icon">' + icon(s.icon) + '</span>' +
            '<h3>' + esc(s.title) + '</h3>' +
            '<p>' + esc(s.short) + '</p>' +
            '<div class="service-meta">' +
              '<span class="price">' + esc(s.price) + '</span>' +
              '<a class="card-link" href="services.html#svc-' + esc(s.title.toLowerCase().replace(/\s+/g, "-")) + '">Details ' + icon("arrow") + '</a>' +
            '</div>' +
          '</article>'
        );
      }).join("");
    }

    // Services page catalogue
    var catalogue = $("[data-services='catalogue']");
    if (catalogue) {
      catalogue.innerHTML = C.services.map(function (s) {
        var id = esc(s.title.toLowerCase().replace(/\s+/g, "-"));
        return (
          '<article class="svc reveal" id="svc-' + id + '">' +
            '<div class="svc-media">' + svcImg(s) + '</div>' +
            '<div class="svc-body">' +
              '<div class="svc-top">' +
                '<h2>' + esc(s.title) + '</h2>' +
                '<span class="price svc-price">' + esc(s.price) + '</span>' +
              '</div>' +
              '<p>' + esc(s.desc) + '</p>' +
              '<ul class="svc-inclusions">' +
                s.inclusions.map(function (i) {
                  return '<li>' + icon("check") + '<span>' + esc(i) + '</span></li>';
                }).join("") +
              '</ul>' +
              '<div class="svc-actions">' +
                '<a class="btn btn--whatsapp btn--sm" data-whatsapp="Hi Morokolo Services, I need help with ' + esc(s.title) + '. Please quote me." href="#" target="_blank" rel="noopener">' + icon("whatsapp") + ' Get a Quote</a>' +
                '<a class="btn btn--ghost btn--sm" href="contact.html">' + 'Ask a question' + '</a>' +
              '</div>' +
            '</div>' +
          '</article>'
        );
      }).join("");
      applyContact(); // wire up the fresh whatsapp links
    }

    // Footer services list
    var fsvc = $("[data-footer-services]");
    if (fsvc) {
      fsvc.innerHTML = C.services.map(function (s) {
        var id = esc(s.title.toLowerCase().replace(/\s+/g, "-"));
        return '<li><a href="services.html#svc-' + id + '">' + esc(s.title) + '</a></li>';
      }).join("");
    }

    // Service select options (contact form)
    var select = $("[data-services-options]");
    if (select) {
      select.innerHTML =
        '<option value="">Select a service…</option>' +
        C.services.map(function (s) { return '<option value="' + esc(s.title) + '">' + esc(s.title) + '</option>'; }).join("") +
        '<option value="Something else">Something else</option>';
    }
  }

  /* ---------- 4. Testimonials ---------- */

  function initials(name) {
    return name.replace(/[^a-zA-Z ]/g, "").split(/\s+/).slice(0, 2).map(function (w) { return w[0] || ""; }).join("").toUpperCase();
  }

  function renderTestimonials() {
    $$("[data-testimonials]").forEach(function (mount) {
      mount.innerHTML = C.testimonials.map(function (t) {
        return (
          '<article class="testimonial-card reveal">' +
            '<span class="stars">' + icon("star") + icon("star") + icon("star") + icon("star") + icon("star") + '</span>' +
            '<blockquote>"' + esc(t.text) + '"</blockquote>' +
            '<div class="t-person">' +
              '<span class="t-avatar">' + esc(initials(t.name)) + '</span>' +
              '<div><div class="t-name">' + esc(t.name) + '</div><div class="t-meta">' + esc(t.meta) + '</div></div>' +
            '</div>' +
          '</article>'
        );
      }).join("");
    });
  }

  /* ---------- 5. FAQ ---------- */

  function renderFaq() {
    $$("[data-faq]").forEach(function (mount) {
      mount.innerHTML = C.faq.map(function (f) {
        return (
          '<details>' +
            '<summary>' + esc(f.q) + '</summary>' +
            '<p>' + esc(f.a) + '</p>' +
          '</details>'
        );
      }).join("");
    });
  }

  /* ---------- 5b. Travel charges ---------- */

  function renderTravel() {
    var t = C.travel;
    if (!t) return;

    var free = Number(t.freeKm) || 0;
    var block = Number(t.blockKm) || 0;
    var fee = Number(t.surcharge) || 0;

    // "[data-travel]" full card rows on the Contact page
    $$("[data-travel]").forEach(function (mount) {
      mount.innerHTML =
        '<ul class="travel-rows">' +
          '<li class="hours-row"><span>Within ' + free + ' km of our base</span><b>Free</b></li>' +
          '<li class="hours-row"><span>Every extra ' + block + ' km</span><b>R' + fee + '</b></li>' +
        '</ul>' +
        (t.note ? '<p class="travel-note">' + esc(t.note) + '</p>' : '') +
        (free && block && fee ? '<p class="travel-note travel-note--eg">Example: a job ' + (free + block) + ' km away is ' + block + ' km past the free radius, so the travel fee is R' + fee + '.</p>' : '');
    });

    // "[data-travel-bar]" one-line note on the Services page
    $$("[data-travel-bar]").forEach(function (el) {
      if (t.short) el.textContent = t.short;
    });
  }

  /* ---------- 6. Mobile menu ---------- */

  function initMenu() {
    var toggle = $("#menuToggle");
    var panel = $("#mobileMenu");
    if (!toggle || !panel) return;

    function close() {
      panel.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    }
    function open() {
      panel.classList.add("is-open");
      toggle.setAttribute("aria-expanded", "true");
    }
    toggle.addEventListener("click", function () {
      if (panel.classList.contains("is-open")) close(); else open();
    });
    $$("a", panel).forEach(function (a) {
      a.addEventListener("click", close);
    });
    doc.addEventListener("keydown", function (e) {
      if (e.key === "Escape") close();
    });
  }

  /* ---------- 7. Reveal on scroll ---------- */

  function initReveal() {
    var els = $$(".reveal");
    if (!els.length) return;
    if (!("IntersectionObserver" in window) ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      els.forEach(function (el) { el.classList.add("is-in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------- 8. Contact form → WhatsApp ---------- */

  function initForm() {
    var form = $("#enquiryForm");
    if (!form) return;
    var status = $("#formStatus");

    function showStatus(msg, ok) {
      status.textContent = msg;
      status.className = "form-status is-visible " + (ok ? "form-status--ok" : "form-status--err");
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = $("#f-name").value.trim();
      var phone = $("#f-phone").value.trim();
      var service = $("#f-service").value;
      var message = $("#f-message").value.trim();

      if (!name || !phone || !message) {
        showStatus("Please fill in your name, phone number and message.", false);
        return;
      }

      var text =
        "Hi " + C.brand.name + ",\n\n" +
        "Name: " + name + "\n" +
        "Phone/WhatsApp: " + phone + "\n" +
        "Service needed: " + (service || "Not specified") + "\n" +
        "Message: " + message + "\n\n" +
        "Please send me a quote.";
      window.open(waLink(text), "_blank", "noopener");
      showStatus("WhatsApp should open with your message ready to send. If it didn't, WhatsApp us directly on " + C.contact.whatsappDisplay + ".", true);
      form.reset();
    });
  }

  /* ---------- 9. Footer year ---------- */

  function setYear() {
    var y = $("[data-year]");
    if (y) y.textContent = new Date().getFullYear();
  }

  /* ---------- Init ---------- */

  injectSchema();
  applyContact();
  renderServices();
  renderTestimonials();
  renderFaq();
  renderTravel();
  initMenu();
  initReveal();
  initForm();
  setYear();
})();
