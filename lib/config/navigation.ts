export interface NavItem {
  label: string;
  href: string;
}

export const primaryNav: NavItem[] = [
  { label: "Shop", href: "/shop" },
  { label: "Computers", href: "/shop/computers" },
  { label: "Phones", href: "/shop/phones" },
  { label: "Audio", href: "/shop/audio" },
  { label: "Creator", href: "/shop/creator" },
  { label: "About", href: "/about" },
];

export const footerShopLinks: NavItem[] = [
  { label: "All products", href: "/shop" },
  { label: "Computers", href: "/shop/computers" },
  { label: "Phones & Tablets", href: "/shop/phones" },
  { label: "Audio & Speakers", href: "/shop/audio" },
  { label: "Power & Charging", href: "/shop/power" },
  { label: "Cases & Protection", href: "/shop/protection" },
  { label: "Creator Gear", href: "/shop/creator" },
];

export const footerQuickLinks: NavItem[] = [
  { label: "About Ganza", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Your cart", href: "/shop" },
];
