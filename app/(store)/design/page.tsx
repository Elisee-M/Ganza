import type { Metadata } from "next";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Input } from "@/components/ui/input";
import { PriceTag } from "@/components/ui/price-tag";
import { SectionHeading } from "@/components/ui/section-heading";
import { Select } from "@/components/ui/select";

export const metadata: Metadata = {
  title: "Design system",
  description: "Internal style guide for the Ganza Electronics storefront.",
  robots: { index: false, follow: false },
};

const swatches = [
  { name: "Ink", token: "--color-ink", value: "#2b1533", className: "bg-ink" },
  { name: "Plum", token: "--color-plum", value: "#5b1e8c", className: "bg-plum" },
  { name: "Yellow", token: "--color-yellow", value: "#f2c500", className: "bg-yellow" },
  {
    name: "Yellow soft",
    token: "--color-yellow-soft",
    value: "#fdf1c4",
    className: "bg-yellow-soft",
  },
  {
    name: "Cream",
    token: "--color-cream",
    value: "#faf6ec",
    className: "bg-cream",
  },
  {
    name: "Lilac",
    token: "--color-lilac",
    value: "#f4eef8",
    className: "bg-lilac",
  },
  {
    name: "Line",
    token: "--color-line",
    value: "#e8dfd2",
    className: "bg-line",
  },
  {
    name: "Muted",
    token: "--color-muted",
    value: "#675b6e",
    className: "bg-muted",
  },
];

export default function DesignPage() {
  return (
    <Container className="py-12">
      <p className="eyebrow text-plum">Internal only · not in navigation</p>
      <h1 className="display-section mt-2">Design system</h1>
      <p className="mt-3 max-w-xl text-sm text-muted">
        Tokens and primitives used across the storefront. This route is temporary
        and will be removed before launch.
      </p>

      <section className="mt-12">
        <h2 className="font-sans text-sm font-semibold uppercase tracking-[0.12em] text-plum">
          Colour tokens
        </h2>
        <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {swatches.map((swatch) => (
            <li key={swatch.name} className="rounded-card border border-line bg-paper p-3">
              <span className={`block h-14 rounded-[10px] border border-line ${swatch.className}`} />
              <p className="mt-2 text-sm font-semibold">{swatch.name}</p>
              <p className="text-xs text-muted">{swatch.value}</p>
              <p className="mt-0.5 text-[0.65rem] text-muted">{swatch.token}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12 rounded-card bg-paper p-6 sm:p-8">
        <SectionHeading
          eyebrow="Typography"
          title="Fraunces for display, Manrope for everything else"
        />
        <h3 className="display-hero mt-8">Everyday technology</h3>
        <h3 className="display-section mt-4">Section heading</h3>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
          Body copy sits at 1rem with a 1.7 line height. It should read quietly,
          without competing with the headings.{" "}
          <Link href="/shop" className="font-semibold text-plum underline">
            Links use plum
          </Link>
          .
        </p>
        <p className="eyebrow mt-4 text-plum">Eyebrow label</p>
      </section>

      <section className="mt-12 rounded-card bg-paper p-6 sm:p-8">
        <h2 className="font-sans text-sm font-semibold uppercase tracking-[0.12em] text-plum">
          Primitives
        </h2>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <Button>Primary action</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="plum">Plum</Button>
          <Button disabled>Disabled</Button>
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Badge tone="yellow" notch>
            Only 2 left
          </Badge>
          <Badge tone="lilac" notch>
            Refurbished
          </Badge>
          <Badge tone="success">In stock</Badge>
          <Badge tone="danger">Out of stock</Badge>
          <PriceTag>Sample price tag</PriceTag>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          <Input label="Input" placeholder="Placeholder" hint="Helper text" />
          <Select label="Select" defaultValue="featured">
            <option value="featured">Featured</option>
            <option value="price-asc">Price: low to high</option>
          </Select>
        </div>
        <div className="mt-8 space-y-4">
          <div className="rounded-card bg-cream p-5">Cream surface</div>
          <div className="rounded-card bg-lilac p-5">Lilac surface</div>
          <div className="rounded-card bg-plum p-5 text-cream">
            Purple surface with cream text
          </div>
        </div>
      </section>
    </Container>
  );
}
