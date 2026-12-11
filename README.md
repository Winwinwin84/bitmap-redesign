# Bitmap Engineering — Website Redesign

A complete, static, self-contained redesign of [bitmap.com.my](https://bitmap.com.my) —
no build step, no frameworks. Plain HTML/CSS/JS with design tokens.

**Live view:** open `index.html` directly in a browser, or serve the folder
(`npx serve .`) and browse http://localhost:3000.

## Pages

| Page | Purpose |
|---|---|
| `index.html` | Hero, hybrid positioning, product grid, services, stats, CTA |
| `products.html` | Shop: category tabs + filter sidebar + product cards (data-driven) |
| `product.html?id=…` | Product detail: specs, pros/cons, related products |
| `admin.html` | Catalogue admin: categories, products, filters, export/import |
| `services.html` | 6 services with deliverables + project process |
| `about.html` | Hybrid story, vision/mission, company timeline, values |
| `contact.html` | Enquiry form (stub), offices, map placeholder |

## Structure

```
assets/css/tokens.css       design tokens (color, type, spacing, motion)
assets/css/base.css         reset, typography, layout, reveal motion
assets/css/components.css   nav, buttons, cards, hero, footer, forms, shop, admin
assets/data/catalog.js      THE CATALOGUE — tabs, sub-cats, filters, products
assets/js/catalog-store.js  catalog loader + localStorage overlay + SVG art lib
assets/js/shop.js           shop page: tabs, filters, counts, sort, grid
assets/js/product-page.js   product detail renderer
assets/js/admin.js          admin studio logic (CRUD + export/import)
assets/js/main.js           nav, mega menu, reveal, progress bar, form stub
assets/img/favicon.svg      reticle mark
research/                   benchmark analysis + content inventory from live site
DESIGN-NOTES.md             decisions & assumptions log
HANDOVER.md                 state of the site, open questions, next steps
```

Publishing admin edits: admin saves to your browser → `Publish → Export catalog.js`
→ replace `assets/data/catalog.js` on the host. No backend required.

## Design language

Light, Apple-inspired aesthetic: white and `#f5f5f7` alternating section tiles,
near-black ink (`#1d1d1f`), generous whitespace, one restrained deep-teal accent
(`#0f766e` text/CTA, `#0d9488` graphics — both AA-safe on white). The dark hero
"inspection viewport" reads as a device screen on a light page; a single deep-teal
gradient band closes each page. Type: Space Grotesk / Inter / IBM Plex Mono
(Google Fonts, graceful system fallback offline). Motif: camera-focus reticle
brackets, HUD micro-labels. (An earlier dark "instrument panel" direction was
pivoted per client feedback — see DESIGN-NOTES.md.)

All product visuals are hand-drawn inline SVG — no third-party imagery.

## Quality status

- Lighthouse (all 5 pages): Accessibility 100 · Best Practices 100 · SEO 100
- No horizontal overflow at 375 / 768 / 1024 / 1440 px
- `prefers-reduced-motion` respected; scroll-reveal has IO + scroll fallback
- All internal links verified; contact form is an explicit stub
