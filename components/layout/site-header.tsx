"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Search } from "lucide-react";
import { useState } from "react";
import { CartButton } from "@/components/cart/cart-button";
import { Container } from "@/components/ui/container";
import { Logo } from "@/components/layout/logo";
import { MobileMenu } from "@/components/layout/mobile-menu";
import { primaryNav } from "@/lib/config/navigation";
import { cn } from "@/lib/utils/cn";
import { hasWhatsApp, whatsappLink } from "@/lib/config/site";

function isActive(pathname: string, href: string): boolean {
  if (href === "/shop") return pathname === "/shop";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const waHref = whatsappLink();

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-cream">
      <Container className="flex h-16 items-center justify-between gap-4 lg:h-20">
        <div className="flex items-center gap-8">
          <Logo />
          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {primaryNav.map((item) => {
                const active = isActive(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "inline-flex h-10 items-center rounded-field px-3 text-sm font-semibold transition-colors",
                        active
                          ? "bg-lilac text-plum"
                          : "text-ink/80 hover:bg-lilac/60 hover:text-plum",
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        <div className="flex items-center gap-1 sm:gap-2">
          <Link
            href="/shop?focus=search"
            aria-label="Search the shop"
            className="grid size-11 place-items-center rounded-field text-ink transition-colors hover:bg-lilac"
          >
            <Search className="size-5" strokeWidth={1.75} aria-hidden="true" />
          </Link>
          {hasWhatsApp && waHref ? (
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden h-10 items-center rounded-field px-3 text-sm font-semibold text-plum transition-colors hover:bg-lilac md:inline-flex"
            >
              WhatsApp
            </a>
          ) : null}
          <CartButton />
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            className="grid size-11 place-items-center rounded-field text-ink transition-colors hover:bg-lilac lg:hidden"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            aria-haspopup="dialog"
          >
            <Menu className="size-5" strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>
      </Container>

      <MobileMenu open={menuOpen} onOpenChange={setMenuOpen} />
    </header>
  );
}
