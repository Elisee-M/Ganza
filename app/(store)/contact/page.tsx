import type { Metadata } from "next";
import {
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Container } from "@/components/ui/container";
import { EnquiryForm } from "@/components/catalog/enquiry-form";
import { buttonStyles } from "@/components/ui/button";
import {
  hasWhatsApp,
  orPlaceholder,
  siteConfig,
  whatsappLink,
} from "@/lib/config/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Ganza Electronics about stock, prices, setup advice, or after-sales support. Phone, WhatsApp, email, and enquiry form.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const waHref = whatsappLink();

  return (
    <Container className="py-10 sm:py-14">
      <Breadcrumbs
        items={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />

      <div className="mt-6 max-w-2xl">
        <p className="eyebrow text-plum">Contact</p>
        <h1 className="display-section mt-2">Come in, or ask us first.</h1>
        <p className="mt-3 text-base leading-relaxed text-muted">
          Ask about a product, check whether something is in stock, or get a
          second opinion before you buy. Messages are answered during shop hours.
        </p>
      </div>

      <div className="mt-9 grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
        <div className="space-y-6">
          <div className="rounded-card border border-line bg-paper p-6">
            <h2 className="font-sans text-sm font-semibold uppercase tracking-[0.12em] text-plum">
              Shop details
            </h2>
            <ul className="mt-5 space-y-5 text-sm">
              <li className="flex gap-3">
                <Phone className="mt-0.5 size-4 shrink-0 text-plum" strokeWidth={1.75} aria-hidden="true" />
                <div>
                  <p className="text-xs uppercase tracking-[0.12em] text-muted">
                    Phone
                  </p>
                  <p className="mt-0.5 font-medium text-ink">
                    {orPlaceholder(siteConfig.phone)}
                  </p>
                </div>
              </li>
              <li className="flex gap-3">
                <MessageCircle className="mt-0.5 size-4 shrink-0 text-plum" strokeWidth={1.75} aria-hidden="true" />
                <div>
                  <p className="text-xs uppercase tracking-[0.12em] text-muted">
                    WhatsApp
                  </p>
                  {hasWhatsApp && waHref ? (
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 inline-block font-medium text-plum underline-offset-4 hover:underline"
                    >
                      Message the shop
                    </a>
                  ) : (
                    <p className="mt-0.5 font-medium text-ink">
                      {orPlaceholder("")}
                    </p>
                  )}
                </div>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 size-4 shrink-0 text-plum" strokeWidth={1.75} aria-hidden="true" />
                <div>
                  <p className="text-xs uppercase tracking-[0.12em] text-muted">
                    Email
                  </p>
                  {siteConfig.email ? (
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="mt-0.5 inline-block break-all font-medium text-plum underline-offset-4 hover:underline"
                    >
                      {siteConfig.email}
                    </a>
                  ) : (
                    <p className="mt-0.5 font-medium text-ink">
                      {orPlaceholder("")}
                    </p>
                  )}
                </div>
              </li>
              <li className="flex gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-plum" strokeWidth={1.75} aria-hidden="true" />
                <div>
                  <p className="text-xs uppercase tracking-[0.12em] text-muted">
                    Address
                  </p>
                  <p className="mt-0.5 font-medium text-ink">
                    {orPlaceholder(siteConfig.address)}
                  </p>
                </div>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 size-4 shrink-0 text-plum" strokeWidth={1.75} aria-hidden="true" />
                <div>
                  <p className="text-xs uppercase tracking-[0.12em] text-muted">
                    Opening hours
                  </p>
                  <p className="mt-0.5 font-medium text-ink">
                    {orPlaceholder(siteConfig.hours)}
                  </p>
                </div>
              </li>
            </ul>
          </div>

          {hasWhatsApp && waHref ? (
            <div className="rounded-card bg-plum p-6 text-cream">
              <h2 className="font-display text-xl font-semibold">
                WhatsApp is usually the quickest
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-cream/80">
                Send a photo of the device or the model number, and we can answer
                more accurately.
              </p>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonStyles({ className: "mt-4 w-full" })}
              >
                <MessageCircle className="size-4" strokeWidth={1.75} aria-hidden="true" />
                Chat on WhatsApp
              </a>
            </div>
          ) : (
            <div className="rounded-card border border-line bg-lilac/60 p-6 text-sm leading-relaxed text-muted">
              <p className="font-semibold text-ink">
                Contact details are being confirmed.
              </p>
              <p className="mt-2">
                The shop&apos;s phone number, WhatsApp number, email, address, and
                hours will be published here before launch. Directions can then be
                shared on WhatsApp.
              </p>
            </div>
          )}

          <p className="text-xs leading-relaxed text-muted">
            Exact directions are shared on WhatsApp — message us and we will
            point you to the shop in Musanze District. There is no embedded
            map yet.
          </p>
        </div>

        <div className="rounded-card border border-line bg-paper p-6 sm:p-8">
          <h2 className="font-display text-2xl font-semibold">Send an enquiry</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Fill this in and we will prepare a WhatsApp message for you to review
            and send.
          </p>
          <div className="mt-6">
            <EnquiryForm />
          </div>
        </div>
      </div>
    </Container>
  );
}
