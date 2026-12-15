/* Bitmap Engineering — site behaviors (no dependencies) */
(function () {
  "use strict";
  document.documentElement.classList.add("js");

  /* ---- Sticky nav state + scroll progress ---- */
  var nav = document.querySelector(".site-nav");
  var progress = document.querySelector(".scroll-progress");
  function onScroll() {
    if (nav) nav.classList.toggle("is-scrolled", window.scrollY > 8);
    if (progress) {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + "%";
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---- Mobile nav toggle ---- */
  var toggle = document.querySelector(".nav-toggle");
  if (toggle) {
    toggle.addEventListener("click", function () {
      var open = document.body.classList.toggle("nav-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    document.querySelectorAll(".nav-links a").forEach(function (a) {
      a.addEventListener("click", function () {
        document.body.classList.remove("nav-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---- Mega menu: aria state + Escape to close ---- */
  var megaItem = document.querySelector(".has-mega");
  if (megaItem) {
    var megaTrigger = megaItem.querySelector(".mega-trigger");
    function setMega(open) { megaTrigger.setAttribute("aria-expanded", open ? "true" : "false"); }
    megaItem.addEventListener("pointerenter", function () { setMega(true); });
    megaItem.addEventListener("pointerleave", function () { setMega(false); });
    megaItem.addEventListener("focusin", function () { setMega(true); });
    megaItem.addEventListener("focusout", function (e) {
      if (!megaItem.contains(e.relatedTarget)) setMega(false);
    });
    megaItem.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { setMega(false); megaTrigger.blur(); }
    });
    /* close the panel after a category link is clicked: on products.html the
       links are same-page hash jumps, so :hover would otherwise keep the mega
       open under the cursor. Locked closed until the pointer re-enters. */
    megaItem.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        document.body.classList.add("mega-dismissed");
        setMega(false);
        if (megaTrigger.blur) megaTrigger.blur();
      }
    });
    megaItem.addEventListener("pointerenter", function () {
      document.body.classList.remove("mega-dismissed");
    });
  }

  /* ---- Active nav link by pathname ---- */
  var path = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  document.querySelectorAll(".nav-links a").forEach(function (a) {
    var href = (a.getAttribute("href") || "").toLowerCase();
    if (href === path) {
      a.classList.add("is-active");
      a.setAttribute("aria-current", "page");
    }
  });

  /* ---- Scroll reveal (IntersectionObserver + scroll fallback) ---- */
  var revealEls = document.querySelectorAll("[data-reveal]");
  function showEl(el) {
    el.classList.add("is-visible");
  }
  if ("IntersectionObserver" in window && revealEls.length) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            showEl(e.target);
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    revealEls.forEach(function (el) {
      var d = el.getAttribute("data-reveal-delay");
      if (d) el.style.setProperty("--reveal-delay", d + "ms");
      io.observe(el);
    });
    // Fallback: also reveal on scroll in case IO callbacks are throttled
    window.addEventListener("scroll", function () {
      var vh = window.innerHeight;
      revealEls.forEach(function (el) {
        if (el.classList.contains("is-visible")) return;
        var r = el.getBoundingClientRect();
        if (r.top < vh * 0.92 && r.bottom > 0) {
          showEl(el);
          io.unobserve(el);
        }
      });
    }, { passive: true });
  } else {
    revealEls.forEach(showEl);
  }

  /* ---- Footer year ---- */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  /* ---- Contact / RFQ form: composes a pre-filled email or WhatsApp message ---- */
  var form = document.querySelector("[data-contact-form]");
  if (form) {
    var WA = window.BITMAP_WHATSAPP || {};
    var waNum = WA.kl || "60183889050";
    var qProd = new URLSearchParams(location.search).get("product");
    var msgEl = document.getElementById("f-msg");
    var typeEl = document.getElementById("f-type");
    if (qProd && msgEl && !msgEl.value) {
      msgEl.value = "I would like a quote for:\n" + qProd +
        "\n\nQuantity:\nRequired by:\nDelivery location:";
      if (typeEl) typeEl.value = "components";
    }
    var fieldVal = function (id) {
      var el = document.getElementById(id);
      return el ? el.value.trim() : "";
    };
    var buildBody = function () {
      return [
        "Name: " + fieldVal("f-name"),
        "Company: " + fieldVal("f-company"),
        "Email: " + fieldVal("f-email"),
        "Phone: " + fieldVal("f-phone"),
        "Enquiry type: " + (typeEl ? typeEl.value : ""),
        "",
        fieldVal("f-msg")
      ].join("\n");
    };
    var validate = function () {
      var ok = true;
      form.querySelectorAll("[required]").forEach(function (el) {
        var bad = !el.value.trim() ||
          (el.type === "email" && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(el.value.trim()));
        el.classList.toggle("is-invalid", bad);
        if (bad) ok = false;
      });
      return ok;
    };
    var showStatus = function (text) {
      var status = form.querySelector(".form__status");
      if (status) { status.classList.add("is-visible"); status.textContent = text; }
    };
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      if (!validate()) { showStatus("Please complete the highlighted fields."); return; }
      var subject = qProd ? "Quote request: " + qProd
        : "Website enquiry: " + (typeEl ? typeEl.value : "General");
      showStatus("Opening your email app with the enquiry pre-filled — just press send. " +
        "No email app on this device? Use the WhatsApp button instead.");
      location.href = "mailto:sales@bitmap.com.my?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(buildBody());
    });
    var waBtn = form.querySelector("[data-wa-send]");
    if (waBtn) waBtn.addEventListener("click", function () {
      if (!validate()) { showStatus("Please complete the highlighted fields."); return; }
      location.href = "https://wa.me/" + waNum + "?text=" + encodeURIComponent(buildBody());
    });
  }

  /* ---- Hero slideshow parallax removed — hero now uses the image slideshow
     rendered by assets/js/hero-slideshow.js ---- */
})();

/* ------------------------------------------------------------------
   WhatsApp team bubbles (KL / Penang / Singapore): shipped defaults from
   assets/data/whatsapp.js, overridden by admin edits in localStorage.
   ------------------------------------------------------------------ */
(function () {
  var nums = Object.assign({}, window.BITMAP_WHATSAPP || {});
  try { Object.assign(nums, JSON.parse(localStorage.getItem("bitmap-whatsapp") || "{}")); } catch (e) { /* ignore */ }
  document.querySelectorAll(".nav-wa[data-wa]").forEach(function (a) {
    var n = String(nums[a.getAttribute("data-wa")] || "").replace(/[^\d]/g, "");
    if (n) a.href = "https://wa.me/" + n;
  });

  /* Floating bubbles: one WhatsApp bubble per team line (KL / PG / SG),
     same numbers as the nav pills, + small link to the contact page */
  var teams = [
    { key: "kl", tag: "KL", name: "KL (Kuala Lumpur)" },
    { key: "pg", tag: "PG", name: "PG (Penang)" },
    { key: "sg", tag: "SG", name: "SG (Singapore)" }
  ];
  var waSvg = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>';
  var html = "";
  var any = false;
  teams.forEach(function (t) {
    var n = String(nums[t.key] || "").replace(/[^\d]/g, "");
    if (!n) return;
    any = true;
    html += '<a class="wa-float__wa" href="https://wa.me/' + n + '" target="_blank" rel="noopener" ' +
      'aria-label="Chat with the ' + t.name + ' team on WhatsApp">' + waSvg +
      '<span class="wa-float__tag">' + t.tag + '</span></a>';
  });
  if (!any) return;
  var wrap = document.createElement("div");
  wrap.className = "wa-float";
  wrap.innerHTML = html;
  document.body.appendChild(wrap);
})();
