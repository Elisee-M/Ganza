import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { categories } from "@/lib/data/categories";
import { getCategoryCounts } from "@/lib/services/product-service";
import { formatCount } from "@/lib/utils/format";

export function CategoryRail() {
  const counts = getCategoryCounts();

  return (
    <section className="border-y border-line bg-paper py-14 sm:py-16 lg:py-20">
      <Container>
        <SectionHeading
          eyebrow="Shop by category"
          title="Find what fits"
          action={
            <Link
              href="/shop"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-plum underline-offset-4 hover:underline"
            >
              All products
              <ArrowUpRight className="size-4" strokeWidth={1.75} aria-hidden="true" />
            </Link>
          }
        />

        <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3 lg:grid-cols-6 lg:gap-x-5">
          {categories.map((category, index) => (
            <li key={category.id}>
              <Link href={category.href} className="group block">
                <div className="relative aspect-square overflow-hidden rounded-card bg-cream">
                  <Image
                    src={category.image}
                    alt={category.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 170px, (min-width: 640px) 30vw, 45vw"
                    className="object-cover transition-transform duration-200 ease-out group-hover:scale-[1.02]"
                  />
                </div>
                <div className="mt-3 flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-semibold leading-snug text-ink transition-colors group-hover:text-plum">
                      {category.name}
                    </h3>
                    <p className="mt-0.5 text-xs text-muted">
                      {formatCount(counts[category.id], "item")}
                    </p>
                  </div>
                  <span className="text-[0.65rem] font-semibold tabular-nums text-muted">
                    0{index + 1}
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
