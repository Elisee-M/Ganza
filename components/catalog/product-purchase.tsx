"use client";

import Link from "next/link";
import { useState } from "react";
import { MessageCircle, ShoppingBag } from "lucide-react";
import { useCart } from "@/components/cart/cart-provider";
import { Button, buttonStyles } from "@/components/ui/button";
import { QuantityStepper } from "@/components/ui/quantity-stepper";
import { getStockState, formatPrice } from "@/lib/utils/format";
import { hasWhatsApp, whatsappLink } from "@/lib/config/site";
import type { Product } from "@/lib/types/catalog";

export function ProductPurchase({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const stock = getStockState(product.stock);

  const waHref = whatsappLink(
    `Hello Ganza Electronics, I would like to ask about the ${product.name} (${formatPrice(product.price)}). Is it available?`,
  );

  if (!stock.available) {
    return (
      <div className="mt-7 rounded-card border border-line bg-cream p-5">
        <p className="font-semibold text-ink">Out of stock</p>
        <p className="mt-1 text-sm leading-relaxed text-muted">
          This item is not available right now. Ask us when the next delivery is
          expected, or let us suggest an alternative.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          {hasWhatsApp && waHref ? (
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonStyles({ variant: "secondary" })}
            >
              <MessageCircle className="size-4" strokeWidth={1.75} aria-hidden="true" />
              Ask about availability
            </a>
          ) : (
            <Link href="/contact" className={buttonStyles({ variant: "secondary" })}>
              Ask about availability
            </Link>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="mt-7 space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <QuantityStepper
          value={quantity}
          onChange={setQuantity}
          min={1}
          max={product.stock}
          label={`Quantity for ${product.name}`}
        />
        <Button size="lg" onClick={() => addItem(product, quantity)} className="flex-1 sm:flex-none">
          <ShoppingBag className="size-4" strokeWidth={1.75} aria-hidden="true" />
          Add to cart
        </Button>
      </div>

      {hasWhatsApp && waHref ? (
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonStyles({ variant: "secondary", className: "w-full" })}
        >
          <MessageCircle className="size-4" strokeWidth={1.75} aria-hidden="true" />
          Ask about this product on WhatsApp
        </a>
      ) : (
        <Link
          href="/contact"
          className={buttonStyles({ variant: "secondary", className: "w-full" })}
        >
          Ask about this product
        </Link>
      )}

      <p className="text-xs leading-relaxed text-muted">
        Availability and final price are confirmed with the shop before an order
        is placed. This is a sample catalogue, not live stock.
      </p>
    </div>
  );
}
