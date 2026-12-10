import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Container } from "@/components/ui/container";
import { ShopBrowser } from "@/components/catalog/shop-browser";
import { categories, getCategory } from "@/lib/data/categories";
import { getProductsByCategory } from "@/lib/services/product-service";
import { formatCount } from "@/lib/utils/format";
import { isCategoryId } from "@/lib/utils/filters";

interface CategoryPageProps {
  params: Promise<{ category: string }>;
}

export function generateStaticParams() {
  return categories.map((category) => ({ category: category.id }));
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { category: id } = await params;
  if (!isCategoryId(id)) return { title: "Category not found" };
  const category = getCategory(id);
  if (!category) return { title: "Category not found" };

  return {
    title: category.name,
    description: category.description,
    alternates: { canonical: `/shop/${category.id}` },
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category: id } = await params;
  if (!isCategoryId(id)) notFound();
  const category = getCategory(id);
  if (!category) notFound();

  const count = getProductsByCategory(category.id).length;

  return (
    <Container className="py-10 sm:py-14">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Shop", href: "/shop" },
          { label: category.name },
        ]}
      />

      <div className="mt-6 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <p className="eyebrow text-plum">Category</p>
          <h1 className="display-section mt-2">{category.name}</h1>
          <p className="mt-3 text-base leading-relaxed text-muted">
            {category.description}
          </p>
          <p className="mt-3 text-sm text-muted">
            {formatCount(count, "sample product")} in this group.
          </p>
        </div>
        <div className="relative h-40 w-full shrink-0 overflow-hidden rounded-card bg-cream sm:h-32 sm:w-52">
          <Image
            src={category.image}
            alt={category.imageAlt}
            fill
            sizes="(min-width: 640px) 208px, 100vw"
            className="object-cover"
          />
        </div>
      </div>

      <div className="mt-8">
        <Suspense
          fallback={
            <div className="h-96 animate-pulse rounded-card bg-lilac" aria-hidden="true" />
          }
        >
          <ShopBrowser baseCategory={category.id} />
        </Suspense>
      </div>
    </Container>
  );
}
