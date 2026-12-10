import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Logo } from "@/components/layout/logo";
import { buttonStyles } from "@/components/ui/button";

export default function NotFound() {
  return (
    <>
      <Container className="flex h-20 items-center border-b border-line">
        <Logo />
      </Container>
      <main className="flex min-h-[60vh] items-center">
        <Container className="py-16">
          <p className="eyebrow text-plum">404</p>
          <h1 className="display-section mt-3 max-w-xl">
            That page is not on the shelf.
          </h1>
          <p className="mt-4 max-w-md text-base leading-relaxed text-muted">
            The link may be old, or the product may have moved. Try the shop, or
            start again from the home page.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/shop" className={buttonStyles({ size: "lg" })}>
              Browse the shop
              <ArrowRight className="size-4" strokeWidth={1.75} aria-hidden="true" />
            </Link>
            <Link
              href="/"
              className={buttonStyles({ variant: "secondary", size: "lg" })}
            >
              Back home
            </Link>
          </div>
        </Container>
      </main>
    </>
  );
}
