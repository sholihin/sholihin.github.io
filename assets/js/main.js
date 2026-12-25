/* Ritme portfolio — main.js
   Tanpa library eksternal. Semua teks/link kontak diambil dari config.js */
(function () {
  "use strict";

  var SITE = window.SITE || {};
  var name = SITE.name || "there";
  var email = (SITE.email || "").trim();
  var whatsapp = (SITE.whatsapp || "").replace(/[^0-9]/g, "");

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  /* ---------- 1. Isi nama & link dari config ---------- */
  $$("[data-site-text]").forEach(function (el) {
    var key = el.getAttribute("data-site-text");
    if (key === "year") { el.textContent = new Date().getFullYear(); return; }
    if (SITE[key]) el.textContent = SITE[key];
  });

  function mailtoUrl() {
    var subject = "Bug fix request";
    var body = [
      "Hi " + name + ",",
      "",
      "What I need fixed:",
      "What happens now:",
      "What should happen instead:",
      "Error message or screenshot (link/file):",
      "What the app is built with (Laravel / PHP / Node.js / not sure):",
      "Repo or staging URL (if I can look at it):",
      "",
      "Thanks!",
    ].join("\n");
    return "mailto:" + email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
  }

  function waUrl() {
    var text = "Hi " + name + ", I'd like to ask about fixing a bug in my app. What happens: ";
    return "https://wa.me/" + whatsapp + "?text=" + encodeURIComponent(text);
  }

  $$("[data-site-link]").forEach(function (el) {
    var key = el.getAttribute("data-site-link");
    var url = "";
    if (key === "email") url = mailtoUrl();
    else if (key === "whatsapp") url = whatsapp ? waUrl() : "";
    else if (key === "linkedin") url = SITE.linkedin || "";
    else if (key === "github") url = SITE.github || "";
    if (url) { el.setAttribute("href", url); el.removeAttribute("hidden"); }
    else { el.setAttribute("hidden", ""); }
  });

  // Elemen opsional (mis. kartu WhatsApp) hanya muncul kalau datanya diisi.
  $$("[data-requires]").forEach(function (el) {
    var key = el.getAttribute("data-requires");
    if (SITE[key]) el.removeAttribute("hidden");
    else el.setAttribute("hidden", "");
  });

  // Tampilkan alamat email sebagai teks biasa yang tidak bisa di-spam bot?
  // Cukup tampilkan apa adanya di kartu kontak — ini memang kontak publik.
  $$("[data-email-text]").forEach(function (el) { el.textContent = email; });

  /* ---------- 2. Tombol salin email ---------- */
  $$("[data-copy-email]").forEach(function (btn) {
    var label = btn.getAttribute("data-label") || btn.textContent;
    btn.setAttribute("data-label", label);
    btn.addEventListener("click", function () {
      var done = function () {
        btn.textContent = "Copied: " + email;
        btn.classList.add("is-copied");
        clearTimeout(btn._t);
        btn._t = setTimeout(function () {
          btn.textContent = label;
          btn.classList.remove("is-copied");
        }, 2600);
      };
      var fallback = function () {
        var ta = document.createElement("textarea");
        ta.value = email;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand("copy"); } catch (e) {}
        document.body.removeChild(ta);
        done();
      };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(email).then(done, fallback);
      } else {
        fallback();
      }
    });
  });

  /* ---------- 3. Slider contoh tiket bug di hero ---------- */
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var slider = $("[data-ticket-slider]");

  if (slider) {
    var slides = $$(".ticket-slide", slider);
    var dots = $$("[data-ticket-dot]", slider);
    var counter = $("[data-ticket-count]", slider);
    var timer = null;
    var current = 0;
    var DELAY = 6500;

    var show = function (i) {
      current = (i + slides.length) % slides.length;
      slides.forEach(function (s, idx) {
        s.classList.toggle("is-active", idx === current);
        s.setAttribute("aria-hidden", idx === current ? "false" : "true");
      });
      dots.forEach(function (d, idx) {
        d.classList.toggle("is-active", idx === current);
        d.setAttribute("aria-selected", idx === current ? "true" : "false");
      });
      if (counter) counter.textContent = "0" + (current + 1) + " / 0" + slides.length;
    };

    var stop = function () { if (timer) { clearInterval(timer); timer = null; } };
    var start = function () {
      stop();
      if (reduceMotion || slides.length < 2) return;
      timer = setInterval(function () {
        if (!document.hidden) show(current + 1);
      }, DELAY);
    };

    dots.forEach(function (d) {
      d.addEventListener("click", function () { show(Number(d.getAttribute("data-ticket-dot"))); start(); });
    });

    slider.addEventListener("mouseenter", stop);
    slider.addEventListener("mouseleave", start);
    slider.addEventListener("focusin", stop);
    slider.addEventListener("focusout", start);
    slider.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { show(current + 1); start(); }
      if (e.key === "ArrowLeft") { show(current - 1); start(); }
    });
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) stop(); else start();
    });

    show(0);
    start();
  }

  /* ---------- 4. Reveal halus saat scroll ---------- */
  var revealEls = $$("[data-reveal]");
  if (revealEls.length && "IntersectionObserver" in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    revealEls.forEach(function (el) { el.classList.add("will-reveal"); io.observe(el); });
  }

  /* ---------- 5. Header ber-shadow setelah scroll ---------- */
  var header = $(".site-header");
  if (header) {
    var onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }
})();
