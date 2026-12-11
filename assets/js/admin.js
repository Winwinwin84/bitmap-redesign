/* Bitmap Engineering — catalogue admin (admin.html)
   Edits persist to localStorage. Publish = Export catalog.js → replace file on host. */
(function () {
  "use strict";
  var db = JSON.parse(JSON.stringify(window.CatalogStore.get()));
  var editingId = null; // product id being edited, null = closed, "new" = adding

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function save() { window.CatalogStore.save(db); renderStatus(); }
  function tabLabel(id) {
    var t = db.tabs.find(function (x) { return x.id === id; });
    return t ? t.label : id;
  }
  function slugify(s) {
    return String(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  }
  function uniqueSlug(base, ignoreId) {
    var s = base, i = 2;
    while (db.products.some(function (p) { return p.id === s && p.id !== ignoreId; }) ||
           db.tabs.some(function (t) { return t.id === s; })) s = base + "-" + i++;
    return s;
  }
  function attrKeys() {
    var set = { "Brand": true }; // Brand is a top-level field, always filterable
    db.products.forEach(function (p) { Object.keys(p.attributes || {}).forEach(function (k) { set[k] = true; }); });
    return Object.keys(set).sort();
  }

  /* ---------------- Status bar ---------------- */
  function renderStatus() {
    var el = document.getElementById("adm-status");
    var local = window.CatalogStore.hasLocal();
    el.innerHTML = (local
      ? '<span class="adm-status__dot"></span> Unpublished changes saved <strong>in this browser</strong> (last: ' + esc(db.updatedAt || "—") + "). Use <strong>Publish → Export</strong> to put them on the website."
      : "Showing the published catalogue. Any edit you make is saved in this browser only until you export.");
  }

  /* ---------------- Section switching ---------------- */
  var sections = { categories: null, products: null, attrs: null, site: null, publish: null };
  document.querySelectorAll(".adm-nav button").forEach(function (b) {
    b.addEventListener("click", function () {
      document.querySelectorAll(".adm-nav button").forEach(function (x) { x.classList.remove("is-active"); x.setAttribute("aria-selected", "false"); });
      b.classList.add("is-active"); b.setAttribute("aria-selected", "true");
      Object.keys(sections).forEach(function (k) {
        document.getElementById("adm-" + k).hidden = k !== b.dataset.section;
      });
    });
  });

  /* ================= SITE: WhatsApp team numbers ================= */
  var WA_KEY = "bitmap-whatsapp";
  (function initWa() {
    var nums = Object.assign({}, window.BITMAP_WHATSAPP || {});
    try { Object.assign(nums, JSON.parse(localStorage.getItem(WA_KEY) || "{}")); } catch (e) { /* ignore */ }
    ["kl", "pg", "sg"].forEach(function (k) { document.getElementById("wa-" + k).value = nums[k] || ""; });
    document.getElementById("wa-save").addEventListener("click", function () {
      var nums = {}, bad = [];
      ["kl", "pg", "sg"].forEach(function (k) {
        var raw = document.getElementById("wa-" + k).value;
        var digits = raw.replace(/[^\d]/g, "");
        nums[k] = digits;
        if (raw.trim() && digits.length < 8) bad.push(k.toUpperCase());
      });
      var hint = document.getElementById("wa-hint");
      if (bad.length) {
        hint.style.color = "var(--c-scan-700)";
        hint.textContent = "These look too short: " + bad.join(", ") + " — nothing was saved.";
        return;
      }
      localStorage.setItem(WA_KEY, JSON.stringify(nums));
      hint.style.color = "";
      hint.textContent = "Saved — the bubbles now use these numbers in this browser. To publish site-wide, send them to your developer for assets/data/whatsapp.js.";
    });
  })();

  /* ================= CATEGORIES ================= */
  function renderCategories() {
    var el = document.getElementById("tab-list");
    el.innerHTML = db.tabs.map(function (t, i) {
      var count = db.products.filter(function (p) { return p.tab === t.id; }).length;
      return '<div class="adm-cat" data-i="' + i + '">' +
        '<div class="adm-cat__row">' +
        '<input class="field__in" data-f="label" value="' + esc(t.label) + '" aria-label="Category name">' +
        '<input class="field__in" data-f="blurb" value="' + esc(t.blurb || "") + '" aria-label="Category intro line">' +
        '<span class="adm-cat__n">' + count + " product" + (count === 1 ? "" : "s") + "</span>" +
        '<button class="btn btn--ghost-light btn--sm" data-act="del">Delete</button>' +
        "</div>" +
        '<div class="adm-subs">' +
        (db.subcategories[t.id] || []).map(function (s, j) {
          return '<span class="chip adm-chip">' + esc(s) + '<button data-sub="' + j + '" aria-label="Remove ' + esc(s) + '">×</button></span>';
        }).join("") +
        '<span class="adm-sub-add"><input class="field__in" placeholder="Add sub-category…" data-newsub aria-label="New sub-category for ' + esc(t.label) + '"><button class="btn btn--ghost-light btn--sm" data-act="addsub">Add</button></span>' +
        "</div></div>";
    }).join("");
  }

  document.getElementById("tab-list").addEventListener("input", function (e) {
    var wrap = e.target.closest(".adm-cat"); if (!wrap) return;
    var t = db.tabs[+wrap.dataset.i];
    if (e.target.dataset.f === "label") t.label = e.target.value;
    if (e.target.dataset.f === "blurb") t.blurb = e.target.value;
    save();
  });
  document.getElementById("tab-list").addEventListener("click", function (e) {
    var wrap = e.target.closest(".adm-cat"); if (!wrap) return;
    var i = +wrap.dataset.i, t = db.tabs[i];
    if (e.target.dataset.act === "del") {
      var count = db.products.filter(function (p) { return p.tab === t.id; }).length;
      if (count && !confirm('"' + t.label + '" still has ' + count + " product(s). Delete the category anyway? Products will need reassigning.")) return;
      db.tabs.splice(i, 1); delete db.subcategories[t.id];
      save(); renderCategories();
    }
    if (e.target.dataset.act === "addsub") {
      var input = wrap.querySelector("[data-newsub]");
      var v = input.value.trim();
      if (!v) return;
      db.subcategories[t.id] = db.subcategories[t.id] || [];
      if (db.subcategories[t.id].indexOf(v) === -1) db.subcategories[t.id].push(v);
      save(); renderCategories();
    }
    if (e.target.dataset.sub !== undefined) {
      db.subcategories[t.id].splice(+e.target.dataset.sub, 1);
      save(); renderCategories();
    }
  });

  document.getElementById("tab-add").addEventListener("submit", function (e) {
    e.preventDefault();
    var label = document.getElementById("new-tab-label").value.trim();
    if (!label) return;
    var id = uniqueSlug(label);
    db.tabs.push({ id: id, label: label, blurb: "" });
    db.subcategories[id] = [];
    this.reset(); save(); renderCategories();
  });

  /* ================= PRODUCTS ================= */
  function renderProducts() {
    var el = document.getElementById("prod-table");
    el.innerHTML = '<table class="adm-table"><thead><tr><th>Product</th><th>Brand</th><th>Category</th><th>Sub-category</th><th>Price</th><th></th></tr></thead><tbody>' +
      db.products.map(function (p) {
        return "<tr><td><strong>" + esc(p.name) + "</strong></td><td>" + esc(p.brand) + "</td><td>" + esc(tabLabel(p.tab)) + "</td><td>" + esc(p.sub || "") + "</td><td>" + esc(p.price || "—") + "</td>" +
          '<td class="adm-table__acts"><button class="btn btn--ghost-light btn--sm" data-edit="' + esc(p.id) + '">Edit</button>' +
          '<button class="btn btn--ghost-light btn--sm" data-del="' + esc(p.id) + '">Delete</button></td></tr>';
      }).join("") + "</tbody></table>";
  }

  document.getElementById("prod-table").addEventListener("click", function (e) {
    if (e.target.dataset.edit) { editingId = e.target.dataset.edit; renderEditor(); }
    if (e.target.dataset.del) {
      var p = db.products.find(function (x) { return x.id === e.target.dataset.del; });
      if (p && confirm('Delete "' + p.name + '" from the catalogue?')) {
        db.products = db.products.filter(function (x) { return x.id !== p.id; });
        if (editingId === p.id) editingId = null;
        save(); renderProducts(); renderEditor();
      }
    }
  });
  document.getElementById("prod-add").addEventListener("click", function () { editingId = "new"; renderEditor(); });

  function attrRow(k, v) {
    return '<div class="adm-attrrow"><input class="field__in" data-ak value="' + esc(k) + '" placeholder="Attribute (e.g. Interface)">' +
      '<input class="field__in" data-av value="' + esc(v) + '" placeholder="Value">' +
      '<button type="button" class="btn btn--ghost-light btn--sm" data-rmattr>×</button></div>';
  }

  function renderEditor() {
    var form = document.getElementById("prod-editor");
    if (!editingId) { form.hidden = true; return; }
    form.hidden = false;
    var isNew = editingId === "new";
    var p = isNew ? { name: "", brand: "", tab: db.tabs[0] && db.tabs[0].id, sub: "", badge: "", price: "", image: "", ref: "", description: "", attributes: {}, docs: [], features: [], pros: [], cons: [] }
      : db.products.find(function (x) { return x.id === editingId; });
    if (!p) { editingId = null; form.hidden = true; return; }

    document.getElementById("editor-title").textContent = isNew ? "Add product" : "Edit: " + p.name;
    form.elements.name.value = p.name;
    form.elements.brand.value = p.brand;
    form.elements.tab.innerHTML = db.tabs.map(function (t) {
      return '<option value="' + esc(t.id) + '"' + (t.id === p.tab ? " selected" : "") + ">" + esc(t.label) + "</option>";
    }).join("");
    form.elements.sub.innerHTML = (db.subcategories[p.tab] || []).map(function (s) {
      return '<option value="' + esc(s) + '"' + (s === p.sub ? " selected" : "") + ">" + esc(s) + "</option>";
    }).join("") || '<option value="">— no sub-categories yet —</option>';
    form.elements.badge.value = p.badge || "";
    form.elements.price.value = p.price || "";
    form.elements.image.value = (Array.isArray(p.images) && p.images.length ? p.images : (p.image ? [p.image] : [])).join(", ");
    form.elements.ref.value = p.ref || "";
    form.elements.description.value = p.description || "";
    form.elements.docs.value = (p.docs || []).map(function (d) { return d.label + " | " + d.url; }).join("\n");
    form.elements.features.value = (p.features || []).join("\n");
    form.elements.pros.value = (p.pros || []).join("\n");
    form.elements.cons.value = (p.cons || []).join("\n");
    document.getElementById("f-attrs").innerHTML = Object.keys(p.attributes || {}).map(function (k) { return attrRow(k, p.attributes[k]); }).join("");
    form.dataset.id = p.id === undefined ? "" : p.id;
  }

  document.getElementById("prod-editor").addEventListener("click", function (e) {
    if (e.target.dataset.rmattr !== undefined) e.target.closest(".adm-attrrow").remove();
    if (e.target.id === "add-attr") {
      e.target.insertAdjacentHTML("beforebegin", attrRow("", ""));
    }
    if (e.target.id === "editor-cancel") { editingId = null; renderEditor(); }
  });

  document.getElementById("prod-editor").addEventListener("submit", function (e) {
    e.preventDefault();
    var f = this.elements;
    if (!f.name.value.trim()) { alert("Product name is required."); return; }
    var attrs = {};
    this.querySelectorAll(".adm-attrrow").forEach(function (row) {
      var k = row.querySelector("[data-ak]").value.trim();
      var v = row.querySelector("[data-av]").value.trim();
      if (k && v) attrs[k] = v;
    });
    var imgList = f.image.value.split(",").map(function (s) { return s.trim(); }).filter(Boolean);
    var data = {
      name: f.name.value.trim(), brand: f.brand.value.trim() || "Bitmap Select",
      tab: f.tab.value, sub: f.sub.value, badge: f.badge.value.trim(),
      price: f.price.value.trim(),
      image: imgList[0] || "", ref: f.ref.value.trim(),
      description: f.description.value.trim(),
      attributes: attrs,
      docs: f.docs.value.split("\n").map(function (s) {
        var i = s.indexOf("|");
        if (i < 0) return null;
        var label = s.slice(0, i).trim(), url = s.slice(i + 1).trim();
        return label && url ? { label: label, url: url } : null;
      }).filter(Boolean),
      features: f.features.value.split("\n").map(function (s) { return s.trim(); }).filter(Boolean),
      pros: f.pros.value.split("\n").map(function (s) { return s.trim(); }).filter(Boolean),
      cons: f.cons.value.split("\n").map(function (s) { return s.trim(); }).filter(Boolean)
    };
    if (imgList.length > 1) data.images = imgList;
    if (editingId === "new") {
      data.id = uniqueSlug(slugify(data.brand + " " + data.name));
      db.products.push(data);
      editingId = null;
    } else {
      var p = db.products.find(function (x) { return x.id === editingId; });
      data.id = p.id;
      db.products[db.products.indexOf(p)] = data;
      editingId = null;
    }
    save(); renderProducts(); renderEditor(); renderCategories();
  });

  /* tab change refreshes sub options */
  document.getElementById("prod-editor").addEventListener("change", function (e) {
    if (e.target.name === "tab") {
      var subs = db.subcategories[e.target.value] || [];
      this.elements.sub.innerHTML = subs.map(function (s) { return '<option value="' + esc(s) + '">' + esc(s) + "</option>"; }).join("") || '<option value="">— no sub-categories yet —</option>';
    }
  });

  /* ================= ATTRIBUTES & FILTERS ================= */
  function renderAttrs() {
    var keys = attrKeys();
    function box(listId, field, help) {
      document.getElementById(listId).innerHTML = keys.map(function (k) {
        var on = db[field].indexOf(k) !== -1;
        return '<label class="fcheck"><input type="checkbox" data-k="' + esc(k) + '"' + (on ? " checked" : "") + "><span>" + esc(k) + "</span></label>";
      }).join("") || "<p class=\"text-dim\">Add attributes on products first.</p>";
    }
    box("filter-keys", "filterGroups");
    box("card-keys", "cardAttributes");
  }
  function attrHandler(field) {
    return function (e) {
      var cb = e.target.closest("input[data-k]"); if (!cb) return;
      var k = cb.dataset.k;
      var arr = db[field];
      var i = arr.indexOf(k);
      if (cb.checked && i === -1) arr.push(k);
      if (!cb.checked && i !== -1) arr.splice(i, 1);
      save();
    };
  }
  document.getElementById("filter-keys").addEventListener("change", attrHandler("filterGroups"));
  document.getElementById("card-keys").addEventListener("change", attrHandler("cardAttributes"));

  /* ================= PUBLISH ================= */
  document.getElementById("export-btn").addEventListener("click", function () {
    var body = "/* Bitmap Engineering — Product catalogue data (exported " + new Date().toISOString() + ") */\nwindow.BITMAP_CATALOG = " + JSON.stringify(db, null, 2) + ";\n";
    var a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([body], { type: "text/javascript" }));
    a.download = "catalog.js";
    a.click();
    URL.revokeObjectURL(a.href);
    document.getElementById("publish-hint").textContent = "Downloaded. Upload it to the site at assets/data/catalog.js (replace the file), then hard-refresh.";
  });

  document.getElementById("import-btn").addEventListener("click", function () { document.getElementById("import-file").click(); });
  document.getElementById("import-file").addEventListener("change", function () {
    var f = this.files[0]; if (!f) return;
    var r = new FileReader();
    r.onload = function () {
      try {
        var text = String(r.result);
        var start = text.indexOf("{");
        var end = text.lastIndexOf("}");
        var parsed = JSON.parse(text.slice(start, end + 1));
        if (!parsed.tabs || !parsed.products) throw new Error("missing tabs/products");
        db = parsed;
        window.CatalogStore.save(db);
        renderAll();
        document.getElementById("publish-hint").textContent = "Imported " + db.products.length + " products. Review, then Export to publish.";
      } catch (err) {
        alert("Could not read that file as a Bitmap catalogue: " + err.message);
      }
    };
    r.readAsText(f);
    this.value = "";
  });

  document.getElementById("reset-btn").addEventListener("click", function () {
    if (!confirm("Discard your local edits and reload the published catalog.js?")) return;
    window.CatalogStore.reset();
    db = JSON.parse(JSON.stringify(window.CatalogStore.shipped));
    renderAll();
    document.getElementById("publish-hint").textContent = "Local edits discarded — showing the published catalogue.";
  });

  /* ---------------- boot ---------------- */
  function renderAll() {
    renderStatus(); renderCategories(); renderProducts(); renderEditor(); renderAttrs();
  }
  renderAll();
})();
