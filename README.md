# Ganza Electronics

A calm, warm storefront for a local electronics shop — phones, computers,
audio, power, protection, and creator gear. This repository contains the
Phase 1 storefront UI only: static sample data, no backend, no accounts,
no payments, no admin panel. See `MIRROR.md` for the full build brief and
`DECISIONS.md` for design and product decisions.

> **Sample catalogue.** Product names, prices, stock levels, and photography
> in this repository are representative sample content for review. They are
> not live inventory. The footer says so, and `lib/data/products.ts` is
> headed `SAMPLE / DEMONSTRATION DATA ONLY`.

## Run it

Requires Node.js 20.19+ or 22.13+ (Tailwind CSS v4) and npm.

```bash
npm install
npm run dev        # http://localhost:3000
```

Other commands:

```bash
npm run lint       # ESLint
npm run typecheck  # TypeScript strict check
npm test           # Vitest unit tests (catalogue queries, formatting, URL filters)
npm run build      # production build
npm run start      # serve the production build
```

## Routes

| Route                  | What it is                                   |
| ---------------------- | -------------------------------------------- |
| `/`                    | Home: hero, category rail, featured picks, creator corner, services, about preview, contact CTA |
| `/shop`                | All products with search, filters, and sorting (shareable URL state) |
| `/shop/[category]`     | One of `computers`, `phones`, `audio`, `power`, `protection`, `creator` |
| `/product/[slug]`      | Product detail with specs, stock state, and add-to-cart |
| `/about`               | About the shop                               |
| `/contact`             | Contact details and a WhatsApp-ready enquiry form |
| `/design`              | Temporary internal style guide (not linked; removed in Phase 2) |
| everything else        | Styled 404                                   |

The cart lives in React state only and resets on refresh (Phase 2 adds
persistence). Ordering is WhatsApp-assisted: the cart and product pages
build a `wa.me` message to the shop's confirmed WhatsApp number
(0791725886). Pickup is in Musanze District; there is no delivery yet and
no online checkout.

## Configuration

Copy `.env.example` to `.env.local` and fill in confirmed business details:

```text
NEXT_PUBLIC_SITE_URL=
NEXT_PUBLIC_WHATSAPP_NUMBER=   # digits only, international, no "+"
NEXT_PUBLIC_PHONE_NUMBER=
NEXT_PUBLIC_EMAIL=
NEXT_PUBLIC_SHOP_ADDRESS=
NEXT_PUBLIC_SHOP_HOURS=
```

Owner-confirmed defaults are coded in `lib/config/site.ts` (WhatsApp,
phone +250 788 254 690, Musanze District Rwanda, open 24/7) and env vars
override them. The email address has not been supplied yet, so email
renders as "To be confirmed"; no other contact detail is invented.

## Project status

| Phase | Scope | Status |
| ----- | ----- | ------ |
| 0 | Foundation: project, logo, palette, type, primitives | Done |
| 1 | Storefront UI with static sample data | Done |
| 2 | Behaviour: cart persistence, WhatsApp ordering, tests, SEO | Not started |
| 3 | Admin panel UI | Not started |
| 4 | Supabase live data | Not started |
| 5 | QA and launch | Not started |

Do not start Phase 2 without owner approval. See `MIRROR.md` section 11.

## Structure

```text
app/                  routes, layout, global styles
components/
  ui/                 Button, Container, Badge, PriceTag, Input, Select,
                      Drawer, QuantityStepper, SectionHeading, Breadcrumbs, Disclosure
  layout/             header, announcement, mobile menu, footer, logo, skip link
  sections/           home page sections
  catalog/            product card/grid, search, filters, sort, purchase, enquiry form
  cart/               cart context, drawer, button
lib/
  config/             site config (env-driven), navigation
  data/               categories, sample products
  services/           pure catalogue queries (filter/search/sort)
  types/              shared TypeScript types
  utils/              formatting, URL filter state, class names
public/
  brand/              owner logo files used by the app
  images/             local photography + CREDITS.md
```

## Design notes

- Palette derived from the owner's logo: purple `#5B1E8C`, yellow `#F2C500`,
  on a warm cream base (`app/globals.css`).
- Fraunces (display serif) + Manrope (UI sans), self-hosted via Fontsource.
- Signature detail: a notched price-tag motif (`PriceTag`, `Badge` notch).
- Multipage layout, 6-up category rail, one deep-purple creator band —
  deliberately different from the KING reference site.

## Images

Photography is local under `public/images/` (hero, categories, products,
about). Every image is listed in `public/images/CREDITS.md` with its source
and license. Images are representative of the product type; replace with
real product photos before launch.
