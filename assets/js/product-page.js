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

  var p = db.products.find(function (x) { return x.id === id; });

  if (!p) {
    root.innerHTML = '<div class="pdp-missing">' +
      "<h1>Product not found</h1>" +
      "<p class=\"lead\">This product isn't in the catalogue — it may have been renamed or removed. Browse the full range instead.</p>" +
      '<p style="margin-top:var(--s-6)"><a class="btn btn--primary" href="products.html">Browse all products</a></p></div>';
    document.title = "Product not found | Bitmap Engineering";
    return;
  }

  var tab = db.tabs.find(function (t) { return t.id === p.tab; }) || { label: "Products", id: "" };
  document.title = p.name + " — " + p.brand + " | Bitmap Engineering";

  var price = p.price
    ? '<p class="pdp__price">' + esc(p.price) + "</p>"
    : '<p class="pdp__price pdp__price--quote">Request a quote</p>';

  var specRows = Object.keys(p.attributes || {}).map(function (k) {
    return "<tr><th>" + esc(k) + "</th><td>" + esc(p.attributes[k]) + "</td></tr>";
  }).join("");

  function list(items, cls, label) {
    if (!items || !items.length) return "";
    return '<div class="pdp-pl ' + cls + '"><h3>' + label + "</h3><ul>" +
      items.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") +
      "</ul></div>";
  }

  var visualHTML = p.image
    ? '<div class="pdp__visual">' +
      (p.badge ? '<span class="pcard__badge">' + esc(p.badge) + "</span>" : "") +
      '<img class="pdp__img" src="' + esc(p.image) + '" alt="' + esc(p.name) + '" onerror="this.parentNode.remove()">' +
      "</div>"
    : "";

  root.innerHTML =
    '<nav class="pdp__crumb" aria-label="Breadcrumb">' +
    '<a href="index.html">Home</a> / <a href="products.html">Products</a> / ' +
    '<a href="products.html#' + esc(tab.id) + '">' + esc(tab.label) + "</a> / " + esc(p.name) +
    "</nav>" +
    '<div class="pdp__top' + (p.image ? "" : " pdp__top--single") + '">' +
    visualHTML +
    '<div class="pdp__head">' +
    '<p class="pdp__brand">' + esc(p.brand) + (p.sub ? " · " + esc(p.sub) : "") + "</p>" +
    '<h1 class="pdp__title">' + esc(p.name) + "</h1>" +
    '<p class="lead">' + esc(p.description) + "</p>" +
    price +
    '<div class="pdp__actions">' +
    '<a class="btn btn--primary btn--lg" href="contact.html?product=' + encodeURIComponent(p.name) + '">Request a quote <span class="arrow">→</span></a>' +
    '<a class="btn btn--ghost-light btn--lg" href="mailto:sales@bitmap.com.my?subject=' + encodeURIComponent("Enquiry: " + p.name) + '">Email sales</a>' +
    "</div></div></div>" +
    '<div class="pdp-tabs" role="tablist" aria-label="Product information">' +
    '<button class="pdp-tab is-active" role="tab" id="pdp-tab-specs" aria-selected="true" aria-controls="pdp-panel-specs">Specifications</button>' +
    '<button class="pdp-tab" role="tab" id="pdp-tab-features" aria-selected="false" aria-controls="pdp-panel-features" tabindex="-1">Features</button>' +
    '<button class="pdp-tab" role="tab" id="pdp-tab-docs" aria-selected="false" aria-controls="pdp-panel-docs" tabindex="-1">Downloads &amp; Documentation</button>' +
    "</div>" +
    '<div class="pdp-panel" id="pdp-panel-specs" role="tabpanel" aria-labelledby="pdp-tab-specs">' +
    '<h2 class="visually-hidden">Specifications</h2>' +
    '<table class="spec-table"><tbody>' + specRows + "</tbody></table></div>" +
    '<div class="pdp-panel" id="pdp-panel-features" role="tabpanel" aria-labelledby="pdp-tab-features" hidden>' +
    '<h2 class="visually-hidden">Features</h2>' +
    list(p.pros, "pdp-pl--pros", "Why we like it") + list(p.cons, "pdp-pl--cons", "Trade-offs") + "</div>" +
    '<div class="pdp-panel" id="pdp-panel-docs" role="tabpanel" aria-labelledby="pdp-tab-docs" hidden>' +
    '<h2 class="visually-hidden">Downloads &amp; Documentation</h2>' +
    '<p class="lead pdp-docs__intro">Datasheets, user manuals, dimensional drawings and declarations of conformity for <strong>' + esc(p.name) + "</strong> are supplied directly by our engineers — usually the same day, together with sizing advice for lenses, cables and lighting.</p>" +
    '<ul class="pdp-docs">' +
    ["Datasheet (PDF)", "User manual", "Dimensional / CAD drawings", "Declaration of conformity"]
      .map(function (d) { return "<li>" + d + "</li>"; }).join("") +
    "</ul>" +
    '<p style="margin-top:var(--s-6)"><a class="btn btn--primary" href="mailto:sales@bitmap.com.my?subject=' + encodeURIComponent("Documentation request: " + p.name) + '">Request documentation <span class="arrow">→</span></a></p>' +
    "</div>";

  /* Tab switching */
  var tabbar = root.querySelector(".pdp-tabs");
  tabbar.addEventListener("click", function (e) {
    var b = e.target.closest(".pdp-tab");
    if (!b) return;
    tabbar.querySelectorAll(".pdp-tab").forEach(function (x) {
      var on = x === b;
      x.classList.toggle("is-active", on);
      x.setAttribute("aria-selected", String(on));
      x.tabIndex = on ? 0 : -1;
    });
    document.querySelectorAll(".pdp-panel").forEach(function (pn) { pn.hidden = pn.id !== b.getAttribute("aria-controls"); });
  });

  /* Related: same tab, exclude self, max 3 */
  var rel = db.products.filter(function (x) { return x.tab === p.tab && x.id !== p.id; }).slice(0, 3);
  if (rel.length) {
    relatedEl.hidden = false;
    document.getElementById("related-grid").innerHTML = rel.map(function (r) {
      return '<a class="pcard pcard--mini" href="product.html?id=' + encodeURIComponent(r.id) + '">' +
        (r.image ? '<div class="pcard__visual"><img class="pcard__img" src="' + esc(r.image) + '" alt="' + esc(r.name) + '" loading="lazy" onerror="this.parentNode.remove()"></div>' : "") +
        '<div class="pcard__body"><p class="pcard__brand">' + esc(r.brand) + "</p>" +
        '<h2 class="pcard__name">' + esc(r.name) + "</h2></div></a>";
    }).join("");
  }
})();
