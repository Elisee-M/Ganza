/**
 * Storefront configuration.
 *
 * Business details are env-driven (see .env.example) with owner-confirmed
 * defaults below, so the shop's real phone, WhatsApp, location, and hours
 * show even before hosting env vars are set. Any detail without a default
 * renders as "To be confirmed" (or hides its link) instead of being invented.
 *
 * HMARC (from 2026-12-15; previously Ganza Electronics, preserved at
 * git tag `ganza-final` / branch `master`): Musanze, Rwanda; contact
 * 07877744131 for both phone and WhatsApp; open 24/7; RWF; retail only.
 */

const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "";
const rawWhatsApp =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "250787774431";

export const siteConfig = {
  name: "HMARC",
  shortName: "HMARC",
  tagline: "Computer sales and accessories, chosen with care.",
  description:
    "Computer sales and accessories in Musanze, Rwanda — laptops, desktops, monitors, chargers, cases, audio, and creator gear. Clear prices, straightforward advice, and support after the sale.",
  siteUrl: rawSiteUrl.replace(/\/$/, ""),
  currency: "RWF" as const,
  whatsapp: rawWhatsApp.replace(/\D/g, ""),
  phone: process.env.NEXT_PUBLIC_PHONE_NUMBER || "+250 787 774 431",
  email: process.env.NEXT_PUBLIC_EMAIL ?? "",
  address:
    process.env.NEXT_PUBLIC_SHOP_ADDRESS || "Musanze, Rwanda",
  hours: process.env.NEXT_PUBLIC_SHOP_HOURS || "Open 24/7",
} as const;

export const hasWhatsApp = siteConfig.whatsapp.length > 0;

/** Build an international wa.me link, or return null when unconfigured. */
export function whatsappLink(message?: string): string | null {
  if (!hasWhatsApp) return null;
  const base = `https://wa.me/${siteConfig.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const placeholder = "To be confirmed" as const;

export function orPlaceholder(value: string): string {
  return value.trim().length > 0 ? value : placeholder;
}
