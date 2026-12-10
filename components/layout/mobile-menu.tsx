"use client";

import Link from "next/link";
import { ArrowUpRight, ShoppingBag } from "lucide-react";
import { useCart } from "@/components/cart/cart-provider";
import { Drawer } from "@/components/ui/drawer";
import { primaryNav } from "@/lib/config/navigation";
import { buttonStyles } from "@/components/ui/button";
import { hasWhatsApp, whatsappLink } from "@/lib/config/site";

interface MobileMenuProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function MobileMenu({ open, onOpenChange }: MobileMenuProps) {
  const { count, openCart } = useCart();
  const waHref = whatsappLink();

  function handleCart() {
    onOpenChange(false);
    openCart();
  }

  return (
    <Drawer
      open={open}
      onOpenChange={onOpenChange}
      title="Menu"
      description="Shop, about, and contact"
      side="right"
      className="max-w-[360px]"
    >
      <nav aria-label="Mobile" className="flex h-full flex-col">
        <ul className="divide-y divide-line border-y border-line">
          {primaryNav.map((item, index) => (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={() => onOpenChange(false)}
                className="flex items-center justify-between gap-3 py-4 text-lg font-semibold text-ink transition-colors hover:text-plum"
              >
                <span>{item.label}</span>
                <span className="flex items-center gap-2 text-xs font-medium text-muted">
                  <span className="tabular-nums">0{index + 1}</span>
                  <ArrowUpRight className="size-4" strokeWidth={1.75} aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-6 space-y-3">
          <Link
            href="/contact"
            onClick={() => onOpenChange(false)}
            className={buttonStyles({ variant: "secondary", className: "w-full" })}
          >
            Contact the shop
          </Link>
          {hasWhatsApp && waHref ? (
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonStyles({ className: "w-full" })}
            >
              Chat on WhatsApp
            </a>
          ) : null}
          <button
            type="button"
            onClick={handleCart}
            className={buttonStyles({ variant: "ghost", className: "w-full" })}
          >
            <ShoppingBag className="size-4" strokeWidth={1.75} aria-hidden="true" />
            Your cart{count > 0 ? ` (${count})` : ""}
          </button>
        </div>
      </nav>
    </Drawer>
  );
}
