import type { Metadata } from "next";
import { Suspense } from "react";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Container } from "@/components/ui/container";
import { ShopBrowser } from "@/components/catalog/shop-browser";

export const metadata: Metadata = {
  title: "The shop",
  description:
    "Browse sample phones, computers, audio, power, protection, and creator gear. Search and filter by category, brand, price, and availability.",
  alternates: { canonical: "/shop" },
};

function ShopFallback() {
  return (
    <div className="mt-8 space-y-8" aria-hidden="true">
      <div className="h-11 w-full max-w-xl animate-pulse rounded-field bg-lilac" />
      <div className="grid gap-10 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-12">
        <div className="hidden space-y-4 lg:block">
          <div className="h-5 w-24 animate-pulse rounded bg-lilac" />
          <div className="h-40 w-full animate-pulse rounded-card bg-lilac" />
        </div>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div key={index} className="space-y-3">
              <div className="aspect-square w-full animate-pulse rounded-card bg-lilac" />
              <div className="h-3 w-20 animate-pulse rounded bg-lilac" />
              <div className="h-5 w-3/4 animate-pulse rounded bg-lilac" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function ShopPage() {
  return (
    <Container className="py-10 sm:py-14">
      <Breadcrumbs
        items={[{ label: "Home", href: "/" }, { label: "Shop" }]}
      />
      <div className="mt-6 max-w-2xl">
        <p className="eyebrow text-plum">Sample catalogue</p>
        <h1 className="display-section mt-2">The shop</h1>
        <p className="mt-3 text-base leading-relaxed text-muted">
          Computers and accessories, in one place. Prices and stock levels are
          sample values for review; ask us to confirm the real thing.
        </p>
      </div>
      <div className="mt-8">
        <Suspense fallback={<ShopFallback />}>
          <ShopBrowser />
        </Suspense>
      </div>
    </Container>
  );
}
