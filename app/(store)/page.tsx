import type { Metadata } from "next";
import { Hero } from "@/components/sections/hero";
import { CategoryRail } from "@/components/sections/category-rail";
import { FeaturedProducts } from "@/components/sections/featured-products";
import { CreatorCorner } from "@/components/sections/creator-corner";
import { Services } from "@/components/sections/services";
import { AboutPreview } from "@/components/sections/about-preview";
import { ContactCta } from "@/components/sections/contact-cta";

export const metadata: Metadata = {
  title: {
    absolute: "HMARC — Computer Sales & Accessories in Musanze, Rwanda",
  },
  description:
    "Computer sales and accessories in Musanze, Rwanda — laptops, desktops, monitors, chargers, cases, audio, and creator gear. Clear prices, straightforward advice, and support after the sale.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <CategoryRail />
      <FeaturedProducts />
      <CreatorCorner />
      <Services />
      <AboutPreview />
      <ContactCta />
    </>
  );
}
