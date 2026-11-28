import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Colour Galaxy | Premium Paints, Painting Services & Industrial Coatings",
  description:
    "Transforming spaces with premium paints, professional painting services and advanced industrial coating solutions in Pimpri-Chinchwad, Pune.",
  keywords: [
    "The Colour Galaxy",
    "Decorative Paints",
    "Interior and Exterior Painting",
    "Skilled Painter Services",
    "Industrial Coatings",
    "Protective Coatings",
    "Pimpri-Chinchwad",
    "Pune",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable} scroll-smooth`}>
      <body className="min-h-screen flex flex-col bg-white text-[#080B1B] font-sans antialiased selection:bg-[#7962E9]/20 selection:text-[#080B1B]">
        {children}
      </body>
    </html>
  );
}
