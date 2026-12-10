import type { Category } from "@/lib/types/catalog";

export const categories: Category[] = [
  {
    id: "computers",
    name: "Computers",
    description:
      "Laptops, desktops, monitors, and the everyday accessories that keep them useful.",
    image: "/images/categories/computers.jpg",
    imageAlt: "Representative image of a laptop on a desk",
    href: "/shop/computers",
  },
  {
    id: "phones",
    name: "Phones & Tablets",
    description: "Phones and tablets for work, study, and everyday life.",
    image: "/images/categories/phones.jpg",
    imageAlt: "Representative image of a smartphone",
    href: "/shop/phones",
  },
  {
    id: "audio",
    name: "Audio & Speakers",
    description:
      "Speakers, headphones, and earbuds for music, calls, and everything between.",
    image: "/images/categories/audio.jpg",
    imageAlt: "Representative image of a portable speaker",
    href: "/shop/audio",
  },
  {
    id: "power",
    name: "Power & Charging",
    description:
      "Chargers, cables, and power banks that keep your devices ready.",
    image: "/images/categories/power.jpg",
    imageAlt: "Representative image of a charger and cable",
    href: "/shop/power",
  },
  {
    id: "protection",
    name: "Cases & Protection",
    description:
      "Covers, screen protection, sleeves, and bags that protect what you carry.",
    image: "/images/categories/protection.jpg",
    imageAlt: "Representative image of a phone case",
    href: "/shop/protection",
  },
  {
    id: "creator",
    name: "Creator Gear",
    description:
      "Lighting, microphones, and support gear for cleaner photos, videos, and streams.",
    image: "/images/categories/creator.jpg",
    imageAlt: "Representative image of a ring light and microphone setup",
    href: "/shop/creator",
  },
];

export function getCategory(id: string): Category | undefined {
  return categories.find((category) => category.id === id);
}
