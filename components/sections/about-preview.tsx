import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { buttonStyles } from "@/components/ui/button";

export function AboutPreview() {
  return (
    <section className="border-y border-line bg-paper py-14 sm:py-16 lg:py-20">
      <Container>
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
          <div className="relative aspect-[4/3] overflow-hidden rounded-media bg-cream">
            <Image
              src="/images/about/counter-detail.jpg"
              alt="Cables, a speaker, and small devices arranged on a counter"
              fill
              sizes="(min-width: 1024px) 550px, 100vw"
              className="object-cover"
            />
          </div>
          <div className="max-w-xl">
            <p className="eyebrow text-plum">About the shop</p>
            <h2 className="display-section mt-3">
              A local shop you can actually talk to.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              Ganza Electronics is a neighbourhood shop for everyday technology.
              We stock a small, useful range rather than everything, and we would
              rather explain the difference between two options than rush a sale.
            </p>
            <p className="mt-3 text-base leading-relaxed text-muted">
              If you are not sure what will work with what you already own, come
              in with the details or send us a message first.
            </p>
            <Link
              href="/about"
              className={buttonStyles({ variant: "secondary", className: "group mt-7" })}
            >
              More about Ganza
              <ArrowRight
                className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
