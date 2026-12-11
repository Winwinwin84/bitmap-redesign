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

  /* ---- Contact form stub ---- */
  var form = document.querySelector("[data-contact-form]");
  if (form) {
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var status = form.querySelector(".form__status");
      if (status) {
        status.classList.add("is-visible");
        status.textContent =
          "Thanks — this demo form is not wired to email yet. In production this submits to " +
          "sales@bitmap.com.my. Please email us directly for now.";
      }
      form.reset();
    });
  }

  /* ---- Subtle hero parallax (pointer, desktop only) ---- */
  var vp = document.querySelector(".viewport");
  if (vp && window.matchMedia("(pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var hero = vp.closest(".hero") || document;
    hero.addEventListener("pointermove", function (e) {
      var r = vp.getBoundingClientRect();
      var dx = (e.clientX - (r.left + r.width / 2)) / r.width;
      var dy = (e.clientY - (r.top + r.height / 2)) / r.height;
      vp.style.transform = "perspective(900px) rotateY(" + (dx * 3.5) + "deg) rotateX(" + (-dy * 3.5) + "deg)";
    });
    hero.addEventListener("pointerleave", function () {
      vp.style.transform = "";
    });
  }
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
})();
