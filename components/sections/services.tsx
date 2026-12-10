import { MessageSquareText, PackageCheck, ShieldCheck, Wrench } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

const services = [
  {
    icon: MessageSquareText,
    title: "Product advice",
    body: "Tell us what you need it for and we will point you towards something that fits, without pushing the most expensive option.",
  },
  {
    icon: Wrench,
    title: "Help choosing in store",
    body: "We are a retail shop. Come in and compare products side by side, and we will check the basics with you before you buy.",
  },
  {
    icon: ShieldCheck,
    title: "After-sales help",
    body: "If something is not working as expected, bring it back and talk to us. Our warranty information is being prepared.",
  },
  {
    icon: PackageCheck,
    title: "Pickup in Musanze",
    body: "We do not offer delivery yet. Orders are collected from the shop in Musanze District.",
  },
];

export function Services() {
  return (
    <section className="py-14 sm:py-16 lg:py-20">
      <Container>
        <SectionHeading
          eyebrow="Before and after the sale"
          title="Help after the sale"
          description="We are a retail shop in Musanze District, open 24/7. This is what we can actually do."
        />

        <ul className="mt-9 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <li key={service.title} className="border-t border-line pt-5">
                <div className="flex items-center justify-between gap-3">
                  <Icon
                    className="size-5 text-plum"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <span className="text-xs font-semibold tabular-nums text-muted">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="mt-4 font-sans text-base font-semibold text-ink">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {service.body}
                </p>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
