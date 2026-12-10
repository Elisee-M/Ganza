# MIRROR.md — Ganza Electronics Storefront Build Prompt

**You are the implementation agent.** Build a new, independent storefront for
**Ganza Electronics** in a new repository. This file is the complete brief.
Follow it unless the owner gives you written changes.

**Current assignment: Phase 0 and Phase 1 only.**

**Phase 1 is storefront UI only. Do not build an admin panel, authentication,
database, API layer, or payment integration in Phase 1.** Stop after Phase 1,
verify your work, and report. Do not start Phase 2 or later without explicit
approval.

> This file lives in the KING repository for reference. **Do not modify the
> KING project.** Build Ganza in a separate directory/repository, for example
> `../ganza-electronics`.

---

## 1. Non-negotiables

1. The shop is called **Ganza Electronics**.
2. The brand colours are **yellow and purple**. The owner will place the real
   logo in the new project root (expected: `logo.png`). Use it. Never redraw,
   trace, recolour, or invent a replacement logo.
3. The site must feel **calm, warm, human, and trustworthy** — like a real local
   electronics shop with good taste. It must **not** look like a generic
   AI-generated landing page or a copied template.
4. Mirror the *quality and usefulness* of the KING laptop storefront, not its
   visual design. The new site must have its own identity and layout.
5. The catalogue covers electronics broadly: computers, phones, cases and
   covers, chargers and power, speakers and audio, creator gear and lighting,
   and related accessories.
6. Phase 1 uses **static sample data and representative stock photography**.
   Clearly label the catalogue as sample content in the footer and in code.
   Do not present sample prices or stock as confirmed live inventory.
7. **Never invent business facts**: phone number, WhatsApp number, email,
   address, business hours, delivery fees, warranty terms, payment methods,
   social links, reviews, customer counts, or partnerships. Use configuration
   placeholders and report what is missing.
8. Do not add fake testimonials, fake review scores, fake statistics, fake
   partner logos, fake team photos, or fake press mentions.
9. Do not copy the KING site's navy palette, all-Inter typography, bordered
   rectangular cards, exact hero composition, or single-page anchor structure.
10. Accessibility, responsiveness, and clean code are part of "UI complete",
    not optional polish.

---

## 2. First 10 minutes (Phase 0 start)

Before writing UI code:

1. Read this entire file.
2. Confirm the new repository location. Never work inside the KING repo.
3. Verify the owner's logo file in the new project root. Expected name:
   `logo.png`. If it is missing, has a different name, or is low quality, stop
   and ask. Do not generate a logo.
4. Record the exact logo colours. Use them as the source of truth for the
   palette; the fallback palette in this brief is only a starting point.
5. Create `.env.example` with all placeholder keys described in section 11.
6. Create a short `DECISIONS.md` in the new repo for decisions, assumptions,
   and open questions. This keeps the build auditable.
7. Confirm Node.js 20.19+ / 22.13+ (Tailwind v4 requirement) and npm.
8. Only then scaffold the app.

---

## 3. Project snapshot

| Item | Value |
| --- | --- |
| Business name | Ganza Electronics |
| Type | Local electronics retail shop |
| Audience | Everyday buyers, students, professionals, content creators, small businesses |
| Tone | Calm, helpful, direct, local, unpretentious |
| Currency | RWF by default (single configurable constant; confirm with owner) |
| Language | English for Phase 1; no multi-language build yet |
| Stack | Next.js App Router, TypeScript, Tailwind CSS v4, Lucide React, Vitest |
| Package manager | npm |
| Logo | Owner-supplied file in project root |
| Phase 1 data | Static TypeScript data + local stock images |
| Phase 1 backend | None |

### What the shop sells

Use these six catalogue groups. Keep the IDs stable because navigation,
filters, and future admin screens will use them.

| ID | Display name | Examples |
| --- | --- | --- |
| `computers` | Computers | Laptops, desktops, monitors, keyboards, mice |
| `phones` | Phones & Tablets | Smartphones, tablets, phone accessories |
| `audio` | Audio & Speakers | Bluetooth speakers, soundbars, headphones, earbuds |
| `power` | Power & Charging | Wall chargers, car chargers, cables, power banks, surge protection |
| `protection` | Cases & Protection | Phone cases, covers, screen protectors, laptop sleeves, bags |
| `creator` | Creator Gear | Ring lights, LED panels, tripods, microphones, streaming accessories |

Do not claim to be an authorised dealer for any brand. If brand names are shown,
show them as product attributes, not as partnership claims.

---

## 4. What "mirror" means

Mirror these qualities from the KING reference:

- A real catalogue with search, category filters, brand filters, sorting, clear
  prices, stock states, product detail pages, and a cart.
- A calm, uncluttered layout with generous spacing and consistent typography.
- Honest demo labelling until real inventory exists.
- WhatsApp-assisted ordering instead of pretending to have a payment system.
- A practical about/contact story and after-sales support messaging.
- Sensible component structure, typed data, and maintainable code.

Do **not** mirror these specifics:

- The navy `#142B4A` / blue palette.
- The Inter-only typography.
- The thin-bordered, sharp-cornered card system.
- The exact split hero with a framed offset image and floating caption.
- The 3-up image category grid.
- The single-page anchor navigation with an embedded catalogue.
- The KING logo, copy, product data, or repair-service wording.

Ganza should feel like a different shop with its own layout system.

---

## 5. Brand and visual direction

### 5.1 Design concept: "quiet electronics boutique"

Imagine a well-lit neighbourhood electronics shop: warm walls, neatly arranged
products, a deep purple sign, small yellow price tags, and staff who explain
things without pressure.

Key ideas:

- **Warm neutral base** (cream and white), not cold grey.
- **Deep aubergine purple** for headings, dark bands, and the footer.
- **Honey yellow** for primary actions, small tags, and moments of emphasis.
- **Lilac wash** for quiet section bands.
- **Real product photography** on simple backgrounds.
- **Editorial spacing** and a restrained type scale.
- **One signature detail**: a small yellow price-tag motif used for badges and
  highlights, with a consistent notched tag shape or a subtle corner cut.

Balance target: roughly 70% cream/white, 20% purple, 10% yellow. Yellow should
feel intentional, never like a highlighter spilled over the page.

### 5.2 Colour tokens (fallback until the logo is measured)

Define these in `app/globals.css` under `@theme`:

```css
--color-ink: #2b1b3f;          /* primary text, deep aubergine */
--color-plum: #5b3a7e;         /* secondary text, links, quiet accents */
--color-yellow: #f2c14e;       /* primary accent */
--color-yellow-deep: #d9a62e;  /* hover state */
--color-yellow-soft: #fbf0cf;  /* subtle highlight surface */
--color-cream: #faf7f0;        /* page base */
--color-paper: #ffffff;        /* cards and surfaces */
--color-lilac: #f3eef8;        /* quiet section band */
--color-muted: #6b6174;        /* secondary copy */
--color-line: #e7dfd3;         /* warm hairline borders */
--color-success: #2f6b4f;
--color-danger: #a33a2b;
```

Rules:

- Never place white text on yellow. Yellow buttons use `--color-ink` text.
- Never use yellow for long body copy on white.
- Purple text on cream must meet WCAG AA (4.5:1 for body, 3:1 for large text).
- Do not use gradients, glassmorphism, neon glows, or colour-shifting effects.
- Use borders and spacing for structure before shadows. Shadows are reserved for
  floating elements such as the cart drawer and dialogs.

### 5.3 Typography

Use two families:

- **Display:** Fraunces (variable), weights 500-600, `SOFT 0`, `WONK 0` for a
  grounded editorial feel. Use it for the hero and section headings only.
- **Body/UI:** Manrope (variable), weights 400-600. Use it for navigation,
  buttons, labels, prices, inputs, and body text.

Fallbacks: `Georgia, serif` and `ui-sans-serif, system-ui, sans-serif`.

Load with `next/font/google` if the build environment allows network access.
If Google Fonts is blocked, install `@fontsource-variable/fraunces` and
`@fontsource-variable/manrope` and self-host. Do not silently fall back to a
single default font.

Suggested scale:

- Hero: `clamp(2.75rem, 5vw, 4.25rem)`, line-height 1.02, tracking -0.03em.
- Section heading: `clamp(1.9rem, 3.2vw, 2.9rem)`, line-height 1.1.
- Card title: 1.05-1.2rem, weight 600.
- Body: 1rem, line-height 1.7; lead paragraph 1.125rem, line-height 1.75.
- Eyebrow/label: 0.72-0.78rem, uppercase, tracking 0.14em, weight 600.

Keep the scale restrained. Do not use five different heading sizes in one view.

### 5.4 Layout and shape

- Container: max-width 1180px, horizontal padding 20px mobile / 32px tablet /
  40px desktop.
- Section padding: 56-72px mobile, 80-104px desktop.
- Spacing scale: 4, 8, 12, 16, 24, 32, 48, 64, 80, 96.
- Radius: buttons 10px, inputs 10px, cards 18px, large media 20-24px.
  Do not make every element a pill.
- Borders: 1px solid `--color-line`.
- Card hover: slight border darkening and a very small image scale (1.02 max).
  No lift, bounce, or glow.
- Motion: 160-220ms ease-out; 4-8px translate or opacity fades only. Respect
  `prefers-reduced-motion`.
- Icons: Lucide, 1.5-1.75 stroke width, 18-20px in UI, 24px in feature blocks.

### 5.5 Distinctive layout decisions

Use these to keep Ganza visually separate from KING:

1. **Multipage architecture**, not a single long page: dedicated shop, category,
   product, about, and contact routes.
2. **Warm cream page base** instead of white/mist.
3. **Serif display headings** paired with a clean sans.
4. **Compact 6-up category rail** with small square images and item counts,
   instead of three large category cards.
5. **Editorial "Creator corner" band** in deep purple with cream text and yellow
   accents — the one intentionally dark moment on the home page.
6. **Price-tag motif** for badges and small labels.
7. **Rounded product media on cream tiles**, with calm product information
   below — no dense bordered boxes.
8. **Thin rules and numbering** for services/benefits instead of boxed cards.

### 5.6 Anti-AI-slop rules (strict)

Do not use:

- Purple-to-blue gradients, mesh gradients, blurred orbs, floating 3D blobs.
- Glassmorphism, frosted panels, neon outlines, glow shadows.
- Sparkle icons, emoji as UI icons, "magic" or "AI" badges.
- Generic SaaS hero copy: elevate, unleash, revolutionise, seamlessly,
  cutting-edge, game-changing, next-level, transform your world.
- Fake dashboards, fake charts, fake "trusted by 10,000+ customers".
- Auto-rotating carousels, marquees, typewriter text, scroll-jacking, parallax.
- Excessive pill-shaped buttons and chips everywhere.
- All sections as identical card grids with the same 3-column rhythm.
- AI-generated product images with melted logos, extra ports, or wrong hands.
- Stock photos of people presented as Ganza staff or customers.
- Fake storefront photos presented as the real shop.

Do use:

- Real, clean product photography with consistent crops.
- Plenty of negative space and a clear reading order.
- One accent colour used with intent.
- Honest, specific, local-sounding copy.
- Small human details: price tags, shelf rules, category numbering, restrained
  hover states.
- A visual rhythm that alternates cream, white, and one lilac or purple band.

### 5.7 Logo usage

- Header: logo at 32-40px height, with clear space. Do not place it inside a
  clashing coloured box.
- Footer: use the logo on the deep purple background. If the supplied logo is
  dark and not readable there, create a monochrome light version only if the
  owner's logo allows it; otherwise place it on a cream plaque inside the footer.
- Favicon: derive from the logo without distortion.
- Alt text: "Ganza Electronics".
- If the logo already contains the brand name, do not repeat a large wordmark
  beside it.
- Never stretch, rotate, recolour, or add effects to the logo.

---

## 6. Storefront scope and information architecture (Phase 1)

### Routes

```text
/                       Home
/shop                   All products with search and filters
/shop/[category]        Category view (computers, phones, audio, power, protection, creator)
/product/[slug]         Product detail
/about                  About the shop
/contact                Contact details and enquiry form
/not-found              Styled 404
```

Optional but acceptable:

- `/shop?category=...&brand=...&sort=...&q=...` query parameters for shareable
  filter state. Prefer URL state over hidden client-only state.
- A temporary internal `/design` style-guide route to review tokens and
  primitives. It must not appear in navigation or the sitemap. Remove it in
  Phase 2.

Do **not** create in Phase 1:

- `/admin` or any admin route
- Login, signup, password reset, or account pages
- Supabase client, schema, migrations, or server actions
- API routes for orders, products, messages, or uploads
- Payment or checkout pages
- Blog, multi-language, dark mode, PWA, or live chat widgets

### Navigation

Desktop header:

- Logo left.
- Primary nav: Shop, Computers, Phones, Audio, Creator, About.
- Right actions: search (links to `/shop` and focuses the search field), WhatsApp
  text link if configured, cart button with item count.
- Contact lives in the footer and in the hero/contact CTAs, not as a seventh
  crowded nav item.

Mobile header:

- Logo, cart, menu button.
- Full-height or full-width menu panel with the same links, contact CTA, and
  cart link. Escape closes it; focus is managed; body scroll is locked.

Announcement strip above the header (desktop and mobile, keep it short):

- Deep purple background, cream text.
- Text: `Phones · Computers · Audio · Creator gear · Ask us about delivery`
  or similar neutral copy. Do not invent free-delivery thresholds.

Sticky header is fine, but use a solid surface and a hairline border on scroll.
No blurry transparent header.

---

## 7. Phase 1 page blueprint

### 7.1 Home `/`

The home page should be calm and useful, not a parade of sections. Aim for six
to eight sections total.

1. **Hero**
   - Left: eyebrow `Ganza Electronics · [location or "Your local tech shop"]`,
     serif H1, two-line supporting paragraph, primary CTA "Browse the shop",
     secondary CTA "Chat on WhatsApp" (only if configured; otherwise "Contact
     us").
   - Right: a large, real lifestyle still life (desk with laptop, phone, speaker,
     warm lighting) in a rounded cream-framed image. Add one solid paper price
     tag with `New arrivals` or `Ask us what is in stock` in ink on yellow.
   - Below: a quiet three-item reassurance row: "Straightforward advice",
     "Clear product details", "Support after the sale". No numeric claims.
   - Do not reuse KING's offset border frame or its exact left-copy/right-photo
     composition. Make the image feel like a shelf or counter display, with the
     caption integrated rather than floating in a generic glass card.

2. **Category rail**
   - Heading: "Find what fits" / "Shop by category".
   - Six compact tiles in a 6 / 3 / 2 column responsive grid.
   - Each tile: square or 4:3 image on cream, category name, short item count
     (from sample data), small arrow.
   - No oversized cards; this is a quick scan, not the main event.

3. **Featured products**
   - Eight sample products across categories, marked `isFeatured` in data.
   - Four columns desktop, two mobile.
   - Product card: image on cream tile, category label, product name, key spec
     chips (max 2), price, stock dot, quick add-to-cart icon button.
   - Heading row includes "View all products" link.
   - Card hover: subtle image zoom and border change only.

4. **Creator corner** (signature band)
   - Deep purple full-width band with cream text.
   - Eyebrow: "For creators and makers".
   - Heading: "Lighting, audio, and gear for better content."
   - Three product picks (ring light, LED panel, microphone) in cream cards or
     simple image-and-caption columns.
   - One yellow CTA: "Shop creator gear".
   - This is the only large dark band on the home page. Keep it generous and
     quiet, not nightclub-like.

5. **Services and support**
   - Three or four items with hairline top rules and line icons:
     "Product advice", "Setup & installation guidance", "Warranty & after-sales
     help", "Delivery options". Use neutral wording; only claim what the owner
     confirms.
   - No boxed cards, no floating icons in coloured squares. Use numbering or a
     thin rule above each item.

6. **About preview**
   - Split layout: a real detail photo (devices on a counter, cables, a speaker
     close-up) and a short story paragraph.
   - Headline: "A local shop you can actually talk to."
   - CTA: "More about Ganza".
   - No fake team photo, no shop-front photo pretending to be the real store.

7. **Contact / visit CTA**
   - Simple cream or lilac panel: "Come in, or ask us first."
   - Show configured contact details; otherwise show "Contact details to be
     confirmed" in a dignified way.
   - Primary CTA: WhatsApp if configured, otherwise "Send an enquiry" linking
     to `/contact`.
   - No fake map. If a real address is provided, embed a real map; otherwise do
     not use a decorative map graphic.

8. **Footer**
   - Brand description and logo.
   - Shop categories.
   - Quick links (Shop, About, Contact).
   - Contact details or placeholders.
   - Demo note: "Sample catalogue for review. Product availability, prices, and
     contact details will be confirmed before launch."
   - Copyright line.
   - No developer credit, fake social links, or newsletter form in Phase 1.

### 7.2 Shop `/shop`

- Page header: breadcrumb, serif title "The shop", short description, result
  count.
- Search input with label and clear button.
- Desktop filter sidebar: category checkboxes or radio list, brand checkboxes,
  price range inputs or a simple min/max pair, availability toggle.
- Sort control: Featured, Price low-high, Price high-low, Name A-Z.
- Active filter chips with individual remove buttons and "Clear all".
- Product grid: 3 columns desktop, 2 tablet, 1-2 mobile.
- Empty state: calm illustration-free message, "No products match these
  filters", clear-filters button.
- Mobile: filter button opens a left drawer or bottom sheet with the same
  controls; apply/reset actions; focus trap; body scroll lock.
- Filtering should work over the static sample data. Keep it client-side and
  simple; no server calls.
- Result count updates live. Filters should be reflected in the URL query string
  so the back button and sharing work.

### 7.3 Category `/shop/[category]`

- Breadcrumb: Home / Shop / Category.
- Category title and description from `lib/data/categories.ts`.
- Optional category hero image (small, not a full-screen banner).
- Same product grid, filtering, and sorting as `/shop`, pre-filtered by category.
- Invalid category returns the styled 404 or a safe "category not found" state.
- Do not create a long SEO article on the category page in Phase 1.

### 7.4 Product `/product/[slug]`

- Breadcrumb: Home / Shop / Category / Product.
- Two-column layout desktop; stacked mobile.
- Left: large product image on a cream tile, aspect 1:1 or 4:3, with a small
  "Representative image" note only if the photo is not the exact model.
- Right:
  - Category label and brand.
  - Product name as H1.
  - Price in RWF, formatted with thousands separators.
  - Stock state: "In stock", "Only N left", or "Out of stock".
  - Short description, up to three highlight bullets.
  - Quantity stepper + "Add to cart" primary button.
  - "Ask about this product on WhatsApp" secondary action.
  - A small note: "Availability and final price are confirmed on WhatsApp."
- Below: specs table, description paragraphs, delivery/warranty accordion with
  placeholder-safe wording, and related products (up to four).
- Accordion or disclosure components must be keyboard accessible.
- Out-of-stock products disable add-to-cart and show a clear message.
- Related products come from the same category, excluding the current item.

### 7.5 About `/about`

- Calm editorial page, not a wall of text.
- Hero: short headline, one strong product/workspace photo.
- Story: who Ganza is, what it stocks, how it helps. Use placeholders where the
  owner has not confirmed facts.
- "What we stock" list using the six categories.
- "How we help" three-item list: advice, setup guidance, after-sales support.
- Visit/contact CTA.
- No fake founding year, fake staff count, fake awards, or fake mission stats.

### 7.6 Contact `/contact`

- Contact details with icons: phone, WhatsApp, email, address, hours. If a value
  is not configured, display "To be confirmed" rather than inventing it.
- WhatsApp CTA prominent but not pushy.
- Enquiry form (UI + client-side validation only):
  - Name, phone or email, subject/interest, message.
  - Validate required fields and basic formats.
  - On submit, compose a WhatsApp message if a number is configured; otherwise
    show a clear notice that the form will be connected before launch and do not
    pretend it was sent.
  - No backend, no email service, no database in Phase 1.
- A real map only if a real address is supplied. Otherwise use a simple
  "Directions are shared on WhatsApp" note.
- Keep the page light. No giant embedded map above the form.

### 7.7 404 `/not-found`

- Calm, on-brand, with a short message and links to Home and Shop.
- No joke copy, no giant illustration.

---

## 8. Sample catalogue requirements (Phase 1)

Create **28 realistic sample products**, at least four per category.

Suggested spread:

- Computers: 5
- Phones & Tablets: 5
- Audio & Speakers: 5
- Power & Charging: 4
- Cases & Protection: 4
- Creator Gear: 5

Use real, recognisable product types and brands where appropriate (HP, Dell,
Lenovo, Apple, Samsung, Tecno, Infinix, Anker, Baseus, Oraimo, JBL, Logitech).
Do not imply authorised dealership. Do not invent limited editions.

Each product must include:

```ts
interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: CategoryId;
  price: number;
  currency: "RWF";
  condition: "new" | "refurbished";
  stock: number;
  image: string;
  imageAlt: string;
  imageCredit?: string;
  shortDescription: string;
  description: string;
  highlights: string[];
  specs: { label: string; value: string }[];
  isFeatured?: boolean;
}
```

Also define:

```ts
interface Category {
  id: CategoryId;
  name: string;
  description: string;
  image: string;
  imageAlt: string;
  href: string;
}
```

Rules:

- Prices are sample values in RWF, realistic for the product type, never
  suspiciously round or identical across the catalogue.
- Stock values 0-12; include a few out-of-stock and low-stock examples so the UI
  can be tested honestly.
- Descriptions are specific and plain. Avoid marketing fluff.
- Specs are short label/value pairs, not paragraphs.
- Put a clear file header comment: `SAMPLE / DEMONSTRATION DATA ONLY`.
- Put all sample data in `lib/data/` with a product service abstraction in
  `lib/services/` so Phase 4 can replace it with Supabase without rewriting UI.
- Do not ship a hidden "real inventory" file. One demo source only.

Sample product names to use as a starting point (adapt freely, keep them
plausible):

- HP 15s Laptop, Dell Inspiron Desktop, Lenovo IdeaPad Slim, 24" IPS Monitor,
  Logitech MK270 Keyboard & Mouse
- Samsung Galaxy A55, Tecno Camon 30, Infinix Hot 50, iPhone 13 (refurbished),
  Samsung Galaxy Tab A9
- JBL Flip 6, Anker Soundcore 2, Sony-style over-ear headphones, Oraimo earbuds,
  JBL PartyBox-style speaker
- Anker 65W GaN charger, Baseus 20,000mAh power bank, USB-C braided cable,
  6-socket surge protector
- Clear phone case, tempered glass screen protector, 14" laptop sleeve,
  water-resistant tech backpack
- 18" ring light, RGB LED panel, aluminium tripod, USB condenser microphone,
  streaming light stand

If a listed model is not actually available, keep the **product type** but use a
generic name. The site is a demo; do not imply confirmed stock.

---

## 9. Image sourcing rules (Phase 1)

The owner asked for **sample images found online that are representative to the
customer**. Treat this as a real design task, not a placeholder exercise.

1. Use free, commercially usable stock photography from Unsplash or Pexels.
2. Download images into the repo. Do not hotlink external URLs in the final
   build.
3. Prefer local files in:
   - `public/images/hero/`
   - `public/images/categories/`
   - `public/images/products/`
   - `public/images/about/`
4. Use consistent crops and aspect ratios:
   - Product cards: 1:1 or 4:3, product centred with breathing room.
   - Hero: 4:3 or 5:4, real desk/shelf still life.
   - Category tiles: 1:1.
5. Request/save at roughly 1200-1600px on the long edge, quality 80, and keep
   each file under ~300KB where possible. Next/Image will optimise further.
6. Every image must be visually checked:
   - No watermarks, text overlays, or competitor logos.
   - No obviously AI-generated artifacts (melted branding, extra buttons,
     impossible cables, wrong hands).
   - No image that shows a different product category than the product it
     represents.
   - No stock photo of people presented as Ganza staff or customers.
   - No storefront photo presented as the real Ganza shop.
7. If an exact model photo is unavailable, use a representative photo of the
   same product type and add a note in the data/alt text:
   `Representative image of a wireless speaker`.
8. Create `public/images/CREDITS.md` listing each image's source URL, author if
   available, and license. This matters even when attribution is not required.
9. Optimise with `next/image`; set correct `sizes`, `fill` parents with
   `relative`, and `priority` only on the hero image.
10. If image downloads are blocked by the environment, stop and report it. Do
    not substitute unrelated images, placeholder rectangles, or AI-generated
    images without approval.

Search terms that work well:

- `laptop on desk warm light`, `smartphone product photo`, `bluetooth speaker
  still life`, `wireless earbuds product`, `power bank charger flat lay`,
- `ring light content creator`, `led panel light studio`, `usb microphone desk`,
- `phone case product photo`, `laptop sleeve bag`, `electronics shop counter`.

---

## 10. Technical standards

- Next.js App Router with TypeScript strict mode.
- Tailwind CSS v4 using `@theme` tokens in `app/globals.css`.
- Server components by default; `"use client"` only for interactive parts.
- Lucide React for icons. No icon fonts, no emoji icons.
- Radix Dialog (or an equivalent accessible primitive) for the cart drawer,
  mobile filter drawer, and dialogs.
- No heavy UI framework that imposes a generic look. Small in-house primitives
  are preferred: `Button`, `Container`, `SectionHeading`, `Badge`, `Input`,
  `Select`, `Dialog`, `Drawer`, `Toast`, `QuantityStepper`.
- File structure:

```text
app/
  (store)/
    page.tsx
    shop/page.tsx
    shop/[category]/page.tsx
    product/[slug]/page.tsx
    about/page.tsx
    contact/page.tsx
  not-found.tsx
  globals.css
  layout.tsx
components/
  ui/
  layout/
  sections/
  catalog/
  cart/
lib/
  config/
  data/
  services/
  types/
  utils/
public/images/
```

- Use `next/font` for Fraunces and Manrope.
- Format currency in one utility: `formatPrice(amount)` -> `RWF 585,000`.
- Format stock in one utility. Do not scatter conditions across components.
- Use `next/image` everywhere. No raw `<img>`.
- Use semantic HTML: one H1 per page, landmarks, labelled forms, button types.
- Add a skip link, visible focus styles, and keyboard support for every
  interactive element.
- Respect `prefers-reduced-motion`.
- No horizontal scrolling at 320px.
- Target breakpoints: 360, 640, 768, 1024, 1280, 1440.
- Avoid layout shift: fixed media aspect ratios, reserved space for badges.
- Keep console clean: no hydration warnings, no missing key warnings, no
  invalid DOM nesting.
- No `any`, no unused imports, no dead components, no commented-out code.
- Basic metadata per route: title, description, canonical path. Full SEO/JSON-LD
  is Phase 2.
- Use placeholder environment variables from `.env.example`; never commit
  `.env.local` or secrets.
- Add a README with exact run commands and a phase status table.

### Contact configuration

```text
NEXT_PUBLIC_SITE_URL=
NEXT_PUBLIC_WHATSAPP_NUMBER=
NEXT_PUBLIC_PHONE_NUMBER=
NEXT_PUBLIC_EMAIL=
NEXT_PUBLIC_SHOP_ADDRESS=
NEXT_PUBLIC_SHOP_HOURS=
```

`NEXT_PUBLIC_WHATSAPP_NUMBER` must be digits only, international format without
`+`, spaces, or dashes. If empty, the UI must not produce a broken `wa.me` link.
Show a clear, calm notice instead.

---

## 11. Phase plan

### Phase 0 — Foundation

**Goal:** A clean new project with the real logo integrated and the design system
defined.

**Tasks:**

1. Create the new Next.js + TypeScript + Tailwind v4 project.
2. Install dependencies: `lucide-react`, `@radix-ui/react-dialog`, `clsx`,
   `tailwind-merge`, `vitest` (only if tests are part of the phase), and the
   chosen font packages.
3. Add the owner's logo from the project root to the app's public assets.
   Verify it renders correctly on cream and purple backgrounds.
4. Extract brand colours from the logo. Update the fallback tokens.
5. Add Fraunces and Manrope with working fallbacks.
6. Define tokens, base styles, container, focus ring, selection colour, and
   reduced-motion rules.
7. Build the primitive components and a temporary `/design` style guide.
8. Create `.env.example`, `.gitignore`, and `DECISIONS.md`.
9. Verify `npm run build` passes before UI work begins.

**Done when:** The project builds; the logo looks correct; the palette and type
are consistent; the style guide shows buttons, inputs, badges, tags, and section
headings on cream, white, lilac, and purple surfaces.

### Phase 1 — Storefront UI only (current assignment)

**Goal:** A complete, polished, responsive storefront that a customer can browse
using static sample data.

**In scope:**

- Global layout: header, announcement strip, mobile menu, footer.
- Home page with all sections in section 7.1.
- Shop page with search, filters, sort, active chips, empty state.
- Category pages with pre-filtered grids.
- Product detail pages with cart interaction, specs, related products.
- Cart drawer UI with add, remove, quantity, subtotal, empty state.
- About and contact pages, including the enquiry form UI.
- Styled 404.
- 28 sample products and representative local images.
- Client-side interactions only. Cart state may live in React memory and reset
  on refresh; persistence is Phase 2.
- Accessibility, responsive layout, basic metadata, README.

**Out of scope (must not appear):**

- Admin panel or admin links.
- Authentication, user accounts, or protected routes.
- Supabase, database, migrations, RLS, storage buckets.
- API routes, server actions for orders, real form submission, emails.
- Payments, checkout pages, order records.
- Real reviews, customer counts, testimonials, team pages, blog.
- Dark mode, multi-language, PWA, live chat, analytics scripts.

**Done when:** All acceptance criteria in section 12 pass and the report in
section 15 is delivered.

### Phase 2 — Storefront behaviour and content

**Goal:** Make the storefront behave like a real pre-order shop without an admin
panel.

**Tasks:**

- Persist cart in `localStorage` with a versioned key and cross-tab sync.
- Add reducer tests for add/remove/quantity/stock caps.
- Build a WhatsApp order message with line items, quantities, subtotal, and an
  optional customer note. Truncate safely for long carts.
- Make enquiry form compose a WhatsApp message or mailto fallback; add spam
  guards and success/error states.
- Introduce a `ProductService` interface over the static repository, with tests
  for search/filter/sort.
- Replace placeholder copy with owner-approved copy.
- Add per-route metadata, canonical URLs, Open Graph, JSON-LD (Store, Product,
  Breadcrumb), `sitemap.ts`, and `robots.ts`.
- Run an accessibility and performance pass.
- Remove the temporary `/design` route and the demo footer note only when the
  owner confirms real data is in place.

### Phase 3 — Admin panel UI

**Goal:** A private admin interface for the owner, built on a mocked service
first.

**Tasks:**

- `/admin` route group, `noindex`, separate shell, denser neutral design.
- Login screen UI (not yet wired to a real provider if Phase 4 is separate).
- Dashboard with real counts from the current data source, not fake charts.
- Products list, search, create, edit, archive.
- Categories management.
- Inventory/stock adjustments with an audit trail UI.
- Orders/enquiries inbox.
- Site settings: contact details, hours, announcement text.
- Image upload UI (storage wiring in Phase 4).
- Role-aware navigation placeholders.
- Admin must not be linked from the storefront.

### Phase 4 — Supabase and live data

**Goal:** Replace static data with a real backend.

**Tasks:**

- Create Supabase project, schema, and migrations for categories, products,
  product images, orders, order items, enquiries, settings, admin profiles, and
  audit logs.
- Enable Row Level Security on every table and test policies.
- Create a public storage bucket for product images with size/type limits.
- Build server-side repositories and swap `ProductService` to Supabase.
- Seed the database from the sample catalogue.
- Implement real admin authentication, password reset, and role checks
  server-side.
- Keep service-role keys server-only.
- Add revalidation and pagination.
- Test RLS from a non-admin session.
- Document backup and restore steps.

### Phase 5 — QA and launch

**Goal:** Safe production launch.

**Tasks:**

- Cross-browser and device testing (Chrome, Edge, Firefox, Safari; 360-1440px).
- Lighthouse mobile targets: performance 90+, accessibility 95+, best practices
  95+, SEO 95+ where realistically achievable.
- Verify slow-network behaviour and image loading.
- Full keyboard and screen-reader pass.
- Security pass: no secrets in client bundles, security headers, form abuse
  limits, RLS verification.
- Final content and legal review: privacy, returns, warranty, delivery, payment
  wording, all owner-approved.
- Deploy to the chosen host, connect the domain, set production env vars.
- Add monitoring/error reporting if approved.
- Hand over admin credentials securely and write a one-page owner guide.
- Post-launch smoke test on real devices.

**Phase gates:** At the end of every phase, stop and report. Do not roll into
the next phase silently.

---

## 12. Phase 1 acceptance criteria

The phase is not complete until every item is true.

### Visual

- [ ] The real Ganza logo is used in the header and footer without distortion.
- [ ] Yellow and purple are clearly present but balanced; yellow is not the page
      background and is never behind white body text.
- [ ] The page base is warm cream, not stark white or cold grey.
- [ ] Serif display headings and sans body text render correctly.
- [ ] The layout does not resemble KING's navy/white, bordered-card, split-hero
      design.
- [ ] At least one consistent signature detail (price-tag motif) appears across
      badges/labels.
- [ ] No gradients, glassmorphism, neon, floating blobs, or 3D shapes.
- [ ] No fake testimonials, statistics, reviews, partner logos, team photos, or
      press mentions.
- [ ] Section spacing, radii, icon sizes, and type sizes are consistent.
- [ ] Every section has a clear purpose; nothing is duplicated for filler.

### Functional

- [ ] Home, shop, all six categories, product detail, about, and contact pages
      render without errors.
- [ ] Search filters products by name, brand, and category.
- [ ] Category and brand filters can be combined; clearing works; result count
      updates.
- [ ] Sorting works for featured, price ascending, price descending, and name.
- [ ] Active filter chips can be removed individually and all at once.
- [ ] Product cards link to the correct product page.
- [ ] Add to cart works from cards and product pages.
- [ ] Cart drawer opens, traps focus, closes on Escape/overlay, and locks body
      scroll.
- [ ] Quantity stepper respects stock and removes items at zero.
- [ ] Subtotal is calculated correctly.
- [ ] Out-of-stock products cannot be added.
- [ ] Empty cart, empty search, and 404 states are designed and useful.
- [ ] Mobile menu, mobile filters, and accordions are keyboard accessible.
- [ ] WhatsApp CTAs only link out when a number is configured; otherwise they
      show a clear notice.
- [ ] Enquiry form validates required fields and never claims a message was sent
      when no transport exists.

### Responsive and accessibility

- [ ] No horizontal scroll at 320px, 360px, 768px, 1024px, 1280px, 1440px.
- [ ] Touch targets are at least 40x40px.
- [ ] One H1 per page; heading order is logical.
- [ ] Skip link, visible focus ring, labelled inputs, alt text, and semantic
      landmarks are present.
- [ ] Colour contrast meets WCAG AA for body text and UI labels.
- [ ] Reduced-motion preference disables non-essential animation.
- [ ] Keyboard-only navigation can reach and operate all controls.

### Images and content

- [ ] All product images are local, relevant, representative, and free of
      watermarks/text/competitor logos.
- [ ] No image is obviously AI-generated or shows the wrong product type.
- [ ] `public/images/CREDITS.md` lists sources and licenses.
- [ ] Every image has meaningful alt text.
- [ ] Sample catalogue is clearly marked as demo content in code and in the
      footer.
- [ ] No invented contact details, addresses, hours, delivery claims, warranty
      terms, or social links.
- [ ] Copy is plain, specific, and free of banned AI-marketing phrases.

### Code and build

- [ ] `npm run lint` passes.
- [ ] `npm run typecheck` passes (add the script if missing).
- [ ] `npm run build` passes.
- [ ] `npm run dev` loads without console errors or hydration warnings.
- [ ] No admin/auth/database/API code or dependencies were added.
- [ ] No unused dependencies, dead code, `any`, or console logs.
- [ ] README has correct install/run/build commands and Phase 1 status.
- [ ] `.env.local` is ignored; `.env.example` is committed.
- [ ] The compiled CSS contains real utilities (see section 13).

---

## 13. Verification commands

```bash
npm install
npm run dev
npm run lint
npm run typecheck
npm run build
```

Then check the production output:

```bash
npm run start
```

Open `http://localhost:3000` and walk every route on desktop and mobile widths.

### Known environment pitfall (from the KING build)

On Windows, the Tailwind v4 native scanner package can be missing or invalid.
The page then renders unstyled. Before blaming CSS, verify the compiled output
contains utilities:

```powershell
$css = Get-ChildItem .next/static/chunks -Filter '*.css' | Select-Object -First 1
$text = Get-Content $css.FullName -Raw
"CSS size: $($css.Length)"
".grid: $($text.Contains('.grid'))"
".bg-cream: $($text.Contains('.bg-cream'))"
".text-ink: $($text.Contains('.text-ink'))"
```

If the CSS is tiny and the utilities are missing, repair the Tailwind oxide
native package for the current platform, reinstall, and repeat. Do not add
`@source` hacks until the scanner itself is proven healthy.

---

## 14. Copy bank (starting point, not final)

Use calm, specific language. Avoid hype.

### Hero

- H1: **Everyday technology, chosen with care.**
- Alternative: **Good tech, honest advice.**
- Alternative: **Phones, computers, and gear that fit real life.**
- Sub: "Shop phones, computers, audio, and creator gear from a team that takes
  the time to help you choose. Clear prices, straightforward advice, and support
  after the sale."
- Primary CTA: `Browse the shop`
- Secondary CTA: `Chat on WhatsApp` (only when configured)
- Reassurance row: `Straightforward advice` / `Clear product details` /
  `Support after the sale`

### Section headings

- `Find what fits`
- `Picked for everyday use`
- `For creators and makers`
- `Help after the sale`
- `A local shop you can actually talk to`
- `Come in, or ask us first`

### Category descriptions

- **Computers:** "Laptops, desktops, monitors, and the everyday accessories that
  keep them useful."
- **Phones & Tablets:** "Phones and tablets for work, study, and everyday life."
- **Audio & Speakers:** "Speakers, headphones, and earbuds for music, calls, and
  everything between."
- **Power & Charging:** "Chargers, cables, and power banks that keep your devices
  ready."
- **Cases & Protection:** "Covers, screen protection, sleeves, and bags that
  protect what you carry."
- **Creator Gear:** "Lighting, microphones, and support gear for cleaner photos,
  videos, and streams."

### Banned phrases

Do not use: elevate, unleash, revolutionise, seamlessly, cutting-edge,
game-changing, next-level, transform your world, unlock your potential,
"the future of electronics", "trusted by thousands", "premium experience",
"curated collection of cutting-edge solutions".

---

## 15. Open questions and assumptions

The agent must not invent answers. Collect these in `DECISIONS.md` and ask the
owner at the end of Phase 1.

1. Exact business name styling: "Ganza Electronics" or "GANZA Electronics"?
2. Location/city and full shop address (for contact and SEO).
3. WhatsApp number, phone number, and email.
4. Business hours.
5. Delivery zones, fees, and timelines.
6. Warranty and returns policy.
7. Payment methods accepted (cash, mobile money, bank transfer, card).
8. Whether the business offers repairs, installation, or only retail.
9. Real social media links, if any.
10. Currency confirmation (assumed RWF for Phase 1).
11. Preferred domain and hosting.
12. Whether English only or English + Kinyarwanda later.
13. Real product categories and priority brands for launch.
14. Which sample products may be replaced first with real inventory.

Until confirmed:

- Show "To be confirmed" for missing contact details.
- Do not create fake contact links.
- Do not promise delivery, warranty, or payment terms.
- Keep the demo note in the footer.

---

## 16. Required report at the end of Phase 1

Reply with:

1. **What was built** — routes, sections, components, interactions.
2. **Design decisions** — palette derived from the logo, type choices, signature
   detail, how the design differs from KING.
3. **Sample catalogue** — category counts, product count, image sources and
   credits file path.
4. **Verification** — results of `lint`, `typecheck`, `build`, and the CSS
   utility check. Include the exact commands used.
5. **Accessibility and responsiveness** — what was tested and any known gaps.
6. **Placeholders** — every unconfirmed business detail currently shown as
   "To be confirmed".
7. **Open questions** — the list from section 15, with recommended defaults.
8. **What was intentionally not built** — admin, auth, backend, payments.
9. **Next phase preview** — one short paragraph on Phase 2.
10. **How to run** — exact install, dev, and build commands.

Do not claim a check passed if you did not run it. Do not hide build warnings.
Do not start Phase 2 without approval.

---

## 17. Kickoff message (use this when starting a new agent session)

> Build the Ganza Electronics storefront described in `MIRROR.md`. Work in a new
> repository, not the KING repo. Execute **Phase 0 and Phase 1 only**: a
> complete storefront UI using static sample data and representative local stock
> images. Do not build an admin panel, authentication, database, API routes, or
> payments. The owner's logo is in the project root; use it and do not recreate
> it. Yellow and purple brand palette, calm warm design, clearly different from
> KING's navy look. Follow every acceptance criterion. When finished, stop and
> send the Phase 1 report.
