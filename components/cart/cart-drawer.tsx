"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingBag, Trash2 } from "lucide-react";
import { useCart, buildOrderMessage } from "@/components/cart/cart-provider";
import { Drawer } from "@/components/ui/drawer";
import { QuantityStepper } from "@/components/ui/quantity-stepper";
import { buttonStyles } from "@/components/ui/button";
import { formatPrice } from "@/lib/utils/format";
import { whatsappLink, hasWhatsApp } from "@/lib/config/site";

export function CartDrawer() {
  const {
    items,
    count,
    subtotal,
    isOpen,
    closeCart,
    removeItem,
    setQuantity,
  } = useCart();

  const waHref = whatsappLink(buildOrderMessage(items, subtotal));

  return (
    <Drawer
      open={isOpen}
      onOpenChange={(open) => (open ? undefined : closeCart())}
      title="Your cart"
      description={count > 0 ? `${count} item${count === 1 ? "" : "s"}` : undefined}
      side="right"
      footer={
        items.length > 0 ? (
          <div className="space-y-4">
            <div className="flex items-baseline justify-between gap-4">
              <span className="text-sm text-muted">Estimated subtotal</span>
              <span className="text-lg font-semibold text-ink">
                {formatPrice(subtotal)}
              </span>
            </div>
            <p className="text-xs leading-relaxed text-muted">
              Prices are sample values. Availability and the final price are
              confirmed with the shop before an order is placed.
            </p>
            {hasWhatsApp && waHref ? (
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonStyles({ className: "w-full", size: "lg" })}
              >
                Send this order on WhatsApp
              </a>
            ) : (
              <div className="space-y-3">
                <Link
                  href="/contact"
                  onClick={closeCart}
                  className={buttonStyles({ className: "w-full", size: "lg" })}
                >
                  Send an enquiry instead
                </Link>
                <p className="text-xs leading-relaxed text-muted">
                  WhatsApp ordering is not connected in this sample build. The
                  contact page explains what happens next.
                </p>
              </div>
            )}
          </div>
        ) : null
      }
    >
      {items.length === 0 ? (
        <div className="flex h-full flex-col items-center justify-center gap-4 py-16 text-center">
          <span className="grid size-14 place-items-center rounded-full bg-lilac text-plum">
            <ShoppingBag className="size-6" strokeWidth={1.5} aria-hidden="true" />
          </span>
          <div>
            <p className="font-display text-xl font-semibold">Your cart is empty</p>
            <p className="mt-1 text-sm text-muted">
              Browse the shop and add something that fits.
            </p>
          </div>
          <Link
            href="/shop"
            onClick={closeCart}
            className={buttonStyles({ variant: "secondary" })}
          >
            Browse the shop
          </Link>
        </div>
      ) : (
        <ul className="space-y-5">
          {items.map(({ product, quantity }) => (
            <li key={product.id} className="flex gap-4">
              <Link
                href={`/product/${product.slug}`}
                onClick={closeCart}
                className="relative size-20 shrink-0 overflow-hidden rounded-[14px] bg-cream"
              >
                <Image
                  src={product.image}
                  alt={product.imageAlt}
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </Link>
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <Link
                      href={`/product/${product.slug}`}
                      onClick={closeCart}
                      className="block truncate text-sm font-semibold text-ink hover:text-plum"
                    >
                      {product.name}
                    </Link>
                    <p className="text-xs text-muted">{product.brand}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeItem(product.id)}
                    aria-label={`Remove ${product.name} from cart`}
                    className="grid size-9 shrink-0 place-items-center rounded-field text-muted transition-colors hover:bg-cream hover:text-danger"
                  >
                    <Trash2 className="size-4" strokeWidth={1.75} aria-hidden="true" />
                  </button>
                </div>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                  <QuantityStepper
                    value={quantity}
                    min={1}
                    max={product.stock}
                    size="sm"
                    label={`Quantity for ${product.name}`}
                    onChange={(next) => setQuantity(product.id, next)}
                  />
                  <span className="text-sm font-semibold tabular-nums">
                    {formatPrice(product.price * quantity)}
                  </span>
                </div>
                {product.stock <= 3 ? (
                  <p className="mt-1 text-xs text-danger">
                    Only {product.stock} available
                  </p>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
      )}
    </Drawer>
  );
}
