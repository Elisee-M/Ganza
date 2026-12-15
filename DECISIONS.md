# DECISIONS.md

Decisions, assumptions, and open questions for the storefront build
(Phase 0 + Phase 1 per `MIRROR.md`, rebranded below).

## Rebrand: Ganza Electronics → HMARC (2026-12-15)

- The owner replaced the shop identity: **HMARC — Computer Sales &
  Accessories**, contact **07877744131** (used for both phone and
  WhatsApp; displayed as +250 787 774 431).
- New logo supplied at the project root (`HMARC Eco-Tech Computer
  Logo.png`, 2172×724). Colours sampled from it: navy `#0A255A`,
  green `#2DA21C`. Palette tokens were remapped to navy/green
  (accent brightened to `#35B322` for WCAG AA on navy/ink).
- App assets derived from the supplied logo without redrawing:
  `public/brand/hmarcs-logo.png` (full lockup, footer),
  `public/brand/hmarcs-mark.png` (cropped monitor/leaf icon, header),
  `app/icon.png` (favicon).
- Catalogue structure, routes, location (Musanze, Rwanda), 24/7 hours,
  pickup-only and retail-only copy are unchanged. Featured picks were
  switched to a computer-focused set of eight.
- **Reversibility:** the complete Ganza version is preserved at git tag
  `ganza-final` (and on branch `master` history). The rebrand was made
  on branch `hmarcs` as one big commit, then merged to `master` for
  deployment. Restore Ganza with `git checkout ganza-final`, or reset
  `master` to that tag and push.

## Logo (Phase 0 check)

- The brief expected `logo.png` in the project root. The owner supplied
  `ganza-logo.png` (full lockup) and `ganza-icon.svg` (the "G" mark).
  Both are used as-is; nothing was redrawn or recoloured.
- App assets: `public/brand/ganza-logo.png`, `public/brand/ganza-mark.svg`.
  Favicon: `app/icon.svg` (copy of the owner's mark).
- Colours measured from the files: purple `#5B1E8C`, yellow `#F2C500`.
  The fallback palette in `MIRROR.md` §5.2 was adjusted to match:
  `--color-plum: #5b1e8c`, `--color-yellow: #f2c500` (ink/plum-deep,
  yellow-deep, and soft tints derived from those two).
- Header uses the mark + a small wordmark ("Ganza / ELECTRONICS") because
  the full lockup is square and its text would be illegible at 40px.
  The wordmark stacks the name in Fraunces, echoing the logo's serif.
- Footer places the full logo on a cream plaque: the supplied logo is dark
  purple/yellow on transparency, and its yellow "ELECTRONICS" bar is not
  readable directly on the purple footer background.

## Owner-confirmed details (2026-12-10)

- **Location:** Musanze, Rwanda (no street address supplied yet; use this
  short form everywhere on the site).
- **WhatsApp:** 0791725886 → `250791725886` for `wa.me` links.
- **Phone:** +250 788 254 690.
  - Assumption: numbers assigned in the order listed by the owner
    (first = WhatsApp, second = phone). Swap the two defaults in
    `lib/config/site.ts` if reversed.
- **Hours:** open 24/7.
- **Delivery:** none yet — pickup in store only.
- **Warranty:** no warranty page yet; warranty/returns wording being prepared.
- **Business type:** retail only (no repair/installation service claimed).
- **Social links:** to be confirmed later — none shown.
- **Currency:** RWF (confirmed).
- **Domain:** none yet — `NEXT_PUBLIC_SITE_URL` stays empty for now.
- **Language:** English only (confirmed).

These are coded as env-overridable defaults in `lib/config/site.ts`, so
WhatsApp CTAs, the cart order message, footer, and contact page use the
real numbers today, while hosting can override them via `.env` later.
No email address was supplied, so email still shows "To be confirmed".
Payment methods were not clearly specified ("all that payments") and are
**not** listed anywhere on the site until confirmed.

## Assumptions made for Phase 1

1. **Currency RWF** — confirmed by owner; single constant in
   `lib/config/site.ts`.
2. **Contact details** — see owner-confirmed section above. Email is the
   only contact detail still missing.
3. **No delivery, no warranty page, no payment promises** — copy says
   pickup only, warranty information being prepared, payment methods
   confirmed in shop. Product accordions repeat this honestly.
4. **Language: English only** — confirmed by owner.
5. **Shop name styling:** "Ganza Electronics" in copy; the logo itself
   reads "GANZA". Header wordmark uses title case.
6. **Cart is in-memory only** (resets on refresh) per brief §11 Phase 1.
   Persistence is Phase 2.
7. **Enquiry form** validates client-side and prepares a WhatsApp message;
   without a configured number it says nothing was sent.
8. **Fonts self-hosted** via `@fontsource-variable/fraunces` and
   `@fontsource-variable/manrope` so the build works without Google Fonts
   network access. CSS variables in `globals.css` keep the same font names
   and fallbacks the brief specifies.
9. **`/design` route** exists as the brief's optional temporary style
   guide. It is not linked from navigation and carries `noindex`.
10. **Header search** links to `/shop?focus=search`, which focuses the
    search field (the brief's "links to /shop and focuses" behaviour).

## Image sourcing

- Sources: CC0 / commercially usable stock via OpenVerse-indexed
  repositories (StockSnap, RawPixel, Wikimedia Commons, WordPress.org
  photos). Every chosen image was visually inspected on contact sheets for
  watermarks, competitor branding, wrong product type, and AI artifacts.
- Product photos are representative of the product type, not necessarily
  the exact model; alt text says so. See `public/images/CREDITS.md`.
- Unsplash/Pexels direct pages returned 403 in this environment; OpenVerse
  originals were used instead. The catalogue stays honest either way.

## Intentionally not built (Phase 1 scope)

Admin panel, authentication, database/Supabase, API routes, server actions,
payments/checkout, real reviews/testimonials, blog, dark mode,
multi-language, PWA, live chat, analytics. None of these exist in the
codebase, dependencies, or routes.

## Open questions for the owner (from MIRROR.md §15)

Answered 2026-12-10: location (Musanze, Rwanda), WhatsApp and
phone numbers, 24/7 hours, no delivery yet, no warranty page yet, retail
only, RWF, English only, no domain yet, social links later.

Still open:

1. Exact street address / meeting point in Musanze (for a future map).
2. Email address (currently "To be confirmed").
3. Payment methods accepted (cash, mobile money, bank transfer, card) —
   the owner's note on payments was unclear, so none are listed yet.
4. Warranty and returns policy wording (page being prepared).
5. WhatsApp/phone assignment check: confirm 0791725886 is WhatsApp and
   +250 788 254 690 is the phone number (assumed from listing order).
6. Real social media links, when ready.
7. Preferred domain and hosting, when ready.
8. Real priority brands/categories for launch inventory.
9. Which sample products to replace first with real stock photos/prices?

Until then: keep the demo footer note (sample prices/stock), pickup-only
copy, and no payment-method claims.
