import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, MessageSquareText, ShieldCheck, Wrench } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ContactCta } from "@/components/sections/contact-cta";
import { categories } from "@/lib/data/categories";
import { siteConfig } from "@/lib/config/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Ganza Electronics is a local shop for phones, computers, audio, power, protection, and creator gear. What we stock and how we help.",
  alternates: { canonical: "/about" },
};

const help = [
  {
    icon: MessageSquareText,
    title: "Product advice",
    body: "Bring the thing you already own, or the details of what you do with it. We will help you compare two sensible options instead of guessing.",
  },
  {
    icon: Wrench,
    title: "Trying things in store",
    body: "We are a retail shop. Compare products at the counter, and we will explain the ports, cables, and differences before you buy.",
  },
  {
    icon: ShieldCheck,
    title: "After-sales support",
    body: "If something stops working, come back and talk to us first. Our warranty and returns information is being prepared.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Container className="py-10 sm:py-14">
        <Breadcrumbs
          items={[{ label: "Home", href: "/" }, { label: "About" }]}
        />

        <div className="mt-6 grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
          <div className="max-w-xl">
            <p className="eyebrow text-plum">About Ganza</p>
            <h1 className="display-hero mt-3">
              A local shop you can actually talk to.
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-muted">
              Ganza Electronics is a neighbourhood shop for the technology people
              use every day: a laptop for study, a phone that lasts, a speaker for
              the sitting room, a light for recording.
            </p>
            <p className="mt-3 text-base leading-relaxed text-muted">
              We keep the range small and useful. When something is not right for
              you, we say so.
            </p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-media bg-cream">
            <Image
              src="/images/about/about-hero.jpg"
              alt="A warm, tidy electronics display with devices on a wooden surface"
              fill
              priority
              sizes="(min-width: 1024px) 560px, 100vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="mt-16 grid gap-12 border-t border-line pt-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div>
            <h2 className="display-section">The shop, plainly.</h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-muted">
              <p>
                The shop is built around a simple idea: most people do not want
                the cheapest thing or the most expensive thing. They want the
                right thing for their budget and their week.
              </p>
              <p>
                That means asking a few questions before recommending a laptop,
                checking that a charger matches the device, and being clear about
                what is in stock today.
              </p>
              <p>
                You can find us in Musanze District, Rwanda. We are open 24/7,
                and we are a retail shop — we do not offer delivery yet, so
                orders are collected in store.
              </p>
              {siteConfig.address ? (
                <p>Shop address: {siteConfig.address}.</p>
              ) : null}
            </div>
          </div>

          <div>
            <p className="eyebrow text-plum">What we stock</p>
            <ul className="mt-4 divide-y divide-line border-y border-line">
              {categories.map((category, index) => (
                <li key={category.id}>
                  <Link
                    href={category.href}
                    className="group flex items-start gap-4 py-4"
                  >
                    <span className="mt-0.5 text-xs font-semibold tabular-nums text-muted">
                      0{index + 1}
                    </span>
                    <span className="flex-1">
                      <span className="block text-sm font-semibold text-ink transition-colors group-hover:text-plum">
                        {category.name}
                      </span>
                      <span className="mt-0.5 block text-sm leading-relaxed text-muted">
                        {category.description}
                      </span>
                    </span>
                    <ArrowRight
                      className="mt-0.5 size-4 shrink-0 text-plum transition-transform duration-200 group-hover:translate-x-0.5"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16">
          <SectionHeading
            eyebrow="How we help"
            title="Good advice is part of the product"
            description="Three things we try to do well, before and after you buy."
          />
          <ul className="mt-8 grid gap-8 sm:grid-cols-3">
            {help.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.title} className="border-t border-line pt-5">
                  <Icon className="size-6 text-plum" strokeWidth={1.5} aria-hidden="true" />
                  <h3 className="mt-4 font-sans text-base font-semibold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {item.body}
                  </p>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="mt-12 flex items-start gap-3 rounded-card border border-line bg-lilac/60 p-5 text-sm leading-relaxed text-muted">
          <Check className="mt-0.5 size-4 shrink-0 text-success" strokeWidth={2} aria-hidden="true" />
          <p>
            This page describes how the shop works today. It does not claim
            awards, customer numbers, or partnerships. Product prices and
            stock levels on this site are sample values until real inventory
            is published.
          </p>
        </div>
      </Container>
      <ContactCta />
    </>
  );
}
