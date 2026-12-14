# Subhalaxmi Pet — B2B website redesign concept

Premium B2B catalogue and wholesale enquiry concept for Subhalaxmi Pet,
Jagatpur, Cuttack, Odisha.

Website concept developed by Zify Globo Private Limited. Demo only — not
Subhalaxmi Pet’s officially commissioned or approved website. Intended demo
URL: https://subhalaxmi-pet.zpage.in/

21 HTML pages, clean URLs, static HTML/CSS/JS. Deploy the contents of this
`site/` folder to Vercel (`cleanUrls` is configured in `vercel.json`) or any
static host.

## How the source is organised

- The HTML files in this folder are **generated**. Do not hand-edit them.
  Edit `../build.py` for page templates/copy or `assets/products.js` for the
  structured catalogue, then regenerate:

  ```bash
  cd .. && python3 build.py
  ```

  `build.py` reads `CATEGORIES`/`PRODUCTS` from `assets/products.js` through
  Node, so Node must be available. It rewrites all 21 HTML files,
  `sitemap.xml`, `robots.txt` and `vercel.json`.

- `assets/products.js` — single source of truth for the 14 confirmed product
  records and four catalogue groups. The browser uses the same data for
  search/filtering and the enquiry basket.
- `assets/site.js` — mobile drawer, catalogue search/filter, localStorage
  enquiry basket, quantity editing and WhatsApp/email enquiry composition.
- `assets/style.css` — deep navy / white / fresh blue-teal design system.
- `assets/*.webp` — optimised real photographs from Subhalaxmi Pet’s current
  website. Product images are presented in consistent 1000×750 frames.

## Catalogue and fact rules (do not regress)

- Only the 14 product records in the current online catalogue are published:
  4 PET preform records, 1 PET bottle, 7 caps/closures and 2 household
  plastic items.
- The four catalogue groups organise those confirmed records by product type.
  They do not claim additional products.
- Broader items mentioned only in update posts (PET jars, HDPE bottles,
  buckets, containers, soda/sanitiser bottles and similar) are **not**
  catalogue pages until the company confirms they are current and supplies
  specifications/photographs.
- Unknown capacities, dimensions, weights, colours, pack sizes, MOQs and
  customisation options read “Available on request”. Never invent them.
- No certifications, production capacity, machinery, customer names,
  testimonials, prices, stock claims, food/pharma suitability or export
  claims are published because the current website does not verify them.
- Company facts used: operating since 2011 as stated by the company;
  proprietor Sanjay Kumar Biswal; Jagatpur, Cuttack address; published phone,
  WhatsApp and email; Sunday–Saturday 7:00 AM–9:00 PM; named Odisha supply
  locations.
- Footer carries the Zify Globo concept credit and demo disclaimer on every
  page.

See `../audit-14-dec-2026.md` and
`../verification-checklist-14-dec-2026.md`.

## Enquiry basket

- Visitors can add multiple products, set quantities on product pages, review,
  edit and remove items on `/enquiry`, and send one consolidated request.
- The basket persists in the visitor’s browser through `localStorage` under
  `subhalaxmi-pet-enquiry-basket-v1`.
- Product “Request quotation” links use `/enquiry?product=<slug>` and add that
  product to the basket if it is not already present.
- The form validates name, company, email, phone, business type, delivery
  location and requirements, and includes a honeypot field.
- **There is no backend.** Submission composes a WhatsApp message to the
  verified company WhatsApp number or an email to the verified company email.
  The visitor must press Send in that app. The site never shows a fake
  success message.
- Document upload is intentionally not faked. The form tells visitors to
  attach drawings/specifications in WhatsApp or email.

## Product images — replacing with company photography

Each product has its own real photograph from the current website:

- `assets/product-<slug>.webp` — 1000×750 catalogue/detail frame.
- `assets/category-*.webp` — 1000×680 category cards.
- `assets/hero-packaging.webp` — 1600×1050 homepage hero.
- `assets/*-range.webp`, `assets/about-products.webp` — section photography.

Supply replacements at 1600×1200 or larger for products, keep the subject
centred, and use clean white/neutral backgrounds where possible. Replace the
file with the same name or update `img`/`alt` in `assets/products.js` and
regenerate. Facility, machinery, inspection and dispatch photographs still
need to be supplied; current section images are product-gallery photographs
and are labelled as such.

## Pending integration

- **Form backend:** submission endpoint, server-side validation, spam
  protection beyond the client honeypot, file-upload handling, enquiry
  notifications and recipient workflow.
- **Analytics:** no GA4/Search Console tags are installed.
- **Canonical domain:** canonicals and sitemap point to
  `subhalaxmi-pet.zpage.in` and must switch if the official domain launches.
- **Product data:** codes, dimensions, weights, colours, pack sizes, MOQs,
  customisation limits and current broader range require company confirmation.
- **Photography:** verified facility/machinery/inspection/dispatch images and
  higher-resolution product photographs.
