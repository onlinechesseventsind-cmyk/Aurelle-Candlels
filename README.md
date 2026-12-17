# Aurelle Candles — Storefront

> **Light Your Moments. Feel the Difference.**

A complete, responsive e-commerce storefront for **Aurelle Candles**, a small-batch luxury candle house in India. Built with React 19, Vite, TypeScript, Tailwind CSS v4, Framer Motion, React Router and Zustand.

---

## Read this first — what works today vs. what needs credentials

This repository is a production-quality **front-end**. It runs end to end with no configuration, and it is honest about the seams where a real backend belongs.

| Area | Status today (no env vars) | What unlocks the real version |
| --- | --- | --- |
| Product catalogue, collections, search, filters, sort, product pages | ✅ Fully working (local data) | Move catalogue to a CMS/DB if you want non-developers to edit it |
| Cart, wishlist, promo codes, free-shipping meter | ✅ Fully working, persisted in `localStorage` | Sync to a server if you need cross-device carts |
| Checkout & order confirmation | ✅ Working for **Cash on Delivery** (India) | — |
| Online payments (UPI, cards, net banking via Razorpay) | ⛔ **Not active.** The option is visibly disabled and labelled “Not configured” | `VITE_RAZORPAY_KEY_ID` + your order + verify endpoints (see below) |
| Customer account & order history | ⚠️ **Local preview only** — email-only sign-in, no password, stored in this browser | Real auth + database (e.g. Supabase Auth + Postgres) |
| Order confirmation emails / SMS | ⛔ Not sent. The confirmation screen says so explicitly | Server-side email/SMS provider |
| Contact form / newsletter | ⚠️ Validated and acknowledged in the browser, nothing is sent or stored server-side | A form endpoint / email provider / mailing-list API |
| Product reviews | ⚠️ **Sample content only**, clearly labelled “Sample review”, “Sample rating” throughout | Real verified-purchase reviews (e.g. Supabase table) |
| Orders in admin | ⛔ None — orders live only in the customer's browser | Backend database + admin dashboard |

> **No fake success:** online payment is never simulated. With Razorpay env vars missing, the second payment option is disabled with a “Not configured” badge, and Cash on Delivery is the only active method. Every confirmation and account screen states that the data is stored locally in preview mode.

---

## Quick start

Requirements: **Node.js 20.19+ or 22.12+** (developed on Node 26) and npm.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check (tsc -b) + production build → dist/
npm run preview    # serve the production build locally
npm run lint       # oxlint
```

Optional environment setup:

```bash
# Windows (PowerShell)
Copy-Item .env.example .env.local
# macOS / Linux
cp .env.example .env.local
```

Then edit `.env.local`. Restart the dev server after changing env values.

---

## What’s included

### Pages & routes

| Route | Page |
| --- | --- |
| `/` | Homepage — announcement bar, hero, marquee, 4 asymmetric collection cards, Customer Favorites, brand story, 4 value blocks, parallax lifestyle banner, sample reviews slider, newsletter, footer |
| `/shop` | Product listing with search, collection filter, max-price slider, sort (popularity, price ↑/↓, newest), 8-per-page “Load More”, desktop sidebar filters and a mobile filter drawer |
| `/collections` | The four worlds of Aurelle: Signature Scents, Floral Collection, Minimalist Candles, Gift Collections |
| `/product/:slug` | Product detail — gallery with hover zoom / mobile swipe, 3 sizes, fragrance notes, quantity, wishlist, Buy It Now, PIN-code check, accordions (description, ingredients, care, shipping), sample reviews, related products, mobile sticky add-to-bag bar |
| `/our-story` | Brand story, craft process, values, studio imagery |
| `/journal` && `/journal/:slug` | The Journal — 4 editorial articles with a featured story layout |
| `/wishlist` | Saved candles, add-all-to-bag, empty state |
| `/checkout` | Indian checkout — contact, shipping address (states + PIN validation), gift note, promo code, payment method, order summary |
| `/order-confirmation/:orderId` | Success page with order number, items, totals, address, gift note, estimated delivery |
| `/account` | Local preview sign-in / create account, order history, quick links |
| `/contact` | Enquiry form with validation, studio details, social links, FAQ shortcut |
| `/info/:slug` | FAQs, Shipping Policy, Returns & Refunds, Privacy Policy, Terms & Conditions |
| `*` | Friendly 404 (“This candle has burned out.”) |

### Homepage section checklist

- Sticky header: transparent over the hero on the homepage, ivory once scrolled or on any inner page; announcement bar tucks away on scroll; centred desktop nav with a **Collections** mega-menu; search, account, wishlist and bag icons with live counters.
- Hero: “Create Moments Worth Remembering.” over the eucalyptus candle still-life, with dual CTAs and trust points.
- Infinite marquee strip.
- Four asymmetric collection cards (editorial grid, not a plain 4-up row).
- Customer Favorites: Vanilla Dreams ₹799, Midnight Oud ₹1,199, Rose Serenity ₹899, Golden Amber ₹999.
- Brand story with layered imagery.
- Four feature / value blocks.
- Parallax lifestyle banner: “Slow Down. Light Up. Feel at Home.”
- Reviews slider — **explicitly labelled as sample reviews** (sample badge, “Sample reviews — for preview” heading note, sample rating label on product pages).
- Newsletter signup.
- Multi-column footer: explore, customer care, social, contact, payment method marks, and a back-to-top button.

### Shopping logic

- **Currency:** INR, formatted with `Intl.NumberFormat('en-IN')` (₹1,199).
- **Shipping:** complimentary above **₹1,499**; otherwise ₹99 standard.
- **Cash on Delivery:** available across India; adds a **₹49** handling fee.
- **Promo codes** (defined in `src/lib/utils.ts`):
  - `WARM10` — 10% off orders of ₹999 or more.
  - `FIRSTLIGHT` — 15% off orders of ₹1,499 or more, capped at ₹400 off.
- **Indian validations:** 10-digit mobile starting 6–9 (accepts +91), 6-digit PIN code, state dropdown.
- **Persistence:** cart, wishlist, orders, preview account and newsletter subscribers are saved in `localStorage` under `aurelle-shop-v1` via Zustand `persist`. Clearing site data resets the preview store.
- **Fees & discounts are recalculated from line items** at order time; the confirmation page renders the saved order snapshot.

### Motion & accessibility

- One-per-session loading screen (skipped on later visits via `sessionStorage`, shortened under reduced motion).
- Page transitions, scroll progress bar, scroll-triggered reveals, magnetic buttons, hero parallax, image zoom on product hover, image swap on card hover, heart pop animation, animated cart/menu/search/filter drawers, marquee and reviews slider.
- `MotionConfig reducedMotion="user"` plus `prefers-reduced-motion` CSS; all looping/decorative motion is disabled or simplified for users who ask for reduced motion.
- Keyboard-friendly: skip link, visible focus rings, labelled icon buttons, `aria-expanded` mega-menu with Escape-to-close, focus handling in overlays, semantic landmarks and headings, alt text on editorial/product imagery.
- Self-hosted fonts via `@fontsource` (Cormorant Garamond + Inter, Latin subsets) so the site makes **no third-party font requests** and works offline.

### Design system

Defined in `src/index.css` with Tailwind v4 `@theme` tokens:

| Token | Value | Use |
| --- | --- | --- |
| `ivory` | `#F8F5EF` | Page background |
| `cream` | `#F1E9DC` | Soft panels |
| `beige` | `#E6D8C5` | Dividers, accents |
| `brown` | `#795C46` | Secondary accent / italic emphasis |
| `espresso` | `#35271F` | Primary dark, buttons, footer |
| `gold` | `#B89A68` | Hairlines, badges, focus |
| `goldlight` | `#D9C39B` | Gold on dark backgrounds |
| `ink` | `#30251F` | Primary text |
| `muted` | `#817469` | Secondary text |

Headings use Cormorant Garamond (400–600 + italics); body and UI use Inter (300–600). Corners are kept sharp (`2px`), shadows are soft, and no neon or flashy gradient styling is used.

---

## Enabling Razorpay online payments

Payments are intentionally gated. The checkout option “UPI, Cards & Net Banking” is disabled until **all three** variables are set:

| Variable | Purpose |
| --- | --- |
| `VITE_RAZORPAY_KEY_ID` | Razorpay **Key ID** (public; `rzp_test_…` or `rzp_live_…`) |
| `VITE_RAZORPAY_ORDER_ENDPOINT` | Your server URL that creates a Razorpay order |
| `VITE_RAZORPAY_VERIFY_ENDPOINT` | Your server URL that verifies the payment signature |

**Never** put the Razorpay **Key Secret** in a `VITE_` variable. It is server-side only.

### Endpoint contract (`src/lib/payments.ts`)

1. **Create order** — `POST {VITE_RAZORPAY_ORDER_ENDPOINT}`

   Request body:

   ```json
   { "amount": 189800, "currency": "INR", "receipt": "AUR-720039" }
   ```

   `amount` is in **paise** (rupees × 100). Respond with the Razorpay order:

   ```json
   { "id": "order_XXXXXXXXXXXXXX", "amount": 189800, "currency": "INR" }
   ```

   Create the order using your Key ID + Key Secret (for example with the Razorpay Orders API).

2. **Open Razorpay Checkout** — the browser loads `https://checkout.razorpay.com/v1/checkout.js`, opens Checkout with your Key ID and the order id, and prefills the customer's name, email and phone. The order reference is sent as `notes.aurelle_order_id`.

3. **Verify payment** — `POST {VITE_RAZORPAY_VERIFY_ENDPOINT}`

   Request body:

   ```json
   {
     "razorpay_order_id": "order_XXXXXXXXXXXXXX",
     "razorpay_payment_id": "pay_XXXXXXXXXXXXXX",
     "razorpay_signature": "…",
     "orderId": "AUR-720039"
   }
   ```

   Verify `HMAC_SHA256(order_id + "|" + payment_id, KEY_SECRET) === razorpay_signature` on the server. Respond:

   ```json
   { "verified": true }
   ```

   Any non-2xx response or `verified: false` is treated as a verification failure, and the customer sees a message asking them to contact the studio before retrying. Only after `verified: true` is the order saved locally with `paymentStatus: 'paid'`.

If the script cannot load, the order endpoint fails, the customer closes the Razorpay modal, or verification fails, the checkout shows a clear error and leaves the bag intact. Cash on Delivery remains available throughout.

### What Razorpay setup still does **not** give you

Even with Razorpay live, the order record is still written to the customer's browser only. For a real store you must also:

- persist orders server-side (via your verify endpoint, ideally keyed to a Razorpay webhook for `payment.captured`),
- send confirmation emails / SMS,
- build admin tooling or use the Razorpay dashboard for fulfilment.

---

## Moving from preview to production

1. **Backend for orders** — on COD order placement and on successful Razorpay verification, `POST` the order to your API and store it in a database. Replace the local `addOrder` call in `src/pages/Checkout.tsx` (search for `addOrder(`).
2. **Authentication** — swap the local preview sign-in in `src/pages/Account.tsx` and `useShopStore.user` for a real provider. A common choice for this stack is **Supabase Auth**; you would add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` (the anon key is public by design; protect data with Row Level Security). These variables are **not read by the code yet**.
3. **Orders & reviews in the database** — create `orders` and `reviews` tables, replace `sampleReviews` in `src/data/reviews.ts` with fetched data, and remove the “Sample” labels only once real reviews are shown.
4. **Contact & newsletter** — POST the forms to your endpoint or email/marketing provider (`src/pages/Contact.tsx`, `src/components/shared/NewsletterForm.tsx`).
5. **Analytics, sitemap, robots.txt, real Open Graph image URLs** using your production domain.
6. **Legal pages** — the policies in `src/data/info.ts` are sensible starting templates. Have them reviewed for your actual business, GST details, registered address and grievance officer before launch.
7. **Serve the SPA with history fallback** so deep links like `/product/vanilla-dreams-candle` resolve to `index.html` (Netlify/Vercel do this automatically; for Nginx add `try_files $uri /index.html;`).

### Credentials checklist

| Integration | What you need | Where it goes |
| --- | --- | --- |
| Razorpay payments | Key ID | `VITE_RAZORPAY_KEY_ID` |
| Razorpay payments | Key Secret + Orders/Payments API access | **Server only** (used by your order + verify endpoints) |
| Your payment backend | Order-create and signature-verify URLs | `VITE_RAZORPAY_ORDER_ENDPOINT`, `VITE_RAZORPAY_VERIFY_ENDPOINT` |
| Real accounts (e.g. Supabase) | Project URL + anon key (+ schema and RLS policies) | Not wired yet — add when implementing auth |
| Order storage / admin | Database or backend of choice | Not wired yet |
| Transactional email / SMS | Provider API key | Not wired yet |

---

## Project structure

```
public/
  images/              61 optimised WebP photographs (downloaded by scripts/fetch-assets.mjs)
  favicon.svg
scripts/
  fetch-assets.mjs     Re-download/optimise the Unsplash imagery
  qa/shoot.mjs         Route screenshots + console-error/overflow/broken-image checks
  qa/scrollshots.mjs   Viewport screenshots while scrolling (settled animations)
  qa/flows.mjs         End-to-end click-through of the shopping flows (desktop + mobile)
src/
  App.tsx              Routes (lazy-loaded), loading gate, page transitions, reduced-motion config
  main.tsx             Font + CSS entry
  index.css            Tailwind v4 theme tokens, base styles, components, animations
  data/                products, collections, sample reviews, journal, FAQs & policies
  store/               shopStore (persisted cart/wishlist/orders/user/subscribers), uiStore
  hooks/               useCartDetails, useLockBodyScroll
  lib/                 utils (formatting, fees, promos, validators), payments (Razorpay), seo (page titles)
  components/
    layout/            Header, MobileMenu, SearchOverlay, CartDrawer, ScrollProgress, LoadingScreen, Footer, Layout
    home/              Hero, Marquee, CollectionsShowcase, Bestsellers, StorySection, ValuesSection, LifestyleBanner, ReviewsSection, NewsletterSection
    product/           ProductCard, CollectionCard, Badge
    shared/            NewsletterForm
    ui/                Button, Accordion, QuantityStepper, Reveal, StarRating, Logo, Toasts
  pages/               one file per route (see table above)
```

### Editing content

- **Products, prices, sizes, notes, badges** — `src/data/products.ts`. Each candle has three sizes (Petite 120 g, Classic 220 g, Grand 400 g); gift sets define their own three size labels. Cards and price sorting/filtering use the displayed Classic price (`product.price`), so keep it in sync with `sizes`.
- **Collections** — `src/data/collections.ts`.
- **Reviews** — `src/data/reviews.ts` (all sample; `isSample: true`).
- **Journal** — `src/data/journal.ts`.
- **FAQs & policy pages** — `src/data/info.ts`.
- **Fees & promo codes** — `src/lib/utils.ts` (`FREE_SHIPPING_THRESHOLD`, `STANDARD_SHIPPING_FEE`, `COD_HANDLING_FEE`, `PROMO_CODES`).
- **Brand palette & typography** — `src/index.css` `@theme` block.

### Imagery

Photography lives in `public/images` as optimised WebP files (~2.6 MB total). `scripts/fetch-assets.mjs` lists every image with its Unsplash photo ID and output size and can rebuild the set with `node scripts/fetch-assets.mjs` (requires network access and `sharp`). All photos are free-to-use Unsplash stock used here as illustrative brand imagery; confirm licensing and replace with your own product photography before trading.

---

## QA tooling

The `scripts/qa` helpers use `playwright-core` with your locally installed Google Chrome (no Playwright browser download needed). Start the dev server first, then:

```bash
# End-to-end flow test: loader, search, product, cart, promo, COD checkout,
# confirmation, account, wishlist, shop filters/sort, newsletter, footer links,
# and the mobile menu / filter drawer / cart / contact / account flows.
npm run qa:flows

# Screenshots + checks (console errors, failed requests, broken images, horizontal overflow)
# for every route at 1440, 390 and 768 px widths. Output defaults to %TEMP%/aurelle-qa.
npm run qa:shots -- http://127.0.0.1:5173 "%TEMP%\aurelle-qa" all "1440,390,768"

# Scrolling viewport captures of one page (animations settled)
node scripts/qa/scrollshots.mjs "/shop" 1440 "%TEMP%\aurelle-qa\scroll\shop" 880 8

# Crawl every internal link reachable from the main pages and report any that 404
npm run qa:links
```

To exercise the Razorpay code path without real credentials, start a second dev server with dummy values and run the mock-endpoint test (it stubs Razorpay Checkout in the browser and intercepts the order/verify calls):

```bash
# PowerShell
$env:VITE_RAZORPAY_KEY_ID='rzp_test_dummy'
$env:VITE_RAZORPAY_ORDER_ENDPOINT='http://127.0.0.1:5174/__mock/order'
$env:VITE_RAZORPAY_VERIFY_ENDPOINT='http://127.0.0.1:5174/__mock/verify'
npm run dev -- --host 127.0.0.1 --port 5174 --bypass-lock --strictPort
# in a second terminal:
npm run qa:razorpay
```

The scripts write PNGs to the system temp folder, not into the repository.

---

## Known preview limitations

- Accounts have **no password and no server** — anyone with access to the browser can “sign in” with any email, and data is not shared across browsers or devices.
- Orders, subscribers and preview accounts disappear when browser storage is cleared.
- Checkout auto-creates a local preview account from the order's name and email so the order appears under **My Account**.
- Online payment cannot be tested in this repository alone; it requires the two backend endpoints described above.
- Product ratings and reviews are illustrative sample data and are labelled as such.
- Social links in the footer/contact page point to the platforms' home pages until real handles are supplied.
- The contact email `hello@aurellecandles.in` and the Mumbai studio address are placeholders to be replaced with your real details.

---

© Aurelle Candles. Built with care — light your moments, feel the difference.
