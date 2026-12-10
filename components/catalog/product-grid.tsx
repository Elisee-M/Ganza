import type { Product } from "@/lib/types/catalog";
import { cn } from "@/lib/utils/cn";
import { ProductCard } from "./product-card";

interface ProductGridProps {
  products: Product[];
  columns?: 3 | 4;
  className?: string;
}

export function ProductGrid({ products, columns = 3, className }: ProductGridProps) {
  return (
    <div
      className={cn(
        "grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2",
        columns === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3",
        className,
      )}
    >
      {products.map((product, index) => (
        <ProductCard
          key={product.id}
          product={product}
          priority={index < 2}
          sizes={
            columns === 4
              ? "(min-width: 1024px) 25vw, (min-width: 640px) 45vw, 90vw"
              : "(min-width: 1024px) 32vw, (min-width: 640px) 45vw, 90vw"
          }
        />
      ))}
    </div>
  );
}
