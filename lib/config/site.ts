/**
 * Storefront configuration.
 *
 * Business details are env-driven (see .env.example) with owner-confirmed
 * defaults below, so the shop's real phone, WhatsApp, location, and hours
 * show even before hosting env vars are set. Any detail without a default
 * renders as "To be confirmed" (or hides its link) instead of being invented.
 *
 * Owner-confirmed 2026-12-10: Musanze District, Rwanda; WhatsApp
 * 0791725886; phone +250 788 254 690; open 24/7; RWF; retail only.
 * (Order assumed as listed: first number WhatsApp, second phone.)
 */

const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "";
const rawWhatsApp =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "250791725886";

export const siteConfig = {
  name: "Ganza Electronics",
  shortName: "Ganza",
  tagline: "Everyday technology, chosen with care.",
  description:
    "Phones, computers, audio, power, protection, and creator gear from a local electronics shop. Clear prices, straightforward advice, and support after the sale.",
  siteUrl: rawSiteUrl.replace(/\/$/, ""),
  currency: "RWF" as const,
  whatsapp: rawWhatsApp.replace(/\D/g, ""),
  phone: process.env.NEXT_PUBLIC_PHONE_NUMBER || "+250 788 254 690",
  email: process.env.NEXT_PUBLIC_EMAIL ?? "",
  address:
    process.env.NEXT_PUBLIC_SHOP_ADDRESS || "Musanze District, Rwanda",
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
