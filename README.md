# Bitmap Engineering — Website Redesign

A complete, static, self-contained redesign of [bitmap.com.my](https://bitmap.com.my) —
no build step, no frameworks. Plain HTML/CSS/JS with design tokens.

**Live view:** open `index.html` directly in a browser, or serve the folder
(`npx serve .`) and browse http://localhost:3000.

## Pages

| Page | Purpose |
|---|---|
| `index.html` | Hero, hybrid positioning, product grid, services, stats, CTA |
| `products.html` | 10 product categories with detail sections + spec chips |
| `services.html` | 6 services with deliverables + project process |
| `about.html` | Hybrid story, vision/mission, company timeline, values |
| `contact.html` | Enquiry form (stub), offices, map placeholder |

## Structure

```
assets/css/tokens.css       design tokens (color, type, spacing, motion)
assets/css/base.css         reset, typography, layout, reveal motion
assets/css/components.css   nav, buttons, cards, hero, footer, forms
assets/js/main.js           nav, reveal, progress bar, form stub (no deps)
assets/img/favicon.svg      reticle mark
research/                   benchmark analysis + content inventory from live site
DESIGN-NOTES.md             decisions & assumptions log
HANDOVER.md                 state of the site, open questions, next steps
```

## Design language

Dark "instrument panel" aesthetic (Basler/Hikrobotics territory) with Apple-style
whitespace rhythm and alternating light/dark section tiles. Accent: scan-cyan
`#14e3cf`. Type: Space Grotesk / Inter / IBM Plex Mono (Google Fonts, graceful
system fallback offline). Motif: camera-focus reticle brackets, HUD micro-labels.

All product visuals are hand-drawn inline SVG — no third-party imagery.

## Quality status

- Lighthouse (all 5 pages): Accessibility 100 · Best Practices 100 · SEO 100
- No horizontal overflow at 375 / 768 / 1024 / 1440 px
- `prefers-reduced-motion` respected; scroll-reveal has IO + scroll fallback
- All internal links verified; contact form is an explicit stub
