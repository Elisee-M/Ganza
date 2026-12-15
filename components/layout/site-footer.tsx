import Link from "next/link";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Logo } from "@/components/layout/logo";
import { footerQuickLinks, footerShopLinks } from "@/lib/config/navigation";
import {
  hasWhatsApp,
  orPlaceholder,
  siteConfig,
  whatsappLink,
} from "@/lib/config/site";

export function SiteFooter() {
  const waHref = whatsappLink();
  const year = new Date().getFullYear();

  return (
    <footer className="mt-16 bg-plum text-cream sm:mt-24">
      <Container className="py-14 lg:py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_0.8fr_1fr]">
          <div>
            <Logo variant="footer" />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-cream/80">
              Computer sales and accessories in Musanze, Rwanda. Laptops,
              desktops, monitors, and everyday accessories. We take the time
              to help you choose.
            </p>
          </div>

          <nav aria-labelledby="footer-shop-heading">
            <h2
              id="footer-shop-heading"
              className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-yellow"
            >
              Shop
            </h2>
            <ul className="mt-4 space-y-2.5">
              {footerShopLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-cream/85 transition-colors hover:text-yellow"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="footer-links-heading">
            <h2
              id="footer-links-heading"
              className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-yellow"
            >
              Quick links
            </h2>
            <ul className="mt-4 space-y-2.5">
              {footerQuickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-cream/85 transition-colors hover:text-yellow"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-yellow">
              Contact
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-cream/85">
              <li className="flex gap-2.5">
                <Phone className="mt-0.5 size-4 shrink-0 text-yellow" strokeWidth={1.75} aria-hidden="true" />
                <span>{orPlaceholder(siteConfig.phone)}</span>
              </li>
              <li className="flex gap-2.5">
                <MessageCircle className="mt-0.5 size-4 shrink-0 text-yellow" strokeWidth={1.75} aria-hidden="true" />
                {hasWhatsApp && waHref ? (
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-yellow"
                  >
                    WhatsApp the shop
                  </a>
                ) : (
                  <span>WhatsApp: {orPlaceholder("")}</span>
                )}
              </li>
              <li className="flex gap-2.5">
                <Mail className="mt-0.5 size-4 shrink-0 text-yellow" strokeWidth={1.75} aria-hidden="true" />
                {siteConfig.email ? (
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="break-all transition-colors hover:text-yellow"
                  >
                    {siteConfig.email}
                  </a>
                ) : (
                  <span>Email: {orPlaceholder("")}</span>
                )}
              </li>
              <li className="flex gap-2.5">
                <MapPin className="mt-0.5 size-4 shrink-0 text-yellow" strokeWidth={1.75} aria-hidden="true" />
                <span>{orPlaceholder(siteConfig.address)}</span>
              </li>
              <li className="flex gap-2.5">
                <Clock className="mt-0.5 size-4 shrink-0 text-yellow" strokeWidth={1.75} aria-hidden="true" />
                <span>{orPlaceholder(siteConfig.hours)}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-cream/15 pt-6">
          <p className="max-w-3xl text-xs leading-relaxed text-cream/70">
            Sample catalogue for review. Product availability, prices, and
            contact details will be confirmed before launch. Product names and
            brands belong to their respective owners; HMARC is not an
            authorised dealer.
          </p>
          <p className="mt-4 text-xs text-cream/60">
            © {year} HMARC. All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
}
