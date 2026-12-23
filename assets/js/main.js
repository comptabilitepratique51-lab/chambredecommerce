/* CCI Mitidja-Blida — Scripts du site
   En-tête/pied de page injectés, slider, formations, actualités, formulaires. */
(function () {
  "use strict";

  var inPages = window.location.pathname.indexOf("/pages/") !== -1;
  var BASE = inPages ? "../" : "./";
  var DATA = window.CCI_DATA || { formations: [], news: [] };
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------- Langues FR / AR / EN ---------------- */
  var I18N = window.CCI_I18N || { ar: {}, en: {}, ui: {}, cats: {}, titles: {} };
  function getLang() {
    var params = new URLSearchParams(window.location.search);
    var q = params.get("lang");
    if (q === "ar" || q === "en" || q === "fr") return q;
    try {
      var saved = localStorage.getItem("cci_lang");
      if (saved === "ar" || saved === "en" || saved === "fr") return saved;
    } catch (e) { /* stockage indisponible */ }
    var nav = (navigator.language || "fr").slice(0, 2).toLowerCase();
    return nav === "ar" || nav === "en" ? nav : "fr";
  }
  var LANG = getLang();
  function tUI(key, fallback) {
    var pack = I18N.ui && I18N.ui[LANG];
    return pack && pack[key] ? pack[key] : fallback;
  }
  function locField(obj, base) {
    if (!obj) return "";
    var v = obj[base + "_" + LANG];
    return v !== undefined && LANG !== "fr" ? v : obj[base];
  }
  function locCat(catFr) {
    var pack = I18N.cats && I18N.cats[catFr];
    return pack && pack[LANG] ? pack[LANG] : catFr;
  }
  function pageKey() {
    var file = window.location.pathname.split("/").pop().replace(".html", "");
    if (file === "" || file === "index") return "home";
    return file;
  }

  /* ---------------- Icônes SVG (trait) ---------------- */
  var I = {
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>',
    facebook: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4V8h4"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
    calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>',
    duration: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>',
    chevron: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    up: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg>',
    left: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 18l-6-6 6-6"/></svg>',
    right: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'
  };

  function logoSVG() {
    return '<svg class="brand-mark" viewBox="0 0 64 64" aria-hidden="true">' +
      '<path d="M32 3 56 12v20c0 14-10 24-24 29C18 56 8 46 8 32V12Z" fill="#075e37"/>' +
      '<path d="M32 3 56 12v20c0 14-10 24-24 29Z" fill="#0a7a48"/>' +
      '<text x="32" y="38" font-family="Archivo, Arial, sans-serif" font-size="19" font-weight="800" fill="#ffffff" text-anchor="middle">CC</text>' +
      '<path d="M18 44h28" stroke="#c9a227" stroke-width="3" stroke-linecap="round"/></svg>';
  }

  var NAV = [
    { key: "home", label: "Accueil", href: "index.html" },
    { key: "missions", label: "Nos Missions", href: "pages/missions.html" },
    { key: "services", label: "Certificat d'Origine", href: "pages/certificat-origine.html" },
    { key: "news", label: "Actualités", href: "pages/actualites.html" },
    { key: "adhesion", label: "Adhésion", href: "pages/adhesion.html" },
    { key: "contact", label: "Contact", href: "pages/contact.html" }
  ];

  function activeKey() {
    var file = window.location.pathname.split("/").pop().replace(".html", "");
    switch (file) {
      case "": case "index": return "home";
      case "missions": case "inscription": return "missions";
      case "certificat-origine": return "services";
      case "actualites": return "news";
      case "adhesion": return "adhesion";
      case "contact": return "contact";
      default: return "";
    }
  }

  /* ---------------- Header & footer ---------------- */
  function injectChrome() {
    var headerRoot = document.getElementById("site-header-root");
    var footerRoot = document.getElementById("site-footer-root");
    if (!headerRoot && !footerRoot) return;
    var act = activeKey();

    if (headerRoot) {
      var navLinks = NAV.map(function (n) {
        return '<a href="' + BASE + n.href + '"' + (n.key === act ? ' class="is-active" aria-current="page"' : "") + ">" + n.label + "</a>";
      }).join("");
      headerRoot.innerHTML =
        '<div class="topbar"><div class="container">' +
          '<div class="topbar-links">' +
            '<a href="tel:+21320491828">' + I.phone + ' Tél/Fax : 020 49 18 28</a>' +
            '<a href="tel:+213661613205">Mob : 0661 61 32 05</a>' +
            '<a href="mailto:ccimitidja.20@gmail.com">' + I.mail + " ccimitidja.20@gmail.com</a>" +
          "</div>" +
          '<div class="lang-switch" role="group" aria-label="Language / اللغة / Langue">' +
            [["fr", "FR"], ["ar", "العربية"], ["en", "EN"]].map(function (b) {
              return '<button type="button" class="lang-btn' + (LANG === b[0] ? " is-active" : "") + '" data-set-lang="' + b[0] + '"' + (LANG === b[0] ? ' aria-pressed="true"' : "") + ">" + b[1] + "</button>";
            }).join("") +
          "</div>" +
          '<div class="topbar-social">' +
            '<a href="https://www.facebook.com/share/p/1DQ5W6xifT/" target="_blank" rel="noopener" aria-label="Facebook">' + I.facebook + "</a>" +
            '<a href="' + BASE + 'pages/contact.html" aria-label="LinkedIn">' + I.linkedin + "</a>" +
            '<a href="' + BASE + 'pages/contact.html" aria-label="Instagram">' + I.instagram + "</a>" +
          "</div>" +
        "</div></div>" +
        '<header class="site-header"><div class="container header-inner">' +
          '<a class="brand" href="' + BASE + 'index.html" aria-label="CCI Mitidja-Blida — Accueil">' + logoSVG() +
            '<span class="brand-text"><span class="brand-name">CCI Mitidja-Blida</span>' +
            '<span class="brand-sub">Chambre de Commerce et d&rsquo;Industrie de Blida</span></span></a>' +
          '<nav class="main-nav" aria-label="Navigation principale">' + navLinks + "</nav>" +
          '<div class="header-cta">' +
            '<a class="btn btn-gold btn-sm" href="' + BASE + 'pages/adhesion.html">Adhérer ' + I.arrow + "</a>" +
            '<button class="burger" id="burger" aria-label="Ouvrir le menu" aria-expanded="false">' + I.menu + "</button>" +
          "</div>" +
        "</div>" +
        '<nav class="mobile-nav" id="mobile-nav" aria-label="Menu mobile">' + navLinks +
          '<a class="btn btn-gold" href="' + BASE + 'pages/adhesion.html">Adhérer à la Chambre</a>' +
        "</nav>" +
        "</header>";

      var burger = document.getElementById("burger");
      var mobileNav = document.getElementById("mobile-nav");
      if (burger && mobileNav) {
        burger.addEventListener("click", function () {
          var open = mobileNav.classList.toggle("open");
          burger.setAttribute("aria-expanded", open ? "true" : "false");
        });
      }
    }

    if (footerRoot) {
      footerRoot.innerHTML =
        '<footer class="site-footer"><div class="container">' +
          '<div class="footer-inner">' +
            '<div class="footer-brand">' +
              '<a class="brand" href="' + BASE + 'index.html">' + logoSVG() +
                '<span class="brand-text"><span class="brand-name">CCI Mitidja-Blida</span>' +
                '<span class="brand-sub">Chambre de Commerce et d&rsquo;Industrie de Blida</span></span></a>' +
              "<p>Le réseau des entreprises qui créent l&rsquo;avenir. Une Chambre qui crée de la valeur pour ses adhérents, au c&oelig;ur du développement économique de la Mitidja.</p>" +
              '<div class="footer-social">' +
                '<a href="https://www.facebook.com/share/p/1DQ5W6xifT/" target="_blank" rel="noopener" aria-label="Facebook">' + I.facebook + "</a>" +
                '<a href="' + BASE + 'pages/contact.html" aria-label="LinkedIn">' + I.linkedin + "</a>" +
                '<a href="' + BASE + 'pages/contact.html" aria-label="Instagram">' + I.instagram + "</a>" +
              "</div>" +
            "</div>" +
            "<div><h3>Navigation</h3><ul class=\"footer-links\">" +
              NAV.map(function (n) { return '<li><a href="' + BASE + n.href + '">' + n.label + "</a></li>"; }).join("") +
            "</ul></div>" +
            "<div><h3>Nos Services</h3><ul class=\"footer-links\">" +
              '<li><a href="' + BASE + 'pages/certificat-origine.html">Certificat d&rsquo;origine &amp; fabrication</a></li>' +
              '<li><a href="' + BASE + 'pages/certificat-origine.html#legalisation">Légalisation &amp; invitations pro</a></li>' +
              '<li><a href="' + BASE + 'pages/missions.html#formations">Formations professionnelles</a></li>' +
              '<li><a href="' + BASE + 'pages/missions.html#engagements">Business Connect &amp; B2B</a></li>' +
              '<li><a href="' + BASE + 'pages/adhesion.html">Adhésion &amp; tarifs</a></li>' +
            "</ul></div>" +
            "<div><h3>Contact</h3><ul class=\"footer-contact\" style=\"list-style:none\">" +
              "<li>" + I.pin + "<span>35, Cité Mouloud Sidi Abdelkader,<br>Blida, Algérie</span></li>" +
              "<li>" + I.phone + '<span>Tél/Fax : <a href="tel:+21320491828">020 49 18 28</a><br>Mob : <a href="tel:+213661613205">0661 61 32 05</a></span></li>' +
              "<li>" + I.mail + '<span><a href="mailto:ccimitidja.20@gmail.com">ccimitidja.20@gmail.com</a><br><a href="mailto:Cci-mitidja@caci.dz">Cci-mitidja@caci.dz</a></span></li>' +
              "<li>" + I.clock + "<span>Dimanche – Jeudi<br>08h30 – 16h30</span></li>" +
            "</ul></div>" +
          "</div>" +
          '<div class="footer-bottom">' +
            "<span>&copy; " + new Date().getFullYear() + " <span>CCI Mitidja-Blida — Chambre de Commerce et d&rsquo;Industrie de Blida. Tous droits réservés.</span></span>" +
            "<span>Chambre de wilaya relevant de la CACI, sous la tutelle du Ministère chargé du commerce.</span>" +
          "</div>" +
        "</div></footer>";
    }
  }

  /* ---------------- Toast & retour en haut ---------------- */
  var toastTimer = null;
  function toast(msg) {
    var t = document.querySelector(".toast");
    if (!t) {
      t = document.createElement("div");
      t.className = "toast";
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove("show"); }, 3800);
  }

  function initToTop() {
    var btn = document.createElement("button");
    btn.className = "to-top";
    btn.setAttribute("aria-label", "Retour en haut de page");
    btn.innerHTML = I.up;
    document.body.appendChild(btn);
    window.addEventListener("scroll", function () {
      btn.classList.toggle("show", window.scrollY > 700);
    }, { passive: true });
    btn.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }); });
  }

  /* ---------------- Slider hero ---------------- */
  function initHero() {
    var slides = Array.prototype.slice.call(document.querySelectorAll(".hero-slide"));
    if (slides.length < 2) return;
    var dotsWrap = document.querySelector(".hero-dots");
    var prevBtn = document.querySelector("[data-hero-prev]");
    var nextBtn = document.querySelector("[data-hero-next]");
    var current = 0, timer = null;

    slides.forEach(function (_, i) {
      if (!dotsWrap) return;
      var d = document.createElement("button");
      d.className = "hero-dot" + (i === 0 ? " is-active" : "");
      d.setAttribute("aria-label", (LANG === "ar" ? "الانتقال إلى الشريحة " : LANG === "en" ? "Go to slide " : "Aller à la diapositive ") + (i + 1));
      d.addEventListener("click", function () { go(i); restart(); });
      dotsWrap.appendChild(d);
    });
    var dots = dotsWrap ? Array.prototype.slice.call(dotsWrap.children) : [];

    function go(i) {
      slides[current].classList.remove("is-active");
      if (dots[current]) dots[current].classList.remove("is-active");
      current = (i + slides.length) % slides.length;
      slides[current].classList.add("is-active");
      if (dots[current]) dots[current].classList.add("is-active");
    }
    function restart() {
      if (reduceMotion) return;
      clearInterval(timer);
      timer = setInterval(function () { go(current + 1); }, 6500);
    }
    if (prevBtn) prevBtn.addEventListener("click", function () { go(current - 1); restart(); });
    if (nextBtn) nextBtn.addEventListener("click", function () { go(current + 1); restart(); });
    var hero = document.querySelector(".hero");
    if (hero) {
      hero.addEventListener("mouseenter", function () { clearInterval(timer); });
      hero.addEventListener("mouseleave", restart);
    }
    restart();
  }

  /* ---------------- Révélation au scroll & compteurs ---------------- */
  function initReveal() {
    var els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window) || reduceMotion) {
      els.forEach(function (el) { el.classList.add("visible"); });
    } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); }
        });
      }, { threshold: 0.12 });
      els.forEach(function (el) { io.observe(el); });
    }

    var counters = document.querySelectorAll("[data-count]");
    if (!counters.length) return;
    function animate(el) {
      var target = parseInt(el.getAttribute("data-count"), 10);
      if (reduceMotion) { el.textContent = target.toLocaleString("fr-FR"); return; }
      var start = null;
      function tick(ts) {
        if (!start) start = ts;
        var p = Math.min((ts - start) / 1300, 1);
        el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))).toLocaleString("fr-FR");
        if (p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    }
    if ("IntersectionObserver" in window) {
      var cio = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { animate(e.target); cio.unobserve(e.target); }
        });
      }, { threshold: 0.4 });
      counters.forEach(function (el) { cio.observe(el); });
    } else {
      counters.forEach(animate);
    }
  }

  /* ---------------- Formations ---------------- */
  function formationCard(f) {
    var metas = "";
    if (locField(f, "duration")) metas += '<span class="meta-pill">' + I.duration + " " + locField(f, "duration") + "</span>";
    if (locField(f, "schedule")) metas += '<span class="meta-pill">' + I.calendar + " " + locField(f, "schedule") + "</span>";
    if (locField(f, "location")) metas += '<span class="meta-pill">' + I.pin + " " + locField(f, "location") + "</span>";
    return '<article class="formation-card reveal visible" data-category="' + f.category + '">' +
      '<div class="formation-cat">' + locCat(f.category) + "</div>" +
      "<h3>" + locField(f, "title") + "</h3>" +
      "<p>" + locField(f, "desc") + "</p>" +
      (metas ? '<div class="formation-meta">' + metas + "</div>" : '<div class="formation-meta"></div>') +
      '<a class="btn btn-green btn-sm" href="' + BASE + "pages/inscription.html?formation_key=" + encodeURIComponent(f.key) + '">S&rsquo;inscrire ' + I.arrow + "</a>" +
      "</article>";
  }

  function initFormations() {
    var grid = document.getElementById("formations-grid");
    if (!grid) return;
    var limit = parseInt(grid.getAttribute("data-limit") || "0", 10);
    var items = limit > 0 ? DATA.formations.slice(0, limit) : DATA.formations;
    grid.innerHTML = items.map(formationCard).join("");

    var filterBar = document.getElementById("formations-filters");
    if (filterBar && !limit) {
      var cats = [];
      DATA.formations.forEach(function (f) { if (cats.indexOf(f.category) === -1) cats.push(f.category); });
      filterBar.innerHTML =
        '<button type="button" class="filter-btn is-active" data-filter="all">Toutes les formations</button>' +
        cats.map(function (c) {
          return '<button type="button" class="filter-btn" data-filter="' + c + '">' + locCat(c) + "</button>";
        }).join("");
      filterBar.addEventListener("click", function (e) {
        var btn = e.target.closest(".filter-btn");
        if (!btn) return;
        filterBar.querySelectorAll(".filter-btn").forEach(function (b) { b.classList.remove("is-active"); });
        btn.classList.add("is-active");
        var val = btn.getAttribute("data-filter");
        grid.querySelectorAll(".formation-card").forEach(function (card) {
          var show = val === "all" || card.getAttribute("data-category") === val;
          card.style.display = show ? "" : "none";
        });
      });
    }
  }

  /* ---------------- Actualités ---------------- */
  function initNews() {
    var grid = document.getElementById("news-grid");
    if (!grid) return;
    var limit = parseInt(grid.getAttribute("data-limit") || "0", 10);
    var items = limit > 0 ? DATA.news.slice(0, limit) : DATA.news;
    grid.innerHTML = items.map(function (n, idx) {
      var link = n.link
        ? '<a class="more" href="' + BASE + n.link + '">' + (locField(n, "linkLabel") || "En savoir plus") + " " + I.arrow + "</a>"
        : '<a class="more" href="' + BASE + 'pages/contact.html">Participer / échanger</a>';
      return '<article class="news-card reveal visible">' +
        '<div class="news-thumb"><span class="tag">' + locField(n, "tag") + "</span></div>" +
        '<div class="news-body"><h3>' + locField(n, "title") + "</h3><p>" + locField(n, "excerpt") + "</p>" + link + "</div>" +
        "</article>";
    }).join("");
  }

  /* ---------------- FAQ ---------------- */
  function initFaq() {
    document.querySelectorAll(".faq-item").forEach(function (item) {
      var btn = item.querySelector(".faq-q");
      var panel = item.querySelector(".faq-a");
      if (!btn || !panel) return;
      btn.addEventListener("click", function () {
        var open = item.classList.toggle("open");
        panel.style.maxHeight = open ? panel.scrollHeight + "px" : "0px";
        btn.setAttribute("aria-expanded", open ? "true" : "false");
      });
    });
  }

  /* ---------------- Checklists interactives ---------------- */
  function initChecklists() {
    document.querySelectorAll(".checklist-block").forEach(function (block) {
      var boxes = block.querySelectorAll('.check-items input[type="checkbox"]');
      var fill = block.querySelector(".progress-fill");
      var text = block.querySelector(".check-progress-text");
      function update() {
        var checked = 0;
        boxes.forEach(function (b) { if (b.checked) checked++; });
        var pct = boxes.length ? Math.round((checked / boxes.length) * 100) : 0;
        if (fill) fill.style.width = pct + "%";
        if (text) {
          text.textContent = tUI("checklistProgress", "{checked} / {total} éléments prêts ({pct} %)")
            .replace("{checked}", checked).replace("{total}", boxes.length).replace("{pct}", pct);
        }
        if (checked === boxes.length && boxes.length > 0) {
          toast(tUI("toastChecklistDone", "Dossier complet : vous pouvez vous présenter au siège de la CCI Mitidja-Blida."));
        }
      }
      boxes.forEach(function (b) { b.addEventListener("change", update); });
      update();
    });
  }

  /* ---------------- Formulaires (contact & inscription) ---------------- */
  function fieldLabel(input) {
    var wrap = input.closest(".field");
    if (!wrap) return input.name || "Champ";
    var label = wrap.querySelector("label");
    return label ? label.textContent.replace("*", "").trim() : (input.name || "Champ");
  }

  function validateForm(form) {
    var valid = true, firstBad = null;
    form.querySelectorAll("[required]").forEach(function (input) {
      var wrap = input.closest(".field");
      var val = (input.value || "").trim();
      var bad = false;
      if (!val) bad = true;
      if (input.type === "email" && val && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) bad = true;
      if (input.type === "tel" && val && val.replace(/\D/g, "").length < 9) bad = true;
      if (input.type === "checkbox" && !input.checked) bad = true;
      if (wrap) wrap.classList.toggle("invalid", bad);
      if (bad) { valid = false; if (!firstBad) firstBad = input; }
    });
    if (firstBad) firstBad.focus();
    return valid;
  }

  function storeSubmission(key, data) {
    try {
      var arr = JSON.parse(localStorage.getItem(key) || "[]");
      arr.push(data);
      localStorage.setItem(key, JSON.stringify(arr));
    } catch (e) { /* stockage indisponible : on ignore */ }
  }

  function initForms() {
    var configs = [
      { formId: "inscription-form", successId: "inscription-success", storeKey: "cci_inscriptions", subjectPrefix: "Inscription formation" },
      { formId: "contact-form", successId: "contact-success", storeKey: "cci_messages", subjectPrefix: "Contact site web" }
    ];
    configs.forEach(function (cfg) {
      var form = document.getElementById(cfg.formId);
      if (!form) return;
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        if (!validateForm(form)) {
          toast(tUI("toastInvalid", "Merci de vérifier les champs signalés en rouge."));
          return;
        }
        var data = {};
        var lines = [];
        new FormData(form).forEach(function (value, key) {
          data[key] = value;
        });
        var ref = "CCI-" + new Date().getFullYear() + "-" + Math.floor(1000 + Math.random() * 9000);
        data.reference = ref;
        data.date = new Date().toISOString();
        storeSubmission(cfg.storeKey, data);

        form.querySelectorAll("input, select, textarea").forEach(function (input) {
          if (input.type !== "checkbox") lines.push(fieldLabel(input) + " : " + (input.value || "—"));
        });

        var success = document.getElementById(cfg.successId);
        if (success) {
          var refEl = success.querySelector(".ref-value");
          if (refEl) refEl.textContent = "Référence : " + ref;
          var mailBtn = success.querySelector(".mail-send");
          if (mailBtn) {
            var formationSelectEl = document.getElementById("f-formation");
            var formationLabel = formationSelectEl && formationSelectEl.selectedIndex >= 0
              ? formationSelectEl.options[formationSelectEl.selectedIndex].text
              : (data.formation || "");
            var subjectBase = tUI(cfg.uiKey, cfg.subjectPrefix);
            var subject = data.sujet
              ? subjectBase + " — " + data.sujet + " (" + ref + ")"
              : subjectBase + " — " + formationLabel + " (" + ref + ")";
            mailBtn.href = "mailto:ccimitidja.20@gmail.com?subject=" +
              encodeURIComponent(subject) + "&body=" + encodeURIComponent(lines.join("\n") + "\n\nRéférence : " + ref);
          }
          form.style.display = "none";
          success.classList.add("show");
          success.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
        }
        toast("Demande enregistrée avec la référence " + ref + ".");
      });
      form.querySelectorAll("input, select, textarea").forEach(function (input) {
        input.addEventListener("input", function () {
          var wrap = input.closest(".field");
          if (wrap) wrap.classList.remove("invalid");
        });
      });
    });

    /* Pré-remplissage depuis l'URL (?sujet=formation, ?formation_key=form.f1) */
    var params = new URLSearchParams(window.location.search);
    var sujet = params.get("sujet");
    if (sujet) {
      var sujetSelect = document.getElementById("c-sujet");
      if (sujetSelect) {
        Array.prototype.forEach.call(sujetSelect.options, function (o) {
          if (o.value === sujet) sujetSelect.value = sujet;
        });
      }
    }
    var fKey = params.get("formation_key");
    var formationSelect = document.getElementById("f-formation");
    if (formationSelect && DATA.formations.length) {
      formationSelect.innerHTML = DATA.formations.map(function (f) {
        return '<option value="' + f.key + '">' + locField(f, "title") + "</option>";
      }).join("");
      if (fKey) {
        DATA.formations.forEach(function (f) {
          if (f.key === fKey) formationSelect.value = f.key;
        });
      }
      var detail = document.getElementById("formation-detail");
      function renderDetail() {
        if (!detail) return;
        var f = DATA.formations.filter(function (x) { return x.key === formationSelect.value; })[0];
        if (!f) { detail.innerHTML = ""; return; }
        var extra = "";
        var audience = locField(f, "audience");
        if (audience) {
          extra += "<h4>Public ciblé</h4><ul>" + audience.map(function (a) { return "<li>" + a + "</li>"; }).join("") + "</ul>";
        }
        detail.innerHTML =
          '<div class="formation-cat">' + locCat(f.category) + "</div>" +
          "<h3>" + locField(f, "title") + (f.titleAr && LANG !== "ar" ? ' <span style="color:var(--green-700);font-size:.72em;font-weight:600">' + f.titleAr + "</span>" : "") + "</h3>" +
          "<p>" + locField(f, "desc") + "</p>" +
          '<div class="formation-meta">' +
            (locField(f, "duration") ? '<span class="meta-pill">' + I.duration + " " + locField(f, "duration") + "</span>" : "") +
            (locField(f, "schedule") ? '<span class="meta-pill">' + I.calendar + " " + locField(f, "schedule") + "</span>" : "") +
            (locField(f, "location") ? '<span class="meta-pill">' + I.pin + " " + locField(f, "location") + "</span>" : "") +
          "</div>" + extra;
      }
      formationSelect.addEventListener("change", renderDetail);
      renderDetail();
    }
  }

  /* ---------------- Traduction de la page (AR / EN) ---------------- */
  function applyTranslations() {
    var root = document.documentElement;
    root.setAttribute("lang", LANG);
    root.setAttribute("dir", LANG === "ar" ? "rtl" : "ltr");
    if (LANG === "fr") return;
    var dict = I18N[LANG] || {};
    function normKey(s) {
      return s.replace(/\s+/g, " ").trim().replace(/[’‘]/g, "'");
    }
    function lookup(key) {
      if (Object.prototype.hasOwnProperty.call(dict, key)) return dict[key];
      var nk = normKey(key);
      return Object.prototype.hasOwnProperty.call(dict, nk) ? dict[nk] : undefined;
    }

    var titles = I18N.titles && I18N.titles[LANG];
    if (titles && titles[pageKey()]) document.title = titles[pageKey()];

    document.querySelectorAll('meta[name="description"], meta[property="og:title"], meta[property="og:description"]').forEach(function (m) {
      if (!m.getAttribute("data-fr")) m.setAttribute("data-fr", m.getAttribute("content") || "");
      var fr = m.getAttribute("data-fr").replace(/\s+/g, " ").trim();
      var translatedFr = lookup(fr);
      if (translatedFr) m.setAttribute("content", translatedFr);
    });

    function shouldSkip(node) {
      var el = node.parentElement;
      if (!el) return true;
      return !!el.closest("script, style, textarea, .lang-switch, [data-no-i18n]");
    }
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    var nodes = [], cur;
    while ((cur = walker.nextNode())) { if (!shouldSkip(cur)) nodes.push(cur); }
    nodes.forEach(function (node) {
      var raw = node.nodeValue || "";
      var key = raw.replace(/\s+/g, " ").trim();
      var translatedText = key ? lookup(key) : undefined;
      if (translatedText !== undefined) {
        var m = raw.match(/^(\s*)([\s\S]*?)(\s*)$/);
        node.nodeValue = m[1] + translatedText + m[3];
      }
    });

    document.querySelectorAll("[placeholder],[alt],[title],[aria-label]").forEach(function (el) {
      if (el.closest && el.closest(".lang-switch, [data-no-i18n]")) return;
      ["placeholder", "alt", "title", "aria-label"].forEach(function (attr) {
        var v = el.getAttribute(attr);
        if (!v) return;
        var key = v.replace(/\s+/g, " ").trim();
        var translatedAttr = lookup(key);
        if (translatedAttr !== undefined) el.setAttribute(attr, translatedAttr);
      });
    });
  }

  /* Sélecteur de langue (FR / العربية / EN) */
  document.addEventListener("click", function (e) {
    var btn = e.target.closest ? e.target.closest("[data-set-lang]") : null;
    if (!btn) return;
    var lang = btn.getAttribute("data-set-lang");
    try { localStorage.setItem("cci_lang", lang); } catch (err) { /* ignore */ }
    var url = new URL(window.location.href);
    url.searchParams.set("lang", lang);
    window.location.href = url.toString();
  });

  /* ---------------- Démarrage ---------------- */
  injectChrome();
  initHero();
  initFormations();
  initNews();
  initReveal();
  initFaq();
  initChecklists();
  initForms();
  initToTop();
  applyTranslations();
})();
