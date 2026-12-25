/* ============================================================
   Sholihin — "bengkel kode" template behaviour (English + Indonesia).
   One shared file for both pages; the language comes from <html lang>.
   Data comes from assets/js/config.js (window.SITE).
   No dependencies, no trackers, no external requests.
   ============================================================ */
(function () {
  "use strict";

  var SITE = window.SITE || {};
  var root = document.documentElement;
  var isID = (root.lang || "").toLowerCase().indexOf("id") === 0;
  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var name = SITE.name || "Sholihin";

  /* ---------- 0. Teks per bahasa ---------- */
  var TEXT = isID ? {
    subject: "Lapor bug",
    body: [
      "Halo " + name + ",",
      "",
      "Yang perlu diperbaiki:",
      "Apa yang terjadi sekarang:",
      "Apa yang seharusnya terjadi:",
      "Pesan error atau screenshot (link/file):",
      "Aplikasinya dibangun pakai apa (Laravel / PHP / Node.js / belum yakin):",
      "Link repo atau staging (kalau boleh saya lihat):",
      "",
      "Terima kasih!"
    ].join("\n"),
    whatsapp: "Halo " + name + ", saya mau lapor bug. Singkatnya: ",
    copied: "Tersalin: ",
    manual: "Salin manual: ",
    themeToLight: "Ganti ke mode siang",
    themeToDark: "Ganti ke mode malam",
    themeTitleDark: "Mode malam · klik untuk mode siang",
    themeTitleLight: "Mode siang · klik untuk mode malam"
  } : {
    subject: "Bug fix request",
    body: [
      "Hi " + name + ",",
      "",
      "What needs fixing:",
      "What happens now:",
      "What should happen instead:",
      "Error message or screenshot (link/file):",
      "What the app is built with (Laravel / PHP / Node.js / not sure):",
      "Repo or staging link (if I can take a look):",
      "",
      "Thanks!"
    ].join("\n"),
    whatsapp: "Hi " + name + ", I'd like to report a bug. In short: ",
    copied: "Copied: ",
    manual: "Copy manually: ",
    themeToLight: "Switch to light mode",
    themeToDark: "Switch to dark mode",
    themeTitleDark: "Dark mode · click for light mode",
    themeTitleLight: "Light mode · click for dark mode"
  };

  /* ---------- 1. Mode malam / siang ---------- */
  var THEME_KEY = "sholihin-theme";

  function applyTheme(theme, persist) {
    var light = theme === "light";
    root.setAttribute("data-theme", light ? "light" : "dark");
    if (persist) {
      try { localStorage.setItem(THEME_KEY, light ? "light" : "dark"); } catch (e) { /* private mode */ }
    }
    var meta = $('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", light ? "#f4f7fb" : "#0a101c");
    $$("[data-theme-toggle]").forEach(function (btn) {
      btn.setAttribute("aria-label", light ? TEXT.themeToDark : TEXT.themeToLight);
      btn.setAttribute("title", light ? TEXT.themeTitleLight : TEXT.themeTitleDark);
    });
  }

  applyTheme(root.getAttribute("data-theme") === "light" ? "light" : "dark", false);

  $$("[data-theme-toggle]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
      applyTheme(next, true);
    });
  });

  /* Tab lain di browser yang sama ikut berubah */
  window.addEventListener("storage", function (ev) {
    if (ev.key !== THEME_KEY) return;
    applyTheme(ev.newValue === "light" ? "light" : "dark", false);
  });

  /* ---------- 2. Isi teks dari config ---------- */
  $$("[data-site-text]").forEach(function (el) {
    var key = el.getAttribute("data-site-text");
    var val = key === "year" ? String(new Date().getFullYear()) : SITE[key];
    if (val !== undefined && val !== null && String(val) !== "") el.textContent = String(val);
  });

  /* ---------- 3. Email: mailto dengan subjek + kerangka pesan ---------- */
  var email = String(SITE.email || "").trim();
  var mailto = email
    ? "mailto:" + email + "?subject=" + encodeURIComponent(TEXT.subject) + "&body=" + encodeURIComponent(TEXT.body)
    : (isID ? "#kontak" : "#contact");

  if (email) {
    $$("[data-site-link='email']").forEach(function (a) { a.setAttribute("href", mailto); });
    $$("[data-email-text]").forEach(function (el) { el.textContent = email; });
  }

  /* ---------- 4. Link opsional (WhatsApp / LinkedIn / GitHub) ---------- */
  var waDigits = String(SITE.whatsapp || "").replace(/\D/g, "");
  if (waDigits) {
    var waHref = "https://wa.me/" + waDigits + "?text=" + encodeURIComponent(TEXT.whatsapp);
    $$("[data-site-link='whatsapp']").forEach(function (a) { a.setAttribute("href", waHref); });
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

  /* ---------- 5. Tombol salin email ---------- */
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
    function show(msg, ok) {
      btn.textContent = msg;
      btn.classList.toggle("is-copied", ok);
      window.clearTimeout(timer);
      timer = window.setTimeout(function () {
        btn.textContent = original;
        btn.classList.remove("is-copied");
      }, 2400);
    }
    btn.addEventListener("click", function () {
      var done = function () { show(TEXT.copied + email, true); };
      var fail = function () {
        if (legacyCopy(email)) show(TEXT.copied + email, true);
        else show(TEXT.manual + email, false);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(done, fail);
      } else {
        fail();
      }
    });
  });

  /* ---------- 6. Reveal saat di-scroll ---------- */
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

  /* ---------- 7. Topbar dapat bayangan setelah scroll ---------- */
  var header = $("[data-header]");
  if (header) {
    var onScroll = function () { header.classList.toggle("is-scrolled", window.scrollY > 12); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }
})();
