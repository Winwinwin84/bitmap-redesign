# Website KPI Evaluation & Improvement (Target: >= 9/10)

- [x] 1. Link Integrity (Current: 9/10)
- [x] 2. Catalogue Data Fidelity (Current: 9/10)
- [x] 3. Zero Placeholders & Stale Content (Current: 9/10)
- [x] 4. Lighthouse Quality Floors — a11y / BP / SEO (Current: 10/10)
- [ ] 5. Core Web Vitals — Lab (Current: 8/10)
- [ ] 6. Cross-Browser & Responsive QA (Current: 6/10)
- [x] 7. SEO Completeness — sitemap / canonicals / structured data (Current: 9/10)
- [ ] 8. Security & Exposure (Current: 6/10)
- [ ] 9. Conversion Paths Tested on Real Devices (Current: 7/10)
- [ ] 10. Analytics & Event Measurement Live (Current: 0/10)

## Notes & Changelog

### 1. Link Integrity — 9/10 ✅
- Full audit (2026-12-14): 0 broken internal href/src refs across all 11 pages; all 4,027 catalogue + detail-sheet image refs exist; every products.html#tab menu anchor resolves to a real tab; titles unique site-wide.
- External vendor `ref` URLs: 3,420 unique, 60 sampled — 56 OK; the 4 failures are vendor-side bot-blocks (Daheng 502, CST 412), not broken links on our side.
- Known non-issue: `nir-swir-area-scan` tab has 0 direct products by design (poolFor derives its 38 products from area-scan/line-scan/thermal).

### 2. Catalogue Data Fidelity — 9/10 ✅
- All data harvested from approved vendor sources (Hikrobot, Daheng, CST, MSI, NVIDIA, Canrill, Mvotem); no invented specs by policy.
- Full sweep done 2026-12-14: every product image and detail-sheet image path exists on disk (4,027 checked, 0 missing).

### 3. Zero Placeholders & Stale Content — 9/10 ✅
- Grep sweep 2026-12-14 across all HTML for "placeholder / TODO / coming soon / lorem": only legitimate form-input `placeholder` attributes in admin tools — no stale content.
- Map placeholder on contact page replaced with live Google Maps embed (2026-12-13).

### 4. Lighthouse Quality Floors — 10/10 ✅
- Re-verified 2026-12-14 on all remaining pages: knowledge, applications, about, services all 100/100/100; product page re-verified 100/100/100 after canonical + skeleton changes.
- 404.html scores SEO 63 solely because of its intentional `noindex` (Lighthouse is-crawlable audit) — correct behaviour for an error page; not a defect.

### 5. Core Web Vitals — Lab — 8/10
- First formal lab run 2026-12-14 (simulated 4G mobile). Live site: index LCP 1.8s / CLS 0.001, contact LCP 1.8s / CLS 0.024 — pass.
- CLS fully fixed: product.html 0.798 → 0.061 (static skeleton in #pdp + hero fetchpriority="high"); products.html 0.74 → 0 (card skeleton in #product-grid, tab-row height reservation, and filters moved below the grid on mobile — the JS-injected filter sidebar is ~1,200px tall above the grid on narrow screens; products-first is better mobile UX anyway).
- Remaining: LCP on JS-rendered pages — products 2.9s (borderline), product 4.8s. Floor is the 2.7MB catalog.js (119KB brotli) download+parse before any content paints; fixing further needs per-tab data splitting or server-rendered pages.
- To close: product-page LCP < 2.5s (needs catalogue splitting / prerender) or documented acceptance of the static-architecture trade-off.

### 6. Cross-Browser & Responsive QA — 6/10
- QA remains Chrome-desktop-centric. Firefox/Safari/real-device testing not possible in this environment.
- To close: pass on Chrome/Edge/Firefox/Safari at 360px–1920px; mega menu and tab strip usable on touch; no horizontal scroll.

### 7. SEO Completeness — 9/10 ✅
- Per-product canonicals + og:url + meta description now set by product-page.js (`product.html?id=…` self-canonical; "not found" canonicals to products.html) — previously all 4,040 detail pages shared one generic canonical.
- sitemap.xml lastmod refreshed to 2026-12-14; robots.txt verified (disallows admin/image-manager, declares sitemap).
- Organization + LocalBusiness JSON-LD added to index.html (real addresses/numbers only).
- Remaining: per-product canonicals are JS-set (crawlers that don't run JS won't see them — acceptable for this architecture).

### 8. Security & Exposure — 6/10
- HTTPS live; no mixed content; robots disallows admin tools. Known gaps: admin.html and image-manager.html still publicly reachable (client-side only, edits stay in visitor's localStorage); cPanel/DB password rotation still open.
- To close: remove or server-protect admin/image-manager pages, confirm no directory listing, rotate credentials.

### 9. Conversion Paths on Real Devices — 7/10
- Quote buttons, mailto bodies and KL/PG/SG WhatsApp deep links well-formed and verified in desktop QA.
- To close: test each on a real iOS + Android device (correct chat thread opens, mail body renders).

### 10. Analytics & Event Measurement — 0/10
- No analytics yet; blocked on GA4 measurement ID (or Plausible script) from site owner.
- To close: analytics + events for quote/mailto/WhatsApp clicks and downloads; verify in debug view before rollout.

---

- 2026-12-14: Initial assessment created. Baseline scores set from work-log evidence; biggest gaps: #10 analytics, #6 device QA, #8 admin exposure, #5 CWV.
- 2026-12-14 (loop iteration 1): Full-site audit script (links/images/anchors/titles) — clean. External ref sample 56/60 (4 vendor-side). Placeholder sweep clean. Lighthouse re-run on all remaining pages — all 100/100/100 (404 SEO 63 = intentional noindex). First CWV lab run: product page CLS 0.798 → fixed with static skeleton + hero fetchpriority (local worst-case 0.035); per-product canonical/og:url/description implemented in product-page.js; sitemap lastmod refreshed; Organization + LocalBusiness JSON-LD added to index. Ticked #1, #2, #3, #4, #7. Open: #5 (live LCP re-check), #6, #8, #9, #10.
- 2026-12-14 (loop iteration 1b): products.html CLS root-caused (JS-injected 1,200px filter above grid on mobile + late tab row) and fixed: card skeletons, `.cat-tabs:empty` height reservation, filters ordered below grid on ≤900px. Live verified: products CLS 0.74 → 0 (LCP 2.9s), product CLS 0.798 → 0.061 (LCP 4.8s). Lighthouse floors re-verified 100/100/100 on products + product. #5 raised 7 → 8; remaining gap is LCP on the two catalogue pages (catalog.js parse floor).
