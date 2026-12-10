"use client";

import Image from "next/image";
import Link from "next/link";
import { Plus } from "lucide-react";
import { useCart } from "@/components/cart/cart-provider";
import { Badge } from "@/components/ui/badge";
import { formatPrice, getStockState } from "@/lib/utils/format";
import { getCategory } from "@/lib/data/categories";
import type { Product } from "@/lib/types/catalog";
import { cn } from "@/lib/utils/cn";

interface ProductCardProps {
  product: Product;
  priority?: boolean;
  sizes?: string;
}

export function ProductCard({
  product,
  priority = false,
  sizes = "(min-width: 1024px) 280px, (min-width: 640px) 45vw, 90vw",
}: ProductCardProps) {
  const { addItem } = useCart();
  const category = getCategory(product.category);
  const stockState = getStockState(product.stock);
  const chips = product.specs.slice(0, 2);
  const outOfStock = !stockState.available;

  return (
    <article className="group flex flex-col">
      <div className="relative aspect-square overflow-hidden rounded-card bg-cream">
        <Link
          href={`/product/${product.slug}`}
          className="absolute inset-0 z-10"
          aria-label={`View ${product.name}`}
        >
          <Image
            src={product.image}
            alt={product.imageAlt}
            fill
            priority={priority}
            sizes={sizes}
            className={cn(
              "object-cover transition-transform duration-200 ease-out group-hover:scale-[1.02]",
              outOfStock && "opacity-80",
            )}
          />
        </Link>

        <div className="pointer-events-none absolute left-3 top-3 z-20 flex flex-col items-start gap-2">
          {outOfStock ? (
            <Badge tone="plum" notch>
              Out of stock
            </Badge>
          ) : product.stock <= 3 ? (
            <Badge tone="yellow" notch>
              Only {product.stock} left
            </Badge>
          ) : product.condition === "refurbished" ? (
            <Badge tone="lilac" notch>
              Refurbished
            </Badge>
          ) : null}
        </div>

        <button
          type="button"
          onClick={() => addItem(product)}
          disabled={outOfStock}
          aria-label={
            outOfStock
              ? `${product.name} is out of stock`
              : `Add ${product.name} to cart`
          }
          className="absolute bottom-3 right-3 z-20 grid size-10 place-items-center rounded-field border border-line bg-paper text-ink transition-colors hover:border-plum/40 hover:bg-yellow disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Plus className="size-4" strokeWidth={2} aria-hidden="true" />
        </button>
      </div>

      <div className="mt-4 flex flex-1 flex-col">
        <p className="eyebrow text-plum">{category?.name ?? product.category}</p>
        <h3 className="mt-1.5 text-[1.05rem] font-semibold leading-snug">
          <Link
            href={`/product/${product.slug}`}
            className="transition-colors hover:text-plum"
          >
            {product.name}
          </Link>
        </h3>

        <ul className="mt-2.5 flex flex-wrap gap-1.5">
          {chips.map((chip) => (
            <li
              key={chip.label}
              className="max-w-full truncate rounded-full bg-lilac px-2.5 py-1 text-[0.7rem] font-medium text-plum"
            >
              {chip.value}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex items-end justify-between gap-2 pt-4">
          <span className="text-base font-semibold tabular-nums text-ink">
            {formatPrice(product.price)}
          </span>
          <span className="flex items-center gap-1.5 text-xs text-muted">
            <span
              aria-hidden="true"
              className={cn(
                "size-1.5 rounded-full",
                stockState.tone === "in-stock" && "bg-success",
                stockState.tone === "low-stock" && "bg-yellow-deep",
                stockState.tone === "out-of-stock" && "bg-danger",
              )}
            />
            {stockState.label}
          </span>
        </div>
      </div>
    </article>
  );
}
