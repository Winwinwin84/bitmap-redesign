# Handover — Bitmap Engineering Redesign

Session: 2026-12-11 overnight (autonomous). Repo: https://github.com/Winwinwin84/bitmap-redesign
Open `index.html` directly — everything works from `file://` (relative paths, no build).

## What was built

A 7-page static site (index / products / services / **applications** / **knowledge** / about / contact) in plain
HTML/CSS/JS with a token-based design system, **plus a data-driven product shop**:

- `assets/css/tokens.css` — all colors, fluid type scale, spacing, radii, shadows, motion
- `assets/css/base.css` — reset, themes (dark/light tiles), reveal motion, reticle motif
- `assets/css/components.css` — nav, buttons, cards, hero viewport, family bar, stats,
  timeline, forms, footer, scroll-progress, shop (tabs/filters/cards), product detail, admin
- `assets/js/main.js` — sticky nav, mobile menu, mega menu aria, scroll-reveal (IO + fallback), progress
  bar, form stub
- `assets/data/hero.js` + `assets/js/hero-slideshow.js` — homepage hero slideshow
  (shipped data + localStorage overlay, crossfade/Ken Burns, dots, pause)
- `image-manager.html` + `assets/js/image-manager.js` — add/remove/reorder hero images
- `assets/data/catalog.js` — **the catalogue database** (tabs, sub-categories, filter groups,
  card attributes, products with attributes/optional price). Single source of truth for the
  *list* fields. Heavy per-product data (specs/features/docs) lives in
  `assets/data/details/<product-id>.js` and is loaded on demand by product.html
  (keeps catalog.js ~500 KB instead of ~4.3 MB; works on `file://`)
- `assets/js/catalog-store.js` — loads catalog + localStorage overlay; shared SVG art library
- `assets/js/shop.js` — products.html: category tabs, filter sidebar
  (per-category groups, live counts, group search, show-more), sort, card grid,
  **pagination (90 products per page)**
- `assets/js/product-page.js` — product.html?id=…: detail page with spec table, pros/cons,
  related products
- `assets/js/admin.js` + `admin.html` — **catalogue admin studio**: CRUD categories,
  sub-categories, products, attribute→filter/card config; edits persist in localStorage;
  Export/Import catalog.js publishes them to the site
- `research/benchmark-analysis.md` — critique of Hikrobotics / a leading vision-vendor site / Apple / Xiaomi MY
- `research/content-inventory.md` — every fact extracted from the live bitmap.com.my
- `knowledge.html` — **Knowledge hub**: "start here" cards + downloadable one-page PDF guides
- `assets/knowledge/*.pdf` — 3 generated cheat sheets (camera resolution, lighting basics,
  camera interface comparison). Plain factual content; regenerate with a small PDF script if edited
- `DESIGN-NOTES.md` — full assumptions log (read this second)

### How the shop data flow works (important)

`catalog.js` (shipped) → `CatalogStore.get()` overlays any localStorage copy →
shop/product pages render from that. Admin edits live in **this browser only**;
`Publish → Export catalog.js` downloads the updated file; replacing
`assets/data/catalog.js` on the host publishes it for everyone. No backend needed.

**Per-category filters are automatic**: a filter group appears on a category tab only
if that tab's products carry the attribute (Cameras → Interface; Lighting → Light
Type/Colour; Lenses → Mount). Sample products are realistic placeholders — verify
specs/prices before launch.

**Search box (beside Sort)**: free-text AND-search within the current tab — every
space-separated word must appear in the product's name, brand, series, attributes
or description. It narrows the grid, the result count and the filter counts
together; it resets when you switch category tabs.

### Colour distribution rebalance (2026-12-11)

The four brand colours now each have a clear job instead of vermilion doing
everything (was 82 uses vs 3 blue / 0 sand):

| Colour | Role | Where |
|---|---|---|
| Vermilion `#E55437` | **actions** | primary buttons, kickers, active tab/nav underline, hero accent word, slideshow progress, focus rings, card links |
| Blue `#3097BF` | **structure / info** | chips, card step numbers (01/02), stat numbers, timeline dots + years, category tab counts, family-bar label, Applications CTA band (was the old "teal" gradient), inline links |
| Sand `#E1CF79` | **highlights** | product badges, hero meta underline, timeline spine, footer column headings (via new AA-safe `--c-sand-700: #7a6626` text token), kicker on dark bands |
| Mist `#B4B4B4` | **neutrals** | borders, inputs, muted text (unchanged) |

Note: `--c-sand-500` is only AA-safe as a *background* (badges) or on dark
surfaces; for sand-coloured **text on light** use `--c-sand-700`.
The class names `cta-band--teal` / `btn--on-teal` are legacy — the band is now
the blue gradient.

### Hero slideshow + image manager (added 2026-12-11)

- The hero's right column is no longer the canvas "LIVE CAM-01" mock (markup +
  main.js parallax removed). It is now a **photo slideshow** of real machine-vision
  applications: crossfade + Ken Burns drift, caption chip, progress bar, dots and
  a pause button. Auto-advance pauses off-screen / on hidden tabs; with
  `prefers-reduced-motion` there is no auto-advance (dots only) and no Ken Burns.
- `assets/data/hero.js` — `window.BITMAP_HERO = { interval, images:[{src, caption}] }`
  (12 curated slides shipped). Same shipped+overlay pattern as the catalogue:
  localStorage key **`bitmap-hero`** overrides it in the browser.
- `assets/js/hero-slideshow.js` — renders the slideshow on any page containing a
  `#hero-showcase` figure (homepage + the manager's preview). Re-runnable: it
  clears its containers first, which is how the manager refreshes its live preview.
- `image-manager.html` + `assets/js/image-manager.js` — add / remove / reorder /
  re-caption slides with a live preview; **Export hero.js** downloads the file to
  upload back to `assets/data/hero.js`. Linked from admin.html's nav ("Hero images").
- `assets/img/showcase/` — harvested application photography:
  - `basler/` — 108 images (webp, 1280w) crawled from baslerweb.com/en-sg/solutions/
    + its industry/use-case subpages (Contentful CDN, `?w=&fm=webp` params).
  - `hikrobot/` — 13 application images with titles/subtitles from
    hikrobotics.com/en/machinevision/application/ (4 category list pages).
  - `manifest.json` — every file with its source URL + original caption.
  The 12 in hero.js are a curated mix; swap freely via the manager.

> **⚠️ Copyright — read before launch.** The Basler photos are Basler AG's
> copyrighted marketing material and **Bitmap is not a Basler partner** — these
> must be replaced with the client's own project photos (or licensed) before the
> site goes live. The Image Manager exists precisely so this swap is a
> content task, not a code change. Hikrobot images are defensible under the
> distributor relationship, but confirm with Hikrobot's channel marketing terms.

### Shop: Resolution range filter (added 2026-12-11)

- Categories whose products carry a `Resolution` attribute (Area Scan Cameras,
  Lenses — anything that gets one later) automatically get a **Resolution (MP)**
  filter group: From/To number inputs + an "Available in this category" hint.
  Filtering parses the leading number of the attribute ("0.4 MP" → 0.4);
  products without a resolution are excluded while a range is set.
- Implemented entirely in `shop.js` (`state.range` + `.frange` CSS) — no catalog
  data change, so it also works for browsers holding an older localStorage
  catalogue. Range resets on tab switch and via "Clear all filters".

### Applications page (added 2026-12-11)

- `applications.html` — nav item **after Products** on every page. Eight industry
  cards (Electronics & PCBA, Semiconductor, Automotive, F&B packaging, Pharma,
  Precision machining, Logistics, Solar & battery), each with typical inspections
  and a link to the matching shop category; plus a 3-step "how an application gets
  proven" section and the standard CTA band. Content is generic machine-vision
  practice (no invented client claims) — review with the client before launch.
- The nav now collapses to the hamburger at **1020px** (was 900px) because the
  five links + three WhatsApp pills need ~1016px.

### Shop categories = Hikrobot taxonomy (restructured 2026-12-11)

- The shop now has **15 category tabs** mirroring Hikrobot's product taxonomy plus
  two Bitmap-specific tabs: Area Scan Camera · Line Scan Camera · Smart Camera ·
  Fixed Code Reader · Handheld Code Reader · Binocular Structured Light Stereo
  Camera · 3D Laser Profile Sensor · 3D Cameras for Logistics · AI Training &
  Inference System · Vision Controller · Vision Components · Lens · Light Source ·
  **Software** · **Accessories** (Bitmap distributes non-Hikrobot brands too).
- The mega menu (all pages) and the shop tab bar list all 15; the tab bar
  horizontally scrolls on narrow screens.
- **5 models per category** were harvested as a pilot (temp script
  `harvest-cats.js` — iterates each category's series via
  `VisionProductContent?firstModuleId=<top>&secondaryModuleId=<series>`, pulls
  specs/features/docs per model, downloads images to `assets/img/hikrobot/`).
  **Area Scan has since been fully harvested (580 models)** — see next section;
  the other categories still hold the 5-model pilot set.
- AI Training & Inference System has only **2 entries** (VAC3000 / VAC5000
  Series): Hikrobot's API exposes no model-level records for that category —
  the series pages carry the info. Their PDPs show description only (no spec table).
- Existing products were remapped: old cameras → Area Scan Camera, lenses → Lens,
  lighting → Light Source, acquisition cards → Vision Components.

### Hikrobot area-scan catalogue (added 2026-12-11 — initial 50-model pilot)

- 50 real Hikrobot 3rd-gen area-scan models (MV-CT… series) harvested from
  hikrobotics.com's public JSON APIs: full spec tables (sensor, resolution, frame
  rate, interface, ingress rating, dimensions…), generated descriptions and
  honest pros/cons per BASE/PRO/MAX tier.
- Product photos are stored locally in `assets/img/hikrobot/<product-id>.png`
  (hotlinking is blocked by their CDN with 403/404). Each product page also links
  to the official Hikrobot page (`ref` field). Image usage is per your distributor
  permission — keep that on file.
- New optional product fields: `image` (local path or URL) and `ref` (official
  vendor page link, kept in data but not rendered — product pages keep customers
  on Bitmap's site). For multiple photos per model, add an `images` array
  (or comma-several URLs in the admin "Image URL(s)" field): the product page
  then auto-rotates the photos (pauses on hover / reduced-motion) and clicking
  any photo opens a full-screen viewer (arrows/Esc supported). Cards and related
  tiles always show the first image.
- `docs` field: array of `{label, url}` shown as plain links in the Downloads &
  Documentation tab (no intro text). The 50 Hikrobot models' links were harvested
  from `VisionProductDocument?id=<ref id>` (the same file API hikrobotics.com
  uses; files live on itapi.hikvision.com). Products without docs show a single
  "Request documentation" mailto. Editable in admin as "Label | URL" lines —
  replace a harvested link with a local file (e.g. `Datasheet (PDF) |
  assets/docs/x.pdf`) any time.
- `specs` field: the full vendor spec sheet, harvested per model from
  `VisionProductConfig?id=<ref id>` — array of `{group, name, value}` (groups:
  Model, Performance, Electrical feature, Mechanical, General). The Specifications
  tab renders it grouped with section headers; products without `specs` (non-Hikrobot,
  manual entries) fall back to the curated `attributes` table. `attributes`
  remain the source for shop filters/cards. Re-run: temp script `harvest-specs.js`.
- **Doc URL fix (2026-12-12):** the harvested `downloadUrl` host `itapi.hikvision.com`
  turned out to be NXDOMAIN (does not resolve publicly at all). The document API also
  returns a relative `url` path (`/en2/source/vision/document/...`) that serves from
  www.hikrobotics.com — all Hikrobot doc links now use that (verified: 200 + PDF).
  Re-run pattern: temp script `hik-docs-fix.js` (re-fetches `VisionProductDocument`
  and rewrites `docs` in the detail files; resumable).
- `features` field: the 50 Hikrobot area-scan models carry their real "Key
  Feature" bullets harvested from the Hikrobot product API (`productIntroduction`
  of the VisionProductContent list API), rendered in the Features tab with a
  "as published by Hikrobot" source note. No editorial copy. Products without
  `features` fall back to `pros`/`cons` (still used by non-Hikrobot entries);
  products with neither hide the Features tab. Re-run pattern: temp script
  `harvest-features.js` (needs browser-like headers — the CDN 403s plain node).
- New filter groups on Cameras: Colour, Shutter, Ingress Rating.
- Re-run pipeline (if you want newer models later): the harvest script pattern is
  list API `VisionProductContent?firstModuleId=78&secondaryModuleId=145&page=1&size=50`
  + per-id `VisionProductConfig?id=`; images must be captured from rendered
  product pages (canvas export), not fetched directly.

### Hikrobot area-scan FULL harvest (2026-12-11 overnight)

- Client approved the full harvest. **All 580 Hikrobot area-scan models** are now
  in the catalogue (was 50). Harvested via the list API with `size=100` (6 pages),
  then per-model `VisionProductConfig` (specs), `VisionProductDocument` (docs),
  `productIntroduction` (feature bullets) and product image download to
  `assets/img/hikrobot/<id>.png`. Descriptions are generated from real spec
  values (generation, MP, colour, sensor, interface, BASE/PRO/MAX tier) — no
  invented copy. Resumable script pattern: `harvest-hik-all.js` + `hik-state.json`.
- The Area Scan tab now holds **934 products** (580 Hikrobot + 354 Daheng) → the
  shop paginates them (below).
- Brand filter picks up Hikrobot/Daheng automatically via the "Brand" filter group.

### Daheng area-scan catalogue (2026-12-11 overnight — COMPLETE)

- **Daheng Imaging is a close partner** (like Hikrobot). **All 20 area-scan series
  / 354 models** from en.daheng-imaging.com are harvested into the Area Scan tab:
  MERCURY3 (MER3-X2, MER3-G3-P), MERCURY2 (MER2-G, MER2-G-P, MER2-U3, MER2-U3-L),
  MERCURY2 Super (ME2S-U3, ME2S-G-P), MERCURY2 Plus (ME2P-G-P, ME2P-U3), MARS
  (G-P, U3, G5-P, GT, X2), VENUS (U3 board, G board) and legacy MERCURY (U3,
  U3-L, G-P). 354/354 models have full spec tables + vendor descriptions;
  345/354 have product photos (9 models' detail pages carried no main image).
- Three-phase resumable pipeline (site 504s constantly — every phase retries and
  caches to disk, re-run to resume):
  1. `daheng-p1-series.js` → `daheng-models.json`: each series' model table
     (model, resolution, fps, sensor, pixel size, interface, spectrum, datasheet PDF).
  2. `daheng-p2-details.js` → `daheng-details-state.json`: per model detail page —
     meta description (real vendor copy), full spec table (`td.td1` rows), main
     product image downloaded to `assets/img/daheng/<id>.<ext>`.
  3. `daheng-p3-merge.js`: rebuilds all `daheng-*` products in catalog.js (slim)
     + `assets/data/details/<id>.js` (specs + datasheet link). Safe to re-run.
- Daheng entries: brand "Daheng", tab "area-scan", `ref` = official detail page,
  datasheet PDFs linked from the series table (`/uploadfile/...pdf`).
  (Spot-checked 2026-12-12: Daheng `/uploadfile/...pdf` links resolve, 200 + PDF.)

### Hikrobot fixed code reader FULL harvest (2026-12-12)

- **All 67 currently-available fixed-mount code readers** from the Hikrobot
  machine-vision product API (`firstModuleId=111`, `secondaryModuleId=158`,
  `showEol=false` on the site = API returns Available only) replaced the 5 thin
  pilot entries in the Fixed Code Reader tab. Catalogue total: **1,067 products**.
- Per model: full spec table (`VisionProductConfig`: symbologies, reading speed,
  depth of field, I/O, optics, IP rating…), "Key Feature" bullets from
  `productIntroduction`, datasheet/manual/drawing links (`VisionProductDocument`,
  via the working `/en2/source/...` paths) and product photo in
  `assets/img/hikrobot/<id>.png`. 67/67 have specs + docs + images, zero errors.
- Card attributes: **Interface, Light Type, Mount, Resolution** (Max Frame Rate
  is replaced by the reading-speed spec in the table). Facet values normalised
  for the sidebar — Light Type → Red / Red (polarized) / White / White (polarized)
  / Blue; Mount → M5.4/M5.5/M5.8/M10/M12/D14-mount; Interface → Fast Ethernet /
  USB 2.0 / USB 3.0. Full original text stays in the spec table.
- Resumable pipeline: temp script `hik-coder-harvest.js` + `hik-coder-state.json`
  (same pattern as `harvest-hik-all.js`; re-run to refresh, merge rebuilds all
  `fixed-code` products + detail files from scratch).

### CST light-source harvest + sub-category strip (2026-12-12)

- **92 CST models** (partner brand, cstmv.com — image use explicitly approved)
  added to the Light Source tab: **5 models from each of 19 sub-categories**
  (Ring / Bar / Coaxial / Area & Backlight / Dome & Shadowless / Line / Point /
  Arch / Light Box / AOI / Polarized / Structured / Pin Inspection / UV / IR /
  RGB / Burst / Time-Division Line-Scan / Multi-Channel Sequential). A few
  categories only list 4 models on the vendor site. Catalogue total: **1,159**.
- Vendor pages are Mandarin; spec labels + values are translated by a phrase
  dictionary in the harvest script (`cst-harvest.js`, temp) — colours,
  environments, service-life and warranty boilerplate have dedicated sentence
  patterns. Terminology follows CCS/TMSlite conventions; **review the English
  terms and correct the dictionary if needed**, then re-run the script.
- Some vendor pages carry no spec table (only a dimension drawing); for those
  the colour/wavelength is derived from the model code (-W/-R/-B/-G, UV365,
  IR850, RGB). 77/92 have detail files with the translated spec table; the
  rest fall back to the card attributes.
- Photos + dimension drawings downloaded to `assets/img/cst/<id>.png` /
  `<id>-dim.png`; products with both get a 2-image PDP gallery.
- **Sub-category strip**: `products.html` has a `#sub-strip` nav above the
  grid; `shop.js` renders it only for tabs in `SUB_TABS` (currently
  light-source). Horizontal scroll + mouse drag-to-pan, chips show live counts
  (respect other filters, ignore themselves), "All" resets. `state.sub` filters
  in `matches()`; reset on tab switch / hash change / Clear-all. CSS `.sub-strip`
  / `.sub-chip` in components.css. Existing light products' `sub` values were
  normalised (Hikrobot MV-LRSS → "Ring Lights", Moritex dome → "Dome &
  Shadowless Lights") so chips are clean.
- `cardAttributes` gained **Power** and **Wavelength** (after Colour) for the
  CST cards; other tabs unaffected (they don't carry those attributes).
- Fixed an old latent a11y bug found during QA: PDP gallery dots were 9px touch
  targets (only flagged once 2-image products existed) — now 24×24 hit areas
  with the small visual dot via `::before`.
- Resumable pipeline: temp script `cst-harvest.js` + `cst-state.json` (same
  pattern as the Hikrobot harvests; re-run refreshes list order + rebuilds all
  `cst-*` products and detail files).

### Homepage stats block moved to About (2026-12-12)

- The "A decade of vision work in the region" stats + trust-chip section was
  moved from `index.html` to `about.html` (inserted after the page hero, before
  the story section). Markup unchanged; homepage now flows showcase → CTA.

### Series filter row (third row, 2026-12-12)

- **Back Lights**: sub-category "Area & Backlight Lights" renamed to
  **"Back Lights"** (chip + harvest config). Series names registered for the
  six CST back-light families: HFS Standard / PHFS Parallel / KHFS Aperture
  (bottom), 2FS Standard / 2PFS Parallel / 2KFS Aperture (side) Back Light.

- **Area Scan Camera** also gets the series row (`SERIES_TABS` in shop.js =
  light-source + area-scan). Series codes derived from model prefixes by a
  one-off script (`area-scan-series.js` in the harvest temp dir):
  Hikrobot `MV-C<T|A|B|E|H|I|M|S|U>` → "CT Series" etc.; Daheng
  MER2+ME2S → Mercury2 (132), ME2P → Mercury2 Plus, MER3 → Mercury3,
  MER → Mercury, VEN → Venus, VEN2+VE2S → Venus2, MARS → Mars.
  930/934 assigned; the 4 without a vendor series (MVAC ×2, MV-DV, HK)
  get no chip and appear in every series-filtered view only when no chip
  is active.
- On area-scan the row filters the whole tab (no sub-category strip there);
  on light-source it still narrows within the selected sub-category chip.
- `db.seriesNames` is the single place to rename any series chip.

### Series filter row (third row, 2026-12-12) — original (light source)

- CST sub-categories that span multiple series (e.g. Bar Lights = 2BS/2BD/
  2HBS/ROS) get a **third chip row under the sub-category strip**, shown only
  when the active sub has ≥2 series among the current results.
- `cst-harvest.js` now stores `series` (the vendor series code, e.g. "2BS")
  on every CST catalogue entry; Hikrobot products have none.
- `shop.js`: `state.series` + `matches(..., ignoreSeries)`; `renderSeriesStrip`
  counts per series (respecting other filters, ignoring series itself), chips
  in catalogue (= vendor) order. Display names live in the catalogue data as
  `db.seriesNames` (2BS Standard Bar Light, 2BD High Uniformity Bar Light,
  2HBS High Intensity Bar Light, ROS Quad Bar Light); other series show the
  bare code (recognisable from the part number). Chips **toggle**: click to
  filter, click again to clear (no "All" chip). Resets on tab switch, sub
  switch, clear-filters, hash change. A "SERIES" caption sits at the left of
  the row.
- Markup: `#series-strip-row` inside the sticky `.cat-tabs-bar` (row 3);
  reuses `.sub-strip`/`.sub-chip` styles with a smaller `.sub-chip--series`.

### Ring Light per-sub-category attributes (2026-12-12)

- **"All" chip removed** from the sub-category strip: entering Light Source
  (or clearing filters) now auto-selects the first sub-category (Ring Lights),
  so cards never mix attribute sets. `renderSubStrip` normalizes an empty
  `state.sub` to the first key; a chip whose count dropped to 0 under other
  filters can still be selected (shows "0 products" instead of jumping).

- First pass at giving each light-source sub-category its own card attributes,
  starting with **Ring Lights** (more sub-categories to follow one by one).
- `cst-harvest.js`: `parseListPage` now also returns the CST list column
  headers (`ul.cp-list-top`); `headerToAttr()` maps 长(外径)/宽(内径)/高/发光面/
  功率/波长 to Outer Diameter / Inner Diameter / Height / Emitting Area /
  Power / Wavelength; `dimAttrs()` aligns each pick's cells with its headers.
  The merge backfills dims onto already-shipped products (existing-id path)
  and adds the three dim keys to `db.cardAttributes` after Wavelength.
- Hikrobot ring lights (`MV-LRSS-H-<N>-W`) get `Outer Diameter: N mm` derived
  from the model code (their only dimension source).
- `shop.js`: `SUB_CARD_ATTRS` maps sub-category → card attribute order
  (Ring Lights: Outer Diameter, Inner Diameter, Height, Colour, Power,
  Wavelength). Applied in `cardHTML` when a strip chip is active; falls back
  to the default order when a product carries fewer than 2 of those keys
  (e.g. Hikrobot rings show Product Type + Outer Diameter). List view picks
  the new columns up automatically via `cardAttributes`.
- `product-page.js`: when a harvested vendor spec sheet exists it wins, but
  `DIM_ATTRS` (Outer/Inner Diameter, Height) missing from it are appended as a
  "Physical" table so PDPs show the dims too.
- Fixed a latent 404 bug: 29 CST products referenced `-dim.png` drawings that
  were never downloaded (vendor page had none, but state marked done). Merge
  now checks the file exists; a cleanup pass stripped the dead refs.
- Ring chip = 10 products (5 Hikrobot + 5 CST). CST cards show
  OD/ID/Height/Colour, e.g. CST-RS3475-W: 34 mm / 10 mm / 19 mm / White.

### Moritex + Bitmap Select models removed (2026-12-12)

- All 11 remaining Moritex (2) and Bitmap Select (9) products were removed from
  the library per request: light-source bar/ring/dome/controller, vision-component
  grabbers/hubs, software licences, and accessories. Detail files deleted too.
- The **Software** and **Accessories** tabs became empty and were removed from
  `db.tabs`; their nav-dropdown + footer links were stripped from all 8 pages
  (the footer "Software Development" link to `services.html` stays — that is a
  service, not a product tab). Catalogue now: **1,148 products, 13 tabs**
  (Hikrobot 702, Daheng 354, CST 92).
- Light Source tab is now pure CST + Hikrobot (97 products); the "Controllers &
  Power" sub chip disappeared with the Bitmap Select controller.
- `admin.html` brand placeholder updated to current brands. `admin.js` still
  defaults new products to brand "Bitmap Select" — change there if you want a
  different default.

### Shop pagination (90 per page)

- `PAGE_SIZE = 90` in `shop.js`; pager nav (`← 1 2 3 … n →`) under the grid with
  a numbered window + ellipses. Page resets on tab switch, search, sort, filter
  change and hash change; count line shows "580 products · page 3 of 7".
- Works in both grid and list views; pager CSS is `.pager*` in components.css.

### Catalogue split: on-demand detail files

- `catalog.js` now carries only list fields (~500 KB). Specs/features/docs/pros/cons
  live in `assets/data/details/<id>.js` (`window.BITMAP_DETAILS[id] = {...}`),
  injected as a `<script>` by product.html only when that product's PDP opens —
  works on `file://`, keeps the shop payload small.
- Splitter: `split-catalog.js` (one-off). Admin note: **Export catalog.js from
  admin.html still writes a single self-contained file** (with inline detail
  fields); product-page.js renders inline fields first and only injects the
  details file when the product has none — both formats work.

> **⚠️ Stale localStorage overlay.** Browsers that visited the site before this
> harvest may hold an old `bitmap-catalog-v3` localStorage copy, which
> **overrides the shipped catalogue** — those users will not see the new
> Hikrobot/Daheng models until the overlay is cleared (admin.html → Site → Reset,
> or `localStorage.removeItem("bitmap-catalog-v3")`).

## Key design decisions

0. **v3 light pivot (per client feedback).** The original dark "instrument panel"
   direction was judged "too dark"; the client asked for a light, Apple-like feel.
   I measured apple.com/my subpages live and re-skinned the site: white + `#f5f5f7`
   section tiles, `#1d1d1f` ink, 17px body, light translucent nav, light grey
   footer. Dark survives only as the hero "device screen" and one deep closing
   band per page.
   Full token table in `research/benchmark-analysis.md`; rationale in `DESIGN-NOTES.md`.
0b. **v4 colour theme (per client swatches).** Client supplied a 4-colour palette:
   vermilion `#E55437`, sand `#E1CF79`, grey `#B4B4B4`, blue `#3097BF`. Applied
   site-wide via the token layer (`assets/css/tokens.css`): vermilion is the
   primary accent (CTAs, kickers, icons, card hover frames, filter chips, the
   closing CTA band — gradient ends at burnt-umber `#3a1a12`); blue is the
   secondary (inline links, focus rings, "New" badges, PDP gallery dots); sand
   provides warm glows/tints on dark surfaces; `#B4B4B4` replaced `#d2d2d7` for
   strong borders. Raw swatches are too light for small text, so AA-safe derived
   shades carry text: `--c-scan-700 #c13a1b` (vermilion text/CTA),
   `--c-blue-700 #1c6f92` (blue link text), bright warm `--c-scan-300/400/500`
   for HUD text on dark. All inline SVGs recolored `#0d9488`→`#e55437`.
1. **"Instrument panel" concept (structure retained).** Monospace HUD micro-labels +
   camera-reticle corner brackets remain the brand motif (logo, hero viewport, card
   hover frames, section kickers); the hero "inspection viewport" is now a dark
   monitor sitting on a light page — the product itself is the dark object.
2. **Hybrid positioning is the spine.** Hero says "components *and* systems"; a dedicated
   "hybrid advantage" split section on the homepage states it in one sentence; the footer
   repeats it. Success criterion #2 is addressed head-on.
3. **Apple-style rhythm, structured B2B catalogue layout.** Alternating white/`#f5f5f7` full-bleed
   sections, one idea each; product-family bar under the hero; rigid card anatomy
   (Xiaomi discipline); trust built from verifiable facts only (SSM no., dates, offices).
4. **All visuals are generated** (CSS/SVG): hero "inspection viewport" with scanline +
   target-lock animation, 10 hand-drawn category line-art icons, schematic map
   placeholder. No copyrighted photos anywhere.
5. **Copy was rewritten** from the original (which contained typos and lorem-ipsum
   filler) into outcome-led B2B English. Facts unchanged; original text preserved in
   `research/content-inventory.md` for diffing.

## QA performed (and results)

- **WhatsApp bubbles**: three nav pills (KL / PG / SG) link to `https://wa.me/<number>`.
  Numbers live in `assets/data/whatsapp.js` (shipped defaults, currently the same
  TENTATIVE number 60173319898 for all three teams) and can be edited in
  admin.html → **Site** tab (saved in that browser's localStorage, which overrides
  the file). To publish final numbers site-wide, update `assets/data/whatsapp.js`.

- **Lighthouse on all 7 pages: 100 / 100 / 100** (a11y / best-practices / SEO), re-verified
  after the v3 light pivot (two light-theme contrast regressions found and fixed:
  footer `#86868b`→`#5f5f64`, badge `#0f766e`→`#0b5f58`) and after the v4 colour
  theme (blue text `#1f7aa0` failed AA on tinted backgrounds → darkened to
  `#1c6f92`). Earlier fixes: AA-safe accent for small text on light; footer
  h4→h3; button specificity vs nav links.
- **Responsive:** verified programmatically at 375/768/1024/1440 — zero horizontal
  overflow on every page; grids collapse 4→2→1; nav switches to hamburger ≤900px.
- **Interactions verified in-browser:** mobile menu open/close + aria state, contact
  form stub (shows status, resets), scroll-progress bar, anchor scroll offset (88px,
  clears fixed nav), scroll-reveal (with a scroll-event fallback added after finding
  IO callbacks can be throttled in hidden tabs).
- **Links:** every internal href on all pages fetched and verified (all resolve).
- **Console:** zero JS errors on all pages.

## Honest limitations / what's rough

1. **No visual screenshots in the QA loop.** The desktop browser window was not visible
   during the session, so the screenshot-based art-director pass wasn't possible; QA was
   done programmatically (layout metrics, Lighthouse, computed styles) instead. Do a
   visual once-over yourself in the morning — the layout math is right, but taste-check
   the hero and product grid at 1440px.
2. **Copy is my rewrite.** Tone is confident-technical. Some claims need your eyes:
   - Brand-partner wording: **Hikrobot and Daheng are confirmed close partners**
     (client, Dec 2026) — their catalogue harvests and image usage are approved.
     The previously listed third vendor remains NOT a partner; its camera models
     were pulled from the catalogue and its showcase photos must still be replaced.
   - Industries list (semiconductor, solar/battery, etc.) is inferred from your market —
     trim to what you actually serve.
   - "Bench-tested in our KL lab" / "test lab & training centre" — based on the 2017
     8Trium description; confirm current capability at Emporis.
   - Opening hours "Mon–Fri 9:00–18:00" is a placeholder.
3. **No phone numbers** anywhere (none published on the current site — I didn't invent
   any). Add real ones to contact.html when available.
4. **Category spec chips** (e.g. "2–8 channels", "VGA→25MP") describe the category
   generically, not your exact stock. Verify.
5. **No SKU-level product pages** — the old shop's ~24 products were mostly "read more"
   stubs; category pages are the right granularity until real product data exists.
6. **News section omitted** (old nav had it, but the page had no real content).
7. **Map is a labeled placeholder**; Google Maps *links* work for both offices.
8. **No og:image** (needs a real brand image); fonts need internet (system fallback is
   decent but not identical).

## Open questions for you

1. Which brands (lighting/lenses/etc.) are you authorized to name publicly?
   (Brand-partner claims were removed Dec 2026 per client confirmation.)
2. Phone numbers for KL + Penang; do you want WhatsApp click-to-chat?
3. Is the 8Trium → Emporis office history line accurate as written?
4. Any real case studies / client logos (even anonymized: "a Bayan Lepas PCBA OEM")?
   That would upgrade the trust section significantly.
5. Do you want the old shop (WooCommerce cart) linked, or is quoting manual?

## Suggested next iterations (numbered, in priority order)

1. **Visual pass in a real browser** — morning review; adjust anything that feels off at
   1440px and on an iPhone-sized viewport.
2. **Add real phone/WhatsApp + fix hours** on contact page (5-minute change).
3. **Case-study strip** on index (2–3 anonymized projects with before/after metrics).
4. **SKU product pages** with real specs + a filterable catalogue once product data is
   exported from the old WooCommerce shop.
5. **og:image + twitter card** using a rendered hero card (1200×630).
6. **News/insights page** — even 3 short posts would revive the old News nav item and
   help SEO.
7. **Wire the contact form** to a backend (Formspree/Netlify forms or a PHP mailer on
   your host) and add honeypot + hCaptcha.
8. **Embed real Google Maps** iframe in the placeholder slot on contact.html.
9. **Language pass with a colleague** (Bahasa Malaysia greeting line "Selamat datang"
   could be a nice local touch in the hero meta strip).
10. **Deploy**: GitHub Pages works as-is (add .nojekyll — already included) or any static
    host; then point bitmap.com.my.

## Git history

Commit-per-iteration as requested: research → design system → v1 pages → a11y fixes →
motion/polish passes → docs. `git log --oneline` tells the story.

## Audit 2026-12-13 (overnight, autonomous)

Full audit of all 10 pages + catalogue (3,347 products / 28 tabs). Fixed:

- Optics mega-menu: 'Telecentric Lens' and 'Objective Lens System' wrongly pointed at the generic #lens tab; new empty tabs telecentric-lens + objective-lens created and linked (products to harvest later).
- Footer 'Lenses' + applications 'Precision lenses' now point to #fa-lens (main lens catalogue) instead of the 3-product generic #lens.
- CI system detail files referenced .png after the jpg conversion; refs rewritten, 241 unreferenced cst-ci-* files deleted.
- 3 lens products (MML2-HD125-12MP, MML3-HD162-5MP, HF-H2824-12MP) had no detail page; created from catalogue attributes.
- MV-DV4024-50GM hotlinked a dead hikrobotics.com image; downloaded locally to assets/img/hikrobot/.
- Doc label '技术规格书' translated to 'Technical Specifications' (remaining CJK is only inside real hikrobot download URLs).
- 273 light images missing on server (diff-based upload skipped unchanged files); re-uploaded.

Verified: all 10 pages 0 JS errors, 0 broken images, Lighthouse 100/100/100; all 28 tabs + one product per tab render; admin.html and image-manager.html CRUD works; live sweep 3,267 images + 3,347 detail files all 200; external refs sampled OK; WhatsApp/mailto formats valid.

Open items: replace Basler showcase photos before launch; add sitemap.xml/robots.txt/canonical/og:image at launch (URLs must match final location); whatsapp.js has the same number for KL/Penang/SG; admin.html + image-manager.html are publicly reachable.


## Launch pack 2026-12-13 (#2 SEO, #3 RFQ, #5 categories + 404)

- SEO: canonical + og:url/og:image/twitter:card on the 8 public pages; og-image.png (1200x630) in assets/img; sitemap.xml + robots.txt (URLs assume launch at root bitmap.com.my - regenerate sitemap/canonicals if the path changes). admin.html + image-manager.html are robots-noindex and Disallowed in robots.txt.
- RFQ: contact form composes a pre-filled mailto (name/company/email/phone/type/message) + separate 'Send via WhatsApp' button; contact.html?product=<name> from product pages prefills the message and sets type=components. Still no server-side backend (static site).
- Telecentric Lens tab populated: 27 CST models (24-model standard object-side series WD 110/65 mm from cstmv show/1650 + 3 large-format singles show/1932/1933/1962), spec tables translated to English, 4 hero images localised to assets/img/cst/. Catalogue now 3,374 products.
- 404: branded 404.html + home02/.htaccess ErrorDocument. The WordPress root .htaccess got one added RewriteCond (RewriteCond %{REQUEST_URI} !^/home02/) so missing /home02/* URLs reach the static 404 instead of WP; original root .htaccess backed up at %TEMP%\opencode\root-htaccess.txt. At launch move ErrorDocument to /404.html in the root config.
- Verified live: 27 telecentric products + detail files 200, og-image/sitemap/robots live, custom 404 returns 404 + branded page, WP root unaffected (200), all changed pages Lighthouse 100/100/100.



## 2026-12-13 - MSI RTX 5090 added to AI Inferencing Card tab

- First product in the ai-inference-card tab: MSI GeForce RTX 5090 32G Ventus 3X OC (model G5090-32V3C). Data harvested from the MSI Malaysia e-store (my-store.msi.com product JSON + official spec sheet): 21760 CUDA cores, 32GB GDDR7 28 Gbps 512-bit, PCIe Gen 5, 575 W, DP 2.1b x3 + HDMI 2.1b x1. 2 product images localised to assets/img/msi/. Detail file + full spec table added. No price shown on the card (MSI MY store list RM 16,499, sold out there - Bitmap pricing to be confirmed). Catalogue now 3,375 products.
- Verified: tab renders 1 product with image, detail page 22 spec rows + gallery, 0 JS errors, Lighthouse a11y/BP/SEO 100/100/100 on products.html + product.html.


## 2026-12-13 - Hikrobot Code Platform added to Logistic Code Platform tab

- First product in the logistic-code-platform tab: Hikrobot Code Platform (DMPT page, hikrobotics.com/en/machinevision/DMPT/). Structured like the VisionMaster entry: kind=software long-form detail page with the vendor's own sections (7 code-reading solution scenarios incl. six-sided reading, cross-belt sorter scanning, dynamic/static DWS, inbound parcel scanning; UI screenshots localised to assets/img/software/; output methods TCP/UDP/HTTP/serial/websocket/Python; integrated configuration list; PC + Android; logistics industry text cleaned to neutral English). Catalogue now 3,376 products.
- Verified: tab renders 1 product, software detail layout renders all 8 sections + docs links, 0 JS errors, Lighthouse a11y/BP/SEO 100/100/100 on products.html + product.html.


## 2026-12-13 - Basler showcase images removed (pre-launch item closed)

- All 106 Basler photos deleted from assets/img/showcase/basler/ (they were Basler AG copyrighted material; Bitmap is not a Basler partner). The homepage hero (assets/data/hero.js) now cycles 12 Hikrobot application images only - the 3 existing ones plus 9 from the harvested Hikrobot pool (PCB/component appearance inspection, deep-learning OK/NG defect detection, vision-guided robotics, LCD AOI + display glass + display code-reading, component code ID, DWS + parcel scanning + logistics tracking). Captions written from the actual image content. The Hikrobot single-piece-separation photo (trade-show booth) was left out of the rotation. manifest.json basler section removed. The HANDOVER copyright warning above is now resolved.


## 2026-12-13 - Colour theme applied consistently across pages

- Swept every page for hardcoded colours outside the v4 token palette and tokenised the off-theme leftovers: components.css (.btn--white:hover mint -> --c-mist-50 + ink shadow, .card__visual gradient -> white/mist tokens, footer #5f5f64 x3 -> --c-mist-500, lightbox caption -> --on-dark, new .sw-list vermilion square markers matching .pdp-docs); contact.html map placeholder (slate greys -> mist tokens, pin SVG fill/stroke -> --c-ink-900 / --c-scan-600 via style attrs); services.html 6 inline SVGs (stroke #64748b -> --c-mist-500, 9 accent children #e55437 -> --c-scan-600 via style attrs). Intentional non-token colours kept: WhatsApp #25d366, status colours, theme-derived gradient shades. Verified: computed styles correct, Lighthouse a11y/BP/SEO 100/100/100 on contact + services + product pages.


## 2026-12-13 - Vision Controller: Processor / RAM / Storage in table, filters and specs

- The 71 vision-controller products already carried CPU/Memory/Storage attributes (and vendor spec sheets) but nothing displayed them. Added CPU, Memory, Storage to catalog.js cardAttributes (table columns + card attrs) and filterGroups (sidebar facets with counts + search). New attrLabel() in shop.js and specLabel() in product-page.js display CPU as 'Processor' and Memory as 'RAM' (Memory stays 'Memory' elsewhere, e.g. MSI GPU VRAM). .plist td:not(:first-child) now wraps long spec strings (max 34ch) so the four columns fit the viewport. Verified: table headers Product model/Processor/RAM/Storage, RAM filter 8 GB -> 40 rows, detail spec sheets show Processor/RAM/Storage, frame-grabber tab unchanged, 0 JS errors, Lighthouse a11y/BP/SEO 100/100/100.


## 2026-12-13 - Frame grabbers: Interface = camera interface standard + Camera count

- The frame-grabber Interface attribute had shown the camera CONNECTOR (RJ45 x 4, DIN 1.0/2.3) or was missing, which customers read as the interface standard. Re-scouted all 39 frame grabbers (33 Hikrobot + 6 Daheng) against their harvested vendor spec sheets ('Camera type supported' / 'Camera quantity supported' / 'Standard') and rewrote attributes: Interface is now the standard (GigE, 10GigE, 2.5 GigE, CoaXPress, Camera Link, USB3 Vision, XoFLink; combos like 'GigE / 2.5 GigE / 10GigE' where the board supports several) and a new Camera attribute gives max cameras supported (1/2/4). Added Camera to cardAttributes (table + cards) and filterGroups (facet). product-page.js: on frame-grabber detail pages the vendor 'Interface' row (connector-style values only; Daheng sheets already use Interface for the standard) is relabelled 'Camera connector' and a 'Camera support' group leads the spec sheet with Interface + Camera. Verified: table Product model/Product Type/Interface/Camera, Interface facet CoaXPress(10) GigE(8) 10GigE(5) GigE/2.5 GigE(4) USB3 Vision(3) XoFLink(3) Camera Link(2) GigE/10GigE(2) GigE/2.5 GigE/10GigE(2), Camera facet 4(22) 2(15) 1(2), Daheng + area-scan pages unchanged, 0 JS errors, Lighthouse a11y/BP/SEO 100/100/100.


## 2026-12-13 - Fixed code readers: Mount removed, Focal Length added

- Fixed-code table/filters showed Mount (M5.5-mount etc.) which is not how customers shop for code readers. Dropped the Mount attribute from all 122 fixed-code products that had it and added Focal Length (e.g. "2.48 mm", "16 mm") harvested from each product's vendor spec sheet "Focal length" row (parenthetical FOV notes stripped; the full vendor value remains on the detail spec sheet). 10 C-mount bodies ship without a lens ("-00C" models, focal "--" or "/") so they carry no Focal Length attribute. Added Focal Length to cardAttributes + filterGroups (facet: 16 mm (25), 4.63 mm (22), 12 mm (20), 8 mm (19), ...); Mount stays for the lens tabs (fa-lens/telecentric unaffected, fa-lens table also gains its Focal Length column). Verified: table Interface/Light Type/Focal Length/Resolution, cards updated, 0 JS errors, Lighthouse a11y/BP/SEO 100/100/100.


## 2026-12-13 - Handheld code readers: Focal Length added

- Same treatment as fixed-code: added Focal Length to 52 of the 62 handheld-code products, harvested from each vendor spec sheet's "Focal length" row (multi-line dual-lens values normalised to "Wide-angle lens: 4.3 mm / Telephoto lens: 16 mm"). The four MV-IDH9000B reader variants (13DP/04RP, 13HHD/16RP) carry the same optics as their non-B twins whose sheets list the focal length, so they got the twin's value. Skipped (correctly, no lens data): 4 charging-base accessories (CBASE/SBASE) and 6 MV-IDH2000P/PB "RN" models whose sheets omit focal length. Focal Length facet on the tab: 4.7 mm (14), 6.7 mm (12), 4.9 mm (10), 3.1 mm (5), 4.3 mm (4), dual-lens (4), ... Verified: table Interface/Light Type/Focal Length/Resolution, detail sheets keep the vendor "Focal length" row, 0 JS errors, Lighthouse a11y/BP/SEO 100/100/100.


## 2026-12-13 - Binocular 3D cameras: FOV / CD / MR / Repeatability / Accuracy attributes added

- The binocular-3d tab (8 Hikrobot MV-RS models) only showed Interface in the table. Added five new attributes to all 8 products, taken verbatim from each vendor spec sheet: "Field of View" (Typical field of view row, e.g. "480 mm × 320 mm @ 600 mm"), "CD" (Clearance distance), "MR" (Measurement range), "Repeatability" (Repeatability (Z-axis)*, e.g. "0.03 mm @ 600 mm") and "Accuracy" (VDI/VDE accuracy*). Inserted after Interface in each product's attribute order; added to cardAttributes (NOT filterGroups — with only 8 products every value would be unique and the facets would be noise). Table now reads Product model | Interface | Field of View | CD | MR | Repeatability | Accuracy; cards show the first four (cards cap at 4 attrs by design); detail spec sheets already carried the vendor rows. Verified: 0 JS errors, 3d-laser tab regression clean, Lighthouse a11y/BP/SEO 100/100/100.


## 2026-12-13 - Binocular 3D cameras: FOV / CD / MR / Repeatability / Accuracy attributes added

- The binocular-3d tab (8 Hikrobot MV-RS models) only showed Interface in the table. Added five new attributes to all 8 products, taken verbatim from each vendor spec sheet: "Field of View" (Typical field of view row, e.g. "480 mm × 320 mm @ 600 mm"), "CD" (Clearance distance), "MR" (Measurement range), "Repeatability" (Repeatability (Z-axis)*, e.g. "0.03 mm @ 600 mm") and "Accuracy" (VDI/VDE accuracy*). Inserted after Interface in each product's attribute order; added to cardAttributes (NOT filterGroups — with only 8 products every value would be unique and the facets would be noise). Table now reads Product model | Interface | Field of View | CD | MR | Repeatability | Accuracy; cards show the first four (cards cap at 4 attrs by design); detail spec sheets already carried the vendor rows. Verified: 0 JS errors, 3d-laser tab regression clean, Lighthouse a11y/BP/SEO 100/100/100.


## 2026-12-13 - 3D logistics cameras: Near/Far FOV, CD, MR, Depth/Color Accuracy attributes added

- The 3d-logistics tab (8 Hikrobot DB/DL models) only showed Interface. Added six attributes to all 8, harvested from each vendor sheet: "Near Field of View" and "Far Field of View" (all 8), "CD" (Clearance distance) and "MR" (Measurement range) — reusing the keys introduced for binocular-3d — "Depth Accuracy" (Depth image detection accuracy on the five DB500S/DB700S models; the two MV-DL2125 line-laser models list plain "Detection accuracy" ±5 mm, used there instead) and "Color Accuracy" (Color image detection accuracy — only MV-DB500S-V/S list it). MV-DB1300A V2.0 has no depth/color accuracy rows (lists Repeatability instead) so those cells stay empty. Multi-line accuracy values joined with " / ". cardAttributes set explicitly (Near/Far FOV + Depth/Color Accuracy inserted around the existing CD/MR keys); no filterGroups facets (8 products, near-unique values). Verified: table Interface | Near FOV | Far FOV | CD | MR | Depth Accuracy | Color Accuracy, binocular-3d and 3d-laser column orders unchanged, detail sheets keep vendor rows, 0 JS errors, Lighthouse a11y/BP/SEO 100/100/100.


## 2026-12-13 - RTX 5090 gallery: harvested all 5 MSI product images

- The MSI RTX 5090 Ventus 3X OC entry carried only 2 images; the gallery code has no cap (renders every entry in the product's images array), so no code change was needed — the MSI product page gallery actually exposes 5 product shots. Harvested all five from storage-asset.msi.com (hero card+box, front, back three-quarter, backplate, I/O bracket; 1000×800 webp, 36–67 KB each) into assets/img/msi/msi-rtx5090-ventus-3x-oc-1..5.webp and set the catalog images array to them; deleted the two superseded .jpg files locally and on the server. Verified: product page shows 5 slides + 5 dots, all load 1000×800, tab card shows the new hero, 0 JS errors, Lighthouse a11y/BP/SEO 100/100/100 on the product page.


## 2026-12-13 - FA lenses: F Number / Image Size / Distortion attributes added to table

- The fa-lens table (131 Hikrobot + CST lenses) only showed Mount. Focal Length and Image Size already existed as attributes but weren't in cardAttributes, so they never appeared in the table. Renamed the "Aperture" attribute (which held the vendor "F-number" row) to "F Number" on all 130 products that had it — key is used only by fa-lens, so no other tab affected. Harvested "Distortion" onto 120 products from the vendor sheets, trying rows in order "Distortion" (65) → "Optical distortion" (32) → "TV distortion"/"TV Distortion" (23); the 11 CST YD/YB models whose sheets carry no distortion row stay without it. Attribute order per product set to Focal Length | F Number | Image Size | Distortion | Mount. cardAttributes: F Number, Image Size, Distortion inserted between Focal Length and Mount; filterGroups: Image Size facet added after Focal Length (2/3", 1.1", 1/1.8", ...). LF5545M-M72 has no vendor data beyond Mount, unchanged. Verified: table Focal Length | F Number | Image Size | Distortion | Mount, cards updated, telecentric + fixed-code tables unchanged, 0 JS errors, Lighthouse a11y/BP/SEO 100/100/100.


## 2026-12-13 - Telecentric lenses: Magnification / Max Image Size / F Number / Working Distance columns added

- The telecentric-lens tab (27 CST TL models) only showed Mount, but all four requested attributes already existed on every product — they just weren't in cardAttributes. Renamed the "F-number" key to "F Number" (27 products) to match the fa-lens key, set per-product order Magnification | Max Image Size | F Number | Working Distance | Mount, and inserted Magnification + Max Image Size before F Number and Working Distance before Mount in cardAttributes. filterGroups gained Magnification, Max Image Size and Working Distance facets after Image Size (only render on tabs whose products carry them). Verified: table Magnification | Max Image Size | F Number | Working Distance | Mount, cards updated, fa-lens table unchanged, 0 JS errors, Lighthouse a11y/BP/SEO 100/100/100.


## 2026-12-13 - Grid/list attribute consistency (light-source sub-categories)

- Reported: ring-light cards showed Outer/Inner Diameter + Height while the list-view table showed Colour/Power/Wavelength without the diameters. Root cause: cards on the light-source strip tabs use the per-sub attribute order SUB_CARD_ATTRS (Ring Lights → diameters first) but tableHTML always used the global cardAttributes order, so the two views could disagree. Fixed tableHTML to follow SUB_CARD_ATTRS for the selected sub-category (same ≥2-attribute fallback the cards use), so list columns now match card attributes exactly: Ring Lights table = Outer Diameter | Inner Diameter | Height | Colour | Power | Wavelength (cards show the first four). Audited all 28 tabs and all 20 light-source sub-categories in node (card attrs ⊆ table columns for every product): the only flag was cst-rs9030-b-1812 (Colour only — falls back, subset holds), so every other tab was already consistent. Whole light-source tab (no sub) and fa-lens tables verified unchanged. 0 JS errors, Lighthouse a11y/BP/SEO 100/100/100. Deployed assets/js/shop.js.


## 2026-12-13 - Camera cables: End A Connector / End B Connector / Length attributes added

- The cables tab (219 Hikrobot products) only showed Product Type in the table. Added "End A Connector" and "End B Connector" (e.g. "Micro-B male (with screw)" / "A male") to the 217 products whose vendor sheets carry those rows (skipped: MV-AC10G-SFP-850-LC SFP module and MV-ACP-TJC8x7-FL-0.6m, no connector rows), and surfaced the already-present "Length" attribute (214 products; the 5 without are the SFP module and Mean Well PSU entries, which have no length). Inserted after Interface in cardAttributes (table: End A Connector | End B Connector | Length; Product Type auto-drops on pages where it is uniform) and added a Length facet (3 m (43), 5 m (37), 10 m (29), 7 m (20), 15 m (19), ...). Kept the old combined "Connectors" attribute on products (unused by table/cards). Verified: cards show END A CONNECTOR / END B CONNECTOR / LENGTH, fa-lens + fixed-code tables unchanged, 0 JS errors, Lighthouse a11y/BP/SEO 100/100/100.


## 2026-12-13 - Photoelectric sensors: Sensing Type / Output / Detecting Distance / Light Source attributes shown

- The photoelectric-sensor tab (19 Hikrobot MV-PE models) only showed Product Type. Sensing Type, Output and Detecting Distance already existed on all 19 products but weren't in cardAttributes; harvested the new "Light Source" attribute (e.g. "Red LED 660 nm", "Infrared LED 850 nm", "Infrared laser 905 nm") from each vendor sheet's "Light source" row onto all 19. Per-product order set to Sensing Type | Output | Detecting Distance | Light Source; cardAttributes gained those four keys after Length (all four are photoelectric-sensor-only keys, verified no other tab uses them) and filterGroups gained Sensing Type, Output and Light Source facets. Verified: table Sensing Type | Output | Detecting Distance | Light Source, cards match, cables + fixed-code tables unchanged, 0 JS errors, Lighthouse a11y/BP/SEO 100/100/100.


## 2026-12-13 - Light controllers: Channels / Total Power / Output Voltage / Max Output Current attributes fixed and shown

- The light-controller tab (26 CST controllers) only showed Product Type, and the existing attribute values were corrupted by an earlier off-by-one harvest (e.g. Channels held the Input Voltage value, Output Voltage held the channel count). Re-harvested all 26 products from their vendor spec sheets: Channels, Output Voltage, Max Output Current, Total Power and Output Ports now carry the correct rows (e.g. CST-MAPS2420A-1 → Channels 1, Output Voltage 24V, Max Output Current 0.83A…, Total Power 20 W). Inserted Channels, Total Power, Output Voltage, Max Output Current into cardAttributes after Power (table: Product Type | Channels | Total Power | Output Voltage | Max Output Current) and added Channels and Total Power facets to filterGroups. Verified: cards show the four new attributes, photoelectric-sensor/cables/light-source tables unchanged, 0 JS errors, Lighthouse a11y/BP/SEO 100/100/100.


## 2026-12-13 - Full audit pass (no code changes required)

- Pre-launch audit across data, UI, links, parity and scores. Clean: catalog (3,376 products — 0 dup ids, 0 missing detail sheets, 0 missing image refs of 3,311, 0 junk/oversized attr values, all detail JSON parses, all cardAttributes/filterGroups keys used — Brand is derived from p.brand in shop.js attrVal); all 28 tabs render with correct headers/facets and 0 JS errors; all 20 light-source sub chips render; search (#product-search), facet filtering (Length=3 m → 43 rows = facet count), pagination and view toggle work; invalid product id shows "Product not found"; all 9 static pages render with 0 errors and 0 broken images (naturalWidth-0 flags were lazy-load false positives, confirmed via new Image()); every local href/src/url() ref across 14 HTML/CSS files resolves; all 278 products.html#hash deep links target valid tab ids; nir-swir-area-scan "0 products" is by design (VIRTUAL_TABS mirrors NIR/SWIR products from area-scan/line-scan/thermal); live-vs-local: all 20 key files (9 HTML + all JS/CSS + catalog.js) byte-identical after CRLF normalisation; Lighthouse a11y/BP/SEO 100/100/100 on index.html and product.html (products.html re-verified from earlier tasks). Known data gaps (not bugs): 40 products with empty vendor spec sheets (series-level entries — pages fall back to the attribute table), 69 products with no image (cards render the text placeholder), microscope-software + objective-lens tabs still empty. SEO note for launch: product.html carries a generic canonical (https://bitmap.com.my/product.html) shared by all 3,376 detail pages — consider per-id canonicals at launch.


## 2026-12-13 - LAUNCH: production swap (static site → root domain, WordPress → /home02)

- Swapped the live server via FTP renames (nothing deleted, reversible): the WordPress site that was at bitmap.com.my root moved into a new real /public_html/home02 folder, and the static redesign (previously the /home02 trial) moved to /public_html root. Steps: renamed the old home02 symlink to _staticlink, mkdir real home02, moved all WP entries (wp-admin, wp-includes, wp-content, qdpm, all wp-*.php, .htaccess, error_log, php.ini, .user.ini, xmlrpc.php etc.) into it, moved the static files out to root, removed HANDOVER.md from the live site (local copy kept). The leftover _staticlink symlink could not be deleted over FTP (550 Invalid argument) — harmless, points at an empty dir; can be removed in cPanel File Manager.
- Config: wp-config.php now defines WP_HOME/WP_SITEURL = https://bitmap.com.my/home02 (overrides DB siteurl; WP admin + front-end verified at the new address). New /home02/.htaccess = WP rewrites with RewriteBase /home02/ + the cPanel PHP 7.2 handler/ini blocks copied from the old root .htaccess. New root .htaccess = ErrorDocument 404 /404.html + rewrite rules redirecting legacy /wp-content/ and /wp-includes/ paths to /home02 so absolute image URLs inside old posts keep resolving.
- Verified live: static home + products.html render (0 JS errors, canonical now correctly https://bitmap.com.my/products.html), 404 page served with status 404, WP home + wp-login + a permalink post (home-heavy-equipment) all 200 at /home02 with internal URLs rewritten, legacy /wp-content/ redirect 200, old /home02/products.html now 404. robots.txt and sitemap.xml at root already pointed at the root domain so they are correct as-is.
- Deploy scripts (deploy-ftp/push-msi.js) now target /public_html. Remaining launch niceties: canonical per product page (see audit note), consider removing admin.html/image-manager.html from live, rotate cPanel + DB passwords shared in chat, _staticlink cleanup.


## 2026-12-13 - MicroMaster product added (microscope-software tab)

- Filled the empty microscope-software tab with Hikrobot **MicroMaster** (id hikrobot-micromaster, art "software"), a long-form page mirroring the VisionMaster software layout. Content + images harvested from the official MicroMaster Client User Manual V1.2.0 (60 pp, enpinfo.hikrobotics.com webhelp): intro, "Two working modes" (Camera Mode / Image Mode + annotated main-window screenshot), four operator duos (manual measurement, automatic line/circle detection, image stitch up to 4×5, extended depth of field), "Reports & auxiliary tools" points (CSV table report, customisable document report, pixel-size calibration, crosshair/grid/scale/mask, 5 layers), UI blurb, system requirements, and a Downloads & documentation list (the blob: download URL supplied by the user + manual PDF + online help + download center). Catalog: product inserted after hikrobot-visionmaster; cardAttributes gained Working Modes / Measurement / Operating System after Product Type (microscope-software-only keys; single product so no filterGroups facet). New images assets/img/software/mm-*.jpg (main window, measure PCB, auto measure, stitch, EDoF, logo banner downscaled 6250→800 px). Verified: product page renders 7 sections / 5 images / 0 broken, card + list-view table show the three attributes, VisionMaster page + area-scan tab unchanged, Lighthouse a11y/BP/SEO 100/100 on both pages. Note: the blob: download link only resolves inside a live hikrobotics.com session — the manual PDF + download center links are the durable fallbacks.


## 2026-12-13 - NVIDIA RTX A4000 added (ai-inference-card tab)

- Added the **NVIDIA RTX A4000** (id nvidia-rtx-a4000, brand NVIDIA, sub "AI Inferencing GPUs", art "controller") next to the MSI RTX 5090 on the AI Inferencing Card tab. Spec data taken from the NVIDIA RTX A4000 product page/datasheet (Ampere, 6,144 CUDA / 192 Tensor / 48 RT cores, 19.2 TFLOPS FP32, 16GB GDDR6 ECC 256-bit 448 GB/s, PCIe Gen 4, 4× DP 1.4, 140 W single-slot) — the user supplied a Leadtek reseller page as the source but asked for zero Leadtek traces, so ref, images, copy and detail sheet are all NVIDIA-only (verified: no "leadtek" string on the page). Card image assets/img/nvidia/nvidia-rtx-a4000-1.jpg cropped from NVIDIA's own product render (nvidia.com OG image, 1200×630 → 560×630). Detail sheet assets/data/details/nvidia-rtx-a4000.js mirrors the MSI sheet format: 20 grouped spec rows + 9 feature bullets (without it the page 404s the details script and Lighthouse BP drops to 96 on errors-in-console). Catalog attributes mirror the MSI card keys (Product Type / GPU / Memory / CUDA Cores / Interface) so both cards show Memory + Interface. Verified: both cards render, A4000 page 20 spec rows / 6 groups / 9 features / 0 console errors, MSI page unchanged, Lighthouse a11y/BP/SEO 100/100/100 on product + listing pages.


## 2026-12-13 - List-view table alignment made consistent across pages and series

- Reported: the list-view table columns shifted position between series/pages within the same tab (e.g. Smart Camera SC5000X vs SC3000: same four columns, different widths). Root cause: .plist used the default auto table layout, so column widths were content-driven, and tableHTML() derived the column set from the current page only, so pagination could also change the columns. Fix (CSS + shop.js): .plist now uses table-layout: fixed with the model column pinned at 26% and the remaining columns sharing the rest equally — positions depend only on the column count, identical across every series/page of a tab. Model cells wrap long unbroken names (td.plist__model white-space: normal + overflow-wrap: anywhere — needed the td prefix to beat .plist td's nowrap specificity); th no longer forces nowrap and breaks long single words (Repeatability) instead of spilling into the next column; the old max-width: 34ch value-wrap rule is gone (fixed layout wraps per column). tableHTML(list, scope) now computes columns + the Product Type uniformity check from the full filtered list, not the current page. Verified all 26 tabs in list view: 0 overflowing cells, 0 wrapper overflow; smart-camera widths [234,166,166,166,166] identical for all-series/SC3000 p1/p2; light-source Ring Lights sub columns unchanged; Lighthouse a11y/BP/SEO 100/100/100 on products.html (smart-camera + 3d-laser). Deployed assets/css/components.css + assets/js/shop.js.


## 2026-12-13 - CST telecentric lenses organised into the two vendor series + 21 bi-telecentric models harvested

- The Telecentric Lens tab now has a SERIES strip with the two series from cstmv.com's 远心镜头 category: Standard Object-side Telecentric (标准物方远心镜头, show/1650.html) and High-Resolution Bi-telecentric (高解析双侧远心镜头, show/1654.html). The 27 existing CST lenses (TL110xx, TL65xx, TL4175-1M, TL25D90-H, T0357250-M58 — all listed under 标准物方远心镜头 on the vendor site) moved from three ad-hoc series strings ("CST Standard Object-side Telecentric (WD 110 mm)" / "(WD 65 mm)" / "CST Large-format Telecentric") onto the new CST-TL series code.
- Harvested the 21 High-Resolution Bi-telecentric models from the vendor spec table (CST-TL6505DH/H, TL17805DH/H, TL11004DH/H, TL184036H, TL6503DH/H, TL11003DH/H, TL150024H, TL167022H, TL150022H, TL15002H, TL178018H, TL167018H, TL178016H, TL178014H, TL250012H, TL25001H; magnifications 0.1X–0.5X, all 2/3" except TL184036H 4/3", all C Mount). Each got a catalog entry (series CST-TL-HR, attributes Product Type/Magnification/Max Image Size/F Number/Working Distance/Mount matching the existing lenses) plus a detail sheet with the full vendor table row (resolution, TV distortion, telecentricity, depth of field). Shared card image assets/img/cst/cst-tl-hr-series.jpg (674x542, converted from the vendor series PNG). Catalog now 3,399 products; telecentric tab 48 (27 + 21).
- Wiring: added "telecentric-lens" to SERIES_TABS in shop.js; seriesNames gained CST-TL / CST-TL-HR display names. Verified locally: strip shows both chips with correct counts, HR filter shows 21 rows with aligned columns, new product page renders its 9-row spec sheet with no console errors, fa-lens strip regression clean, Lighthouse a11y/BP/SEO 100/100/100 on the tab and the new product page. Deployed catalog.js, shop.js, the new image and 21 details/*.js files.


## 2026-12-13 - Canrill telecentric lenses added as six new series on the Telecentric Lens tab

- New partner brand Canrill (canrilloptics.com) harvested into the telecentric-lens tab: 295 models across the vendor's six telecentric categories, each now a series chip alongside the two CST ones (tab total 343, catalog 3,694). Series codes + display names added to seriesNames: XF-Semi "High Mag Large Format Telecentric for Semiconductor" (25), XF-PTL "PTL Series Telecentric Lens" (102, across the 8/11/16.2/18.5/23/28 mm sensor pages), XF-MDT "High Resolution Telecentric Lens" (57, 10MDT + 5MDT pages), XF-AOI "Telecentric Lens for AOI" (9, 2D + 3D AOI pages; one model duplicated across pages was deduped), XF-STD "Standard Resolution Telecentric Lens" (93, T/MT pages), XF-DFOV "Instant Measurement Double FOV Telecentric Lens" (9).
- Card attributes match the CST telecentric schema (Product Type/Magnification/Max Image Size/F Number/Working Distance/Mount; AOI pages carry no Mount column so those entries omit it). Each model got a detail sheet with the full vendor table row (mag, WD, object/image FOV, telecentricity, DOF, F-number, resolution, MTF30, distortion, mount, weight, O/I; coaxial flag where listed). Mount values normalised (C/C interface→C Mount, F→F Mount, M58→M58 Mount). Note the vendor spells the aperture column "Aperature" — the first build pass missed it and was rebuilt. 16 shared series images downloaded from the vendor CDN (800x800 PNG, referer header required) into assets/img/canrill/.
- Verified locally: 8 series chips with correct counts, PTL/STD/AOI list-view tables aligned (0 bad cells, F Number column present), Canrill product pages render full spec sheets, no console errors, Lighthouse a11y/BP/SEO 100/100/100 on the tab and a Canrill product page. Deployed catalog.js + 295 details/xf-*.js + 16 images.


## 2026-12-13 - Removed the 3 seeded dummy Lens-tab products

- User asked whether MML2-HD125-12MP / MML3-HD162-5MP / HF-H2824-12MP were real. They were placeholders from the original seed commit b62c20c (no ref, no image, generic copy; the model numbers do not exist in Hikrobot's catalogue - real Hikrobot lenses are MVL-*). Removed all three products + detail sheets per user's choice; Lens tab now shows 0 products (like Objective Lens System) until real data is harvested. Catalog 3,691 products.


## 2026-12-13 - New Line Scan Lens category tab (Canrill ZFL/GY/ZF harvested)

- Added a "Line Scan Lens" tab between FA Lens and Telecentric Lens (order now: FA Lens, Line Scan Lens, Lens, Telecentric Lens, Objective Lens System) - new tab object in catalog.tabs after fa-lens, mega-menu link inserted on all 8 pages, "line-scan-lens" added to SERIES_TABS.
- Harvested Canrill's Line Scan Lens category: 34 models - XF-ZFL 7 (ZFL Series for 82 mm Sensor), XF-GY 17 (GY Series for 67 mm Sensor), XF-ZF 10 (ZF Series for 62 mm Sensor). The vendor tables use rowspan-merged cells: each model spans 9 rows = 3 magnification/WD sub-rows (focus positions) x 3 F-number variants; the parser reassembles them, picks the sub-row whose magnification matches the model name as nominal, and the detail sheets carry the ranges plus per-F# DOF/MTF rows at nominal mag. Card attrs: Product Type/Magnification/Max Image Size (image circle)/F Number (all variants)/Working Distance/Focal Length. Shared image assets/img/canrill/canrill-ls-series.png. Catalog now 3,725 products.
- Verified locally: tab strip order correct, 3 series chips (7/17/10), list-view table aligned (0 bad cells), product page renders 18-row spec sheet, no console errors, Lighthouse a11y/BP/SEO 100/100/100 on the tab and a line-scan product page. Deployed catalog.js, shop.js, 8 html pages, image + 34 details/xf-z*.js files.


## 2026-12-13 - MicroMaster card image swapped to the official Hikrobot product image

- User flagged the mm-logo.jpg card image as unsuitable. Replaced with the official MicroMaster product image (hikrobotics.com 2026/1/26 PNG, 256x256) saved as assets/img/software/mm-product.png; catalog image field updated, old mm-logo.jpg deleted locally and on the server. Detail-sheet screenshots unchanged.

## 2026-12-13 - Removed first gallery image from the RTX 5090 Ventus 3X OC

- User disliked the first gallery image on the MSI GeForce RTX 5090 32G Ventus 3X OC (the box-and-card shot msi-rtx5090-ventus-3x-oc-1.webp). Dropped it from the product's images array so the gallery now starts at -2.webp (4 images), and deleted the webp locally and on the server. Card image follows automatically (uses images[0]). Verified locally: gallery and card render -2.webp first, no console errors.

## 2026-12-13 - Bolded the mega-menu category headings

- User asked to bold the major category headings (CAMERA, OPTICS, COMPUTING, etc.) in the Components mega menu. Changed .mega__group-head font-weight 500 -> 700 in components.css and added IBM Plex Mono 700 to the Google Fonts request on all 8 pages so it renders a true bold instead of a synthesised one. Verified locally: computed font-weight 700 on all 11 group headings, no console errors.

## 2026-12-13 - Contact form enquiry types: Vision Lab + Solution

- Renamed the "Light Labs" enquiry type to "Vision Lab" (value light-labs -> vision-lab) and added a new "Solution" option directly under Engineering Services in the contact form dropdown (contact.html, only occurrence site-wide; the form body uses the raw select value so no JS change needed). Verified locally: options now Choose one / Engineering Services / Solution / Components / Vision Lab / Others, no console errors.

## 2026-12-13 - Renamed the Applications section to Solutions

- Per user request the top-nav item "Applications" is now "Solutions". Renamed every displayed label: main nav + footer links on all 9 pages (incl. 404.html), the knowledge-page card link, and on the page itself the title/og:title, hero kicker and breadcrumb. The URL stays applications.html (no file rename, so no broken links or redirects needed; sitemap unchanged). Verified locally: nav/footer/kicker/breadcrumb all read Solutions, zero stray "Applications" labels, Lighthouse 100/100/100 on applications.html and index.html.

## 2026-12-13 - WhatsApp team numbers updated (KL / PG / SG)

- New numbers: KL +60 18-388 9050 (60183889050), PG +60 18-311 9050 (60183119050), SG +65 9691 9954 (6596919954). Updated the source of truth assets/data/whatsapp.js, the hardcoded no-JS fallback hrefs on the nav chat bubbles of all 8 pages, the generic WhatsApp link on 404.html (points to KL), the main.js fallback constant, and the admin.html placeholder examples. Verified locally: nav bubbles resolve to the three new numbers, contact form WhatsApp-send button intact, no console errors.

## 2026-12-13 - Renamed the Consultation service to Vision Lab

- Per user request the Service 05 card "Consultation" on services.html is now "Vision Lab", along with its detail-section heading and the footer links on every page (and the applications-page card link "Vision Lab service"). The anchor stays #consultation so existing links keep working; prose like "Book a consultation" and the meta descriptions were left as-is. Verified locally: card, section and footer all read Vision Lab, no console errors.

## 2026-12-13 - Removed the empty Lens category tab

- The "Lens" tab (0 products since the seed placeholders were removed) is gone: tab object deleted from catalog.tabs (29 -> 28) and the mega-menu "Lens" link removed from all 8 pages. No stranded products. Verified locally: optics tab strip now FA Lens | Line Scan Lens | Telecentric Lens | Objective Lens System, zero #lens links, no console errors.

## 2026-12-13 - Harvested CST line scan lenses into the Line Scan Lens tab

- Scraped all three CST line scan categories from cstmv.com (list/247 low magnification, 248 high magnification, 249 high magnification high resolution) — 31 models total with full spec tables (focal length, magnification, image circle, F#, distortion, WD, conjugate, FFD, mount).
- New series codes CST-LS (10), CST-LS-H (7), CST-LS-HR (14) added to seriesNames; tab grew 34 -> 65 products, site total 3,725 -> 3,756. Detail sheets written for all 31.
- Series banner image assets/img/cst/cst-ls-series.png pulled through the browser download pipeline (cstmv blocks direct fetches with 412). Note: the CST detail page for show/1577 mislabels its model as CST-LS02F100-D66; the list page and 116 mm focal length confirm it is CST-LS02F116-D66, which is what we ship.
- Verified locally: tab shows 65, CST cards render with correct attributes, product page + detail sheet load clean, Lighthouse 100/100/100 on products.html and the new product page.

## 2026-12-13 - Added Macro Lens category with 5 CST macro lenses

- New "Macro Lens" tab (id macro-lens) inserted right after FA Lens in the catalogue tabs and in the OPTICS mega menu on all 8 pages; "macro-lens" added to SERIES_TABS in shop.js.
- Harvested all 5 models from cstmv.com list/239 (微距镜头): series CST-M "High Resolution Macro" — CST-M7538, M5028, M3528, M2528 (full spec tables: focal length, F#, 1.1" format, magnification range, WD range, TV distortion, filter thread, C Mount) plus CST-M1628-20M, whose page has no spec table, so it ships with name-derived optics (16 mm F2.8) and the drawing's mechanical data (17.526 mm back focal, 48.56 mm length, M35.5×P0.5 filter, C Mount from the 1"-32UNF thread).
- Banner reuses the CST banner as assets/img/cst/cst-macro-series.png. Tab 5 products, site total 3,756 -> 3,761.
- Verified locally: mega menu shows Macro Lens under FA Lens, tab strip + 5 cards render, both product pages load with detail sheets, Lighthouse 100/100/100.

## 2026-12-13 - Added Fixed Mag & WD Lens category with 255 Canrill MH series lenses

- New "Fixed Mag & WD Lens" tab (id fixed-mag-wd-lens) inserted after Macro Lens in the catalogue tabs, mega menu (all 8 pages) and SERIES_TABS.
- Harvested both MH series from canrilloptics.com non-telecentric-lens: XF-MH "MH Series for 2/3\" Sensor" (141 models, 0.1X-1X, WD 18-1405 mm) and XF-MH11 "MH Series for 1.1\" Sensor" (114 models, 0.1X-1X, WD 42-823 mm). Full spec tables per model: magnification, WD, object/image FOV, DOF, aperture, resolution um, MTF30, distortion, weight, C Mount. Detail sheets written for all 255; series images canrill-mh23-series.png / canrill-mh11-series.png pulled via the browser download pipeline (ecdn CDN needs the site referer).
- Site total 3,761 -> 4,016 products. Verified locally: tab shows 255, series chips 141/114, menu order FA Lens > Macro Lens > Fixed Mag & WD Lens > Line Scan Lens, product pages load, Lighthouse 100/100/100.

## 2026-12-13 - Added Optical Accessories category before Cables

- New empty "Optical Accessories" tab (id optical-accessories) inserted just before the cables tab in the catalogue (30 -> 31 tabs), in the ACCESSORIES mega menu section on all 8 pages (Optical Accessories > Cables > Photoelectric Sensor), and in SERIES_TABS, ready for a future product harvest. Empty by design like Objective Lens System. Verified locally: menu order correct, no console errors, Lighthouse 100/100/100 on products.html and index.html.

## 2026-12-13 - Harvested 14 CST light source extension cables into the Cables tab

- Scraped cstmv.com show/1746 (光源延长线): 14 cable models in a new "Light Source Cables" series (display name "Light Source Extension Cables") — SM24-LX, LZ-SM24-LX, AC10P3-LX, LZ-AC10P3-LX, AC10P4-LX, AC16P6-LX, AC24P6-LX, AC16P9-LX, AC24P5-LX, LZ-AC10P4-L5 and four CST-*-COM variants. Length options (1/3/5 or 1/3/5/10 m) and controller-compat notes captured per model; the four -COM models publish no length data so none was invented. Cable photo saved as assets/img/cst/cst-cables.png via the browser download pipeline.
- Cables tab 219 -> 233, site total 4,016 -> 4,030. Verified locally: series chips Data 166 / Power+IO 38 / Power Adapter 15 / Light Source Extension 14, product pages load, Lighthouse 100/100/100.

## 2026-12-13 - Added CST Cables datasheet PDF download to all 14 CST light source cable pages

- Copied user-provided CST_Cables.pdf (476 KB) into the site as assets/docs/CST_Cables.pdf (new docs directory).
- Patched the 14 CST Light Source Cables detail sheets (sm24-lx, lz-sm24-lx, ac10p3-lx, lz-ac10p3-lx, ac10p4-lx, ac16p6-lx, ac24p6-lx, ac16p9-lx, ac24p5-lx, lz-ac10p4-l5, cst-ac24p5-5ac-com, cst-ac24p5-3ac-com, cst-ac24p5-sm-com, cst-sm24-10sm-com) with a docs array so every page shows "CST Light Source Cables datasheet (PDF)" under Downloads & Documentation, replacing the mailto request fallback. Verified locally: link renders on both ends of the range, PDF serves 200, no console errors, Lighthouse 100/100/100.

## 2026-12-13 - Added PCIE Light Controller category with CST-PCIE2448A-2T

- New "PCIE Light Controller" tab (id pcie-light-controller) inserted just after light-controller in the catalogue (31 -> 32 tabs), in the LIGHTING mega menu section on all 8 pages (Light Source > Light Controller > PCIE Light Controller) and in SERIES_TABS.
- Harvested cstmv.com show/1747 (PCIE光源控制卡): single model CST-PCIE2448A-2T in new series CST-PCIE ("PCIe Light Source Control Cards"). Full spec sheet from the vendor table: 2 constant-voltage channels, DC 24 V out, DC 12 V 5 A input (4-pin Molex), PCIe X1, 0-255 PWM/serial dimming, 48 W, SMP-03V-BC outputs, <10 us trigger delay, operating/storage environment, natural cooling. Product photo cst-pcie-ctrl.png pulled via the browser download pipeline.
- Site total 4,030 -> 4,031. Verified locally: menu order, tab shows 1 product, product page renders all 15 specs, Lighthouse 100/100/100.

## 2026-12-13 - Rewrote services overview copy to stay precise

- Rewrote the services.html overview lead and all six service card descriptions to be factual and avoid over-promising: dropped "fully commissioned inspection cell", "production-ready", "custom ... designed around", "talk to your PLC and MES", "engineers who build what they recommend" and the "SOPs for your line" promise; replaced with plain statements of what is delivered (installed and commissioned on your line, integrated with your PLC and MES, trials on your samples, training on your own equipment). Card titles, anchors and detail sections unchanged. Verified locally: all six cards render, no console errors, Lighthouse 100/100/100 on services.html and index.html.

## 2026-12-13 - Changed services page H1 to "Six ways we serve our customers"

- Replaced the services.html H1 "Six ways we put vision to work" with "Six ways we serve our customers" (user's wording, plural fixed). No other page carried the old phrase. Verified locally: H1 renders, no console errors, Lighthouse 100/100/100.

## 2026-12-13 - Updated services overview lead line

- Lead changed to "Every service is delivered by our talented team, from consultations to a fully commissioned system." (user wording). Verified locally, Lighthouse 100/100/100.

## 2026-12-13 - Stopped services overview lead wrapping to two lines

- The .lead max-width (46ch) and .section-head max-width (62ch) forced the new lead sentence onto two lines. Added inline max-width:none on the lead paragraph and max-width:80ch on the services overview section-head so it renders on one line at desktop width (H1 still wraps as before). Verified locally: lead = 1 line box, Lighthouse 100/100/100.

## 2026-12-13 - Added Optical System mega-menu section with 9 Mvotem imaging systems

- New "Optical System" section inserted before Computing in the mega menu on all 8 pages, with 9 categories: Standard BF Imaging System, Laser Triangulation Focusing, DOF Fusion Imaging System, PZT Motion Imaging, Multi-Objective Imaging System, SR Microscopic Imaging System, NIR Optical Imaging System, DIC Imaging Optical System, DF Imaging System (32 -> 41 catalogue tabs, all added to SERIES_TABS).
- Harvested en.mvotem.com/list_119: each subcategory page is itself the (custom-built) system spec — title, description, key features and hero image. One product per tab (brand Mvotem, series "Mvotem Optical Systems", badge Custom), detail sheets use the software/VisionMaster-style rich layout (intro + hero image + Key features list). Hero images downloaded from libs.mvotem.com (needs browser UA + referer headers; direct fetch gets 403).
- Site total 4,031 -> 4,040. Verified locally: menu order Optics > Optical System > Computing, mega fits viewport (908px), product pages render, Lighthouse 100/100/100.

## 2026-12-13 - Added Mvotem vendor content images to Optical System detail sheets

- Re-scraped the mvotem list_119 pages for the .xhsm content sections missed in the first harvest (pages are JS-rendered and slow — must navigate live and poll). Found: 1122 Key Features img, 1825 "Product Specifications and Structure", 1824 "Specifications", 1820 Key Features, 1819 Key Features + Product Specifications and Structure, 1818 Key Features + "Three Main Darkfield Illumination Methods of Mutongguang". 1823/1822/1821 genuinely have no content section (verified with long waits).
- Downloaded the 8 content images to assets/img/mvotem/mvotem-os-<id>-<n>.png and merged them into the 6 detail sheets (Key Features images appended to the Key features section; spec images added as their own titled sections).
- Fix: removed loading="lazy" from .sw-figure block images in product-page.js — lazy images inside the initially-hidden detail panel never trigger loading (empirically confirmed: eager loads fine, lazy stays 1x1). This also fixes any other product sheet using block images.
- Verified locally: all 6 sheets render their content images (naturalWidth > 0), no console errors, Lighthouse 100/100/100.

## 2026-12-13 - Replaced Standard BF Imaging System hero image

- Swapped assets/img/mvotem/mvotem-os-1122.jpg (was the wide dark banner where the product was tiny) for a full-res close-up of the system, cropped from the mvotem carousel source (2709px banner -> 1000x1190 crop, JPEG q90, 99.7KB). Same filename so catalogue + detail sheet references unchanged. Verified hero + card render locally.

## 2026-12-13 - Swapped all 9 Optical System product images to mvotem card cutouts

- Replaced all 9 mvotem-os hero/card images with the clean product cutouts from en.mvotem.com/list_119 card grid (transparent PNG, downscaled to max 1200px wide). Kept as PNG (transparency would flatten to black in JPEG). The 6 products that referenced .jpg now reference .png (catalog.js image fields + 6 detail-sheet hero refs updated); old .jpg files deleted locally and remotely.
- Note: this also replaced the 1122 close-up crop from earlier — the new card cutout shows the same system on transparent background, consistent with the other 8.
- Verified locally: all 9 cards + product pages render new images, Lighthouse 100/100/100.

## 2026-12-13 - Reordered Optical System tabs next to the optics group

- The 9 Mvotem Optical System tabs had landed after Static DWS System (logistics end) in the shop category strip. Reordered catalog.tabs so they now sit right after the optics lens tabs (…Telecentric Lens, Objective Lens System, Standard BF Imaging System … DF Imaging System, Light Source…), matching the mega-menu Optics > Optical System adjacency. Verified tab order locally, Lighthouse 100/100/100.

## 2026-12-13 - Scoped category strip to same-section tabs for Optical System

- The shop tab strip already had a TAB_GROUPS mechanism (active category shows only its mega-menu group), but the 9 Optical System tabs were never added, so they fell through to the show-everything fallback — lens tabs appeared beside them. Added the Optical System group to TAB_GROUPS in shop.js.
- Also fixed stale groups: Optics group was missing macro-lens/fixed-mag-wd-lens/line-scan-lens (and had a bogus "lens" id), Lighting was missing pcie-light-controller, Accessories was missing optical-accessories. Software group moved before Optics to mirror the mega menu.
- Verified locally: Standard BF shows only the 9 OS tabs, FA Lens shows the 6 lens tabs, Light Source shows 3, Lighthouse 100/100/100.

## 2026-12-13 - Rebalanced mega-menu columns (Optical System made col3 too long)

- Adding the 9-link Optical System group had stacked col3 to 19 links (Optics + Optical System + Computing) vs 7-8 elsewhere. Moved the 1D/2D Code Reader group to col1 and the Optics group to col2 on all 8 pages: col1 Camera/Smart Camera/Comp Imaging/Code Reader (9), col2 3D Camera/Software/Optics (12), col3 Optical System/Computing (13), col4 Lighting/Accessories/Logistics (7). Section order preserved; menu height 908px -> 676px with even columns. Lighthouse 100/100/100.

## 2026-12-13 - Replaced contact page map placeholder with live Google Maps embed

- The stylised "embed Google Maps here" placeholder on contact.html is now a real Google Maps embed (keyless output=embed iframe, no API key/billing) with a Kuala Lumpur HQ / Penang Office toggle that swaps the iframe src + title and aria-pressed state. Queries: Emporis Persiaran Surian Kota Damansara / Setia Triangle Persiaran Kelicap Bayan Lepas. Iframe is lazy-loaded with descriptive title (Lighthouse stays 100/100/100). Verified locally: map tiles render, toggle switches offices, no console errors.

## 2026-12-14 - Swapped site favicon to bitmap_logo.ico

- Downloaded the new logo icon from bitmapvision.theworkpc.com:8624/bitmap_logo.ico (256x256 ICO, 101KB) and saved it in-site as assets/img/bitmap_logo.ico plus a root favicon.ico copy (handles default browser requests). Replaced the old favicon.svg/logo.png icon link on all 11 HTML pages with type=image/x-icon pointing at the new file. Verified locally: link present, ICO decodes, root favicon 200, Lighthouse 100/100/100.

## 2026-12-14 - KPI loop iteration 1: audit clean + product-page CWV/SEO fixes

- Ran the pre-launch KPI audit (kpi-progress.md): 0 broken internal refs, 4,027 image refs exist, all menu anchors valid, titles unique, external vendor ref sample 56/60 (4 vendor-side bot-blocks). Placeholder sweep clean. Lighthouse re-run on knowledge/applications/about/services — all 100/100/100 (404 SEO 63 = intentional noindex).
- First CWV lab run: index/products/contact pass live; product.html failed (LCP 4.8s, CLS 0.798). Fixes: static skeleton in product.html #pdp reserving layout (worst-case CLS 0.786 → 0.035), hero image fetchpriority="high" + lazy for extra slides.
- SEO: product-page.js now sets per-product canonical + og:url (product.html?id=…) and a per-product meta description (155-char cap); "not found" canonicals to products.html. sitemap.xml lastmod refreshed to 2026-12-14. Organization + LocalBusiness JSON-LD added to index.html (real addresses/numbers).
- kpi-progress.md: ticked #1 #2 #3 #4 #7; #5 raised to 7 pending live LCP re-check; #6 #8 #9 #10 unchanged. Lighthouse 100/100/100 re-verified on index, products, product after changes.

## 2026-12-14 - KPI loop iteration 1b: products-page CLS root-caused and fixed

- products.html lab CLS was 0.74 (mobile simulated 4G): the JS-injected filter sidebar is ~1,200px tall and sat ABOVE the grid on narrow screens, and the empty category-tab row added ~119px late — everything below shifted when shop.js rendered after the 2.7MB catalog parsed.
- Fixes: 8 skeleton cards in #product-grid (replaced on render), `.cat-tabs:empty { min-height: 64px }` reservation, and on ≤900px the filters now render BELOW the grid (order swap in CSS — products-first mobile UX). Product page also got its #pdp skeleton + hero fetchpriority in 1a.
- Live verified: products CLS 0.74 → 0 (LCP 2.9s), product CLS 0.798 → 0.061 (LCP 4.8s). Lighthouse 100/100/100 on both. kpi-progress.md #5 raised to 8/10; remaining gap is LCP on catalogue pages (catalog.js download+parse floor — needs per-tab data splitting or prerender to close).

## 2026-12-14 - KPI loop iteration 2: phone-width (390px) mobile optimization pass

- Audited every page at 390px via hidden-iframe probes (overflow sweep + component measurements).
- Critical fix: the mobile nav drawer (with the inline mega menu) was a 1,798px-tall fixed panel with no scrolling — everything below the fold was unreachable on a phone. Now max-height: calc(100svh - nav) with overflow-y auto + overscroll containment.
- Hero on phones: h1 was 40px over 4 lines pushing the hero to 909px; now clamped to ~30px (hero fits one 844px screen), lead left-aligned instead of justified (rivers at narrow measure), tighter action/meta spacing.
- about.html had horizontal overflow (scrollWidth 423): the "A decade of vision work" h2 used .fit-line (white-space: nowrap) whose cqi sizing didn't fit 37 chars on one line — class removed, heading wraps naturally.
- Shop toolbar: sort select + search raised to 44px min tap height with 16px font (prevents iOS zoom-on-focus); search spans the row on ≤640px.
- Verified: 390px overflow sweep clean on all pages, drawer scrolls to bottom, hero 844px, sort 44px; Lighthouse 100/100/100 on index/about/products. Live-verified after FTP. kpi-progress.md #6 raised 6 → 7 (Firefox/Safari/real-device pass still open).

## 2026-12-14 - Fixed two mobile bugs reported by user: ghost mega links + gallery left/right

- Bug 1 — tapping the category heading/lead text on products.html navigated to random pages. Root cause: the mobile CSS renders the mega menu inline in the nav drawer with `visibility: visible`, which overrode the closed drawer's `visibility: hidden` — leaving all ~41 category links invisible-but-clickable (opacity:0 doesn't block hit-testing) floating over the page content. Fixed with `pointer-events: none` on the closed mobile `.nav-links` and `pointer-events: auto` on `body.nav-open .nav-links`. Verified via elementFromPoint: heading taps now hit h1/lead, drawer links still clickable when open.
- Bug 2 — product image gallery had no way to go left/right on touch (only dots + auto-rotate). Added prev/next arrow buttons (40px, aria-labelled, only when >1 image) and horizontal touch-swipe on the gallery stage (40px threshold, horizontal-dominant, suppresses the trailing click so swiping doesn't pop the lightbox). Verified: arrows and swipe change slides, lightbox click-to-open still works, no console errors.
- Lighthouse 100/100/100 re-verified on products + product pages. Live-verified after FTP.

## 2026-12-14 - Cache-busted all HTML pages (?v=2) so phones pick up the ghost-link fix

- User still saw NIR/SWIR tab opening Binocular Structured Light page: live repro at 390px confirmed the pointer-events fix works with fresh CSS (tap at the old ghost coordinates now hits the tab button and activates NIR/SWIR), but pages referenced components.css with no version query, so phones kept the old cached CSS.
- Added `?v=2` to every `components.css` link (all 11 HTML pages) and the `product-page.js` script tag. Uploaded all 11 pages via FTP.
- Live-verified: products.html serves `components.css?v=2`; simulated tap on NIR/SWIR tab at (303,287) activates NIR/SWIR (38 products), heading updates, no console errors.

## 2026-12-14 - Nav bar recolored for better visual isolation (user request)

- User asked for alternate colors on the desktop nav items (all were the same gray). Applied: idle links now dark ink (--c-mist-900, stronger contrast), hover + active section now brand red (--c-scan-700, AA-safe on white) with the existing red underline on active. Clear isolation of the current section at a glance.
- Debug note: computed color appeared unchanged in the hidden QA tab because CSS transitions freeze at t=0 when the document timeline is suspended (hidden tab) — verified correct by cancelling animations. Don't trust getComputedStyle on transitioned properties in hidden tabs.
- Lighthouse 100/100/100 on products.html (contrast passes). Cache refs bumped ?v=2 → ?v=3 on all 11 pages; components.css + all HTML uploaded; live-verified (active = rgb(193,58,27), idle = rgb(29,29,31), no console errors).

## 2026-12-14 - Fixed shop toolbar layout on phones (user screenshot)

- User reported "38 products / Search / Sort" controls scattered on products.html mobile view: the flex row (count | tools) broke awkwardly when the search field went full-width — count floated left-center, search centered, sort + view toggle dropped below misaligned.
- Fix (≤640px): toolbar stacks as a column — count row, full-width search, then sort select (left) + grid/list toggle (right) on one row via a 2-col grid on .shop__tools.
- Verified at 390px local + live: count y412, search full-width y472 (44px tall), sort y528 left, toggle y536 right, no horizontal overflow. Lighthouse 100/100/100 on products.html. Cache refs bumped ?v=3 → ?v=4; components.css + all 11 pages uploaded; live-verified, no console errors.

## 2026-12-14 - List-view table no longer crushes headers on phones (user screenshot)

- User: list-view column headers ("PRODUCT MODEL", "INTERFACE", "MAX FRAME RATE"…) wrapped mid-word ("PROD UCT TYPE") because table-layout:fixed + width:100% squeezed 5-6 columns into 390px and overflow-wrap:anywhere broke words apart.
- Fix: .plist gets min-width:760px — the existing .plist-wrap (overflow-x:auto) now scrolls sideways on phones instead of crushing columns; added touch-scroll hints (-webkit-overflow-scrolling, overscroll-behavior-x). Headers stay single-line (only "MAX FRAME RATE" wraps at the space), model numbers fit one line, no page-level horizontal overflow. Desktop unchanged.
- Verified at 390px local + live: table 760px, wrapper scrolls, pageOverflow=false, headers intact. Lighthouse 100/100/100. Cache refs bumped ?v=4 → ?v=5; components.css + all 11 pages uploaded; live-verified, no console errors.

## 2026-12-14 - 301 redirects for legacy WordPress URLs (SEO)

- Web search showed Google still indexes old WordPress URLs (/about-us/, /contact-us/, /services/*, /blog/, /products/, /equipments/) which were 404ing on the new static site — losing all backlink equity and link juice from years of ranking.
- Added 301 rules to .htaccess (kept existing ErrorDocument + wp-content/wp-includes rules): about-us→about.html, contact-us→contact.html, services/*→services.html, equipments/*→products.html, products/→products.html, product/*→products.html, blog/*→knowledge.html. .htaccess now also tracked in git.
- Verified live: all old URLs return 301 with correct Location (e.g. /about-us/ → /about.html), new pages 200.

## 2026-12-15 - Filter values merged case-insensitively (user screenshot: two "blue" colours)

- Light Source Colour filter showed "blue (42)" and "Blue (1)" (and white/White) as separate checkboxes — raw catalog data mixes casings and grouping/matching used exact strings.
- Fix in shop.js: new normVal() lowercases+trims filter values; renderFilters merges counts per normalized value and displays the most common original spelling (labelFor); matches() and the per-value probe count compare normalized values; checkbox data-v now carries the normalized key.
- Verified locally + live on #light-source (Ring Lights): Colour now reads white (42) | blue (43) | red (43) | green (41) — no case duplicates; checking blue yields 43 products (both spellings included). Lighthouse 100/100/100. shop.js now cache-versioned (?v=6) in products.html; both files uploaded; live-verified, no console errors.

## 2026-12-15 - Hide zero-count filter options (user request)

- Filter checkboxes whose probe count is 0 (e.g. IR (0), UV (0), bluewhite (0) on Light Source) were dead clicks cluttering every filter group. renderFilters now computes the probe count for all shown values up front, drops values with 0 results (keeping any the shopper already checked), and skips a group entirely when nothing is left to offer. "Show more" counts and group search follow automatically.
- Applies to every tab and filter group on products.html (the only page with filters).
- Verified locally + live: 0 zero-count options remain (Colour: white 42 | blue 43 | red 43 | green 41), no console errors, Lighthouse 100/100/100. shop.js cache-bumped ?v=6 → ?v=7; shop.js + products.html uploaded; live-verified.

## 2026-12-15 - Filter qty counts highlighted in the tab-count blue (user request)

- Filter checkbox counts (e.g. "white (42)") were dim gray; user asked for the same blue as the category-tab counts. `.fcheck em` now uses --c-blue-700 (rgb(28,111,146)) — identical to .cat-tab__n.
- Contrast passes (Lighthouse a11y 100/100/100). Cache refs bumped components.css ?v=5 → ?v=6 on all 11 pages; components.css + pages uploaded; live-verified filter qty = tab count colour, no console errors.

## 2026-12-15 - Sub-category & series chip qty also in tab-count blue (user follow-up)

- Extended the qty-blue to the sub-category chips (Ring Lights 169, Bar Lights 190…) and series chips (2BS 62…): `.sub-chip em` now uses --c-blue-700; the filled active chip keeps its qty white for contrast (.sub-chip.is-active em).
- Lighthouse 100/100/100. Cache refs bumped components.css ?v=6 → ?v=7; components.css + all 11 pages uploaded; live-verified idle chips rgb(28,111,146), active chip white, no console errors.

## 2026-12-15 - Filter sidebar removed on software/system tabs (user request)

- Logistic Code Platform, Microscope Software and Computational Imaging System tabs each showed a lone Brand checkbox (single-brand tabs) wasting the sidebar. Added them to HIDDEN_GROUPS with ["Brand"] — same treatment as Vision Processing Software — so renderFilters produces nothing and the existing shop__layout--no-filters collapse gives the grid the full width.
- Verified locally + live on all three tabs (and vision-software as control): sidebar collapsed (filters width 0), grid full-width (1/1/4 cards), Lighthouse 100/100/100, no console errors. shop.js cache-bumped ?v=7 → ?v=8; shop.js + products.html uploaded.

## 2026-12-15 - Mega menu now closes after clicking a category (user request)

- Desktop dropdown stayed open after clicking a category link because on products.html those links are same-page hash jumps — :hover kept the panel open under the cursor.
- Fix: main.js click handler on .has-mega — any link click adds body.mega-dismissed (plus aria-expanded=false + trigger blur); CSS rule body.mega-dismissed .has-mega .mega (scoped min-width:901px so the mobile inline drawer is untouched) forces the panel closed. The lock clears on pointer re-enter, so hovering Components again reopens it normally.
- Cascade gotchas hit during verification: needed specificity (0,3,1) to beat .has-mega:hover/:focus-within (0,3,0); hidden QA tabs freeze CSS transition timelines so computed visibility stays at the start value — verify with transitions disabled.
- Verified live: click NIR/SWIR in mega → hash + heading change, body locked closed (visibility hidden), no console errors. Lighthouse 100/100/100. components.css ?v=7 → ?v=8, main.js now ?v=1; components.css + main.js + all 11 pages uploaded.

## 2026-12-15 - Mega dismiss now quick-fades instead of snapping (user request)

- The click-to-close lock previously used transition-delay:0s (hard snap). Replaced with an explicit fade-out on body.mega-dismissed .has-mega .mega: opacity+transform over --dur-fast (160ms, ease-out) with visibility flipping after 160ms — a quick fade + 10px lift-up.
- Verified live: after clicking a mega category, computed transition = opacity/transform/visibility with 0.16s visibility delay, lock applied, hash navigated, no console errors. Lighthouse 100/100/100. components.css ?v=8 → ?v=9; components.css + main.js + all 11 pages uploaded.

## 2026-12-15 - Mega fade slowed 160ms → 320ms (user couldn't perceive it)

- 160ms fade was borderline invisible, especially with the same-page content jump competing for attention. Dismiss transition now uses --dur-mid (320ms) for opacity+transform with visibility flipping after 320ms.
- Verified live: fade delay computes to 0.32s after clicking a mega category, lock applied, no console errors. Lighthouse 100/100/100. components.css ?v=9 → ?v=10; components.css + main.js + all 11 pages uploaded.

## 2026-12-15 - Mega fade slowed to 1000ms at user request

- User still wanted it slower after 320ms; dismiss fade now 1000ms (opacity+transform, ease-out; visibility flips after 1s).
- Verified live: fade delay computes to 1s after clicking a mega category, lock applied, no console errors. Lighthouse 100/100/100. components.css ?v=10 → ?v=11; components.css + main.js + all 11 pages uploaded.

## 2026-12-15 - Mobile shop toolbar collapsed to one row with icon-reveal search (user request)

- The count / Search / Sort / view-toggle block took 3 rows on phones. Now ≤640px it is a single 44px row: count (ellipsis, "· page x of y" hidden via new .count-page span), a magnifier button, compact Sort select (word "Sort" hidden, select keeps 16px), and the grid/list toggle.
- Tapping the magnifier toggles body.search-open: the search label joins the toolbar flex via display:contents and wraps to a full-width row below (335px input, 44px tall, focused); button turns brand red while open. Desktop unchanged (search-toggle display:none, search stays in the toolbar).
- Gotchas: flex-wrap line-fitting uses flex-basis, so count needed flex:1 1 0 to share the row; search label inside shrink-wrapped .shop__tools measured 0 width until display:contents promoted it to the toolbar.
- Verified locally + live at 390px: collapsed toolbar 44px, opened search 335px wide, typing MV-CS013 filters to 6 products, no console errors. Lighthouse 100/100/100. components.css ?v=11 → ?v=12, shop.js ?v=8 → ?v=9; components.css + main.js + shop.js + all 11 pages uploaded.

## 2026-12-15 - Contact form buttons: one dynamic row (user screenshot)

- "Send enquiry" and "Send via WhatsApp" stacked awkwardly on phones (content-sized, inline margin). Wrapped both in div.form-actions (removed the inline margin-left) with display:flex + gap; buttons flex:1 1 0 so they split the row width dynamically at any viewport; ≤640px gets 0.82rem type + tighter padding so both labels fit their half (162px each at 390px). flex-wrap kept as a safety net on absurdly narrow screens.
- Verified locally + live at 390px: same row, 162/162 widths, text fits, no page overflow. Lighthouse contact.html 100/100/100. components.css ?v=12 → ?v=13; components.css + all 11 pages uploaded.

## 2026-12-15 - Footer link columns removed from all pages (user request)

- The big footer (brand blurb + Products / Engineering Services / Company link columns) had previously been trimmed from index.html only; the same block still existed on every other page. User confirmed removal site-wide.
- Stripped the <div class="footer-grid"> block from the footers of about, applications, contact, knowledge, product, products, services (legal line kept, matching index). 404.html's footer (brand + contact variant, no legal line) removed entirely; its in-content "Popular categories" quick-links kept. Bonus: drops the public "Catalogue admin" footer link (KPI #8 exposure).
- Verified locally + live on all 8 pages: no footer-grid anywhere, footer-legal intact, no console errors. Lighthouse 100/100/100. All 11 pages uploaded (HTML-only change, no asset cache bump needed).
