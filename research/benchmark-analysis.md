# Benchmark Analysis — What Makes These Sites Feel Premium

Date: 2026-12-11 · Purpose: design input for the Bitmap Engineering redesign.
All four sites were fetched and read in full (text + structure) before designing.

---

## 1. Hikrobotics (hikrobotics.com/en) — industrial MV product marketing

**What they do well**
- Category-first homepage: two giant editorial "chapters" (Machine Vision / Mobile Robot) with oversized display type act as a wayfinding hero instead of a decorative banner. You understand the company's breadth in 3 seconds.
- Deep, well-organized mega-footer: every product line, download center, support channel is one click away. Signals maturity and scale.
- Clear separation of commerce paths (Contact Sales) vs support paths (Technical Support, Download Center) in the top bar — B2B-appropriate.
- News & Events block keeps the site feeling alive.

**Weaknesses / avoid**
- No emotional hero, zero whitespace rhythm; it reads like a documentation portal. Copy is generic corporate-speak ("With efforts in industrial vision sensing application…").
- Visual identity is diluted — stock photography of varying quality, no consistent card system.
- Footer is a wall of links with weak hierarchy.

**Borrow:** category-as-hero wayfinding, dual CTA (sales vs support), product-line clarity, footer completeness.
**Avoid:** wall-of-links without rhythm, joyless copy, inconsistent imagery.

---

## 2. Leading B2B vision-vendor site — technical B2B elegance

**What they do well**
- One-line positioning that does all the work: **"We Give Technology the Power of Sight"** + "Hardware and software from a single source." Instantly memorable, instantly clear.
- Product family bar directly under the hero (Software · Cameras · Lenses · Illumination · Acquisition · Accessories) — the catalog *is* the navigation.
- Editorial authority: dated application notes and tech articles (HDR, UV sensors, FCBGA inspection) prove expertise without saying "we are experts."
- Trust strip near footer: 3-year warranty, direct local support, secure checkout — short, concrete promises.
- Restrained palette (white + near-black + one red accent), consistent card grid, generous section spacing.

**Weaknesses / avoid**
- Very dense article feeds; above-the-fold hero is text-only and slightly flat.
- Typography is competent but conservative — nothing distinctive.

**Borrow:** the one-line tagline discipline, product-family bar under hero, application-notes/editorial credibility pattern, trust strip, red-on-white restraint.
**Avoid:** article-feed overload on the homepage, text-only hero with no visual anchor.

---

## 3. Apple (apple.com/my) — whitespace, big-type hero, scroll storytelling

**What they do well**
- Every section is one idea: huge product name, one-sentence benefit, two links (Learn more / Buy). Nothing else. The discipline is the design.
- Type scale contrast is extreme (70–120px display vs 12–17px body) yet calm because spacing is generous and consistent.
- Alternating light/dark full-bleed "tiles" create scroll rhythm; each tile feels like a new chapter.
- Motion is subtle and purposeful: scroll-reveal, parallax on hero media, nothing gratuitous.
- Global nav is 44px tall, translucent, disappears behind content — chrome never competes with content.

**Weaknesses / avoid**
- The model depends on hero product photography Bitmap doesn't own; we must substitute abstract/CSS/SVG visuals.
- Apple can be terse to the point of obscurity; a B2B integrator must be more explicit about what it actually does.

**Borrow:** one-idea-per-section, extreme type-scale contrast, alternating light/dark tiles, scroll-reveal, minimal translucent nav, dual-link CTA pattern.
**Avoid:** photography-dependent storytelling, copy that withholds what the company actually sells.

---

## 4. Xiaomi Malaysia (mi.com/my) — dense product grids done cleanly

**What they do well**
- Tabbed product rails ("New Arrival / Outdoor Gear / Home Cinema…") pack many SKUs into a small vertical budget without chaos.
- Card anatomy is rigid and repeatable: image, name, one spec line, price, two buttons. Scannable at speed.
- Promo urgency handled with small badges, not shouting banners.
- Localized for Malaysia (RM pricing, local hotline) — market-specific trust.

**Weaknesses / avoid**
- Carousel-heavy; duplicated content repeats three times in DOM (aggressive marketing markup).
- Visual noise: many competing promos dilute the flagship products.
- E-commerce tone ("Best Prices, Fast Shipping") is wrong for a consultative MV partner — Bitmap should *not* lead with price.

**Borrow:** strict card anatomy, tabbed category rails, scannable spec lines, Malaysia-localized trust signals.
**Avoid:** price-led messaging, carousel overload, promo noise.

---

## Addendum (v2 pivot): Apple light-mode deep-dive (measured live, 2026-12-11)

User feedback: the dark v2 direction was "too dark — wanted light and lite, impressive and professional, like Apple". Pulled computed styles from apple.com/my and /mac/ + /iphone/ subpages:

| Token | Apple measured value | Adopted for Bitmap v3 |
|---|---|---|
| Page background | `#ffffff`, alternating `#f5f5f7` tiles | same |
| Body text | `#1d1d1f` (near-black), 17px/25px | `#1d1d1f`, 17px base |
| Secondary text | `#6e6e73` | `#6e6e73` |
| Headings | 64px / weight 600 / letter-spacing −0.009em / lh 1.06 | same scale, weight 600–700 |
| Borders/dividers | `#d2d2d7`–`#e8e8ed` | same |
| Accent | blue `#0066cc` links, `#0071e3` pills | deep teal `#0f766e` (AA on white) keeps our brand |
| Nav | 44px translucent, light blur | light translucent nav |
| Footer | `#f5f5f7`, 12px gray text, column links | light footer |
| Cards | white, radius ~18px, on `#f5f5f7` sections | same |
| Section rhythm | huge vertical padding, centered heads, one idea per tile | same |

Structural borrowings applied in v3: white product tiles on grey sections, centered
section headers, one dramatic deep-color band (we use deep teal, not black) as the
closer, everything else airy and light. The hero "inspection viewport" stays dark —
it now reads as a device screen on a light page (Apple does this with product screens).

---

## Synthesis → design language for Bitmap

1. **Positioning first.** The "hybrid vision company — components + integration" idea is our version of the reference vendor's "single source" line. It must appear in the hero, not buried.
2. **Dark technical aesthetic.** The B2B vision vendors lean light; Apple alternates. We'll use a deep near-black base (#0A0E14-ish) with an electric accent (machine-vision "scan" cyan/green), light content sections for products — Apple-style alternating tiles give rhythm and let both moods shine.
3. **Type system:** a precise grotesk (e.g. "Space Grotesk" display + "Inter" body) with extreme scale contrast, tight tracking on display sizes.
4. **Product family bar** under the hero (reference-vendor pattern) — the 10 categories are the catalog and the nav.
5. **Card system** with fixed anatomy (Xiaomi discipline): visual, category tag, title, spec line, link.
6. **Trust strip**: SSM number, since-2016, two offices, response time — concrete, not adjectives.
7. **Scroll storytelling** on index (Apple): reveal-on-scroll, one idea per section, alternating dark/light.
8. **No price-led copy.** Consultative B2B: "Get a quote / Talk to an engineer."
