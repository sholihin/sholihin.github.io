/* ============================================================
   Halaman Bahasa Indonesia — interaksi ringan tanpa library.
   Data kontak diambil dari ../assets/js/config.js (window.SITE).
   ============================================================ */
(function () {
  "use strict";

  var SITE = window.SITE || {};
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- 1. Isi teks dari config ---------- */
  function siteText(key) {
    var val = SITE[key];
    if (key === "year") val = new Date().getFullYear();
    return val === undefined || val === null ? "" : String(val);
  }
  $$("[data-site-text]").forEach(function (el) {
    var val = siteText(el.getAttribute("data-site-text"));
    if (val) el.textContent = val;
  });

  /* ---------- 2. Email: mailto dengan subjek + kerangka pesan ---------- */
  var email = String(SITE.email || "").trim();
  var emailBody = [
    "Halo " + (SITE.name || "Sholihin") + ",",
    "",
    "Yang perlu diperbaiki:",
    "Apa yang terjadi sekarang:",
    "Apa yang seharusnya terjadi:",
    "Pesan error atau screenshot (link/file):",
    "Aplikasinya dibangun pakai apa (Laravel / PHP / Node.js / belum yakin):",
    "Link repo atau staging (kalau boleh saya lihat):",
    "",
    "Terima kasih!"
  ].join("\n");
  var mailto = email
    ? "mailto:" + email + "?subject=" + encodeURIComponent("Lapor bug") + "&body=" + encodeURIComponent(emailBody)
    : "#kontak";

  if (email) {
    $$("[data-site-link='email']").forEach(function (a) { a.setAttribute("href", mailto); });
    $$("[data-email-text]").forEach(function (el) { el.textContent = email; });
  }

  /* ---------- 3. Link opsional (WhatsApp / LinkedIn / GitHub) ---------- */
  var waDigits = String(SITE.whatsapp || "").replace(/\D/g, "");
  if (waDigits) {
    var waText = "Halo " + (SITE.name || "Sholihin") + ", saya mau lapor bug. Singkatnya: ";
    $$("[data-site-link='whatsapp']").forEach(function (a) {
      a.setAttribute("href", "https://wa.me/" + waDigits + "?text=" + encodeURIComponent(waText));
    });
  }

  $$("[data-site-link]").forEach(function (el) {
    var key = el.getAttribute("data-site-link");
    if (key === "email") { el.hidden = false; return; }
    var val = key === "whatsapp" ? waDigits : String(SITE[key] || "").trim();
    if (val) {
      if (key === "linkedin" || key === "github") el.setAttribute("href", val);
      el.hidden = false;
    } else {
      el.hidden = true;
    }
  });

  $$("[data-requires]").forEach(function (el) {
    var key = el.getAttribute("data-requires");
    var val = key === "whatsapp" ? waDigits : String(SITE[key] || "").trim();
    el.hidden = !val;
  });

  /* ---------- 4. Tombol salin email ---------- */
  function legacyCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.top = "-1000px";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }

  $$("[data-copy-email]").forEach(function (btn) {
    if (!email) { btn.hidden = true; return; }
    var original = btn.textContent;
    var timer = null;
    var show = function (msg) {
      btn.textContent = msg;
      btn.classList.add("is-copied");
      window.clearTimeout(timer);
      timer = window.setTimeout(function () {
        btn.textContent = original;
        btn.classList.remove("is-copied");
      }, 2400);
    };
    btn.addEventListener("click", function () {
      var done = function () { show("Tersalin: " + email); };
      var fail = function () { show(legacyCopy(email) ? "Tersalin: " + email : "Salin manual: " + email); };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(done, fail);
      } else {
        fail();
      }
    });
  });

  /* ---------- 5. Reveal saat di-scroll ---------- */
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

  /* ---------- 6. Topbar dapat bayangan setelah scroll ---------- */
  var header = $("[data-header]");
  if (header) {
    var onScroll = function () { header.classList.toggle("is-scrolled", window.scrollY > 12); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }
})();
