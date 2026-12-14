/* Bitmap Engineering — product detail page (product.html?id=...) */
(function () {
  "use strict";
  var db = window.CatalogStore.get();
  var id = new URLSearchParams(location.search).get("id");
  var root = document.getElementById("pdp");
  var relatedEl = document.getElementById("related");

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  /* Point canonical (and og:url) at the exact product URL so each of the
     4,040 detail pages is self-canonical instead of all pointing at the
     generic product.html. */
  function setCanonical(url) {
    var link = document.querySelector('link[rel="canonical"]');
    if (!link) {
      link = document.createElement("link");
      link.rel = "canonical";
      document.head.appendChild(link);
    }
    link.href = url;
    var og = document.querySelector('meta[property="og:url"]');
    if (og) og.setAttribute("content", url);
  }

  var p = db.products.find(function (x) { return x.id === id; });

  /* sub-category dimension attributes (shown on cards and appended to
     harvested spec sheets when the vendor table omits them) */
  var DIM_ATTRS = ["Outer Diameter", "Inner Diameter", "Height"];

  /* Friendlier spec labels (matches the shop table): CPU reads better as
     Processor; "Memory" becomes RAM only on vision controllers — elsewhere
     it can be GPU VRAM and stays "Memory". */
  function specLabel(k) {
    if (k === "CPU") return "Processor";
    if (k === "Memory" && p.tab === "vision-controller") return "RAM";
    return k;
  }

  if (!p) {
    root.innerHTML = '<div class="pdp-missing">' +
      "<h1>Product not found</h1>" +
      "<p class=\"lead\">This product isn't in the catalogue — it may have been renamed or removed. Browse the full range instead.</p>" +
      '<p style="margin-top:var(--s-6)"><a class="btn btn--primary" href="products.html">Browse all products</a></p></div>';
    document.title = "Product not found | Bitmap Engineering";
    setCanonical("https://bitmap.com.my/products.html");
    return;
  }

  var tab = db.tabs.find(function (t) { return t.id === p.tab; }) || { label: "Products", id: "" };
  document.title = p.name + " — " + p.brand + " | Bitmap Engineering";
  setCanonical("https://bitmap.com.my/product.html?id=" + encodeURIComponent(p.id));
  var desc = document.querySelector('meta[name="description"]');
  if (desc) {
    var d = (p.description || (p.name + " by " + p.brand));
    if (d.length > 155) d = d.slice(0, 152).replace(/\s+\S*$/, "") + "…";
    desc.setAttribute("content", d + " " + tab.label + " by Bitmap Engineering, Malaysia.");
  }

  var price = p.price
    ? '<p class="pdp__price">' + esc(p.price) + "</p>"
    : '<p class="pdp__price pdp__price--quote">Price on application</p>';

  /* ---- Detail panels (specs / features / downloads) ----
     Heavy data lives in assets/data/details/<id>.js and is injected on demand;
     until (or unless) it arrives we fall back to fields on the product itself. */
  function list(items, cls, label) {
    if (!items || !items.length) return "";
    return '<div class="pdp-pl ' + cls + '"><h3>' + label + "</h3><ul>" +
      items.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") +
      "</ul></div>";
  }

  var detailHost = document.createElement("div");
  detailHost.id = "pdp-detail";

  /* Software products get a long-form layout instead of the hardware
     spec/features/downloads tabs — sections mirror the vendor product page. */
  function renderSoftware(d) {
    var sec = "";
    sec += '<section class="sw-sec"><h2>Overview</h2><p class="sw-lead">' + esc(d.intro) + "</p></section>";
    /* generic long-form sections: {title, blocks:[{p}|{ul}|{img}] } */
    if (d.sections && d.sections.length) {
      d.sections.forEach(function (s) {
        sec += '<section class="sw-sec">' + (s.title ? "<h2>" + esc(s.title) + "</h2>" : "") +
          s.blocks.map(function (b) {
            if (b.p) return "<p>" + esc(b.p) + "</p>";
            if (b.ul) return '<ul class="sw-list">' + b.ul.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul>";
            if (b.img) return '<p class="sw-figure"><img src="' + esc(b.img) + '" alt="' + esc(b.alt || s.title) + '"></p>';
            return "";
          }).join("") + "</section>";
      });
    }
    if (d.modes && d.modes.length) {
      sec += '<section class="sw-sec"><h2>Multiple development modes</h2><div class="sw-cards">' +
        d.modes.map(function (m) {
          return '<div class="sw-card"><h3>' + esc(m.title) + "</h3><p>" + esc(m.text) + "</p></div>";
        }).join("") + "</div></section>";
    }
    if (d.operators) {
      sec += '<section class="sw-sec"><h2>' + esc(d.operators.title) + "</h2><p>" + esc(d.operators.text) + "</p>" +
        d.operators.items.map(function (it, i) {
          return '<div class="sw-duo' + (i % 2 ? " sw-duo--flip" : "") + '">' +
            '<div class="sw-duo__txt"><h3>' + esc(it.name) + "</h3><p>" + esc(it.text) + "</p></div>" +
            (it.image ? '<div class="sw-duo__img"><img src="' + esc(it.image) + '" alt="' + esc(p.name + " " + it.name + " example") + '" loading="lazy"></div>' : "") +
            "</div>";
        }).join("") + "</section>";
    }
    if (d.dl) {
      sec += '<section class="sw-sec"><h2>' + esc(d.dl.title) + "</h2><p>" + esc(d.dl.text) + '</p><div class="sw-grid">' +
        d.dl.items.map(function (it) {
          return '<figure class="sw-tile"><img src="' + esc(it.image) + '" alt="' + esc(p.name + " deep learning example") + '" loading="lazy"><figcaption>' + esc(it.text) + "</figcaption></figure>";
        }).join("") + "</div></section>";
    }
    if (d.perf) {
      sec += '<section class="sw-sec"><h2>' + esc(d.perf.title) + "</h2><p>" + esc(d.perf.text) + "</p><ul class=\"sw-list\">" +
        d.perf.points.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul>" +
        (d.perf.image ? '<p class="sw-figure"><img src="' + esc(d.perf.image) + '" alt="' + esc(p.name + " efficiency optimization chart") + '" loading="lazy"></p>' : "") +
        "</section>";
    }
    if (d.ui) {
      sec += '<section class="sw-sec"><h2>' + esc(d.ui.title) + "</h2><p>" + esc(d.ui.text) + "</p></section>";
    }
    if (d.devices) {
      sec += '<section class="sw-sec"><h2>' + esc(d.devices.title) + "</h2><p>" + esc(d.devices.text) + '</p><ul class="sw-list">' +
        d.devices.points.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul>" +
        (d.devices.image ? '<p class="sw-figure"><img src="' + esc(d.devices.image) + '" alt="' + esc(p.name + " device management interface") + '" loading="lazy"></p>' : "") +
        "</section>";
    }
    if (d.industry && d.industry.image) {
      sec += '<section class="sw-sec"><h2>' + esc(d.industry.title) + '</h2><p class="sw-figure"><img src="' + esc(d.industry.image) + '" alt="' + esc(p.name + " industry applications") + '" loading="lazy"></p></section>';
    }
    if (d.support) {
      sec += '<section class="sw-sec"><h2>' + esc(d.support.title) + "</h2><p>" + esc(d.support.text) + "</p></section>";
    }
    var docsList = (d.docs || []).filter(function (doc) { return doc && doc.url; });
    sec += '<section class="sw-sec"><h2>Downloads &amp; documentation</h2><ul class="pdp-docs">' +
      docsList.map(function (doc) {
        return '<li><a href="' + esc(doc.url) + '" target="_blank" rel="noopener">' + esc(doc.label) + ' <span class="arrow">↗</span></a></li>';
      }).join("") + "</ul></section>";
    detailHost.innerHTML = '<div class="sw">' + sec + "</div>";
  }

  function renderDetail(d) {
    d = d || {};
    if (d.kind === "software") { renderSoftware(d); return; }
    /* Full harvested spec sheet (grouped) when available, curated attributes otherwise */
    var specTableHTML;
    if (d.specs && d.specs.length) {
      var groups = [];
      if (p.tab === "frame-grabber") {
        /* Vendor sheets use "Interface" for the camera CONNECTOR (RJ45, DIN…);
           customers read "Interface" as the camera interface standard
           (CoaXPress, GigE, …), so relabel the connector row and lead with a
           clean camera-support block from the curated attributes. */
        d.specs.forEach(function (s) {
          // only connector-style values ("RJ45 × 4"); Daheng sheets already
          // use "Interface" for the standard itself ("CoaXPress") — leave those
          if (s.name === "Interface" && !/CoaXPress|GigE|Camera Link|USB3|XoF/i.test(s.value)) s.name = "Camera connector";
        });
        if (p.attributes && p.attributes.Interface) {
          groups.push(["Camera support", [
            { name: "Interface", value: p.attributes.Interface },
            { name: "Camera", value: p.attributes.Camera ? p.attributes.Camera + " camera(s) at most" : "" }
          ]]);
        }
      }
      d.specs.forEach(function (s) {
        var g = s.group || "General";
        if (!groups.length || groups[groups.length - 1][0] !== g) groups.push([g, []]);
        groups[groups.length - 1][1].push(s);
      });
      specTableHTML = groups.map(function (g) {
        return '<h3 class="spec-group-title">' + esc(g[0]) + "</h3>" +
          '<table class="spec-table"><caption class="visually-hidden">' + esc(g[0]) + " specifications</caption><tbody>" +
          g[1].map(function (s) {
            return '<tr><th scope="row">' + esc(specLabel(s.name)) + "</th><td>" + esc(s.value) + "</td></tr>";
          }).join("") +
          "</tbody></table>";
      }).join("");
      /* card attributes the vendor spec sheet omits (e.g. ring-light
         outer/inner diameter & height from the vendor list columns) */
      var extra = DIM_ATTRS.filter(function (k) {
        return p.attributes && p.attributes[k] &&
          !d.specs.some(function (s) { return s.name.toLowerCase() === k.toLowerCase(); });
      });
      if (extra.length) {
        specTableHTML += '<h3 class="spec-group-title">Physical</h3>' +
          '<table class="spec-table"><caption class="visually-hidden">Physical specifications</caption><tbody>' +
          extra.map(function (k) {
            return '<tr><th scope="row">' + esc(k) + "</th><td>" + esc(p.attributes[k]) + "</td></tr>";
          }).join("") + "</tbody></table>";
      }
    } else {
      specTableHTML = '<table class="spec-table"><caption class="visually-hidden">Specifications</caption><tbody>' + Object.keys(p.attributes || {}).map(function (k) {
        return '<tr><th scope="row">' + esc(specLabel(k)) + "</th><td>" + esc(p.attributes[k]) + "</td></tr>";
      }).join("") + "</tbody></table>";
    }

    /* Features: harvested vendor data first, editorial pros/cons as fallback */
    var featHTML = "";
    if (d.features && d.features.length) {
      featHTML = '<div class="pdp-pl pdp-pl--feat"><h3>Key features</h3><ul>' +
        d.features.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") +
        "</ul><p class=\"pdp-pl__src\">Feature list as published by " + esc(p.brand) + ".</p></div>";
    } else {
      featHTML = list(d.pros, "pdp-pl--pros", "Why we like it") + list(d.cons, "pdp-pl--cons", "Trade-offs");
    }
    var hasFeatures = !!featHTML;

    /* Downloads: real document links; mailto fallback when none are known */
    var docsList = (d.docs || []).filter(function (doc) { return doc && doc.url; });
    var docsHTML = docsList.length
      ? '<ul class="pdp-docs">' + docsList.map(function (doc) {
          return '<li><a href="' + esc(doc.url) + '" target="_blank" rel="noopener">' + esc(doc.label) + ' <span class="arrow">↗</span></a></li>';
        }).join("") + "</ul>"
      : '<p><a class="btn btn--primary" href="mailto:sales@bitmap.com.my?subject=' + encodeURIComponent("Documentation request: " + p.name) + '">Request documentation <span class="arrow">→</span></a></p>';

    detailHost.innerHTML =
      '<div class="pdp-tabs" role="tablist" aria-label="Product information">' +
      '<button class="pdp-tab is-active" role="tab" id="pdp-tab-specs" aria-selected="true" aria-controls="pdp-panel-specs">Specifications</button>' +
      (hasFeatures ? '<button class="pdp-tab" role="tab" id="pdp-tab-features" aria-selected="false" aria-controls="pdp-panel-features" tabindex="-1">Features</button>' : "") +
      '<button class="pdp-tab" role="tab" id="pdp-tab-docs" aria-selected="false" aria-controls="pdp-panel-docs">Downloads &amp; Documentation</button>' +
      "</div>" +
      '<div class="pdp-panel" id="pdp-panel-specs" role="tabpanel" aria-labelledby="pdp-tab-specs">' +
      '<h2 class="visually-hidden">Specifications</h2>' +
      specTableHTML + "</div>" +
      (hasFeatures
        ? '<div class="pdp-panel" id="pdp-panel-features" role="tabpanel" aria-labelledby="pdp-tab-features" hidden>' +
          '<h2 class="visually-hidden">Features</h2>' + featHTML + "</div>"
        : "") +
      '<div class="pdp-panel" id="pdp-panel-docs" role="tabpanel" aria-labelledby="pdp-tab-docs" hidden>' +
      '<h2 class="visually-hidden">Downloads &amp; Documentation</h2>' +
      docsHTML + "</div>";

    detailHost.querySelector(".pdp-tabs").addEventListener("click", function (e) {
      var b = e.target.closest(".pdp-tab");
      if (!b) return;
      detailHost.querySelectorAll(".pdp-tab").forEach(function (x) {
        var on = x === b;
        x.classList.toggle("is-active", on);
        x.setAttribute("aria-selected", String(on));
      });
      detailHost.querySelectorAll(".pdp-panel").forEach(function (pn) { pn.hidden = pn.id !== b.getAttribute("aria-controls"); });
    });
  }

  var imgs = window.CatalogStore.imagesOf(p);

  var visualHTML = "";
  if (imgs.length) {
    var slides = imgs.map(function (src, i) {
      return '<button type="button" class="pdp-gallery__slide' + (i === 0 ? " is-active" : "") + '" data-idx="' + i + '"' +
        ' aria-label="Open image viewer — image ' + (i + 1) + " of " + imgs.length + ": " + esc(p.name) + '"' +
        (i === 0 ? "" : ' aria-hidden="true" tabindex="-1"') + ">" +
        '<img class="pdp__img" src="' + esc(src) + '" alt="' + esc(p.name) + (imgs.length > 1 ? " — image " + (i + 1) : "") + '"' +
        (i === 0 ? ' fetchpriority="high" decoding="async"' : ' loading="lazy" decoding="async"') + ">" +
        "</button>";
    }).join("");
    var dots = imgs.length > 1
      ? '<div class="pdp-gallery__dots">' + imgs.map(function (_, i) {
          return '<button type="button" class="pdp-gallery__dot' + (i === 0 ? " is-active" : "") + '" data-dot="' + i + '"' +
            ' aria-label="Show image ' + (i + 1) + " of " + imgs.length + '"' + (i === 0 ? ' aria-current="true"' : "") + "></button>";
        }).join("") + "</div>"
      : "";
    var arrows = imgs.length > 1
      ? '<button type="button" class="pdp-gallery__nav pdp-gallery__nav--prev" data-nav="-1" aria-label="Previous image"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 2.5 5 8l5 5.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button>' +
        '<button type="button" class="pdp-gallery__nav pdp-gallery__nav--next" data-nav="1" aria-label="Next image"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 2.5 11 8l-5 5.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button>'
      : "";
    visualHTML = '<div class="pdp__visual pdp-gallery">' +
      (p.badge ? '<span class="pcard__badge">' + esc(p.badge) + "</span>" : "") +
      '<div class="pdp-gallery__stage">' + slides + "</div>" + arrows + dots + "</div>";
  }

  root.innerHTML =
    '<nav class="pdp__crumb" aria-label="Breadcrumb">' +
    '<a href="index.html">Home</a> / <a href="products.html">Products</a> / ' +
    '<a href="products.html#' + esc(tab.id) + '">' + esc(tab.label) + "</a> / " + esc(p.name) +
    "</nav>" +
    '<div class="pdp__top' + (imgs.length ? "" : " pdp__top--single") + '">' +
    visualHTML +
    '<div class="pdp__head">' +
    '<p class="pdp__brand">' + esc(p.brand) + (p.sub ? " · " + esc(p.sub) : "") + "</p>" +
    '<h1 class="pdp__title">' + esc(p.name) + "</h1>" +
    '<p class="lead">' + esc(p.description) + "</p>" +
    price +
    '<div class="pdp__actions">' +
    '<a class="btn btn--primary btn--lg" href="contact.html?product=' + encodeURIComponent(p.name) + '">Request a quote <span class="arrow">→</span></a>' +
    "</div></div></div>";

  /* Detail panels: render from inline fields first (older admin exports still
     carry them), then load the split-out details file and re-render if it has
     richer data. Works on file:// because the file is injected as a <script>. */
  renderDetail({ specs: p.specs, features: p.features, docs: p.docs, pros: p.pros, cons: p.cons });
  root.appendChild(detailHost);

  if (!(p.specs && p.specs.length) && !(p.features && p.features.length) && !(p.docs && p.docs.length)) {
    var dsc = document.createElement("script");
    dsc.src = "assets/data/details/" + encodeURIComponent(p.id) + ".js";
    dsc.addEventListener("load", function () {
      var d = (window.BITMAP_DETAILS || {})[p.id];
      if (d) renderDetail(d);
    });
    /* onerror: no details file for this product — the attribute-table fallback stays */
    dsc.addEventListener("error", function () {});
    document.head.appendChild(dsc);
  }

  /* ---------------- Image gallery: auto-rotate + click-to-view ---------------- */
  var gallery = root.querySelector(".pdp-gallery");
  var stage = gallery ? gallery.querySelector(".pdp-gallery__stage") : null;
  var slideEls = gallery ? [].slice.call(gallery.querySelectorAll(".pdp-gallery__slide")) : [];
  var dotEls = gallery ? [].slice.call(gallery.querySelectorAll(".pdp-gallery__dot")) : [];
  var gIdx = 0, gTimer = null;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function gShow(i) {
    var n = slideEls.length;
    if (!n) return;
    gIdx = ((i % n) + n) % n;
    slideEls.forEach(function (s, k) {
      var on = k === gIdx;
      s.classList.toggle("is-active", on);
      if (on) { s.removeAttribute("aria-hidden"); s.tabIndex = 0; }
      else { s.setAttribute("aria-hidden", "true"); s.tabIndex = -1; }
    });
    dotEls.forEach(function (d, k) {
      d.classList.toggle("is-active", k === gIdx);
      if (k === gIdx) d.setAttribute("aria-current", "true"); else d.removeAttribute("aria-current");
    });
  }
  function gStart() {
    if (slideEls.length > 1 && !gTimer && !reduceMotion && !lightboxOpen()) {
      gTimer = setInterval(function () { gShow(gIdx + 1); }, 3500);
    }
  }
  function gStop() { if (gTimer) { clearInterval(gTimer); gTimer = null; } }

  if (stage) {
    var swiped = false;
    stage.addEventListener("click", function (e) {
      if (swiped) { swiped = false; return; }
      var s = e.target.closest(".pdp-gallery__slide");
      if (s) openLightbox(+s.dataset.idx);
    });
    /* touch swipe left/right to change slides (phones) */
    var tX = 0, tY = 0;
    stage.addEventListener("touchstart", function (e) {
      if (e.touches.length === 1) { tX = e.touches[0].clientX; tY = e.touches[0].clientY; }
    }, { passive: true });
    stage.addEventListener("touchend", function (e) {
      if (slideEls.length < 2) return;
      var t = e.changedTouches[0];
      var dx = t.clientX - tX, dy = t.clientY - tY;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.5) {
        swiped = true;
        gStop(); gShow(gIdx + (dx < 0 ? 1 : -1)); gStart();
        setTimeout(function () { swiped = false; }, 400);
      }
    }, { passive: true });
    /* prev/next arrow buttons */
    [].slice.call(gallery.querySelectorAll(".pdp-gallery__nav")).forEach(function (b) {
      b.addEventListener("click", function () {
        gStop(); gShow(gIdx + (+b.dataset.nav)); gStart();
      });
    });
    stage.addEventListener("keydown", function (e) {
      if (slideEls.length < 2) return;
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault(); gStop();
        gShow(gIdx + (e.key === "ArrowRight" ? 1 : -1));
        gStart();
      }
    });
    dotEls.forEach(function (d) {
      d.addEventListener("click", function () { gStop(); gShow(+d.dataset.dot); gStart(); });
    });
    gallery.addEventListener("mouseenter", gStop);
    gallery.addEventListener("mouseleave", gStart);
    gallery.addEventListener("focusin", gStop);
    gallery.addEventListener("focusout", gStart);
    document.addEventListener("visibilitychange", function () { if (document.hidden) gStop(); else gStart(); });

    /* drop slides whose file is missing */
    slideEls.slice().forEach(function (s) {
      var im = s.querySelector("img");
      if (!im) return;
      im.addEventListener("error", function () {
        s.remove();
        slideEls = slideEls.filter(function (x) { return x !== s; });
        if (!slideEls.length) { gallery.remove(); gallery = null; }
        else gShow(gIdx);
      });
    });
    gStart();
  }

  /* ---------------- Lightbox ---------------- */
  var lb = null, lbImg = null, lbCap = null, lbPrev = null, lbNext = null, lbIdx = 0, lbLastFocus = null;
  function lightboxOpen() { return !!lb && !lb.hidden; }
  function lbShow(i) {
    var n = imgs.length;
    lbIdx = ((i % n) + n) % n;
    lbImg.src = imgs[lbIdx];
    lbImg.alt = p.name + (n > 1 ? " — image " + (lbIdx + 1) + " of " + n : "");
    lbCap.textContent = p.name + (n > 1 ? " · image " + (lbIdx + 1) + " of " + n : "");
    lbPrev.hidden = n < 2;
    lbNext.hidden = n < 2;
  }
  function closeLightbox() {
    lb.hidden = true;
    document.body.classList.remove("lb-open");
    gStart();
    if (lbLastFocus && lbLastFocus.focus) lbLastFocus.focus();
  }
  function openLightbox(i) {
    if (!imgs.length) return;
    if (!lb) {
      lb = document.createElement("div");
      lb.className = "lightbox";
      lb.setAttribute("role", "dialog");
      lb.setAttribute("aria-modal", "true");
      lb.setAttribute("aria-label", "Product image viewer");
      lb.hidden = true;
      lb.innerHTML =
        '<button type="button" class="lightbox__close" aria-label="Close image viewer">&times;</button>' +
        '<button type="button" class="lightbox__nav lightbox__prev" aria-label="Previous image">&#8249;</button>' +
        '<figure class="lightbox__frame"><img class="lightbox__img" alt=""><figcaption class="lightbox__cap"></figcaption></figure>' +
        '<button type="button" class="lightbox__nav lightbox__next" aria-label="Next image">&#8250;</button>';
      document.body.appendChild(lb);
      lbImg = lb.querySelector(".lightbox__img");
      lbCap = lb.querySelector(".lightbox__cap");
      lbPrev = lb.querySelector(".lightbox__prev");
      lbNext = lb.querySelector(".lightbox__next");
      lb.querySelector(".lightbox__close").addEventListener("click", closeLightbox);
      lbPrev.addEventListener("click", function () { lbShow(lbIdx - 1); });
      lbNext.addEventListener("click", function () { lbShow(lbIdx + 1); });
      lb.addEventListener("click", function (e) { if (e.target === lb) closeLightbox(); });
      lb.addEventListener("keydown", function (e) {
        if (e.key === "Escape") { e.preventDefault(); closeLightbox(); }
        else if (e.key === "ArrowRight") lbShow(lbIdx + 1);
        else if (e.key === "ArrowLeft") lbShow(lbIdx - 1);
      });
    }
    gStop();
    lbShow(i);
    lbLastFocus = document.activeElement;
    lb.hidden = false;
    document.body.classList.add("lb-open");
    lb.querySelector(".lightbox__close").focus();
  }

  /* Related: same tab, exclude self, max 3 */
  var rel = db.products.filter(function (x) { return x.tab === p.tab && x.id !== p.id; }).slice(0, 3);
  if (rel.length) {
    relatedEl.hidden = false;
    document.getElementById("related-grid").innerHTML = rel.map(function (r) {
      var rimg = window.CatalogStore.firstImage(r);
      return '<a class="pcard pcard--mini" href="product.html?id=' + encodeURIComponent(r.id) + '">' +
        (rimg ? '<div class="pcard__visual"><img class="pcard__img" src="' + esc(rimg) + '" alt="' + esc(r.name) + '" loading="lazy" onerror="this.parentNode.remove()"></div>' : "") +
        '<div class="pcard__body"><p class="pcard__brand">' + esc(r.brand) + "</p>" +
        '<h2 class="pcard__name">' + esc(r.name) + "</h2></div></a>";
    }).join("");
  }
})();
