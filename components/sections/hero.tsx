import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/container";
import { PriceTag } from "@/components/ui/price-tag";
import { buttonStyles } from "@/components/ui/button";
import { hasWhatsApp, whatsappLink } from "@/lib/config/site";

const reassurance = [
  "Straightforward advice",
  "Clear product details",
  "Support after the sale",
];

export function Hero() {
  const waHref = whatsappLink();

  return (
    <section className="pt-10 pb-12 sm:pt-14 sm:pb-16">
      <Container>
        <div className="max-w-3xl">
          <p className="eyebrow text-plum">
            HMARC · Musanze, Rwanda
          </p>
          <h1 className="display-hero mt-4">
            Computers and accessories, chosen with care.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
            Buy laptops, desktops, monitors, and the accessories that go with
            them, from a team that takes the time to help you choose. Clear
            prices, straightforward advice, and support after the sale.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              href="/shop"
              className={buttonStyles({ size: "lg", className: "group" })}
            >
              Browse the shop
              <ArrowRight
                className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </Link>
            {hasWhatsApp && waHref ? (
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonStyles({ variant: "secondary", size: "lg" })}
              >
                <MessageCircle className="size-4" strokeWidth={1.75} aria-hidden="true" />
                Chat on WhatsApp
              </a>
            ) : (
              <Link
                href="/contact"
                className={buttonStyles({ variant: "secondary", size: "lg" })}
              >
                Contact us
              </Link>
            )}
          </div>
        </div>

        <div className="relative mt-10 sm:mt-12">
          <div className="relative h-[340px] overflow-hidden rounded-media bg-cream sm:h-[440px] lg:h-[500px]">
            <Image
              src="/images/hero/desk-setup.jpg"
              alt="A calm desk with a laptop, phone, and speaker in warm light"
              fill
              priority
              sizes="(min-width: 1180px) 1100px, 100vw"
              className="object-cover"
            />
            <div className="absolute bottom-4 left-4 right-4 sm:right-auto sm:max-w-sm">
              <div className="rounded-[14px] bg-paper px-4 py-3 sm:px-5 sm:py-4">
                <p className="text-sm font-semibold text-ink">
                  A shelf of sensible choices
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-muted">
                  Laptops, monitors, chargers, and the small things that make
                  them work together.
                </p>
              </div>
            </div>
          </div>
          <PriceTag className="absolute right-4 top-4 max-w-[calc(100%-2rem)] -rotate-2 text-xs sm:right-6 sm:top-6 sm:text-sm">
            New arrivals · Ask us what is in stock
          </PriceTag>
        </div>

        <ul className="mt-8 grid gap-4 border-t border-line pt-6 sm:grid-cols-3 sm:gap-6">
          {reassurance.map((item) => (
            <li key={item} className="flex items-center gap-2.5 text-sm text-ink">
              <span className="grid size-6 place-items-center rounded-full bg-yellow-soft text-success">
                <Check className="size-3.5" strokeWidth={2.5} aria-hidden="true" />
              </span>
              {item}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
