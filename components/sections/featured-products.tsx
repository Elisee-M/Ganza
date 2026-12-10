import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { ProductGrid } from "@/components/catalog/product-grid";
import { SectionHeading } from "@/components/ui/section-heading";
import { getFeaturedProducts } from "@/lib/services/product-service";

export function FeaturedProducts() {
  const featured = getFeaturedProducts(8);

  return (
    <section className="py-14 sm:py-16 lg:py-20">
      <Container>
        <SectionHeading
          eyebrow="A short list, not a scroll"
          title="Picked for everyday use"
          description="Eight things we would happily recommend to a friend, across six parts of the shop."
          action={
            <Link
              href="/shop"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-plum underline-offset-4 hover:underline"
            >
              View all products
              <ArrowRight className="size-4" strokeWidth={1.75} aria-hidden="true" />
            </Link>
          }
        />
        <ProductGrid products={featured} columns={4} className="mt-9" />
      </Container>
    </section>
  );
}
