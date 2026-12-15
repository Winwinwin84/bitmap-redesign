/* Bitmap Engineering — shop page (products.html): category tabs + filters + grid */
(function () {
  "use strict";
  var db = window.CatalogStore.get();

  var state = {
    tab: db.tabs.length ? db.tabs[0].id : null,  // no "All" view: attributes differ per category
    filters: {},          // groupKey -> Set of values
    groupSearch: {},      // groupKey -> search string
    expanded: {},         // groupKey -> bool (show more)
    sort: "featured",
    q: "",                // free-text search within the tab
    view: "grid",         // "grid" | "list" layout for the result cards
    range: { min: "", max: "" },   // numeric range on the Resolution attribute (MP)
    sub: "",              // sub-category chip selection (tabs in SUB_TABS only)
    series: "",           // series chip selection (third row, when the sub has >1 series)
    page: 1               // current page of the paginated result list
  };
  var PAGE_SIZE = 60;
  /* tabs that carry a second-level sub-category strip (light sources span
     ring/bar/coaxial/dome/... families that need narrowing down) */
  var SUB_TABS = { "light-source": true };
  /* tabs that offer the series filter row (light-source narrows it per
     sub-category; area-scan filters the whole tab by camera series) */
  var SERIES_TABS = { "light-source": true, "area-scan": true, "handheld-code": true, "smart-camera": true, "fixed-code": true, "binocular-3d": true, "3d-laser": true, "3d-logistics": true, "vision-controller": true, "cables": true, "optical-accessories": true, "fa-lens": true, "macro-lens": true, "fixed-mag-wd-lens": true, "telecentric-lens": true, "line-scan-lens": true };

  /* filter groups hidden on specific tabs (covered elsewhere or not useful) */
  var HIDDEN_GROUPS = { "fixed-code": ["Mount"], "vision-software": ["Brand"],
    /* single-brand software/system tabs: the lone Brand checkbox is dead weight,
       so hide it and let the sidebar collapse (same as Vision Processing Software) */
    "logistic-code-platform": ["Brand"], "microscope-software": ["Brand"], "comp-imaging": ["Brand"] };

  /* Virtual tabs mirror products from other tabs by keyword —
     the products stay in their original categories (nothing is moved). */
  var VIRTUAL_TABS = {
    /* NIR/SWIR: name/sensor/colour/description mentions NIR, SWIR, infrared
       or the Sony IMX992/IMX993 SWIR chips */
    "nir-swir-area-scan": { tabs: ["area-scan", "line-scan", "thermal-area-scan"], re: /NIR|SWIR|IMX99[23]|infrared/i }
  };
  function poolFor(tabId) {
    var v = VIRTUAL_TABS[tabId];
    if (!v) return db.products.filter(function (p) { return p.tab === tabId; });
    return db.products.filter(function (p) {
      if (v.tabs.indexOf(p.tab) === -1) return false;
      var a = p.attributes || {};
      return v.re.test(p.name) || v.re.test(a.Sensor || "") || v.re.test(a.Colour || "") || v.re.test(p.description || "");
    });
  }
  /* per-sub-category card attribute order (strip tabs only, first 4 shown);
     falls back to the default order when fewer than 2 exist on a product */
  var SUB_CARD_ATTRS = {
    "Ring Lights": ["Outer Diameter", "Inner Diameter", "Height", "Colour", "Power", "Wavelength"]
  };
  var SUB_ORDER = [
    "Ring Lights", "Bar Lights", "Coaxial Lights", "Back Lights",
    "Dome & Shadowless Lights", "Line Lights", "Point Lights", "Arch Lights",
    "Light Boxes", "AOI Lights", "Polarized Lights", "Structured Lights",
    "Pin Inspection Lights", "UV Lights", "IR Lights", "RGB Lights",
    "Burst Lights", "Time-Division Line-Scan Lights",
    "Multi-Channel Sequential Lights", "Controllers & Power"
  ];
  try {
    var savedView = localStorage.getItem("bitmap-shop-view");
    if (savedView === "list" || savedView === "grid") state.view = savedView;
  } catch (e) { /* ignore */ }

  var tabsEl = document.getElementById("cat-tabs");
  var filtersEl = document.getElementById("filters");
  var gridEl = document.getElementById("product-grid");
  var pagerEl = document.getElementById("pagination");
  var countEl = document.getElementById("result-count");
  var emptyEl = document.getElementById("empty-state");
  var titleEl = document.getElementById("page-title");
  var leadEl = document.getElementById("page-lead");
  var DEFAULT_LEAD = leadEl ? leadEl.textContent : "";
  var sortEl = document.getElementById("sort-select");
  var searchEl = document.getElementById("product-search");
  var stripEl = document.getElementById("sub-strip");
  var stripRowEl = document.getElementById("sub-strip-row");
  var seriesStripEl = document.getElementById("series-strip");
  var seriesRowEl = document.getElementById("series-strip-row");
  var seriesPrevBtn = document.getElementById("series-prev");
  var seriesNextBtn = document.getElementById("series-next");
  var subPrevBtn = document.getElementById("sub-prev");
  var subNextBtn = document.getElementById("sub-next");

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  function tabProducts() {
    return poolFor(state.tab);
  }

  function attrVal(p, key) {
    return key === "Brand" ? p.brand : (p.attributes || {})[key];
  }

  /* Filter values are grouped and matched case-insensitively: the raw data
     mixes "blue" and "Blue" for the same colour, which used to render as
     two separate checkboxes in the filter list. */
  function normVal(v) {
    return String(v).trim().toLowerCase();
  }

  /* Numeric MP value of a product's Resolution attribute ("0.4 MP" -> 0.4), NaN if absent.
     Only "*.* MP" values count — line-scan "2048 px" resolutions are not megapixels. */
  function mpVal(p) {
    var v = String(attrVal(p, "Resolution") || "");
    if (!/MP/i.test(v)) return NaN;
    return parseFloat(v);
  }

  /* Products matching filters + free-text search, optionally ignoring one group (for counts) */
  function matches(products, ignoreGroup, ignoreSub, ignoreSeries) {
    return products.filter(function (p) {
      if (SUB_TABS[state.tab] && state.sub && !ignoreSub && (p.sub || "") !== state.sub) return false;
      if (SERIES_TABS[state.tab] && state.series && !ignoreSeries && (p.series || "") !== state.series) return false;
      for (var key in state.filters) {
        if (key === ignoreGroup) continue;
        var sel = state.filters[key];
        if (!sel || !sel.size) continue;
        var val = attrVal(p, key);
        if (!val || !sel.has(normVal(val))) return false;
      }
      if (state.range.min !== "" || state.range.max !== "") {
        var mv = mpVal(p);
        if (isNaN(mv)) return false;
        if (state.range.min !== "" && mv < parseFloat(state.range.min)) return false;
        if (state.range.max !== "" && mv > parseFloat(state.range.max)) return false;
      }
      if (state.q) {
        var attrs = p.attributes || {};
        var parts = [p.name, p.brand, p.sub, p.description];
        for (var k in attrs) parts.push(attrs[k]);
        var hay = parts.join(" ").toLowerCase();
        var words = state.q.split(/\s+/);
        for (var w = 0; w < words.length; w++) {
          if (hay.indexOf(words[w]) === -1) return false;
        }
      }
      return true;
    });
  }

  function filtered() {
    var list = matches(tabProducts());
    if (state.sort === "az") list = list.slice().sort(function (a, b) { return a.name.localeCompare(b.name); });
    if (state.sort === "brand") list = list.slice().sort(function (a, b) { return a.brand.localeCompare(b.brand) || a.name.localeCompare(b.name); });
    return list;
  }

  /* ---------------- Tabs ---------------- */
  /* Mega-menu groups: when a category is opened, the tab strip shows only
     the categories belonging to that group (mirrors the Components menu). */
  var TAB_GROUPS = [
    ["area-scan", "nir-swir-area-scan", "hdmi-camera", "thermal-area-scan", "line-scan"],
    ["smart-camera"],
    ["comp-imaging"],
    ["fixed-code", "handheld-code"],
    ["binocular-3d", "3d-laser", "3d-logistics"],
    ["vision-software", "logistic-code-platform", "microscope-software"],
    ["fa-lens", "macro-lens", "fixed-mag-wd-lens", "line-scan-lens", "telecentric-lens", "objective-lens"],
    ["standard-bf-imaging", "laser-triangulation-focusing", "dof-fusion-imaging", "pzt-motion-imaging",
      "multi-objective-imaging", "sr-microscopic-imaging", "nir-optical-imaging", "dic-imaging", "df-imaging"],
    ["ai-system", "ai-inference-card", "vision-controller", "frame-grabber"],
    ["light-source", "light-controller", "pcie-light-controller"],
    ["optical-accessories", "cables", "photoelectric-sensor"],
    ["static-dws"]
  ];
  function tabsForState() {
    for (var i = 0; i < TAB_GROUPS.length; i++) {
      var g = TAB_GROUPS[i];
      if (g.indexOf(state.tab) >= 0) {
        return db.tabs.filter(function (t) { return g.indexOf(t.id) >= 0; });
      }
    }
    return db.tabs;
  }
  function renderTabs() {
    var html = "";
    tabsForState().forEach(function (t) {
      var n = poolFor(t.id).length;
      html += '<button class="cat-tab' + (state.tab === t.id ? " is-active" : "") + '" data-tab="' + esc(t.id) + '" aria-pressed="' + (state.tab === t.id) + '">' +
        esc(t.label) + '<span class="cat-tab__n">' + n + "</span></button>";
    });
    tabsEl.innerHTML = html;
    var t = db.tabs.find(function (x) { return x.id === state.tab; }) || {};
    /* hero reflects the selected category */
    if (titleEl) titleEl.textContent = t.label || "Product catalogue";
    if (leadEl) leadEl.textContent = t.blurb || DEFAULT_LEAD;
    /* keep the active tab visible in the strip */
    var active = tabsEl.querySelector(".cat-tab.is-active");
    if (active) {
      var ar = active.getBoundingClientRect(), pr = tabsEl.getBoundingClientRect();
      if (ar.left < pr.left) tabsEl.scrollLeft -= (pr.left - ar.left + 16);
      else if (ar.right > pr.right) tabsEl.scrollLeft += (ar.right - pr.right + 16);
    }
    updateTabArrows();
  }

  /* ---------------- Tab strip navigation (arrows + drag) ---------------- */
  var prevBtn = document.getElementById("tabs-prev");
  var nextBtn = document.getElementById("tabs-next");

  function updateTabArrows() {
    if (!prevBtn || !nextBtn) return;
    var max = tabsEl.scrollWidth - tabsEl.clientWidth;
    prevBtn.hidden = tabsEl.scrollLeft <= 2;
    nextBtn.hidden = tabsEl.scrollLeft >= max - 2;
  }

  function scrollTabs(dir) {
    tabsEl.scrollBy({ left: dir * Math.max(240, tabsEl.clientWidth * 0.7), behavior: "smooth" });
  }
  if (prevBtn) prevBtn.addEventListener("click", function () { scrollTabs(-1); });
  if (nextBtn) nextBtn.addEventListener("click", function () { scrollTabs(1); });
  tabsEl.addEventListener("scroll", updateTabArrows, { passive: true });
  window.addEventListener("resize", updateTabArrows);

  /* mouse drag-to-pan (touch keeps native scrolling) */
  var drag = null;
  tabsEl.addEventListener("pointerdown", function (e) {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    drag = { x: e.clientX, left: tabsEl.scrollLeft, moved: false };
  });
  tabsEl.addEventListener("pointermove", function (e) {
    if (!drag) return;
    var dx = e.clientX - drag.x;
    if (Math.abs(dx) > 4) {
      drag.moved = true;
      tabsEl.classList.add("is-dragging");
      tabsEl.scrollLeft = drag.left - dx;
    }
  });
  function endDrag(e) {
    if (drag && drag.moved) {
      tabsEl.dataset.justDragged = "1";
      setTimeout(function () { delete tabsEl.dataset.justDragged; }, 50);
    }
    drag = null;
    tabsEl.classList.remove("is-dragging");
  }
  tabsEl.addEventListener("pointerup", endDrag);
  tabsEl.addEventListener("pointercancel", endDrag);
  tabsEl.addEventListener("pointerleave", endDrag);
  /* a drag should not also fire the tab click */
  tabsEl.addEventListener("click", function (e) {
    if (tabsEl.dataset.justDragged) { e.stopPropagation(); e.preventDefault(); delete tabsEl.dataset.justDragged; }
  }, true);

  /* ---------------- Sub-category strip (light sources) ---------------- */
  function renderSubStrip() {
    if (!stripEl) return;
    if (!SUB_TABS[state.tab]) {
      if (stripRowEl) stripRowEl.hidden = true;
      stripEl.innerHTML = "";
      return;
    }
    var counts = {};
    /* counts respect the other filters but ignore the sub selection itself */
    matches(tabProducts(), null, true).forEach(function (p) {
      var s = p.sub || "Other";
      counts[s] = (counts[s] || 0) + 1;
    });
    var keys = Object.keys(counts).sort(function (a, b) {
      var ia = SUB_ORDER.indexOf(a), ib = SUB_ORDER.indexOf(b);
      if (ia !== -1 && ib !== -1) return ia - ib;
      if (ia !== -1) return -1;
      if (ib !== -1) return 1;
      return a.localeCompare(b);
    });
    /* no "All" chip: always land on a concrete sub-category so the cards
       never mix attribute sets */
    if (!state.sub) state.sub = keys[0] || "";
    var html = "";
    keys.forEach(function (k) {
      html += '<button type="button" class="sub-chip' + (state.sub === k ? " is-active" : "") +
        '" data-sub="' + esc(k) + '" aria-pressed="' + (state.sub === k) + '">' + esc(k) +
        "<em>" + counts[k] + "</em></button>";
    });
    stripEl.innerHTML = html;
    if (stripRowEl) stripRowEl.hidden = false;
    /* keep the active chip visible in the strip */
    var active = stripEl.querySelector(".sub-chip.is-active");
    if (active) {
      var ar = active.getBoundingClientRect(), pr = stripEl.getBoundingClientRect();
      if (ar.left < pr.left) stripEl.scrollLeft -= (pr.left - ar.left + 16);
      else if (ar.right > pr.right) stripEl.scrollLeft += (ar.right - pr.right + 16);
    }
    updateSubArrows();
  }

  function updateSubArrows() {
    if (!subPrevBtn || !subNextBtn) return;
    if (!stripRowEl || stripRowEl.hidden) return;
    var max = stripEl.scrollWidth - stripEl.clientWidth;
    subPrevBtn.hidden = stripEl.scrollLeft <= 2;
    subNextBtn.hidden = stripEl.scrollLeft >= max - 2;
  }

  if (subPrevBtn) subPrevBtn.addEventListener("click", function () {
    stripEl.scrollBy({ left: -Math.max(240, stripEl.clientWidth * 0.7), behavior: "smooth" });
  });
  if (subNextBtn) subNextBtn.addEventListener("click", function () {
    stripEl.scrollBy({ left: Math.max(240, stripEl.clientWidth * 0.7), behavior: "smooth" });
  });
  stripEl.addEventListener("scroll", updateSubArrows, { passive: true });
  window.addEventListener("resize", updateSubArrows);

  stripEl.addEventListener("click", function (e) {
    if (stripEl.dataset.justDragged) return;
    var b = e.target.closest(".sub-chip");
    if (!b) return;
    state.sub = b.dataset.sub;
    state.series = "";
    state.page = 1;
    renderSubStrip(); renderSeriesStrip(); renderFilters(); renderGrid();
    keepResultsInView();
  });

  /* ---------------- Series strip (third row, e.g. CST bar 2BS/2BD/2HBS/ROS) --- */
  /* display names live in the catalogue data (db.seriesNames), keyed by the
     vendor series code; unknown series show the bare code (recognisable
     from the part number) */
  var SERIES_LABELS = db.seriesNames || {};
  function renderSeriesStrip() {
    if (!seriesStripEl) return;
    if (!SERIES_TABS[state.tab] || (SUB_TABS[state.tab] && !state.sub)) {
      if (seriesRowEl) seriesRowEl.hidden = true;
      seriesStripEl.innerHTML = "";
      return;
    }
    var counts = {};
    matches(tabProducts(), null, false, true).forEach(function (p) {
      var s = p.series || "";
      if (!s) return; // products without a series (e.g. Hikrobot) get no chip
      counts[s] = (counts[s] || 0) + 1;
    });
    var keys = Object.keys(counts); // catalogue order = vendor series order
    if (keys.length < 2) { // single series (or none) -> nothing to narrow
      if (seriesRowEl) seriesRowEl.hidden = true;
      seriesStripEl.innerHTML = "";
      return;
    }
    var html = "";
    keys.forEach(function (k) {
      html += '<button type="button" class="sub-chip sub-chip--series' +
        (state.series === k ? " is-active" : "") + '" data-series="' + esc(k) +
        '" aria-pressed="' + (state.series === k) + '">' +
        esc((SERIES_LABELS[k] || k).replace(/\s*Series$/i, "")) + "<em>" + counts[k] + "</em></button>";
    });
    seriesStripEl.innerHTML = html;
    if (seriesRowEl) seriesRowEl.hidden = false;
    updateSeriesArrows();
  }

  function updateSeriesArrows() {
    if (!seriesPrevBtn || !seriesNextBtn) return;
    if (!seriesRowEl || seriesRowEl.hidden) return;
    var max = seriesStripEl.scrollWidth - seriesStripEl.clientWidth;
    seriesPrevBtn.hidden = seriesStripEl.scrollLeft <= 2;
    seriesNextBtn.hidden = seriesStripEl.scrollLeft >= max - 2;
  }

  if (seriesPrevBtn) seriesPrevBtn.addEventListener("click", function () {
    seriesStripEl.scrollBy({ left: -Math.max(240, seriesStripEl.clientWidth * 0.7), behavior: "smooth" });
  });
  if (seriesNextBtn) seriesNextBtn.addEventListener("click", function () {
    seriesStripEl.scrollBy({ left: Math.max(240, seriesStripEl.clientWidth * 0.7), behavior: "smooth" });
  });
  if (seriesStripEl) seriesStripEl.addEventListener("scroll", updateSeriesArrows, { passive: true });
  window.addEventListener("resize", updateSeriesArrows);

  if (seriesStripEl) seriesStripEl.addEventListener("click", function (e) {
    if (seriesStripEl.dataset.justDragged) return;
    var b = e.target.closest(".sub-chip");
    if (!b) return;
    state.series = state.series === b.dataset.series ? "" : b.dataset.series; // toggle off = all series
    state.page = 1;
    renderSeriesStrip(); renderGrid();
    keepResultsInView();
  });

  /* mouse drag-to-pan on the series row (touch keeps native scrolling) */
  if (seriesStripEl) {
    var serDrag = null;
    seriesStripEl.addEventListener("pointerdown", function (e) {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      serDrag = { x: e.clientX, left: seriesStripEl.scrollLeft, moved: false };
    });
    seriesStripEl.addEventListener("pointermove", function (e) {
      if (!serDrag) return;
      var dx = e.clientX - serDrag.x;
      if (Math.abs(dx) > 4) {
        serDrag.moved = true;
        seriesStripEl.classList.add("is-dragging");
        seriesStripEl.scrollLeft = serDrag.left - dx;
      }
    });
    function serEndDrag() {
      if (serDrag && serDrag.moved) {
        seriesStripEl.dataset.justDragged = "1";
        setTimeout(function () { delete seriesStripEl.dataset.justDragged; }, 50);
      }
      serDrag = null;
      seriesStripEl.classList.remove("is-dragging");
    }
    seriesStripEl.addEventListener("pointerup", serEndDrag);
    seriesStripEl.addEventListener("pointercancel", serEndDrag);
    seriesStripEl.addEventListener("pointerleave", serEndDrag);
  }

  /* mouse drag-to-pan on the strip (touch keeps native scrolling) */
  var stripDrag = null;
  stripEl.addEventListener("pointerdown", function (e) {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    stripDrag = { x: e.clientX, left: stripEl.scrollLeft, moved: false };
  });
  stripEl.addEventListener("pointermove", function (e) {
    if (!stripDrag) return;
    var dx = e.clientX - stripDrag.x;
    if (Math.abs(dx) > 4) {
      stripDrag.moved = true;
      stripEl.classList.add("is-dragging");
      stripEl.scrollLeft = stripDrag.left - dx;
    }
  });
  function stripEndDrag() {
    if (stripDrag && stripDrag.moved) {
      stripEl.dataset.justDragged = "1";
      setTimeout(function () { delete stripEl.dataset.justDragged; }, 50);
    }
    stripDrag = null;
    stripEl.classList.remove("is-dragging");
  }
  stripEl.addEventListener("pointerup", stripEndDrag);
  stripEl.addEventListener("pointercancel", stripEndDrag);
  stripEl.addEventListener("pointerleave", stripEndDrag);

  /* ---------------- Filter sidebar ---------------- */
  /* "Product Type" is redundant when every product in the tab shares one value
     (e.g. "Area Scan Camera" inside the Area Scan tab); other attributes stay
     visible even when uniform — Interface etc. is still useful on the card */
  var _uniformCache = { tab: null, pt: null };
  function productTypeUniform() {
    if (_uniformCache.tab === state.tab) return _uniformCache.pt;
    var seen = {};
    tabProducts().forEach(function (p) { var v = (p.attributes || {})["Product Type"]; if (v) seen[v] = 1; });
    _uniformCache = { tab: state.tab, pt: Object.keys(seen).length <= 1 };
    return _uniformCache.pt;
  }

  /* Friendlier labels for the vision-controller compute specs: the raw
     attribute keys (CPU/Memory) read better as Processor/RAM in tables,
     filters and cards. "Memory" stays "Memory" elsewhere (e.g. GPU VRAM). */
  function attrLabel(k) {
    if (k === "CPU") return "Processor";
    if (k === "Memory" && state.tab === "vision-controller") return "RAM";
    return k;
  }

  function renderFilters() {
    var pool = tabProducts();
    var html = "";
    var anyActive = false;

    (db.filterGroups || []).forEach(function (key) {
      // values present in this tab's products, merged case-insensitively
      var counts = {}, variants = {};
      pool.forEach(function (p) {
        var raw = attrVal(p, key);
        if (!raw) return;
        var v = normVal(raw);
        counts[v] = (counts[v] || 0) + 1;
        (variants[v] = variants[v] || {})[raw] = (variants[v][raw] || 0) + 1;
      });
      // display the most common original spelling of each merged value
      function labelFor(v) {
        var best = v, bestN = 0;
        for (var raw in variants[v]) { if (variants[v][raw] > bestN) { best = raw; bestN = variants[v][raw]; } }
        return best;
      }
      var values = Object.keys(counts).sort(function (a, b) { return counts[b] - counts[a] || a.localeCompare(b); });
      if (!values.length) return; // group not relevant to this tab
      if (key === "Product Type" && (values.length === 1 || SUB_TABS[state.tab])) {
        // redundant with the category itself, or with the sub-category chip strip
        if (state.filters[key]) state.filters[key].clear();
        return;
      }
      if (key === "Light Type" && SUB_TABS[state.tab]) {
        // on light sources "Light Type" just repeats the product family —
        // the chip strip covers it (elsewhere it means illumination colour)
        if (state.filters[key]) state.filters[key].clear();
        return;
      }
      if ((HIDDEN_GROUPS[state.tab] || []).indexOf(key) !== -1) {
        if (state.filters[key]) state.filters[key].clear();
        return;
      }

      var sel = state.filters[key] || (state.filters[key] = new Set());
      if (sel.size) anyActive = true;

      var q = (state.groupSearch[key] || "").toLowerCase();
      var shown = values.filter(function (v) { return !q || v.toLowerCase().indexOf(q) !== -1; });

      /* Probe count per value: how many products would remain if it were
         toggled on (respecting the other active filters). Values that would
         yield nothing are hidden — a dead checkbox only clutters the list —
         unless the shopper has already checked it. */
      var probeCounts = {};
      shown.forEach(function (v) {
        var probe = new Set(sel); probe.add(v);
        var saved = state.filters[key]; state.filters[key] = probe;
        probeCounts[v] = matches(pool, key).filter(function (p) { return normVal(attrVal(p, key)) === v; }).length;
        state.filters[key] = saved;
      });
      shown = shown.filter(function (v) { return sel.has(v) || probeCounts[v] > 0; });
      if (!shown.length && !sel.size) return; // nothing selectable in this group

      var cap = 8;
      var visible = state.expanded[key] ? shown : shown.slice(0, cap);

      html += '<div class="fgroup">' +
        '<button class="fgroup__head" aria-expanded="true" data-group="' + esc(key) + '">' +
        "<span>" + esc(attrLabel(key)) + "</span><span class=\"fgroup__chev\">⌃</span></button>" +
        '<div class="fgroup__body">';
      if (values.length > 6) {
        html += '<div class="fgroup__search"><input type="search" placeholder="Search ' + esc(attrLabel(key)) + '" data-gsearch="' + esc(key) + '" value="' + esc(state.groupSearch[key] || "") + '"></div>';
      }
      visible.forEach(function (v) {
        var n = probeCounts[v];
        html += '<label class="fcheck"><input type="checkbox" data-g="' + esc(key) + '" data-v="' + esc(v) + '"' + (sel.has(v) ? " checked" : "") + ">" +
          "<span>" + esc(labelFor(v)) + ' <em>(' + (sel.has(v) ? counts[v] : n) + ")</em></span></label>";
      });
      if (shown.length > cap && !state.expanded[key]) {
        html += '<button class="fgroup__more" data-more="' + esc(key) + '">Show more (' + (shown.length - cap) + ")</button>";
      }
      html += "</div></div>";
    });

    /* Numeric Resolution (MP) range filter — shown on tabs whose products carry a resolution */
    var mps = pool.map(mpVal).filter(function (v) { return !isNaN(v); });
    if (mps.length) {
      var lo = Math.min.apply(null, mps), hi = Math.max.apply(null, mps);
      if (state.range.min !== "" || state.range.max !== "") anyActive = true;
      html += '<div class="fgroup">' +
        '<button class="fgroup__head" aria-expanded="true" data-group="Resolution">' +
        "<span>Resolution (MP)</span><span class=\"fgroup__chev\">⌃</span></button>" +
        '<div class="fgroup__body">' +
        '<div class="frange">' +
        '<label class="frange__field"><span>From</span><input type="number" class="frange__in" inputmode="decimal" min="0" step="0.1" placeholder="' + lo + '" data-range="min" value="' + esc(state.range.min) + '"></label>' +
        '<span class="frange__to">to</span>' +
        '<label class="frange__field"><span>To</span><input type="number" class="frange__in" inputmode="decimal" min="0" step="0.1" placeholder="' + hi + '" data-range="max" value="' + esc(state.range.max) + '"></label>' +
        "</div>" +
        '<p class="frange__hint">Available in this category: ' + lo + " – " + hi + " MP</p>" +
        "</div></div>";
    }

    var activeCount = 0;
    for (var k in state.filters) activeCount += state.filters[k].size;
    if (state.range.min !== "" || state.range.max !== "") activeCount++;
    if (activeCount) html = '<button class="filters__clear" id="clear-filters">Clear all filters (' + activeCount + ")</button>" + html;

    /* no filters for this tab -> collapse the sidebar column entirely */
    var layout = filtersEl.parentElement;
    if (layout) layout.classList.toggle("shop__layout--no-filters", !html);
    filtersEl.innerHTML = html;
  }

  /* ---------------- Product grid ---------------- */
  function cardHTML(p) {
    var ptUniform = productTypeUniform();
    var attrs;
    /* sub-category chips get their own attribute order (e.g. ring lights
       show outer/inner diameter + height); fall back to default if sparse */
    var order = SUB_TABS[state.tab] ? SUB_CARD_ATTRS[state.sub] : null;
    if (order) {
      var subAttrs = order
        .map(function (k) { return p.attributes && p.attributes[k] ? { k: k, v: p.attributes[k] } : null; })
        .filter(function (a) { return a; });
      attrs = subAttrs.length >= 2 ? subAttrs.slice(0, 4) : null;
    }
    if (!attrs) {
      attrs = (db.cardAttributes || [])
        .map(function (k) { return p.attributes && p.attributes[k] ? { k: k, v: p.attributes[k] } : null; })
        .filter(function (a) { return a && !(a.k === "Product Type" && ptUniform); }) // drop type redundant with the tab
        .slice(0, 4);
    }
    var price = p.price ? '<span class="pcard__price">' + esc(p.price) + "</span>" : "";
    var pimg = window.CatalogStore.firstImage(p);
    var visual = pimg
      ? '<div class="pcard__visual">' +
        (p.badge ? '<span class="pcard__badge">' + esc(p.badge) + "</span>" : "") +
        '<img class="pcard__img" src="' + esc(pimg) + '" alt="' + esc(p.name) + '" loading="lazy" onerror="this.parentNode.remove()">' +
        "</div>"
      : "";
    return '<article class="pcard">' +
      visual +
      '<div class="pcard__body">' +
      (p.badge && !pimg ? '<span class="pcard__badge-chip">' + esc(p.badge) + "</span>" : "") +
      '<p class="pcard__brand">' + esc(p.brand) + "</p>" +
      '<h2 class="pcard__name"><a href="product.html?id=' + encodeURIComponent(p.id) + '">' + esc(p.name) + "</a></h2>" +
      "</div>" +
      '<dl class="pcard__attrs">' +
      attrs.map(function (a) {
        return "<div><dt>" + esc(attrLabel(a.k)).toUpperCase() + "</dt><dd>" + esc(a.v) + "</dd></div>";
      }).join("") +
      "</dl>" +
      (p.price ? '<div class="pcard__foot">' + price + "</div>" : "") + "</article>";
  }

  /* List view: compact spec table, columns = the attributes this tab's products carry.
     Columns are derived from the full filtered list (not just the current page) so
     the column set never shifts between pages. On sub-strip tabs with a sub-category
     selected, follow the same per-sub attribute order the cards use, so grid and
     list always show the same set. */
  function tableHTML(list, scope) {
    scope = scope || list;
    var keys;
    var subOrder = SUB_TABS[state.tab] && state.sub ? SUB_CARD_ATTRS[state.sub] : null;
    if (subOrder) {
      keys = subOrder.filter(function (k) {
        return scope.some(function (p) { return p.attributes && p.attributes[k]; });
      });
    }
    if (!keys || keys.length < 2) {
      keys = (db.cardAttributes || []).filter(function (k) {
        return scope.some(function (p) { return p.attributes && p.attributes[k]; });
      });
    }
    /* drop the Product Type column when it repeats the tab name (redundant) */
    var useful = keys.filter(function (k) {
      if (k !== "Product Type") return true;
      var seen = {};
      scope.forEach(function (p) { seen[(p.attributes || {})[k] || ""] = 1; });
      return Object.keys(seen).length > 1;
    });
    if (useful.length) keys = useful;
    var head = "<tr><th>Product model</th>" + keys.map(function (k) {
      return "<th>" + esc(attrLabel(k)) + "</th>";
    }).join("") + "</tr>";
    var rows = list.map(function (p) {
      return "<tr><td class=\"plist__model\"><a href=\"product.html?id=" + encodeURIComponent(p.id) + "\">" +
        esc(p.name) + "</a></td>" +
        keys.map(function (k) { return "<td>" + esc((p.attributes || {})[k] || "—") + "</td>"; }).join("") +
        "</tr>";
    }).join("");
    return '<div class="plist-wrap"><table class="plist">' +
      '<caption class="visually-hidden">Product list with specifications</caption>' +
      "<thead>" + head + "</thead><tbody>" + rows + "</tbody></table></div>";
  }

  function renderGrid() {
    var list = filtered();
    var pages = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
    if (state.page > pages) state.page = pages;
    if (state.page < 1) state.page = 1;
    var from = (state.page - 1) * PAGE_SIZE;
    var pageList = list.slice(from, from + PAGE_SIZE);
    countEl.innerHTML = list.length + (list.length === 1 ? " product" : " products") +
      (pages > 1 ? ' <span class="count-page">· page ' + state.page + " of " + pages + "</span>" : "");
    gridEl.innerHTML = state.view === "list" ? tableHTML(pageList, list) : pageList.map(cardHTML).join("");
    emptyEl.hidden = list.length > 0;
    renderPager(pages);
  }

  /* Pagination controls: prev / numbered window / next */
  function renderPager(pages) {
    if (!pagerEl) return;
    if (pages <= 1) { pagerEl.hidden = true; pagerEl.innerHTML = ""; return; }
    var p = state.page;
    var nums = [];
    if (pages <= 9) {
      for (var i = 1; i <= pages; i++) nums.push(i);
    } else {
      nums.push(1);
      if (p > 3) nums.push("…");
      for (var j = Math.max(2, p - 1); j <= Math.min(pages - 1, p + 1); j++) nums.push(j);
      if (p < pages - 2) nums.push("…");
      nums.push(pages);
    }
    var html = '<button class="pager__btn" data-page="' + (p - 1) + '"' + (p === 1 ? " disabled" : "") + ' aria-label="Previous page">←</button>';
    nums.forEach(function (n) {
      if (n === "…") html += '<span class="pager__gap">…</span>';
      else html += '<button class="pager__num' + (n === p ? " is-active" : "") + '" data-page="' + n + '"' +
        (n === p ? ' aria-current="page"' : "") + ' aria-label="Page ' + n + '">' + n + "</button>";
    });
    html += '<button class="pager__btn" data-page="' + (p + 1) + '"' + (p === pages ? " disabled" : "") + ' aria-label="Next page">→</button>';
    pagerEl.innerHTML = html;
    pagerEl.hidden = false;
  }

  if (pagerEl) pagerEl.addEventListener("click", function (e) {
    var b = e.target.closest("[data-page]");
    if (!b || b.disabled) return;
    state.page = parseInt(b.dataset.page, 10);
    renderGrid();
    var barEl = document.querySelector(".cat-tabs-bar");
    var clearance = barEl ? barEl.getBoundingClientRect().bottom + 16 : 90;
    var top = gridEl.getBoundingClientRect().top + window.scrollY - clearance;
    window.scrollTo({ top: top, behavior: "smooth" });
  });

  /* Grid / list layout toggle (persisted in localStorage) */
  var viewBtns = {
    grid: document.getElementById("view-grid"),
    list: document.getElementById("view-list")
  };
  function applyView() {
    gridEl.classList.toggle("shop__grid--list", state.view === "list");
    for (var v in viewBtns) {
      if (!viewBtns[v]) continue;
      viewBtns[v].classList.toggle("is-active", state.view === v);
      viewBtns[v].setAttribute("aria-pressed", state.view === v ? "true" : "false");
    }
    try { localStorage.setItem("bitmap-shop-view", state.view); } catch (e) { /* ignore */ }
  }
  Object.keys(viewBtns).forEach(function (v) {
    var b = viewBtns[v];
    if (b) b.addEventListener("click", function () { state.view = v; applyView(); renderGrid(); });
  });

  /* Phone toolbar: magnifier button reveals/hides the search field (one-row
     toolbar on narrow screens; the button is display:none on desktop). */
  var searchToggle = document.getElementById("search-toggle");
  if (searchToggle) {
    searchToggle.addEventListener("click", function () {
      var open = document.body.classList.toggle("search-open");
      searchToggle.setAttribute("aria-expanded", open ? "true" : "false");
      if (open) {
        var si = document.getElementById("product-search");
        if (si) si.focus();
      }
    });
  }

  function renderAll() { renderTabs(); renderSubStrip(); renderSeriesStrip(); renderFilters(); renderGrid(); }

  /* When a filter/chip shrinks the result list, the viewport can be left
     below the new (shorter) results — pull it back to the grid top. */
  function keepResultsInView() {
    var barEl = document.querySelector(".cat-tabs-bar");
    var barBottom = barEl ? barEl.getBoundingClientRect().bottom : 66;
    var gridTop = gridEl.getBoundingClientRect().top;
    if (gridTop < barBottom - 8) {
      window.scrollTo({ top: Math.max(0, window.scrollY + gridTop - barBottom - 16), behavior: "smooth" });
    }
  }

  /* ---------------- Events ---------------- */
  tabsEl.addEventListener("click", function (e) {
    var b = e.target.closest(".cat-tab");
    if (!b) return;
    state.tab = b.dataset.tab;
    state.filters = {};
    state.range = { min: "", max: "" };
    state.sub = "";
    state.series = "";
    state.q = "";
    state.page = 1;
    if (searchEl) searchEl.value = "";
    history.replaceState(null, "", "#" + state.tab);
    renderAll();
  });

  if (searchEl) searchEl.addEventListener("input", function () {
    state.q = searchEl.value.trim().toLowerCase();
    state.page = 1;
    renderSubStrip();
    renderSeriesStrip();
    renderFilters();
    renderGrid();
  });

  filtersEl.addEventListener("click", function (e) {
    var more = e.target.closest("[data-more]");
    if (more) { state.expanded[more.dataset.more] = true; renderFilters(); return; }
    var head = e.target.closest(".fgroup__head");
    if (head) {
      var body = head.nextElementSibling;
      var open = body.style.display !== "none";
      body.style.display = open ? "none" : "";
      head.setAttribute("aria-expanded", String(!open));
      head.querySelector(".fgroup__chev").textContent = open ? "⌄" : "⌃";
      return;
    }
    if (e.target.id === "clear-filters") {
      for (var k in state.filters) state.filters[k].clear();
      state.range = { min: "", max: "" };
      state.sub = "";
      state.series = "";
      state.page = 1;
      renderSubStrip(); renderSeriesStrip(); renderFilters(); renderGrid();
      keepResultsInView();
    }
  });

  /* Resolution range: filter live while typing (grid only, so the inputs keep focus),
     re-render the sidebar on commit (change) to refresh counts + clear button */
  filtersEl.addEventListener("input", function (e) {
    var r = e.target.closest("[data-range]");
    if (!r) return;
    state.range[r.dataset.range] = r.value.trim();
    state.page = 1;
    renderGrid();
  });
  filtersEl.addEventListener("change", function (e) {
    var r = e.target.closest("[data-range]");
    if (!r) return;
    state.range[r.dataset.range] = r.value.trim();
    state.page = 1;
    renderSubStrip(); renderFilters(); renderGrid();
    keepResultsInView();
  });

  filtersEl.addEventListener("change", function (e) {
    var cb = e.target.closest("input[type=checkbox][data-g]");
    if (!cb) return;
    var set = state.filters[cb.dataset.g] || (state.filters[cb.dataset.g] = new Set());
    if (cb.checked) set.add(cb.dataset.v); else set.delete(cb.dataset.v);
    state.page = 1;
    renderSubStrip(); renderFilters(); renderGrid();
    keepResultsInView();
  });

  filtersEl.addEventListener("input", function (e) {
    var s = e.target.closest("[data-gsearch]");
    if (!s) return;
    state.groupSearch[s.dataset.gsearch] = s.value;
    var pos = s.selectionStart;
    renderFilters();
    var again = filtersEl.querySelector('[data-gsearch="' + CSS.escape(s.dataset.gsearch) + '"]');
    if (again) { again.focus(); try { again.setSelectionRange(pos, pos); } catch (e2) {} }
  });

  sortEl.addEventListener("change", function () { state.sort = sortEl.value; state.page = 1; renderGrid(); });

  /* Deep links: products.html#cameras etc.; no/unknown hash lands on the first category */
  function applyHash() {
    var h = decodeURIComponent(location.hash.replace("#", ""));
    state.tab = db.tabs.some(function (t) { return t.id === h; }) ? h : (db.tabs.length ? db.tabs[0].id : null);
  }
  window.addEventListener("hashchange", function () { applyHash(); state.filters = {}; state.range = { min: "", max: "" }; state.sub = ""; state.series = ""; state.page = 1; renderAll(); });

  applyHash();
  renderAll();
  applyView();
})();
