"use client";

import { ShoppingBag } from "lucide-react";
import { useCart } from "@/components/cart/cart-provider";
import { cn } from "@/lib/utils/cn";

export function CartButton({ className }: { className?: string }) {
  const { count, openCart } = useCart();

  return (
    <button
      type="button"
      onClick={openCart}
      className={cn(
        "relative grid size-11 place-items-center rounded-field text-ink transition-colors hover:bg-lilac",
        className,
      )}
      aria-label={
        count > 0 ? `Open cart, ${count} item${count === 1 ? "" : "s"}` : "Open cart"
      }
    >
      <ShoppingBag className="size-5" strokeWidth={1.75} aria-hidden="true" />
      {count > 0 ? (
        <span className="absolute -right-0.5 -top-0.5 grid min-w-5 place-items-center rounded-full bg-plum px-1 text-[0.65rem] font-bold leading-5 text-cream">
          {count > 99 ? "99+" : count}
        </span>
      ) : null}
    </button>
  );
}
