/* Bitmap Engineering — catalogue store (shipped data + localStorage overlay)
   Admin edits live in localStorage; exporting from admin.html produces a new
   catalog.js for the server. */
(function () {
  "use strict";
  var KEY = "bitmap-catalog-v3";

  window.CatalogStore = {
    shipped: window.BITMAP_CATALOG,
    get: function () {
      try {
        var raw = localStorage.getItem(KEY);
        if (raw) {
          var d = JSON.parse(raw);
          if (d && d.tabs && d.products) return d;
        }
      } catch (e) { /* corrupted overlay — fall through to shipped */ }
      return window.BITMAP_CATALOG;
    },
    save: function (data) {
      data.updatedAt = new Date().toISOString().slice(0, 10);
      localStorage.setItem(KEY, JSON.stringify(data, null, 2));
      return data;
    },
    reset: function () { localStorage.removeItem(KEY); },
    hasLocal: function () { return !!localStorage.getItem(KEY); },
    /* A product may have one `image` or several in an `images` array. */
    firstImage: function (p) {
      if (Array.isArray(p.images) && p.images.length) return p.images[0];
      return p.image || "";
    },
    imagesOf: function (p) {
      if (Array.isArray(p.images) && p.images.length) return p.images.filter(Boolean);
      return p.image ? [p.image] : [];
    }
  };
})();
