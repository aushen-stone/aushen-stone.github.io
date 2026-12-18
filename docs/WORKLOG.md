# Worklog - Aushen Web

Last updated: 2026-07-29

## Completed and Landed

### Barwon Jasper Kakadu Roman Product Photos (2026-05-11)
- Scope:
  - added owner-supplied product images for `barwon`, `jasper`, `kakadu`, and `roman`.
- Behavior landed:
  - product cards and detail pages now resolve mapped cover images for Barwon, Jasper, Kakadu, and Roman instead of the placeholder.
  - photo audit missing-product gap is reduced from five products to one (`angola-black`).
- Files updated:
  - `public/product-photos/barwon-01.webp`
  - `public/product-photos/jasper-01.webp`
  - `public/product-photos/kakadu-01.webp`
  - `public/product-photos/roman-01.webp`
  - `src/data/product_images.generated.ts`
  - `docs/photo_audit_2026-02-17/*`
  - `docs/README_AGENT.md`
  - `docs/WORKLOG.md`

### BlueOcean Cladding Data Correction (2026-05-07)
- Scope:
  - removed BlueOcean cladding applications from the source product CSV while preserving the `blueocean` continuity slug and `BlueOcean Sawn` public display name.
- Behavior landed:
  - `blueocean` no longer exposes `Cladding / Wall Cladding` or `Cladding / Corner Return` in product detail application options or generated product filter data.
  - `blueocean-honed` remains unchanged.
- Files updated:
  - `../docs/aushen_product_library.csv`
  - `src/data/products.generated.ts`
  - `README.md`
  - `docs/ARCHITECTURE.md`
  - `docs/NEXT_STEPS.md`
  - `docs/README_AGENT.md`
  - `docs/WORKLOG.md`
- Validation:
  - `npm run build:product-data`: pass; generated `72` products.
  - source check confirms `blueocean` application labels no longer include cladding.

### Footer and Hero Marketing CTA Alignment (2026-05-07)
- Scope:
  - closed `MKT-P0-002` by replacing the misleading Footer newsletter-style module with real enquiry/showroom actions.
  - closed `MKT-P1-004` by replacing the homepage hero `Make Appointments` CTA with advertising-led lead-generation CTAs.
- Behavior landed:
  - Footer now uses `Need help choosing stone?` with `Start an Enquiry` linking to `/contact/` and `Get Directions` linking to the Cheltenham showroom map.
  - Footer no longer renders a newsletter-style email input without a newsletter backend.
  - Homepage hero now uses `Talk to a Stone Specialist` as the primary CTA to `/contact/`.
  - Homepage hero now uses `Browse Products` as the secondary CTA to `/products/`.
  - Homepage hero includes short supporting copy for natural stone, paving, pool coping, wall cladding, and showroom advice intent.
- Files updated:
  - `src/app/components/Footer.tsx`
  - `src/app/components/Hero.tsx`
  - `docs/NEXT_STEPS.md`
  - `docs/README_AGENT.md`
  - `docs/WORKLOG.md`
- Validation:
  - `npm run docs:check`: pass
  - `git diff --check`: pass
  - `npx tsc --noEmit`: pass
  - `npm run lint`: pass (`0 errors, 23 warnings`, existing `no-img-element` backlog)
  - `npm run build:pages`: pass; static generation reports `159` pages.
  - generated homepage HTML contains `Talk to a Stone Specialist`, `Browse Products`, `Need help choosing stone?`, `Start an Enquiry`, and `Get Directions`.

### Sample Drawer Direct Request Flow (2026-05-07)
- Scope:
  - removed the cart-page detour from the primary sample request flow.
  - made the sample drawer the primary place to review selected samples and submit contact details.
- Behavior landed:
  - `src/app/components/cart/SampleCartDrawer.tsx` now renders a direct sample request form when sample lines are present.
  - sample drawer submissions use the shared contact endpoint with `source: sample-drawer` and push the shared `contact_form_submit` conversion event after success.
  - successful sample drawer requests show an in-drawer success state and clear the selected sample lines.
  - the drawer no longer promotes `View Cart`; `/cart` remains available as a noindex fallback/review page.
- Files updated:
  - `src/app/components/cart/SampleCartDrawer.tsx`
  - `scripts/check-docs-sync.mjs`
  - `docs/ARCHITECTURE.md`
  - `docs/NEXT_STEPS.md`
  - `docs/README_AGENT.md`
  - `docs/WORKLOG.md`
- Validation:
  - `npm run docs:check`: pass
  - `git diff --check`: pass
  - `npx tsc --noEmit`: pass
  - `npm run lint`: pass (`0 errors, 23 warnings`, existing `no-img-element` backlog)
  - `npm run build:pages`: pass; static generation reports `159` pages.
  - source check confirms `sample-drawer`, `Request selected samples`, `Request Samples`, shared `submitContactEnquiry`, and shared `contact_form_submit` references are present.

### Product Detail CTA Emphasis (2026-05-07)
- Scope:
  - strengthened the product detail inline enquiry UI from a plain secondary button into the primary marketing conversion block.
- Behavior landed:
  - product detail CTA hierarchy now leads with `Check Availability for [Product Name]`.
  - selected material, application, finish, size, and slip rating are visible inside the dark conversion block before the user opens the form.
  - `Request Sample` and `Book Showroom Visit` are now secondary actions below the primary availability enquiry.
  - inline enquiry submission behavior remains unchanged: `source: product-detail-inline`, shared contact endpoint, shared `contact_form_submit`, and in-page success.
- Files updated:
  - `src/app/products/[slug]/ProductDetailClient.tsx`
  - `docs/NEXT_STEPS.md`
  - `docs/WORKLOG.md`
- Validation:
  - `npm run docs:check`: pass
  - `git diff --check`: pass
  - `npx tsc --noEmit`: pass
  - `npm run lint`: pass (`0 errors, 23 warnings`, existing `no-img-element` backlog)
  - `npm run build:pages`: pass; static generation reports `159` pages.
  - generated `dist/products/blueocean/index.html` contains `Check availability for`, `Request Sample`, and `Book Showroom Visit`.

### Product Detail Inline Enquiry (2026-05-07)
- Scope:
  - closed `MKT-P2-003` by adding an in-page enquiry path to product detail pages.
  - kept the existing `/contact?source=product-detail` handoff as a consultation fallback.
- Behavior landed:
  - `src/lib/contactSubmission.ts` now centralizes contact endpoint submission and `contact_form_submit` dataLayer tracking.
  - `src/app/contact/ContactPageClient.tsx` uses the shared contact submission helper without changing the public `/contact` success flow.
  - `src/app/products/[slug]/ProductDetailClient.tsx` now opens an inline enquiry form from the product CTA card.
  - inline product submissions include product name, slug, selected application, finish, size, slip rating, and current product URL.
  - inline product submissions use `source: product-detail-inline`, push `contact_form_submit` after success, and keep the user on the product page.
- Files updated:
  - `src/lib/contactSubmission.ts`
  - `src/app/contact/ContactPageClient.tsx`
  - `src/app/products/[slug]/ProductDetailClient.tsx`
  - `scripts/check-docs-sync.mjs`
  - `docs/ARCHITECTURE.md`
  - `docs/NEXT_STEPS.md`
  - `docs/README_AGENT.md`
  - `docs/WORKLOG.md`
- Validation:
  - `npm run docs:check`: pass
  - `git diff --check`: pass
  - `npx tsc --noEmit`: pass
  - `npm run lint`: pass (`0 errors, 23 warnings`, existing `no-img-element` backlog)
  - `npm run build:pages`: pass; static generation reports `159` pages.
  - static/source check confirms `product-detail-inline`, `Product enquiry`, `Send Enquiry`, shared `submitContactEnquiry`, and `contact_form_submit` references are present in the expected code/docs paths.

### Trust Signal UI Rollout (2026-05-01)
- Scope:
  - implemented approved proof assets on the Contact page, homepage, and About page.
  - closed `MKT-P1-001`, `MKT-P1-002`, and `MKT-P1-003`.
- Behavior landed:
  - `src/data/trustSignals.ts` centralizes the approved Google rating/count, old Google profile link, 20-year experience, showroom, distributor, and selected review excerpt data.
  - `src/app/components/TrustSignalStrip.tsx` renders a reusable proof strip, Google review badge, selected review excerpts, and About showroom CTA.
  - homepage now renders the proof strip after the brand banner.
  - Contact now renders compact trust signals and selected review excerpts near the enquiry form.
  - About now renders proof signals and a showroom CTA before the signature block.
  - no review schema markup was added.
- Files updated:
  - `src/data/trustSignals.ts`
  - `src/app/components/TrustSignalStrip.tsx`
  - `src/app/page.tsx`
  - `src/app/contact/ContactPageClient.tsx`
  - `src/app/about/AboutPageClient.tsx`
  - `docs/MARKETING_PROOF_ASSETS.md`
  - `docs/NEXT_STEPS.md`
  - `docs/README_AGENT.md`
  - `docs/WORKLOG.md`
- Validation:
  - `npm run docs:check`: pass
  - `git diff --check`: pass
  - `npx tsc --noEmit`: pass
  - `npm run lint`: pass (`0 errors, 23 warnings`, existing `no-img-element` backlog)
  - `npm run build:pages`: pass; static generation reports `159` pages.
  - generated homepage, Contact, and About HTML contains the approved trust signal and review excerpt copy.

### Marketing Proof Asset Register (2026-05-01)
- Scope:
  - researched Google review display options, legacy proof claims, and distributor/product coverage for `MKT-P3-003`.
  - created a source-of-truth register for approved, pending, deferred, and do-not-use marketing proof claims.
- Findings:
  - Google does not provide a simple Google Business Profile review badge equivalent for embedding local business reviews.
  - Places API can show up to five reviews with required attribution/compliance; Google Customer Reviews badge is a Merchant Center/store-rating product and not equivalent to Business Profile reviews.
  - Google Search Central review snippet rules make self-serving LocalBusiness/Organization review markup on the business's own site ineligible for review-star rich results.
  - public/legacy sources support `5.0 Google Reviews` / `20 reviews`, 20-year experience messaging, Cheltenham showroom, and Chemforce/FormBoss/HIDE product coverage.
  - business owner approved 20-year experience messaging and distributor wording for Chemforce, HIDE, and FormBoss; project/customer counts and real proof photos remain deferred.
- Files updated:
  - `docs/MARKETING_PROOF_ASSETS.md`
  - `docs/NEXT_STEPS.md`
  - `docs/README_AGENT.md`
  - `docs/WORKLOG.md`
- Validation:
  - `npm run docs:check`: pass
  - `git diff --check`: pass

### SEO Public Baseline Check and Robots Noindex Alignment (2026-05-01)
- Scope:
  - checked production public SEO crawl/index baseline for `LAUNCH-P0-003`.
  - aligned robots behavior so noindex pages are controlled by page metadata instead of crawler blocking.
- Production checks:
  - `https://aushenstone.com.au/robots.txt`: `200`
  - `https://aushenstone.com.au/sitemap.xml`: `200`
  - `https://aushenstone.com.au/googlece4432dbf177d5bb.html`: `200`
  - production sitemap contains `145` URLs, all on `https://aushenstone.com.au/`.
  - sitemap includes homepage, product detail, blog detail, accessory detail, privacy policy, and terms routes.
  - sitemap excludes `/cart/`, `/thank-you/`, and project detail routes such as `/projects/brighton-residence/`.
  - sampled canonical and robots metadata:
    - `/`: `index, follow`, canonical homepage
    - `/products/blueocean/`: `index, follow`, canonical product URL
    - sampled blog detail: `index, follow`, canonical blog URL
    - `/accessories/chemforce/`: `index, follow`, canonical accessory URL
    - `/cart/`: `noindex, follow`, canonical cart URL
    - `/projects/brighton-residence/`: `noindex, follow`, canonical project URL
    - `/thank-you/`: `noindex, nofollow`, canonical thank-you URL
- Behavior landed:
  - removed `/cart` from the generated `robots.txt` disallow list so crawlers can read the page-level `noindex, follow` metadata.
  - added Google Search Console HTML verification file at `public/googlece4432dbf177d5bb.html`.
- Google Search Console confirmation:
  - HTML file verification succeeded on 2026-05-01.
  - Submitted sitemap `/sitemap.xml` status is `Success`, last read 2026-05-01, with `145` discovered pages and `0` discovered videos.
  - Old WordPress sitemap submissions (`/page-sitemap.xml`, `/sitemap_index.xml`, `/products-sitemap.xml`, `/application-sitemap.xml`, `/post-sitemap.xml`) show `Couldn't fetch`; these are historical submitted sitemap entries and do not affect the current canonical `/sitemap.xml`.
  - Coverage report shows historical index noise (`330` Not found, `40` Page with redirect, `33` Excluded by noindex, `109` Crawled currently not indexed, `18` Discovered currently not indexed). Treat as post-launch cleanup/monitoring, not a blocker for `LAUNCH-P0-003`.
- Files updated:
  - `src/app/robots.ts`
  - `public/googlece4432dbf177d5bb.html`
  - `docs/ARCHITECTURE.md`
  - `docs/NEXT_STEPS.md`
  - `docs/WORKLOG.md`
- Validation:
  - `npm run docs:check`: pass
  - `git diff --check`: pass
  - `npx tsc --noEmit`: pass
  - `npm run lint`: pass (`0 errors, 23 warnings`, existing `no-img-element` backlog)
  - `npm run build:pages`: pass; static generation reports `159` pages.
  - generated `dist/robots.txt` allows crawling and points to `https://aushenstone.com.au/sitemap.xml`.
  - generated `dist/googlece4432dbf177d5bb.html` exists and matches `public/googlece4432dbf177d5bb.html`.
  - generated `dist/sitemap.xml` excludes `/cart/`, `/thank-you/`, and project detail routes.
  - generated `/cart/`, `/projects/brighton-residence/`, and `/thank-you/` HTML retains expected noindex metadata.

### Active Board Cleanup - Redirect Blocker Removed (2026-05-01)
- Scope:
  - removed `LAUNCH-P0-002` legacy redirect migration from the active launch blocker board by owner direction.
- Files updated:
  - `docs/NEXT_STEPS.md`
  - `docs/README_AGENT.md`
  - `docs/WORKLOG.md`
- Validation:
  - `npm run docs:check`: pass
  - `git diff --check`: pass

### Contact Delivery Confirmation (2026-05-01)
- Scope:
  - closed `LAUNCH-P0-001` after production contact delivery was confirmed.
- Confirmation:
  - GitHub Actions repository variable `NEXT_PUBLIC_CONTACT_API_URL` is configured.
  - Production contact form delivery has been owner-checked as working.
  - Production delivery target is Cloudflare Worker + Resend.
- Code inspection:
  - `.github/workflows/deploy.yml` validates `NEXT_PUBLIC_CONTACT_API_URL` exists, uses an HTTP(S) URL, and is bundled into `dist`.
  - `src/app/contact/ContactPageClient.tsx` posts JSON to `NEXT_PUBLIC_CONTACT_API_URL`, handles success/error UI, pushes `contact_form_submit`, and routes successful submissions to `/thank-you/`.
- Files updated:
  - `docs/ARCHITECTURE.md`
  - `docs/README_AGENT.md`
  - `docs/NEXT_STEPS.md`
  - `docs/WORKLOG.md`
- Validation:
  - `npm run docs:check`: pass
  - `git diff --check`: pass

### Docs Governance v1 (2026-05-01)
- Scope:
  - added a machine-checkable docs governance layer so active documentation cannot silently drift from route, deploy, sitemap, contact-conversion, or task-board facts.
  - made `Docs Impact` a required field for active `LAUNCH-*`, `P1-*`, and `MKT-*` items.
- Behavior landed:
  - `npm run docs:check` runs `scripts/check-docs-sync.mjs`.
  - CI runs `npm run docs:check` after lint and before static export.
  - route page files under `src/app/**/page.tsx` must be listed in `docs/ARCHITECTURE.md`.
  - active docs are checked against the current Pages artifact workflow and the `/contact` -> `contact_form_submit` -> `/thank-you/` conversion contract.
  - `docs/README_AGENT.md` now defines a fact ownership matrix and path-based update gate for future agents.
- Files updated:
  - `README.md`
  - `package.json`
  - `.github/workflows/deploy.yml`
  - `scripts/check-docs-sync.mjs`
  - `docs/ARCHITECTURE.md`
  - `docs/README_AGENT.md`
  - `docs/NEXT_STEPS.md`
  - `docs/WORKLOG.md`
- Validation:
  - `npm run docs:check`: pass
  - `npm run lint`: pass (`0 errors, 23 warnings`, existing `no-img-element` backlog)
  - `npx tsc --noEmit`: pass
  - `npm run build`: pass; static generation reports `159` pages.
  - `npm run build:pages`: pass; `dist/thank-you/index.html` remains `noindex, nofollow`.
  - `dist/sitemap.xml` does not include `/thank-you/`.
  - `git diff --check`: pass

### Docs Synchronization + Contact Thank-You Conversion Path (2026-04-30)
- Scope:
  - synchronized active docs with current deployment, route, sitemap, photo-audit, and marketing-tracking facts.
  - added a real `/thank-you/` confirmation page for successful contact submissions.
- Behavior landed:
  - `/contact` successful API responses now push `contact_form_submit` to `window.dataLayer`.
  - `/contact` successful API responses route to `/thank-you/`.
  - `/thank-you/` is generated as a static noindex/nofollow confirmation route and is intentionally excluded from sitemap.
  - `MKT-P0-001` is marked `Done`; production GA4/GTM verification remains tracked under `LAUNCH-P0-004`.
  - deployment docs now describe the current Pages artifact workflow instead of the old `gh-pages` branch publishing model.
  - architecture docs now include blog routes, generated blog sitemap entries, and the thank-you conversion route.
  - `P1-PROJECT-AUTH-001` now tracks the indexable `/projects` mock-content/authenticity risk.
  - `P1-IMG-001` now tracks only the remaining ServicesSection templating placeholder image.
- Files updated:
  - `README.md`
  - `src/app/contact/ContactPageClient.tsx`
  - `src/app/thank-you/page.tsx`
  - `docs/ARCHITECTURE.md`
  - `docs/README_AGENT.md`
  - `docs/NEXT_STEPS.md`
  - `docs/WORKLOG.md`
  - `docs/photo_audit_2026-02-17/summary.txt`
- Validation:
  - `npm run lint`: pass (`0 errors, 23 warnings`, existing `no-img-element` backlog)
  - `npx tsc --noEmit`: pass
  - `npm run build`: pass; static generation now reports `159` pages and includes `/thank-you`.
  - `npm run build:pages`: pass; `dist/thank-you/index.html` is generated with `noindex, nofollow`.
  - `dist/sitemap.xml` does not include `/thank-you/`.
  - `git diff --check`: pass

### Privacy Policy Page Launch (2026-04-28)
- Scope:
  - published an indexable Privacy Policy page for Aushen Stone.
  - replaced the Footer request-only privacy placeholder with a real site route.
- Behavior landed:
  - new public route: `/privacy-policy/`
  - page follows the existing legal document pattern with a visual hero, policy summary, sticky index, anchor navigation, and semantic nested lists.
  - content is structured around APP Privacy Policy requirements: collection, holding, use, disclosure, cookies and analytics, overseas disclosure, security, access/correction, complaints, contact, and updates.
  - Footer now links `Privacy Policy` to the published route.
  - sitemap now includes `/privacy-policy/` with the same legal-page priority as `/terms-condition/`.
- Files updated:
  - `src/data/legal/privacy.ts`
  - `src/app/privacy-policy/page.tsx`
  - `src/app/privacy-policy/PrivacyPolicyPageClient.tsx`
  - `src/app/components/Footer.tsx`
  - `src/app/sitemap.ts`
  - `docs/ARCHITECTURE.md`
  - `docs/NEXT_STEPS.md`
  - `docs/WORKLOG.md`
- Validation:
  - `npm run lint`: pass (`0 errors, 23 warnings`, existing `no-img-element` backlog)
  - `npx tsc --noEmit`: pass
  - `git diff --check`: pass
  - `npm run build`: pass; static generation now reports `158` pages and includes `/privacy-policy`.
  - local dev check: `GET /privacy-policy/` returns `200`; `/sitemap.xml` includes `/privacy-policy/`.

### Buffalo and Hotham Application Correction (2026-04-28)
- Scope:
  - corrected Buffalo and Hotham from `Crazy Paver` to `Cladding / Wall Cladding`.
- Behavior landed:
  - moved the `150-600x30-40mm` size entries for `buffalo` and `hotham` from the CSV `Crazy Paver` column to the `Cladding / Wall Cladding` column.
  - regenerated product data so both products now expose `categorySlug: cladding` and `subtypeSlug: wall-cladding`.
- Files updated:
  - outer CSV source: `../docs/aushen_product_library.csv`
  - `src/data/products.generated.ts`
  - `docs/WORKLOG.md`

### Travertine Catalog Cleanup (2026-04-27)
- Scope:
  - removed the discontinued `Classic Light Travertine(Artmar)` product.
  - removed the incorrect first image from `Classic Travertine (SAI)`.
  - cleaned public display names for travertine products that carried supplier suffixes.
- Behavior landed:
  - `classic-light-travertine-artmar` is no longer present in generated product data.
  - the outer CSV no longer contains the `Classic Light Travertine(Artmar)` block.
  - photo audit docs no longer track `classic-light-travertine-artmar` as a missing-product-image item.
  - `SAI/Classic Travertine_Honed and filled.jpg` was removed from the Classic Travertine photo audit mapping.
  - published Classic Travertine image assets now contain four gallery images, with the previous second image promoted to the cover slot.
  - public display names now remove supplier suffixes while preserving continuity slugs:
    - `beige-travertine-sai` -> `Beige Travertine`
    - `classic-travertine-sai` -> `Classic Travertine`
    - `premium-classic-travertine-artma` -> `Premium Classic Travertine`
    - `silver-travertine-artma` -> `Silver Travertine`
- Files updated:
  - outer CSV source: `../docs/aushen_product_library.csv`
  - `docs/photo_audit_2026-02-17/mapped_images.csv`
  - `docs/photo_audit_2026-02-17/missing_products.csv`
  - `docs/photo_audit_2026-02-17/photo_audit_all_in_one.csv`
  - `docs/photo_audit_2026-02-17/summary_after_publish.txt`
  - `public/product-photos/classic-travertine-sai-*.webp`
  - `src/data/product_display_names.ts`
  - `src/data/product_overrides.ts`
  - `src/data/product_images.generated.ts`
  - `src/data/products.generated.ts`
  - `docs/ARCHITECTURE.md`
  - `docs/README_AGENT.md`
  - `docs/WORKLOG.md`
- Notes:
  - source image folder `AUSHEN Product Photos/` is not present in this workspace, so the Classic Travertine webp outputs were adjusted from the existing published assets to mirror the updated audit mapping.
- Validation:
  - `npm run build:product-data`: pass (`72 products`, `10 materials`)
  - `npm run lint`: pass (`0 errors, 23 warnings`, existing `no-img-element` backlog)
  - `npx tsc --noEmit`: pass
  - `git diff --check`: pass
  - `npm run build`: pass; static generation now reports `157` pages.
  - exported `/products/classic-light-travertine-artmar/` is absent.
  - exported travertine detail pages for the affected supplier-suffix SKUs render without `(SAI)` / `(Artma)` in public title content.

### Product Browse State UX (2026-04-27)
- Scope:
  - improved the product browse -> detail -> browse loop so customers can return to the exact filtered product context.
  - preserved existing product slugs and old inbound `category` filter links.
- Behavior landed:
  - `/products` now reads and writes shareable filter params: `q`, `material`, `application`, and `tone`.
  - old `/products?category=...` links remain compatible as inbound filters, but new interactions emit normalized params.
  - product-card clicks store a short-lived return context with the filtered list URL, source product slug, scroll position, and timestamp.
  - product detail pages now show a direct back affordance:
    - `Back to filtered products` when a valid return context exists.
    - `Back to products` for direct visits.
  - returning to the product list restores the saved filtered URL and scrolls the original product card into view when available.
  - detail selectors now persist in the URL with `application`, `finish`, and `size` params and normalize invalid combinations to available product options.
  - product detail enquiry/consultation CTAs hand the current product selection to `/contact?source=product-detail` as a prefilled message.
- Files updated:
  - `src/types/productNavigation.ts`
  - `src/app/products/ProductsPageClient.tsx`
  - `src/app/products/[slug]/ProductDetailClient.tsx`
  - `src/app/contact/ContactPageClient.tsx`
  - `docs/ARCHITECTURE.md`
  - `docs/README_AGENT.md`
  - `docs/NEXT_STEPS.md`
  - `docs/WORKLOG.md`
- Validation:
  - `npm run lint`: pass (`0 errors, 23 warnings`, existing `no-img-element` backlog)
  - `npx tsc --noEmit`: pass
  - `git diff --check`: pass
  - `npm run build`: pass; static output still includes `/products` and generated product detail routes.

### BlueOcean Display-Name Override (2026-04-27)
- Scope:
  - renamed the public-facing `blueocean` product to `BlueOcean Sawn` while preserving the existing `blueocean` route slug.
  - paired the honed product display name as `BlueOcean Honed` for consistency.
- Behavior landed:
  - `src/data/products.generated.ts` and the outer CSV remain structurally unchanged.
  - `ProductOverride.displayName` now carries display-only product naming.
  - product list cards, product detail metadata, product detail hero text, best-seller cards, image alt labels, and sample-cart line names use the display name helper.
  - stored sample-cart lines are normalized on hydration so existing `blueocean` cart entries pick up the new display name.
  - `/products/blueocean/` remains the continuity route; `/products/blueocean-honed/` remains the dedicated honed route.
  - remaining non-honed special finishes under `blueocean` were not reclassified in this task and remain tracked under `P2-DATA-BLUEOCEAN-001`.
- Files updated:
  - `src/types/product.ts`
  - `src/data/product_display_names.ts`
  - `src/data/product_overrides.ts`
  - `src/app/components/BestSellers.tsx`
  - `src/app/components/cart/SampleCartProvider.tsx`
  - `src/app/products/ProductsPageClient.tsx`
  - `src/app/products/[slug]/page.tsx`
  - `src/app/products/[slug]/ProductDetailClient.tsx`
  - `docs/ARCHITECTURE.md`
  - `docs/README_AGENT.md`
  - `docs/NEXT_STEPS.md`
  - `docs/WORKLOG.md`
- Validation:
  - `npm run build:product-data`: pass (`73 products`, `10 materials`; generated product/category files unchanged)
  - `npm run lint`: pass (`0 errors, 23 warnings`, existing `no-img-element` backlog)
  - `npx tsc --noEmit`: pass
  - `npm run build`: pass; static output keeps `/products/blueocean/` and `/products/blueocean-honed/`
  - exported product pages include `BlueOcean Sawn` and `BlueOcean Honed` metadata while generated product names remain unchanged.

### Homepage Accessories Gateway (2026-04-20)
- Scope:
  - added a light-touch homepage accessories section to introduce the new accessories architecture without turning the homepage into another product grid.
- Behavior landed:
  - new homepage section now sits between `Best sellers` and `Projects`.
  - section frames accessories as project-finishing systems rather than sample-order products.
  - visitors can jump directly into `Chemforce`, `HIDE`, and `FormBoss` from a short homepage gateway.
  - homepage CTAs remain enquiry- and discovery-led:
    - `/accessories/`
    - `/contact/`
- Files updated:
  - `src/app/components/AccessoriesGatewaySection.tsx`
  - `src/app/page.tsx`
  - `docs/WORKLOG.md`
- Notes:
  - this is a short discovery layer only; accessories still use their own dedicated routes and do not enter the sample-cart model.

### Accessories Public-Copy Cleanup (2026-04-20)
- Scope:
  - removed internal migration wording from the public accessories experience so the launched pages read like product pages instead of implementation notes.
- Behavior landed:
  - removed public `legacy` / `Phase 1` / migration framing from accessories index and brand pages.
  - removed family-level legacy chip blocks from the brand-page renderer.
  - replaced internal-facing range headings with customer-facing product and resources sections.
  - resource cards now use user-readable labels such as product details, guides, and range overviews.
  - kept internal continuity rules in docs while leaving public CTAs enquiry-driven and sample-cart-free.
- Files updated:
  - `src/app/accessories/AccessoriesIndexPageClient.tsx`
  - `src/app/accessories/AccessoryBrandPageRenderer.tsx`
  - `src/data/accessories.ts`
  - `src/types/accessory.ts`
  - `docs/ARCHITECTURE.md`
  - `docs/README_AGENT.md`
  - `docs/WORKLOG.md`
- Validation:
  - `npm run lint`: pass (`0 errors, 23 warnings`)
  - `npx tsc --noEmit`: pass (after build)
  - `npm run build`: pass
  - `npm run build:pages`: pass
- Notes:
  - accessories continuity coverage remains an internal requirement, but it is no longer surfaced as public UI language.

### Accessories Phase 1 Runtime Launch (2026-04-20)
- Scope:
  - implemented the first live accessories section inside `aushen-web`.
  - kept the stone CSV pipeline unchanged while introducing separate accessories data, routes, navigation, and sitemap coverage.
- Behavior landed:
  - new public routes:
    - `/accessories/`
    - `/accessories/chemforce/`
    - `/accessories/hide/`
    - `/accessories/formboss/`
  - new curated accessories data contract now lives in:
    - `src/types/accessory.ts`
    - `src/data/accessories.ts`
  - product navigation now exposes accessories directly:
    - desktop `Products` dropdown third column now points to accessories
    - mobile menu now includes an accessories section
    - footer `Explore` links now include `Accessories`
  - accessories pages use enquiry-driven CTAs and intentionally do not participate in the sample-cart flow
  - sitemap now includes accessories routes alongside stone products and blog posts
- Files updated:
  - `src/types/accessory.ts`
  - `src/data/accessories.ts`
  - `src/app/accessories/page.tsx`
  - `src/app/accessories/AccessoriesIndexPageClient.tsx`
  - `src/app/accessories/[slug]/page.tsx`
  - `src/app/accessories/AccessoryBrandPageRenderer.tsx`
  - `src/app/components/Navbar.tsx`
  - `src/app/components/Footer.tsx`
  - `src/app/sitemap.ts`
  - `docs/ARCHITECTURE.md`
  - `docs/README_AGENT.md`
  - `docs/WORKLOG.md`
- Validation:
  - `npx tsc --noEmit`: pass
  - `npm run lint`: pass (`0 errors, 23 warnings`, all current warnings are existing or expected `no-img-element` warnings)
  - `npm run build`: pass
  - `npm run build:pages`: pass
- Notes:
  - Phase 1 respects the user rule that the new site must not lose old Aushen-covered accessories content.
  - `Chemforce` is intentionally kept to the legacy stone-care set; `Mapei` remains deferred.
  - HIDE is treated as the formal brand name, not `Hide Skim Lid`.

### Accessories Architecture Documentation Pass (2026-04-20)
- Scope:
  - documented the inner-repo accessories architecture as a first-class site section distinct from CSV-generated stone products.
  - captured the Phase 1 accessories baseline and the deferred Mapei candidate in the docs layer only.
- Behavior landed:
  - accessories are now described as curated through dedicated inner-repo pages, navigation, and supporting content.
  - Phase 1 coverage is explicitly anchored to the legacy Aushen accessories set:
    - `Chemforce`
    - `HIDE`
    - `FormBoss`
  - `Mapei` remains a later candidate and is intentionally deferred.
- Files updated:
  - `docs/ARCHITECTURE.md`
  - `docs/README_AGENT.md`
  - `docs/NEXT_STEPS.md`
  - `docs/WORKLOG.md`
- Notes:
  - this pass is docs-only and does not change runtime catalog generation.
  - the old Aushen-covered accessories content is treated as the minimum coverage baseline for Phase 1.

### Porcelain Product Expansion (2026-04-20)
- Scope:
  - added 11 new Porcelain products from user-supplied product names and images.
  - reused the existing Porcelain template so the new range stays consistent with the current data model.
- Behavior landed:
  - added new products:
    - `Sandy Beige`
    - `Vintage Oyster`
    - `Tuscany White`
    - `Tuscany Classic`
    - `Sahara Beige`
    - `Monte Carlo`
    - `Grigio Storm`
    - `Grey Limestone`
    - `Dark Bluestone`
    - `Charcoal Quartz`
    - `Black Granite`
  - all 11 inherit the existing Porcelain baseline:
    - finish: `Textured`
    - slip rating: `P5`
    - application: `Paver`
    - size: `600x600x20mm`
  - promoted the supplied image files into explicit `manual_confirmed_by_user` product-photo mappings
- Files updated:
  - outer CSV source: `../docs/aushen_product_library.csv`
  - `docs/photo_audit_2026-02-17/mapped_images.csv`
  - `docs/photo_audit_2026-02-17/photo_audit_all_in_one.csv`
  - `docs/photo_audit_2026-02-17/unclear_or_extra_images.csv`
  - `docs/photo_audit_2026-02-17/summary_after_publish.txt`
  - `src/data/products.generated.ts`
  - `src/data/product_images.generated.ts`
  - `public/product-photos/*.webp` for the new Porcelain slugs
- Validation:
  - `npm run build:product-data`: pass (`Generated 73 products, 10 materials.`)
  - Porcelain data check: pass (`15` porcelain products total; all `11` new slugs inherit `Textured / P5 / Paver / 600x600x20mm`)
  - new product image assets: pass (`11` new cover files generated and mapped)
  - `npx tsc --noEmit`: pass
  - `npm run build`: pass

### Philadelphia Silver Travertine Image Mapping Correction (2026-04-20)
- Scope:
  - corrected the product image assignment for two Philadelphia Silver Travertine SKUs using user-supplied source images.
- Behavior landed:
  - `philadelphia-silver-travertine-vien-cut` now uses the provided `Philadelphia Silver Travertine Vien Cut.jpg`
  - `philadelphia-silver-travertine-cross-cut-tumbled` now has a dedicated mapped image from `Philadelphia Silver Travertine.jpg`
  - cross-cut tumbled is no longer tracked as a missing-product-image gap in photo audit docs
- Files updated:
  - `docs/photo_audit_2026-02-17/photo_audit_all_in_one.csv`
  - `docs/photo_audit_2026-02-17/mapped_images.csv`
  - `docs/photo_audit_2026-02-17/missing_products.csv`
  - `docs/photo_audit_2026-02-17/summary_after_publish.txt`
  - `src/data/product_images.generated.ts`
  - `public/product-photos/philadelphia-silver-travertine-*.webp`

### Turkish Carrara(Aqua Blue) Product Removal (2026-04-20)
- Scope:
  - removed the discontinued Marble product `Turkish Carrara(Aqua Blue)` from the catalog source and downstream generated outputs.
  - cleaned photo-audit records that only existed because the removed product had no mapped image.
- Behavior landed:
  - public product route `/products/turkish-carrara-aqua-blue/` is no longer generated
  - product list/detail data no longer include `turkish-carrara-aqua-blue`
  - photo audit missing-product records no longer track the removed product
- Files updated:
  - outer CSV source: `../docs/aushen_product_library.csv`
  - `docs/photo_audit_2026-02-17/photo_audit_all_in_one.csv`
  - `docs/photo_audit_2026-02-17/missing_products.csv`
  - `src/data/products.generated.ts`
  - `docs/WORKLOG.md`
- Validation:
  - `npm run build:product-data`: pass
  - `npm run lint`: pass (`0 errors, 20 warnings`)
  - `npm run build`: pass
  - `npx tsc --noEmit`: pass
  - `npm run build:pages`: pass
  - `dist/products/turkish-carrara-aqua-blue/index.html`: absent
  - `dist/sitemap.xml`: does not include `/products/turkish-carrara-aqua-blue/`

### Blueocean Honed Product Split (2026-04-20)
- Scope:
  - split Blueocean Honed into a dedicated generated product without breaking the existing `blueocean` route.
  - kept phase-1 scope intentionally narrow: no generator rule changes and no automatic regrouping of remaining Blueocean special finishes.
- Behavior landed:
  - new public product route: `/products/blueocean-honed/`
  - existing public route `/products/blueocean/` remains the continuity slug
  - `blueocean` no longer carries the `Honed / P3` finish family
  - `blueocean-honed` now carries the former Blueocean honed applications/sizes as its own product identity
  - product photo mapping now has distinct keys/covers for:
    - `blueocean`
    - `blueocean-honed`
  - `npm run build:product-data` is now the canonical command for regenerating catalog data from the outer CSV
- Implementation notes:
  - outer CSV rows for Blueocean honed entries now use product name `Blueocean Honed`
  - photo audit mapping now routes `SAI/Blueocean Honed.jpg` to `blueocean-honed`
  - `src/data/product_overrides.ts` now contains a dedicated manual override for `blueocean-honed`
  - in this workspace the raw `AUSHEN Product Photos/` source tree was unavailable, so the photo mapping refresh was rebuilt from the published `public/product-photos/` set to keep split outputs aligned with the updated audit rows
- Files updated:
  - outer CSV source: `../docs/aushen_product_library.csv`
  - photo audit mapping docs under `docs/photo_audit_2026-02-17/`
  - `package.json`
  - `package-lock.json`
  - `src/data/product_overrides.ts`
  - generated catalog/photo outputs
  - `README.md`
  - `docs/README_AGENT.md`
  - `docs/ARCHITECTURE.md`
  - `docs/NEXT_STEPS.md`
  - `docs/WORKLOG.md`
- Validation:
  - `npm run build:product-data`: pass (`Generated 63 products, 10 materials.`)
  - photo mapping refresh: pass (`mapped_rows=63`, `missing_source_count=0`, `covered_products_count=55`)
  - `npm run lint`: pass (`0 errors, 20 warnings`)
  - `npm run build`: pass
  - `npx tsc --noEmit`: pass
  - `npm run build:pages`: pass
  - static product build now includes both:
    - `/products/blueocean/`
    - `/products/blueocean-honed/`
- Deferred follow-up:
  - remaining Blueocean special finishes still live under `blueocean` by design in phase 1
  - future regrouping is tracked as `P2-DATA-BLUEOCEAN-001`

### Terms & Conditions Page Launch (2026-03-12)
- Scope:
  - published an indexable static legal page for AUSHEN terms and conditions.
  - replaced Footer terms placeholder copy with a real site route.
- Behavior landed:
  - new public route: `/terms-condition/`
  - page uses a static long-form legal layout with clause index, anchor navigation, and semantic nested lists.
  - Footer now links `Terms & Conditions` to the published route.
  - sitemap now includes `/terms-condition/`
- Files updated:
  - `src/data/legal/terms.ts`
  - `src/app/terms-condition/page.tsx`
  - `src/app/components/Footer.tsx`
  - `src/app/sitemap.ts`
  - `docs/ARCHITECTURE.md`
  - `docs/NEXT_STEPS.md`
  - `docs/WORKLOG.md`
- Validation:
  - `npm run lint`: pass (`0 errors, 20 warnings`)
  - `npm run build`: pass
  - `npx tsc --noEmit`: pass
  - `npm run build:pages`: pass
  - `out/terms-condition/index.html`: present
  - `out/sitemap.xml`: includes `/terms-condition/`

### Contact Landline Addition (2026-03-06)
- Scope:
  - added Aushen landline number to shared contact constants and contact-critical UI surfaces.
- Behavior landed:
  - contact surfaces now show both:
    - mobile: `0430 799 906` (`tel:+61430799906`)
    - landline: `03-9585 7005` (`tel:+61395857005`)
- Files updated:
  - `src/data/contact.ts`
  - `src/app/components/Footer.tsx`
  - `src/app/contact/ContactPageClient.tsx`
  - `docs/WORKLOG.md`

### Documentation Stabilization Pass (2026-03-04)
- Scope:
  - docs-only governance pass; no runtime code changes.
  - converted active documentation to execution-first contracts and removed stale path/line tracking from active board.
- Decision baseline enforced:
  - canonical production domain is `https://aushenstone.com.au/`.
  - GitHub Pages is publish channel only (`dist` -> `gh-pages`).
  - `/projects/[id]` product-link mismatch elevated as active `P1` risk (`P1-DATA-LINK-001`).
- Files updated:
  - `docs/README_AGENT.md`
  - `docs/NEXT_STEPS.md`
  - `docs/ARCHITECTURE.md`
  - `README.md`
  - `docs/WORKLOG.md`
- Key outcomes:
  - `README_AGENT` reduced to single-entry startup guide + consistency rules.
  - `NEXT_STEPS` now tracks active execution items only (`Owner/Evidence/Exit Criteria` required).
  - domain narrative is consistent across active docs and aligned with `src/lib/seo.ts`.
  - active tracking references use stable anchors (file + semantic marker), not line numbers.
- Validation commands run:
  - `npm run lint` -> pass (`0 errors, 20 warnings`)
  - `npm run build` -> pass
  - `npx tsc --noEmit` -> pass
  - `npm run build:pages` -> pass
- Residual blockers carried forward:
  - social profile destination URLs (Owner: TBD)
  - legal policy destination URLs (Owner: TBD)
  - legacy redirect execution owner/runbook (`LAUNCH-P0-002`, `LAUNCH-P0-005`)
  - telemetry owner/access for GA4 + Search Console (`LAUNCH-P0-004`)

### Smooth Scroll Dependency Removal + Install Baseline Cleanup (2026-03-04)
- Scope implemented:
  - removed smooth-scroll runtime dependency `@studio-freight/react-lenis`.
  - removed smooth-scroll wrapper usage from root layout.
  - removed residual Lenis-only attribute in contact textarea.
  - removed legacy peer-deps fallback from local and CI install paths.
- Files updated:
  - `package.json`
  - `package-lock.json`
  - `src/app/layout.tsx`
  - `src/app/components/SmoothScroll.tsx` (deleted)
  - `src/app/contact/ContactPageClient.tsx`
  - `.npmrc` (deleted)
  - `.github/workflows/deploy.yml`
  - `README.md`
  - `docs/README_AGENT.md`
  - `docs/ARCHITECTURE.md`
  - `docs/NEXT_STEPS.md`
  - `docs/WORKLOG.md`
- Validation:
  - `npm ci`: pass
  - `npm run build`: pass

### Primary CTA Contact Routing Sweep (首尾, 2026-02-26)
- 首:
  - multiple primary CTA buttons were still visual-only and had no action binding.
  - this included high-visibility homepage/services/product-detail/footer intent buttons.
- 尾:
  - all tracked unbound primary CTA buttons are now routed to `/contact`.
  - scope completed in this pass:
    - `Make Appointments` (`Hero`)
    - `Book A Consultation`, `Book The Space` (`CreativeHubSection`)
    - `Book a Consultation`, `Contact Us`, `Visit Showroom` (`ServicesPageClient`)
    - `Book Consultation`, `Enquire` (+ override label variants like `Call Us`) (`ProductDetailClient`)
    - newsletter arrow submit intent routes to `/contact` (`Footer`)
  - sample-cart CTA flow remains unchanged:
    - `Order Free Sample` still adds to cart
    - cart `Ask for sample` still hands off to `/contact?source=sample-cart`
- Files updated:
  - `src/app/components/Hero.tsx`
  - `src/app/components/CreativeHubSection.tsx`
  - `src/app/services/ServicesPageClient.tsx`
  - `src/app/products/[slug]/ProductDetailClient.tsx`
  - `src/app/components/Footer.tsx`
  - `docs/NEXT_STEPS.md`
  - `docs/README_AGENT.md`
  - `docs/WORKLOG.md`
- Validation:
  - `npx eslint src/app/components/Hero.tsx src/app/components/CreativeHubSection.tsx src/app/services/ServicesPageClient.tsx src/app/products/[slug]/ProductDetailClient.tsx src/app/components/Footer.tsx`: pass (`0 errors, 6 warnings`)

### Sample Cart Ask-for-Sample Autofill Completion (首尾, 2026-02-26)
- 首:
  - cart-to-contact handoff prefill was partial: content existed, but lifecycle was fragile.
  - prefill message was generic and first-read consumed session value immediately, creating refresh/re-entry inconsistency.
- 尾:
  - `Ask for sample` prefill now uses a fixed polite template:
    - `Can I please get ...`
    - numbered sample list
    - project suburb/timing/contact-time placeholders
  - prefill lifecycle is now explicit:
    - no remove on first read
    - refresh-safe before submit
    - clear only after successful submit for `source=sample-cart`
  - fallback autofill now uses current sample-cart lines when needed, and avoids overriding user-edited message content.
  - prefill-cleared marker key is introduced to prevent stale prefill resurfacing after successful submit.
- Files updated:
  - `src/app/components/cart/SampleCartProvider.tsx`
  - `src/app/contact/ContactPageClient.tsx`
  - `src/app/cart/CartPageClient.tsx`
  - `src/types/cart.ts`
  - `docs/NEXT_STEPS.md`
  - `docs/README_AGENT.md`
  - `docs/WORKLOG.md`
- Validation:
  - `npx eslint src/app/components/cart/SampleCartProvider.tsx src/app/cart/CartPageClient.tsx src/app/contact/ContactPageClient.tsx src/types/cart.ts`: pass (`0 errors, 1 warning`)

### Homepage Best Sellers Real Product Wiring (首尾, 2026-02-26)
- 首:
  - homepage `Best sellers` section was still using three fake cards (Unsplash images + non-catalog names/prices).
  - this kept Task A placeholder debt open for `src/app/components/BestSellers.tsx`.
- 尾:
  - `Best sellers` now pulls real product cards from generated catalog data and product image overrides.
  - cards are now clickable and route to `/products/{slug}` detail pages.
  - pinned homepage selection in this pass:
    - `blueocean` (Blue Ocean)
    - `grey-apricot` (Grey Apricot)
    - `silver-ash` (Silver Ash)
  - fallback behavior remains safe: mapped image -> default product placeholder image.
- Files updated:
  - `src/app/components/BestSellers.tsx`
  - `docs/NEXT_STEPS.md`
  - `docs/README_AGENT.md`
  - `docs/WORKLOG.md`
- Validation:
  - `npx eslint src/app/components/BestSellers.tsx`: pass (`0 errors, 1 warning`)

### SEO Baseline Wiring for Launch Cutover (2026-02-26)
- Scope:
  - implemented code-side SEO baseline for static-export launch readiness.
  - kept scope limited to metadata/canonical/robots/sitemap/indexing policy (no structured-data expansion in this pass).
- Behavior landed:
  - route-level metadata now exists for key index routes:
    - `/`
    - `/products`
    - `/services`
    - `/about`
    - `/contact`
    - `/projects`
  - dynamic route metadata now exists for:
    - `/products/[slug]` (indexable; title/description/canonical generated from product data)
    - `/projects/[id]` (`noindex,follow`; canonical retained)
  - indexing policy baseline is now explicit:
    - `/cart`: `noindex,follow`
    - `/projects/[id]`: `noindex,follow`
    - `/products/[slug]`: indexable and included in sitemap
  - static metadata routes now generated in export output:
    - `GET /robots.txt` (`Allow: /`, `Disallow: /cart`)
    - `GET /sitemap.xml` (core index routes + all generated product detail routes)
  - client-route split landed for metadata compatibility under App Router:
    - `page.tsx` server wrappers now own route metadata
    - interactive route implementations moved to `*PageClient.tsx`
- Files updated:
  - `src/lib/seo.ts`
  - `src/app/layout.tsx`
  - `src/app/page.tsx`
  - `src/app/robots.ts`
  - `src/app/sitemap.ts`
  - `src/app/about/page.tsx`
  - `src/app/about/AboutPageClient.tsx`
  - `src/app/cart/page.tsx`
  - `src/app/cart/CartPageClient.tsx`
  - `src/app/contact/page.tsx`
  - `src/app/contact/ContactPageClient.tsx`
  - `src/app/products/page.tsx`
  - `src/app/products/ProductsPageClient.tsx`
  - `src/app/projects/page.tsx`
  - `src/app/projects/ProjectsPageClient.tsx`
  - `src/app/services/page.tsx`
  - `src/app/services/ServicesPageClient.tsx`
  - `src/app/products/[slug]/page.tsx`
  - `src/app/projects/[id]/page.tsx`
  - `docs/NEXT_STEPS.md`
  - `docs/README_AGENT.md`
  - `docs/WORKLOG.md`
- Validation:
  - `npm run lint`: pass (`0 errors, 20 warnings`)
  - `npm run build`: pass
  - `npx tsc --noEmit`: pass (after build)
  - `npm run build:pages`: pass
  - output checks:
    - `dist/robots.txt` exists and matches launch policy
    - `dist/sitemap.xml` exists and includes `/products/{slug}/`
    - `dist/sitemap.xml` excludes `/cart` and `/projects/{id}`
    - `dist/cart/index.html` contains `noindex, follow`
    - `dist/projects/brighton-residence/index.html` contains `noindex, follow`

### Contact Form API Wiring (2026-02-26)
- Scope:
  - turned `/contact` from visual-only CTA into a real API submit flow.
  - added deployment-facing configuration path for static export builds.
- Behavior landed:
  - `/contact` form now posts to `NEXT_PUBLIC_CONTACT_API_URL`.
  - payload includes `firstName`, `lastName`, `email`, `phone`, `message`, `userType`, `source`, and honeypot field `website`.
  - submit lifecycle is visible to user (`Sending...`, success, error fallback message).
  - when API URL is missing, page shows explicit misconfiguration feedback.
- Deployment/config support landed:
  - added `.env.example` with `NEXT_PUBLIC_CONTACT_API_URL` placeholder.
  - GitHub Pages workflow now injects `NEXT_PUBLIC_CONTACT_API_URL` from repository Actions variable.
  - README now documents local + CI setup for contact API endpoint.
- Files updated:
  - `src/app/contact/page.tsx`
  - `.github/workflows/deploy.yml`
  - `.env.example`
  - `README.md`
  - `docs/NEXT_STEPS.md`
  - `docs/README_AGENT.md`
  - `docs/WORKLOG.md`
- Validation:
  - `npm run lint`: pass (`0 errors, 20 warnings`)
  - `npm run build:pages`: pass
- Remaining launch dependency:
  - `LAUNCH-P0-001` remains open until production Worker/Resend endpoint is verified on live domain.

### Launch Cutover Docs Realignment (2026-02-25)
- Scope:
  - documentation alignment only for immediate go-live requirements.
  - no runtime/frontend/backend implementation changes in this pass.
- Why this update:
  - previous docs treated `P0` as fully closed, which conflicts with the new objective (rapid primary-domain cutover from WordPress to current static site).
  - launch-critical tasks (lead capture, redirect migration, SEO baseline, telemetry, rollback) were either missing or mixed into non-blocking quality debt.
- Changes applied:
  - `NEXT_STEPS`:
    - replaced `P0 closed` state with explicit launch blockers (`LAUNCH-P0-001`..`LAUNCH-P0-005`).
    - added overlap dedup rules between launch P0 and existing P1 items.
    - added launch-specific test cases and updated exit criteria.
  - `README_AGENT`:
    - updated objective and blocking-gap snapshot to match launch-cutover P0.
    - clarified that non-contact CTA completion remains P1 after cutover.
- Files updated:
  - `docs/NEXT_STEPS.md`
  - `docs/README_AGENT.md`
  - `docs/WORKLOG.md`
- Behavior/contract impact:
  - none (docs-only planning and prioritization realignment).

### Task B Round 2 - Actionable Contact Links (2026-02-25)
- Scope:
  - converted contact-critical text fields into actionable links on Contact + Footer.
  - introduced single-source contact constants to prevent value drift.
  - kept social homepage links and legal on-request placeholders unchanged.
- Behavior landed:
  - address links now open Google Maps directions target.
  - Contact map visual block is now clickable to the same directions target.
  - phone links now use `tel:+61430799906` while displaying `0430 799 906`.
  - email links now use `mailto:info@aushenstone.com.au`.
  - careers mailto now reuses the same source-of-truth value.
- Files updated:
  - `src/data/contact.ts`
  - `src/app/contact/page.tsx`
  - `src/app/components/Footer.tsx`
  - `docs/NEXT_STEPS.md`
  - `docs/README_AGENT.md`
  - `docs/WORKLOG.md`

### Task B Round 1 - Contact Field Unification (2026-02-25)
- Scope:
  - unified contact-critical values across Footer + Contact surfaces.
  - updated map destination and careers mailto target.
  - intentionally did not change social homepage links or legal on-request placeholders in this round.
- Final values landed:
  - address: `16a/347 Bay Rd, Cheltenham VIC 3192`
  - phone: `0430 799 906`
  - email: `info@aushenstone.com.au`
  - business hours: `Mon-Fri 8:30am-4:30pm`, `Sat 10:00am-3:00pm`, `Sun Closed`
- Files updated:
  - `src/app/contact/page.tsx`
  - `src/app/components/Footer.tsx`
  - `docs/NEXT_STEPS.md`
  - `docs/README_AGENT.md`
  - `docs/WORKLOG.md`
- Remaining owner-input blockers:
  - social profile destination URLs:
    - `src/app/components/Footer.tsx` (`130`, `131`, `132`, `133`)
  - legal policy published destinations:
    - `src/app/components/Footer.tsx` (`84`, `87`)

### Task A Round 1 - In-Scope Image Replacement (2026-02-25)
- Scope:
  - replaced placeholder visuals for in-scope Task A surfaces only:
    - `/services`, `/about`, `/contact`
  - intentionally not touched in this round:
    - `/projects`, `/projects/[id]`, `/products`, `/products/[slug]`
    - deferred shared placeholders in `Navbar`, `BestSellers`, `ServicesSection`
- Source and outputs:
  - source set provided by user:
    - `/Users/lee/Downloads/aushen-web-photo/{SVC-01..04,ABT-01..04,CNT-01}.png`
  - generated web assets:
    - `public/task-a-2026-02-24/svc-profiling.webp`
    - `public/task-a-2026-02-24/svc-curved.webp`
    - `public/task-a-2026-02-24/svc-bespoke.webp`
    - `public/task-a-2026-02-24/svc-consultation.webp`
    - `public/task-a-2026-02-24/about-hero-quarry.webp`
    - `public/task-a-2026-02-24/about-origin-sourcing.webp`
    - `public/task-a-2026-02-24/about-standard-qc.webp`
    - `public/task-a-2026-02-24/about-place-showroom.webp`
    - `public/task-a-2026-02-24/contact-map-aerial.webp`
  - crop ratios used:
    - services core: `3:2`
    - services consultation: `4:3`
    - about story images: `4:5`
    - contact map visual: `1:1`
- Files updated:
  - `src/app/services/page.tsx`
  - `src/app/about/page.tsx`
  - `src/app/contact/page.tsx`
  - `docs/NEXT_STEPS.md`
  - `docs/WORKLOG.md`
- Result snapshot:
  - replaced slots this round: `9`
  - remaining placeholder slots tracked for next pass: `5`
    - `src/app/components/Navbar.tsx` (`443`)
    - `src/app/components/BestSellers.tsx` (`15`, `21`, `27`)
    - `src/app/components/ServicesSection.tsx` (`13`)
- Policy note:
  - user-approved temporary policy was applied: source images were published without watermark cleanup in this round.

### Docs Convergence - Placeholder Visuals + Contact-Critical Information (2026-02-23)
- Scope:
  - documentation alignment only (`docs/NEXT_STEPS.md`, `docs/README_AGENT.md`, `docs/WORKLOG.md`).
  - no runtime/frontend/backend implementation changes in this pass.
- Why this convergence:
  - placeholder-asset cleanup tasks were previously mixed with wider release-critical scope.
  - contact-critical information cleanup (address/phone/email/hours/map/social) was not represented as a dedicated execution task.
- Changes applied:
  - `NEXT_STEPS` placeholder-related work is now consolidated into two explicit tasks while keeping other tasks unchanged:
    - Task A: non-Project/Product placeholder visual cleanup.
    - Task B: contact-critical information unification.
  - Task boundaries are now explicit:
    - include: `/`, `/services`, `/about`, `/contact` and shared components used by those routes.
    - exclude: `/projects`, `/projects/[id]`, `/products`, `/products/[slug]`.
  - `README_AGENT` objective/debt sections were updated to mirror these two tasks exactly.
- Files updated:
  - `docs/NEXT_STEPS.md`
  - `docs/README_AGENT.md`
  - `docs/WORKLOG.md`
- Behavior/contract impact:
  - none (docs-only restructuring).

### Product Photo Population Phase 1 (2026-02-20)
- Scope implemented:
  - delivered mapped-product image rollout from audit source:
    - input: `docs/photo_audit_2026-02-17/photo_audit_all_in_one.csv` (`status=mapped` rows only)
    - output web assets: `public/product-photos/*.webp`
    - output mapping data: `src/data/product_images.generated.ts`
    - output publish summary: `docs/photo_audit_2026-02-17/summary_after_publish.txt`
  - added deterministic image-prep pipeline:
    - new script `scripts/prepare-product-photos.py`
    - conversion target: `max-side=1600`, `quality=80` (WEBP)
    - naming: `/product-photos/{slug}-{index}.webp`
    - ordering rule for multi-image products:
      - `manual_confirmed_by_user` > `exact_name` > `name_alias` > `base_name_plus_variant` > `image_path` lexical
  - extended product override contract for gallery support:
    - `ProductOverride.imageUrls?: string[]` added
    - `src/data/product_overrides.ts` now merges:
      - generated image overrides (`imageUrl` + `imageUrls`)
      - manual override layer (tone/copy/cta and optional image overrides)
  - product UI behavior updates:
    - `/products` card image source now uses:
      - `override.imageUrls[0]` -> `override.imageUrl` -> placeholder
    - `/products/[slug]` now supports detail-image carousel:
      - arrows + dot navigation
      - no autoplay
      - placeholder fallback preserved
- Files updated:
  - `scripts/prepare-product-photos.py`
  - `src/data/product_images.generated.ts`
  - `src/data/product_overrides.ts`
  - `src/types/product.ts`
  - `src/app/products/page.tsx`
  - `src/app/products/[slug]/ProductDetailClient.tsx`
  - `public/product-photos/` (generated assets)
  - `docs/photo_audit_2026-02-17/summary_after_publish.txt`
  - `package.json`
- Data/result snapshot:
  - mapped rows processed: `63`
  - generated web images: `63`
  - covered product slugs: `54`
  - missing source files during publish prep: `0`
  - products without mapped image remain on placeholder (current known gap set from audit):
    - `angola-black`
    - `barwon`
    - `classic-light-travertine-artmar`
    - `jasper`
    - `kakadu`
    - `philadelphia-silver-travertine-cross-cut-tumbled`
    - `roman`
    - `turkish-carrara-aqua-blue`
- Validation:
  - `npm run lint`: pass (`0 errors, 20 warnings`)
  - `npm run build`: pass
  - `npm run build:pages`: pass

### Navbar Desktop Visibility Rebalance (2026-02-10)
- Scope implemented:
  - changed desktop navbar visibility from `min-[1600px]` to `lg` (`1024px`) so standard desktop widths keep full navigation.
  - replaced natural-wrap desktop nav behavior with deterministic split rows for mid desktop widths.
  - aligned display behavior into three tiers:
    - `<1024`: mobile drawer menu
    - `1024-1535`: desktop two-row nav (`2+2`)
    - `>=1536`: desktop single-row nav
  - moved `Get in Touch` out of desktop left nav while retaining `Contact` on desktop right and preserving `Get in Touch` in mobile drawer.
- Files updated:
  - `src/app/components/Navbar.tsx`
  - `docs/NEXT_STEPS.md`
  - `docs/README_AGENT.md`
  - `docs/WORKLOG.md`
- Behavior/contract changes:
  - desktop navigation now appears on common laptop/desktop widths without forcing hamburger fallback.
  - deterministic row split removes the previous `4+1` orphan item behavior near threshold widths.
  - mega menu and mobile-overlay visibility breakpoints are synchronized with `lg/2xl` desktop strategy.
- Validation:
  - `npm run lint`: pass (`0 errors, 20 warnings`)
  - `npm run build`: pass

### Product UX Density + Audience-Flow Consolidation (2026-02-10)
- Scope implemented:
  - reduced showroom-style visual weight and increased product discovery density.
  - reprioritized audience controls so top-of-page decisions focus on selection + CTA.
- Files updated:
  - `src/app/products/page.tsx`
  - `src/app/products/[slug]/ProductDetailClient.tsx`
  - `docs/ARCHITECTURE.md`
  - `docs/README_AGENT.md`
  - `docs/WORKLOG.md`
  - `docs/NEXT_STEPS.md`
- Behavior/contract changes:
  - `/products`:
    - replaced artistic hero + masonry with compact finder layout.
    - added compact header + live result count.
    - added top toolbar filters: keyword search (product/material/application text match), material dropdown, application dropdown.
    - tone filter remains data-driven and auto-hides when no tone options exist.
    - switched to fixed-density responsive card grid (`1/2/3/4` columns) with product name/material/application chips.
  - `/products/[slug]`:
    - compressed top hero and retained `left 5 / right 7` content ratio.
    - uses native dropdown selectors for `Application`, `Surface Finish`, and `Size`.
    - selector chaining reset remains (`application -> finish -> size`).
    - moved `View Mode` to a low-priority footer-adjacent section.
    - audience switch now affects audience notes copy only.
    - CTA stack is fixed homeowner-priority for stable sample-cart flow.
    - `Technical Specifications` remains in the secondary technical card (`defaultOpen` unchanged).
    - sample-cart behavior remains unchanged (`product + finish` key).
- Validation:
  - `npm run lint`: pass (`0 errors, 20 warnings`)
  - `npm run build`: pass

### GitHub Pages Deployment Integration + CI Compatibility Hotfix (2026-02-10)
- Scope implemented:
  - static export deployment baseline for GitHub Pages root-path hosting.
  - dynamic route wrappers for export-safe param generation.
  - CI install compatibility mitigation for peer dependency conflict.
- Files updated:
  - `.github/workflows/deploy.yml`
  - `next.config.ts`
  - `package.json`
  - `.gitignore`
  - `.npmrc`
  - `eslint.config.mjs`
  - `README.md`
  - `src/app/products/[slug]/page.tsx`
  - `src/app/products/[slug]/ProductDetailClient.tsx`
  - `src/app/projects/[id]/page.tsx`
  - `src/app/projects/[id]/ProjectDetailClient.tsx`
- Behavior/contract changes:
  - `build:pages` now outputs `dist` (`out` copied to `dist`) for publish.
  - `/products/[slug]` and `/projects/[id]` are now statically generated via `generateStaticParams`.
  - unknown dynamic params are no longer runtime-resolved (`dynamicParams = false`).
  - deploy publishes `dist` to `gh-pages` on `main` push and manual dispatch.
- Validation:
  - `npm run build`: pass
  - `npm run lint`: pass with existing warnings (`0 errors, 20 warnings`)
  - `npm run build:pages`: pass
  - `npm ci`: local environment may timeout; CI uses `--legacy-peer-deps` workaround.

### Docs Correction + Lightweight Admin Roadmap (2026-02-06)
- Scope:
  - documentation alignment only (`docs/NEXT_STEPS.md`, `docs/README_AGENT.md`, `docs/WORKLOG.md`, `docs/ARCHITECTURE.md`).
  - no runtime/frontend/backend feature implementation in this pass.
- Corrections applied:
  - `NEXT_STEPS` CTA inventory corrected to match current code reality:
    - removed `Order Free Sample` from open CTA gaps (`src/app/products/[slug]/page.tsx` already operational).
    - removed navbar trolley/cart interaction from open CTA gaps (`src/app/components/Navbar.tsx` + sample-cart drawer already operational).
- Roadmap additions (improvement, not bug):
  - added `ADM-LITE-001` in `NEXT_STEPS` (`P2 / Backlog`):
    - lightweight admin concept (`/admin`, single-account login).
    - editable scope limited to display-layer overrides (no CSV structural editing in v1).
    - GitHub PR-based save/publish flow (no direct `main` writes).
  - added planned contract blocks in `NEXT_STEPS`:
    - route/service/type contracts
    - security baseline
    - data flow and failure handling
    - admin-specific acceptance scenarios
- Constraint confirmation:
  - this update is docs-only by decision.
  - implementation phases remain sequenced in backlog and are not started.

### Responsive Squeeze Mitigation Extension (2026-02-06)
- Scope implemented:
  - expanded route coverage:
    - `src/app/about/page.tsx`
    - `src/app/projects/page.tsx`
    - `src/app/projects/[id]/page.tsx`
    - `src/app/cart/page.tsx`
  - expanded shared component coverage:
    - `src/app/components/PageOffset.tsx`
    - `src/app/components/BrandBanner.tsx`
    - `src/app/components/BestSellers.tsx`
    - `src/app/components/ServicesSection.tsx`
    - `src/app/components/CreativeHubSection.tsx`
    - `src/app/components/Footer.tsx`
    - `src/app/components/cart/SampleCartDrawer.tsx`
- Responsive behavior alignment:
  - sticky offsets standardized to CSS variable (`--content-sticky-top`) across newly updated routes/components.
  - title/button spacing and tracking tightened on narrow and low-height viewports.
  - mobile-first stacking applied where two-column button/info layouts caused squeeze.
- Validation:
  - `npm run build`: pass
  - `npx tsc --noEmit`: pass (run after build)
  - `npm run lint`: `0 errors, 20 warnings`

### Session Wrap-Up (首尾总结, 2026-02-06)
- 起点（首）:
  - issue focus was responsive squeeze under small width/height, with core five routes prioritized first.
  - target matrix was locked to `320/360/390/768/1024` plus low-height landscape (`height <= 430px`).
- 终点（尾）:
  - responsive hardening now covers release routes and shared high-impact sections/components.
  - engineering gates are green (`build`, `tsc`, `lint` with existing warnings only).
  - Playwright responsive smoke suite is explicitly deferred into `docs/NEXT_STEPS.md` for next cycle implementation.

### Responsive Squeeze Mitigation Session (2026-02-06)
- Scope implemented:
  - core five route responsive hardening:
    - `/` (hero + project showcase)
    - `/products` (sidebar breakpoint and masonry density)
    - `/products/[slug]` (CTA/spec grids and sticky offset behavior)
    - `/services` (hero density and CTA stacking)
    - `/contact` (hero/form spacing and submit button behavior)
  - global navbar anti-squeeze updates for small width + low height.
  - responsive baseline variables were introduced in `src/app/globals.css`, including low-height tuning for `max-height: 430px`.
- Updated files:
  - `src/app/globals.css`
  - `src/app/components/Navbar.tsx`
  - `src/app/components/Hero.tsx`
  - `src/app/components/ProjectShowcase.tsx`
  - `src/app/components/ProductSidebar.tsx`
  - `src/app/products/page.tsx`
  - `src/app/products/[slug]/page.tsx`
  - `src/app/services/page.tsx`
  - `src/app/contact/page.tsx`
- Validation:
  - `npm run build`: pass
  - `npx tsc --noEmit`: pass (run after build)
  - `npm run lint`: `0 errors, 20 warnings`

### Session Summary (from retired handover)
- Mobile navigation drawer in `Navbar` is now fully functional (open/close/ESC/focus trap/scroll lock/ARIA).
- Services interaction is now touch-safe (click/focus-driven, no longer hover-only dependent).
- `/projects/[id]` now reads dynamic params and resolves content by slug with fallback.
- Engineering blockers were removed:
  - lint errors cleared
  - typecheck errors cleared
  - build stabilized in this environment

### Product Data and Product UX Foundation
- CSV-driven product pipeline is in place:
  - `scripts/build-product-data.ts`
  - `src/data/products.generated.ts`
  - `src/data/categories.generated.ts`
- Product list/detail are data-driven with override support:
  - `src/app/products/page.tsx`
  - `src/app/products/[slug]/page.tsx`
  - `src/data/product_overrides.ts`
  - `src/types/product.ts`

### UI/UX Hardening and Stability Work
- Implemented mobile drawer navigation in:
  - `src/app/components/Navbar.tsx`
- Updated Services interaction model in:
  - `src/app/services/page.tsx`
- Refactored dynamic project detail handling in:
  - `src/app/projects/[id]/page.tsx`
- Removed dead navigation patterns (`/login`, `href="#"`) in:
  - `src/app/components/Navbar.tsx`
  - `src/app/components/Footer.tsx`
  - `src/app/contact/page.tsx`
  - `src/app/projects/[id]/page.tsx`
- Added responsive utility/sticky guardrails in:
  - `src/app/globals.css`
  - `src/app/projects/page.tsx`
  - `src/app/components/ProductSidebar.tsx`
  - `src/app/products/[slug]/page.tsx`
  - `src/app/services/page.tsx`
- Cleared lint/type blockers in:
  - `src/app/components/BestSellers.tsx`
  - `src/app/components/ProjectShowcase.tsx`
  - `src/app/components/Preloader.tsx`
  - `src/app/components/CreativeHubSection.tsx`
  - `src/app/components/Footer.tsx`
  - `src/app/components/ServicesSection.tsx`
  - `src/app/components/SmoothScroll.tsx`
- Removed build-time Google font dependency and stabilized build command in:
  - `src/app/layout.tsx`
  - `src/app/globals.css`
  - `package.json`

## Docs-Only Release Gap Audit (2026-02-06)
- Scope: documentation alignment only (`docs/NEXT_STEPS.md`, `docs/WORKLOG.md`, `docs/README_AGENT.md`).
- Code changes: none in this audit pass.
- Outcome:
  - release blockers were reclassified and made explicit in `NEXT_STEPS`:
    - `UI-NAV-001` (navbar overlap at `md` widths)
    - `CART-SAMPLE-001` (trolley/sample-cart flow missing)
  - primary CTA gaps were expanded into a concrete route/component inventory.
  - placeholder asset debt was elevated to release-readiness tracking.
  - responsive QA tracking model was formalized as:
    - `Static Risk` (code-level risk)
    - `Confirmed Defect` (visual evidence attached)

### Sample Cart v1 Decisions Locked in Docs
- Trolley is now defined as the primary entry to a sample cart funnel, not a decorative icon.
- Scope decisions:
  - sample cart only (no checkout/payment/pricing/inventory)
  - add from product detail only
  - variant key: `product + finish`
  - sample size fixed at `200x100mm`
  - max 1 sample per finish, max 10 lines total
  - persistence via `localStorage`
  - UI: right drawer + dedicated `/cart` page
  - submit: cart-origin `Ask for sample` handoff to `/contact` with message-field prefill

## P0 Implementation Session (2026-02-06)
- Scope implemented:
  - `UI-NAV-001`: navbar overlap mitigation by moving desktop nav visibility to `min-[1600px]`, switching lower widths to mobile menu, and reserving logo center space in a 3-column grid layout.
  - `CART-SAMPLE-001`: sample-cart core flow with typed cart model, global provider, drawer, `/cart` page, detail-page sample add, and contact prefill handoff.
- New files:
  - `src/types/cart.ts`
  - `src/app/components/cart/SampleCartProvider.tsx`
  - `src/app/components/cart/SampleCartDrawer.tsx`
  - `src/app/cart/page.tsx`
- Updated files:
  - `src/app/layout.tsx`
  - `src/app/components/Navbar.tsx`
  - `src/app/products/[slug]/page.tsx`
  - `src/app/contact/page.tsx`
- Validation:
  - `npm run build`: pass
  - `npx tsc --noEmit`: pass
  - `npm run lint`: `0 errors, 20 warnings`

## P0 Closure Confirmation (2026-02-06)
- Manual QA feedback confirmed the previous overlap around ~1680px, then a second navbar iteration was landed.
- Final P0 sign-off:
  - `UI-NAV-001`: closed
  - `CART-SAMPLE-001`: closed
- Result: no open P0 blockers remain; execution focus moves to P1 quality backlog.

## Validation Snapshot
- `npm run build`: pass (`next build --webpack`)
- `npx tsc --noEmit`: pass **after** build; cold start may fail if `.next/types` has not been generated.
- `npm run lint`: `0 errors, 20 warnings`
- `npm run build:pages`: pass (`out` -> `dist`)

## Decisions Made
- Documentation model switched to stable canonical files:
  - `docs/README_AGENT.md`
  - `docs/ARCHITECTURE.md`
  - `docs/NEXT_STEPS.md`
  - `docs/WORKLOG.md`
- `HANDOVER_YYYY-MM-DD.md` is retired from active flow and moved to archive.
- Major-change gate policy is active:
  - update docs only when behavior, engineering gates, architecture/contracts, priorities, or risk posture materially change.
- Conflict precedence is standardized:
  - Execution precedence: `NEXT_STEPS.md` > `README_AGENT.md` > `WORKLOG.md` > `ARCHITECTURE.md`
  - Architecture facts: `ARCHITECTURE.md` is authoritative.
- Release-readiness criteria now explicitly include:
  - primary CTA actionability
  - trolley/sample-cart funnel completeness
  - responsive nav integrity at mobile/tablet widths
- Docs now define target interface contracts for Sample Cart v1:
  - route contract (`/cart`, cart-origin contact handoff)
  - client storage contract (`aushen_sample_cart_v1`)
  - interaction contract (navbar trolley count and cart-origin `Ask for sample`)

## Pruned/Closed Items
- Closed: mobile hamburger menu blocker.
- Closed: services hover-only interaction issue.
- Closed: project detail route not consuming params.
- Closed: blocking lint/type/build failures.
- Closed: dead `/login` link and `href="#"` placeholders in active navigation.
- Closed: date-suffixed `NEXT_STEPS` and `WORKLOG` as active documents.
- Closed: standalone `HANDOVER` as an active required document.
## Media bandwidth optimization (2026-07-29)

- Added responsive homepage WebP assets and mapped legacy CMS image paths to
  the optimized desktop/mobile files without changing page layout.
- Added separate product thumbnail and detail variants for the existing static
  catalogue; product list cards no longer request full-size product images.
- Fixed the missing local `noise.svg` asset.
- Updated CMS product/application uploads to generate content-hashed WebP
  thumbnail and detail variants, record media metadata, reuse duplicate content
  paths, enforce supported formats / 10 MB source limits, and use one-year
  caching.
- Added read-only media auditing plus backup-first migration and database
  restore tools. Legacy Storage objects are deliberately retained.
- Validation baseline: unit tests, TypeScript and ESLint pass (existing
  `<img>` advisory warnings remain); production export and browser QA are
  required before deployment.

## Homepage and Services consultant content (2026-09-01)

- Marked the pre-change production commit with the pushed rollback tag
  `rollback/pre-home-services-seo-2026-09-01`.
- Applied the approved Homepage and Services content from the consultant Word
  documents while retaining the existing page layout and interaction system.
- Set the Homepage subtitle to the approved copy: “Where natural stone meets
  architecture.”
- Added homepage range, reasons, FAQ, warranty/returns, and shipping/delivery
  content; added Services benefits, service table, related-service links, FAQ,
  and quote CTA content.
- Added FAQ structured data and page-specific metadata for both routes.
- Added CMS-safe optional hero SEO title/tagline fields; older CMS rows fall
  back to the approved copy and the Admin structured editor exposes the new
  fields on the next edit.
- Added unit coverage for approved headings, dedicated landing-page links,
  FAQ completeness, and Services content structure.
- Confirmed Supabase no longer contains a `cms_products` row with slug `test`,
  removed the stale generated product/override snapshot entries, and added a
  catalogue regression test so `/products/test/` cannot silently return.
- Corrected the Homepage document mapping so its two-paragraph introduction
  replaces the legacy dark Brand Banner copy instead of appearing in a separate
  duplicate introduction block; the approved reasons remain below it.

## Quote and click-to-call enquiry paths (2026-10-14)
- Client request: simplify product enquiries, add a mobile click-to-call on the
  business landline, and surface a call button plus quote form near the top of
  the stone fabrication page.
- Product detail: removed the "Check Availability" block (it only opened an
  enquiry form) and the "Enquiry" link to `/contact`; added a primary
  "Request a Quote" button that opens a modal quote form with the current
  selection attached. "Request Sample" stays as the secondary action.
- Extracted the shared `QuickEnquiryForm`; product and `/services` quote
  submits now route to `/thank-you/` like `/contact`.
- Mobile header: phone icon next to the sample cart dialling the landline
  `03-9585 7005`. The mobile number remains where it was already shown.
- `/services`: hero "Call 03-9585 7005" and "Request a Quote" buttons; quote
  form directly below the hero (`source: services-fabrication`).
- 2026-10-14 follow-up: the header landline call link now shows on every page
  (icon + number on desktop, icon on mobile); the `/services` hero Call button
  was removed in favour of it. The "Request a Quote" label is centred.
- 2026-10-14 follow-up: `/services` drops the hero "Request a Quote" button and
  the duplicate call link beside the form; heading is now "Tell Us What You
  Need Cut" and the shared quote submit label is title case, not all caps.
- 2026-10-14 follow-up: the fabrication quote form moved to its own page
  `/services/quote/` (indexable, in sitemap). `/services` restores the hero
  "Request a Quote" button linking there, plus a floating bottom-right
  "Request a Quote" button once the hero button scrolls away.
- 2026-10-14 follow-up: `/services/quote/` was replaced by the shared
  `QuoteDialog` modal (also used by product detail); the hero and the floating
  "Request a Quote" (now vertically centred on the right) open it. Quote submit
  labels are centred.
- 2026-10-14 follow-up: restored `/services/quote/` as a noindex redirect to
  `/services/?quote=1` (auto-opens the quote dialog) so old links and tabs cached
  from the standalone-page release no longer hit a 404.

## Application photo loss safeguards (2026-10-22)
- Investigation: deploy logs show two builds (2026-08-13, 2026-08-14) where
  Supabase REST egress was quota-restricted and `cms:sync` published the
  checked-in snapshot; that snapshot had application photos for only 3 products
  and lacked products created after it, so 57 products lost photos (and the five
  Baton products disappeared) until the next normal deploy. The pre-2026-10-13
  Baton loss in the CMS itself has no audit trail; admin saves replacing the
  whole row from a stale editor is a plausible cause.
- `cms:sync` now fails the build on quota restriction instead of publishing the
  stale snapshot.
- Admin saves refuse to overwrite rows changed after the editor was opened.
- Added the hourly read-only application photo monitor workflow with issue/email
  alerts (`scripts/monitor-application-photos.mjs`, unit-tested).

## Google Search Console verification tag (2026-12-14)

- Added `verification.google` to the root `metadata` in `src/app/layout.tsx`, so every exported page (including the home page) renders `<meta name="google-site-verification" content="LY9DmPxQsd5JfVrkSNhIxjrDs31X8dGfkpFSA3yJ0RM" />` in `<head>`.
- Requested by Traffic Radius (SEO agency) to verify their Search Console access. Keep the tag in place, or their verification lapses.
- The older file-based verification `public/googlece4432dbf177d5bb.html` is unrelated and stays.

## Footer opening hours (2026-12-18)

- Opening hours now live in `CONTACT_INFO.openingHours` (`src/data/contact.ts`) and are rendered both on the Contact page ("Open Hours") and in the site footer under the address/phone/email block.
- Change hours in that one place; also update the Google Business Profile, which Google Search uses for displayed hours.

## Christmas holiday hours notice (2026-12-18)

- `CONTACT_INFO.holidayHours` (`src/data/contact.ts`) holds a temporary notice (title, lines, `showUntil`). `HolidayHoursNotice` renders it above the regular hours on the Contact page and in the footer.
- The notice is client-rendered only (`useSyncExternalStore`, server snapshot `false`), so the static HTML never contains it, and it hides itself after `showUntil` in Melbourne time (`src/lib/holidayHours.ts`, covered by `tests/holidayHours.test.ts`). No redeploy is needed when it expires.
- 2026/27: 23 Dec 8:30am-11:00am; closed 24 Dec 2026 - 10 Jan 2027; normal hours from 11 Jan 2027 (`showUntil: "2027-01-10"`). For the next holiday, edit `HOLIDAY_HOURS`; set it to `null` to remove.
