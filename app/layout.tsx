import "@fontsource-variable/fraunces";
import "@fontsource-variable/manrope";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  ),
  title: {
    default: "HMARC — Computer Sales & Accessories",
    template: "%s | HMARC",
  },
  description:
    "Computer sales and accessories in Musanze, Rwanda — laptops, desktops, monitors, chargers, cases, audio, and creator gear. Clear prices and straightforward advice.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
