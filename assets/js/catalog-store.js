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
    hasLocal: function () { return !!localStorage.getItem(KEY); }
  };

  /* ---- Inline SVG line-art per product "art" key (no photos, no deps) ---- */
  var S = 'fill="none" stroke="#64748b" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"';
  var T = '#0d9488';
  window.CatalogArt = {
    keys: ["camera", "lens", "bar", "ring", "dome", "controller", "grabber", "software", "cable", "stand", "filter"],
    svg: function (key) {
      var body = {
        camera: '<rect x="30" y="45" width="100" height="62" rx="10"/><circle cx="80" cy="76" r="21" stroke="' + T + '"/><circle cx="80" cy="76" r="9"/><path d="M130 58h18v36h-18" stroke="' + T + '"/><path d="M46 45v-9M114 45v-9"/>',
        lens: '<circle cx="100" cy="75" r="44" stroke="' + T + '"/><circle cx="100" cy="75" r="24"/><path d="M100 31v10M100 109v10M56 75h10M134 75h10"/>',
        bar: '<rect x="24" y="60" width="152" height="26" rx="8"/><circle cx="52" cy="73" r="4" fill="' + T + '" stroke="none"/><circle cx="76" cy="73" r="4" fill="' + T + '" stroke="none"/><circle cx="100" cy="73" r="4" fill="' + T + '" stroke="none"/><circle cx="124" cy="73" r="4" fill="' + T + '" stroke="none"/><circle cx="148" cy="73" r="4" fill="' + T + '" stroke="none"/><path d="M176 73h-8"/>',
        ring: '<circle cx="100" cy="75" r="42" stroke="' + T + '"/><circle cx="100" cy="75" r="26"/><path d="M100 33v8M100 109v8M58 75h8M134 75h8"/>',
        dome: '<path d="M40 96a60 44 0 0 1 120 0" stroke="' + T + '"/><path d="M40 96h120"/><path d="M70 66l6 8M100 54v9M130 66l-6 8"/>',
        controller: '<rect x="34" y="46" width="132" height="58" rx="8"/><path d="M52 62h34M52 76h34M52 90h20" stroke="' + T + '"/><circle cx="132" cy="70" r="7"/><circle cx="152" cy="70" r="7"/><path d="M126 90h44"/>',
        grabber: '<rect x="26" y="52" width="148" height="46" rx="6"/><path d="M40 98v10M64 98v10M88 98v10M112 98v10M136 98v10" stroke="' + T + '"/><rect x="128" y="62" width="30" height="24" rx="4"/><path d="M44 64h60M44 76h44"/>',
        software: '<rect x="34" y="40" width="132" height="88" rx="10"/><path d="M34 60h132" stroke="' + T + '"/><path d="M52 80l14 12-14 12M78 104h30"/><circle cx="146" cy="50" r="3" fill="' + T + '" stroke="none"/><circle cx="132" cy="50" r="3"/>',
        cable: '<path d="M30 60h24a14 14 0 0 1 14 14v0a14 14 0 0 1-14 14H44" stroke="' + T + '"/><path d="M170 90h-24a14 14 0 0 0-14-14v0a14 14 0 0 0 14-14h10"/><rect x="20" y="52" width="16" height="16" rx="3"/><rect x="164" y="82" width="16" height="16" rx="3"/>',
        stand: '<path d="M60 30v90M60 30h6"/><path d="M40 120h90" stroke="' + T + '"/><rect x="76" y="42" width="44" height="28" rx="6"/><circle cx="98" cy="56" r="7"/><path d="M60 70h16"/>',
        filter: '<circle cx="86" cy="75" r="34" stroke="' + T + '"/><circle cx="86" cy="75" r="22"/><path d="M132 60h40M132 75h40M132 90h40"/>'
      };
      return '<svg viewBox="0 0 200 150" ' + S + ' aria-hidden="true">' + (body[key] || body.camera) + "</svg>";
    }
  };
})();
