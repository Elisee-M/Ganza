import Link from "next/link";
import { Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { Container } from "@/components/ui/container";
import { buttonStyles } from "@/components/ui/button";
import {
  hasWhatsApp,
  orPlaceholder,
  siteConfig,
  whatsappLink,
} from "@/lib/config/site";

export function ContactCta() {
  const waHref = whatsappLink();

  return (
    <section className="py-14 sm:py-16 lg:py-20">
      <Container>
        <div className="rounded-media bg-lilac px-6 py-10 sm:px-10 sm:py-12 lg:px-14">
          <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:gap-16">
            <div>
              <p className="eyebrow text-plum">Visit or message</p>
              <h2 className="display-section mt-3">Come in, or ask us first.</h2>
              <p className="mt-4 max-w-lg text-base leading-relaxed text-muted">
                If you want to check stock, compare two models, or ask whether a
                charger will work with your laptop, send us a message. We will
                answer as clearly as we can.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                {hasWhatsApp && waHref ? (
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonStyles({ size: "lg" })}
                  >
                    <MessageCircle className="size-4" strokeWidth={1.75} aria-hidden="true" />
                    Chat on WhatsApp
                  </a>
                ) : null}
                <Link
                  href="/contact"
                  className={buttonStyles({
                    variant: hasWhatsApp ? "secondary" : "primary",
                    size: "lg",
                  })}
                >
                  Send an enquiry
                </Link>
              </div>
            </div>

            <ul className="space-y-4 text-sm text-ink">
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 size-4 shrink-0 text-plum" strokeWidth={1.75} aria-hidden="true" />
                <div>
                  <p className="text-xs uppercase tracking-[0.12em] text-muted">Phone</p>
                  <p className="mt-0.5 font-medium">
                    {orPlaceholder(siteConfig.phone)}
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-plum" strokeWidth={1.75} aria-hidden="true" />
                <div>
                  <p className="text-xs uppercase tracking-[0.12em] text-muted">Address</p>
                  <p className="mt-0.5 font-medium">
                    {orPlaceholder(siteConfig.address)}
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 size-4 shrink-0 text-plum" strokeWidth={1.75} aria-hidden="true" />
                <div>
                  <p className="text-xs uppercase tracking-[0.12em] text-muted">Opening hours</p>
                  <p className="mt-0.5 font-medium">
                    {orPlaceholder(siteConfig.hours)}
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
