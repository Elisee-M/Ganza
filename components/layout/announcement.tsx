import { ArrowRight, Phone } from "lucide-react";
import { Container } from "@/components/ui/container";
import { hasWhatsApp, whatsappLink } from "@/lib/config/site";

export function Announcement() {
  const waHref = whatsappLink();

  return (
    <div className="bg-plum text-cream">
      <Container className="flex min-h-9 flex-wrap items-center justify-between gap-x-4 gap-y-1 py-1.5">
        <p className="text-[0.72rem] font-medium tracking-[0.06em] text-cream/90">
          Computers · Accessories · Audio · Creator gear · Open 24/7 in Musanze
        </p>
        {hasWhatsApp && waHref ? (
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 text-[0.72rem] font-semibold text-yellow transition-opacity hover:opacity-80 sm:inline-flex"
          >
            <Phone className="size-3.5" strokeWidth={1.75} aria-hidden="true" />
            Chat on WhatsApp
            <ArrowRight className="size-3.5" strokeWidth={1.75} aria-hidden="true" />
          </a>
        ) : null}
      </Container>
    </div>
  );
}
