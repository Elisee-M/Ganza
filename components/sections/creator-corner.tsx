import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { buttonStyles } from "@/components/ui/button";
import { getProductBySlug } from "@/lib/services/product-service";
import { formatPrice } from "@/lib/utils/format";

const picks = ["ring-light-18", "led-panel-rgb", "usb-condenser-microphone"];

export function CreatorCorner() {
  const products = picks
    .map((slug) => getProductBySlug(slug))
    .filter((product): product is NonNullable<typeof product> => Boolean(product));

  return (
    <section className="bg-plum py-16 text-cream sm:py-20 lg:py-24">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:items-center lg:gap-16">
          <div>
            <p className="eyebrow text-yellow">For creators and makers</p>
            <h2 className="display-section mt-3 text-cream">
              Lighting, audio, and gear for better content.
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-cream/80">
              A small corner of the shop for people who record, stream, or shoot
              product photos at home. Start with light, then sound, then support.
            </p>
            <Link
              href="/shop/creator"
              className={buttonStyles({ size: "lg", className: "group mt-7" })}
            >
              Shop creator gear
              <ArrowRight
                className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </Link>
          </div>

          <ul className="grid gap-4 sm:grid-cols-3">
            {products.map((product) => (
              <li key={product.id}>
                <Link href={`/product/${product.slug}`} className="group block">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-card bg-cream">
                    <Image
                      src={product.image}
                      alt={product.imageAlt}
                      fill
                      sizes="(min-width: 1024px) 240px, (min-width: 640px) 30vw, 90vw"
                      className="object-cover transition-transform duration-200 ease-out group-hover:scale-[1.02]"
                    />
                  </div>
                  <h3 className="mt-3 text-sm font-semibold text-cream transition-colors group-hover:text-yellow">
                    {product.name}
                  </h3>
                  <p className="mt-0.5 text-xs text-cream/70">
                    {formatPrice(product.price)}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
