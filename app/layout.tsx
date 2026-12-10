import "@fontsource-variable/fraunces";
import "@fontsource-variable/manrope";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  ),
  title: {
    default: "Ganza Electronics",
    template: "%s | Ganza Electronics",
  },
  description:
    "Phones, computers, audio, power, protection, and creator gear from a local electronics shop. Clear prices and straightforward advice.",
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
