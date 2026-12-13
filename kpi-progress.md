# Website KPI Evaluation & Improvement (Target: >= 9/10)

- [ ] 1. Link Integrity (Current: 7/10)
- [ ] 2. Catalogue Data Fidelity (Current: 9/10)
- [ ] 3. Zero Placeholders & Stale Content (Current: 8/10)
- [ ] 4. Lighthouse Quality Floors — a11y / BP / SEO (Current: 9/10)
- [ ] 5. Core Web Vitals — Lab (Current: 6/10)
- [ ] 6. Cross-Browser & Responsive QA (Current: 6/10)
- [ ] 7. SEO Completeness — sitemap / canonicals / structured data (Current: 7/10)
- [ ] 8. Security & Exposure (Current: 6/10)
- [ ] 9. Conversion Paths Tested on Real Devices (Current: 7/10)
- [ ] 10. Analytics & Event Measurement Live (Current: 0/10)

## Notes & Changelog

### 1. Link Integrity — 7/10
- Mega-menu, product `ref`, mailto and WhatsApp links verified per-change, but no full-site crawl has ever been run as a gate.
- To close: crawl every page + all 4,040 product `ref` URLs; 0 broken links required.

### 2. Catalogue Data Fidelity — 9/10
- All data harvested from approved vendor sources (Hikrobot, Daheng, CST, MSI, NVIDIA, Canrill, Mvotem); no invented specs by policy. Images verified per-change; per-product spot audits done.
- To close: one full sweep — every product image loads (no 404), every `ref` resolves, sample audit of attributes vs vendor page.

### 3. Zero Placeholders & Stale Content — 8/10
- Map placeholder on contact page replaced with live Google Maps embed (2026-12-13). Copy over-promises trimmed on services page.
- To close: grep sweep for "placeholder", "TODO", "coming soon", "lorem", stale years/phone numbers across all HTML + detail sheets.

### 4. Lighthouse Quality Floors — 9/10
- 100/100/100 (accessibility / best-practices / SEO) verified on all main pages after every change.
- To close: re-verify 404.html, admin.html, image-manager.html, knowledge.html, applications.html in one pass.

### 5. Core Web Vitals — Lab — 6/10
- Never formally measured; Lighthouse categories tracked but not performance. Static + lazy-loaded assets suggest good scores, unproven.
- To close: lab run (LCP < 2.5s, INP < 200ms, CLS < 0.1) on index, products (900+ cards), product, contact on simulated 4G mobile.

### 6. Cross-Browser & Responsive QA — 6/10
- QA has been Chrome-desktop-centric. Mega menu, tab strip, card/list views not yet exercised on Firefox/Safari/mobile widths or touch.
- To close: pass on Chrome/Edge/Firefox/Safari at 360px–1920px; no horizontal scroll; mega menu and tab strip usable on touch.

### 7. SEO Completeness — 7/10
- Unique titles/descriptions + OG tags per page; favicon set. Known gaps: product.html canonicals are site-wide-generic; sitemap.xml + robots.txt not verified.
- To close: per-product canonicals, sitemap + robots check, validate structured data.

### 8. Security & Exposure — 6/10
- HTTPS live; no mixed content (favicon kept in-site for this reason). Known gaps: admin.html and image-manager.html publicly reachable; cPanel/DB passwords flagged for rotation.
- To close: remove or protect admin/image-manager pages, confirm no directory listing, confirm 404 handling, rotate credentials.

### 9. Conversion Paths on Real Devices — 7/10
- Quote buttons, mailto bodies and KL/PG/SG WhatsApp deep links are well-formed and verified in desktop QA.
- To close: test each on a real iOS + Android device (correct chat thread opens, mail body renders).

### 10. Analytics & Event Measurement — 0/10
- No analytics or event tracking on the site yet. Must be live before rollout or first-week data is lost.
- To close: GA4 (or Plausible) + events for quote/mailto/WhatsApp clicks, downloads; verify in debug view.

---

- 2026-12-14: Initial assessment created. Baseline scores set from work-log evidence; biggest gaps: #10 analytics, #6 device QA, #8 admin exposure, #5 CWV.
