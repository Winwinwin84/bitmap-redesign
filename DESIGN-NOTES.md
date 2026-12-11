# Design Notes — Bitmap Engineering Redesign

Running log of decisions and assumptions made during the autonomous redesign session
(2026-12-11, overnight). Read alongside `HANDOVER.md`.

## Design direction (derived from research/benchmark-analysis.md)

### v3 pivot (same session): light-first, Apple-style

Client feedback on the dark v2: *"too dark — wanted light and lite, impressive and
professional, like Apple's website and subpages."* I measured apple.com/my and its
/mac/ + /iphone/ subpages (computed styles, logged in benchmark-analysis.md addendum)
and re-skinned the entire site:

- **Surfaces:** white base with alternating `#f5f5f7` section tiles (Apple's exact
  pairing). Borders `#d2d2d7`/`#e8e8ed`.
- **Ink:** headings/body `#1d1d1f`, secondary `#6e6e73`, body 17px — Apple's measured
  values. Headings weight 600, restrained −0.018em tracking.
- **Accent:** scan-cyan replaced by deep teal — `#0f766e` for text/CTAs (AA on white),
  `#0d9488` for icon/graphic strokes, `#134e4a` gradient end. Cyan survives only inside
  the dark hero viewport, where it reads as a device screen.
- **Dark is now an accent, not the theme:** the hero "inspection viewport" (dark
  monitor on a light page — Apple does the same with product screens) and one
  deep-teal gradient closing band per page (`cta-band--teal`).
- **Footer:** Apple-style light grey (`#f5f5f7`, 12–13px `#5f5f64` text).
- Cards became white tiles on grey sections; one deep-teal `card--accent` tile is used
  sparingly (max one per grid).
- QA after pivot: Lighthouse back to 100/100/100 on all 5 pages (two contrast
  regressions found and fixed: footer text `#86868b`→`#5f5f64`, badge text
  `#0f766e`→`#0b5f58`).

Everything below describes the original dark concept (v1/v2), most of which survives
structurally — the reticle motif, HUD micro-labels, card anatomy, section rhythm.

### v1/v2 concept: "the instrument panel"

Bitmap sells precision. The site behaves like a well-made instrument: dark near-black
surfaces, one electric "scan cyan" accent (`#14e3cf`), monospace micro-labels
(IBM Plex Mono) that echo camera HUD readouts, and a reticle/corner-bracket motif
borrowed from focus frames.
- **Type pairing:** Space Grotesk (display — technical but warm) + Inter (body) +
  IBM Plex Mono (labels/chips). Fluid `clamp()` scale in `tokens.css`, display tracking
  tightened to −0.03em like Apple's SF display usage.
- **Rhythm:** Apple-style alternating full-bleed tiles (dark ↔ light) so every section
  reads as a chapter; Basler-style product-family bar directly under the hero;
  Xiaomi-style rigid card anatomy (visual → title → spec line → link).
- **Motion:** scroll-reveal via IntersectionObserver (staggered with `data-reveal-delay`),
  animated hero "inspection viewport" (scanline + target lock), subtle pointer parallax on
  the hero visual. All gated behind `prefers-reduced-motion`.

## Assumptions made (no user available to ask)

1. **Copy rewrite.** Original copy has typos ("AUTOMIZED", "atomization") and lorem-ipsum
   filler on the About page. I rewrote all copy into outcome-focused B2B English while
   keeping facts (company name, SSM no., addresses, service names, category names,
   history dates) exactly as on the live site. Original copy is preserved in
   `research/content-inventory.md` for comparison.
2. **Basler partner claim.** The live shop sells 12+ Basler camera lines, so I state
   "Basler camera partner / full Basler range". If the distribution agreement has
   lapsed, remove those mentions (search for "Basler").
3. **No phone numbers.** None are published on the current site, so none were invented.
   Contact = email + form + addresses. Add real numbers when provided.
4. **No client logos / case studies** exist publicly → the trust section uses only
   verifiable facts (SSM number, founding year, office count, category count, NI-cert
   heritage via Accusys). No invented stats.
5. **Industries list** (semiconductor, PCBA, F&amp;B, pharma, solar/battery…) is inferred from
   the Accusys/Bitmap MV integration profile — plausible, not fabricated case data.
   Verify before launch.
6. **Product spec chips** (e.g. "CoaXPress", "2–8 channels", "VGA→25MP") describe what the
   category generically covers, not specific SKUs. Review against actual stock.
7. **"Today" office status.** About page history mentions 8Trium Tower (2017) but the
   contact page lists Emporis as current HQ → timeline treats 8Trium as historical,
   Emporis as current. Confirm.
8. **Opening hours** "Mon–Fri 9:00–18:00" is a placeholder convention for MY offices.
9. **News page** existed on the old site but had no usable content → omitted; noted as a
   next iteration in HANDOVER.
10. **Fonts via Google Fonts CDN** (explicitly allowed by the brief). Offline, the site
    falls back to system fonts gracefully.

## Component / token decisions

- All tokens in `assets/css/tokens.css`; nothing hard-coded in components except SVG art.
- Nav is fixed + blurred; `.is-scrolled` adds a border. Mobile menu is a body-class
  toggle (no framework).
- Cards: one anatomy; v3 uses white `.card` tiles on grey sections plus one deep-teal
  `.card--accent` per grid (was `.card--dark` in v2). Category art is hand-drawn
  inline SVG line-art (no external images → works offline, no copyright issues).
- The hero "viewport" animation is pure CSS keyframes (scan line + target lock + HUD text).
- Contact form is a stub: intercepts submit, shows an inline status message.
- Map is a styled placeholder box with an explicit "embed Google Maps here" label;
  real Google Maps *links* (not embeds) are provided for both offices.

## Known rough edges (also in HANDOVER)

- Product pages are category-level; no individual SKU pages (old site had ~24 SKUs,
  mostly "read more" with no data).
- Hero visual is hidden below 980px (kept text-first on mobile by choice — could revisit).
- Reveal animation on very long pages can feel repetitive; consider reducing usage.
- No favicon mask for iOS; no OG/Twitter meta images yet.
