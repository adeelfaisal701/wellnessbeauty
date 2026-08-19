import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});
export const metadata: Metadata = {
  title: "Wellness Beauty — Glow Serum",
  description:
    "Unlock radiant, glowing skin with Wellness Glow Serum. 97% natural ingredients, dermatologist-tested, loved by 2800+ customers across Pakistan.",
  keywords: "glow serum, vitamin c serum, skincare pakistan, beauty wellness",
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-sans antialiased bg-white text-gray-900">
        {children}
      </body>
    </html>
  );
}
