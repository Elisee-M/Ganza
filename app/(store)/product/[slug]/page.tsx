import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { ProductPurchase } from "@/components/catalog/product-purchase";
import { ProductGrid } from "@/components/catalog/product-grid";
import { Badge } from "@/components/ui/badge";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Container } from "@/components/ui/container";
import { Disclosure } from "@/components/ui/disclosure";
import { SectionHeading } from "@/components/ui/section-heading";
import { getCategory } from "@/lib/data/categories";
import { products } from "@/lib/data/products";
import {
  getProductBySlug,
  getRelatedProducts,
} from "@/lib/services/product-service";
import { formatPrice, getStockState } from "@/lib/utils/format";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Product not found" };

  return {
    title: product.name,
    description: product.shortDescription,
    alternates: { canonical: `/product/${product.slug}` },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const category = getCategory(product.category);
  const related = getRelatedProducts(product, 4);
  const stock = getStockState(product.stock);

  return (
    <Container className="py-10 sm:py-14">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Shop", href: "/shop" },
          {
            label: category?.name ?? "Category",
            href: category?.href ?? "/shop",
          },
          { label: product.name },
        ]}
      />

      <div className="mt-6 grid gap-8 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
        <div>
          <div className="relative aspect-square overflow-hidden rounded-media bg-cream">
            <Image
              src={product.image}
              alt={product.imageAlt}
              fill
              priority
              sizes="(min-width: 1024px) 560px, 100vw"
              className="object-cover"
            />
          </div>
          <p className="mt-3 text-xs leading-relaxed text-muted">
            Representative image. Ask us for current photos of the exact unit.
          </p>
        </div>

        <div>
          <div className="flex flex-wrap items-center gap-2 text-sm">
            {category ? (
              <Link
                href={category.href}
                className="font-semibold text-plum underline-offset-4 hover:underline"
              >
                {category.name}
              </Link>
            ) : null}
            <span className="text-line" aria-hidden="true">
              /
            </span>
            <span className="text-muted">{product.brand}</span>
            {product.condition === "refurbished" ? (
              <Badge tone="lilac" notch>
                Refurbished
              </Badge>
            ) : null}
          </div>

          <h1 className="display-section mt-3">{product.name}</h1>

          <div className="mt-4 flex flex-wrap items-baseline gap-3">
            <span className="text-2xl font-semibold tabular-nums text-ink">
              {formatPrice(product.price)}
            </span>
            <span className="flex items-center gap-1.5 text-sm text-muted">
              <span
                aria-hidden="true"
                className={
                  stock.tone === "in-stock"
                    ? "size-1.5 rounded-full bg-success"
                    : stock.tone === "low-stock"
                      ? "size-1.5 rounded-full bg-yellow-deep"
                      : "size-1.5 rounded-full bg-danger"
                }
              />
              {stock.label}
            </span>
          </div>

          <p className="mt-5 text-base leading-relaxed text-muted">
            {product.shortDescription}
          </p>

          <ul className="mt-5 space-y-2.5">
            {product.highlights.map((highlight) => (
              <li key={highlight} className="flex gap-2.5 text-sm text-ink">
                <Check
                  className="mt-0.5 size-4 shrink-0 text-success"
                  strokeWidth={2}
                  aria-hidden="true"
                />
                {highlight}
              </li>
            ))}
          </ul>

          <ProductPurchase product={product} />
        </div>
      </div>

      <div className="mt-14 grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
        <div>
          <h2 className="font-display text-2xl font-semibold">Details</h2>
          <p className="mt-3 text-base leading-relaxed text-muted">
            {product.description}
          </p>

          <h3 className="mt-8 font-sans text-sm font-semibold uppercase tracking-[0.12em] text-plum">
            Specifications
          </h3>
          <table className="mt-3 w-full border-collapse text-sm">
            <caption className="sr-only">
              Specifications for {product.name}
            </caption>
            <tbody>
              {product.specs.map((spec) => (
                <tr key={spec.label} className="border-b border-line">
                  <th
                    scope="row"
                    className="w-2/5 break-words py-3 pr-4 text-left font-medium text-muted"
                  >
                    {spec.label}
                  </th>
                  <td className="break-words py-3 text-ink">{spec.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div>
          <h2 className="font-display text-2xl font-semibold">
            Delivery & support
          </h2>
          <div className="mt-4">
            <Disclosure title="Delivery & pickup" defaultOpen>
              We do not offer delivery yet. Items are collected from our shop
              in Musanze, Rwanda. Message us on WhatsApp to check
              stock before you come in.
            </Disclosure>
            <Disclosure title="Warranty & returns">
              Our warranty and returns information is being prepared. Keep your
              receipt and ask in the shop about this specific product.
            </Disclosure>
            <Disclosure title="Payment">
              Payment methods are confirmed in the shop. This sample storefront
              does not take payments or reserve stock.
            </Disclosure>
          </div>
        </div>
      </div>

      {related.length > 0 ? (
        <section className="mt-16 border-t border-line pt-12">
          <SectionHeading
            title={`More in ${category?.name ?? "the shop"}`}
            as="h2"
            action={
              <Link
                href={category?.href ?? "/shop"}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-plum underline-offset-4 hover:underline"
              >
                View the category
                <ArrowRight className="size-4" strokeWidth={1.75} aria-hidden="true" />
              </Link>
            }
          />
          <ProductGrid products={related} columns={4} className="mt-8" />
        </section>
      ) : null}
    </Container>
  );
}
