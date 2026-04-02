import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "MAISON — Modern Fashion",
    template: "%s | MAISON",
  },
  description:
    "Modern editorial fashion e-commerce with collection browsing, product detail pages with size guide, color swatches, wishlist, and cart management.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body
        className={`${cormorant.variable} ${dmSans.variable} font-[var(--font-dm-sans)] antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
