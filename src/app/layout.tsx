import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Colour Galaxy | Automotive & Industrial Paint Solutions | Pune",
  description:
    "The Colour Galaxy is a premier automotive, industrial, and decorative paint & allied products supplier in Pimpri-Chinchwad, Pune. Authorized solutions from 3M, Norton, Esdee Paints, Jotun, and Asian Paints.",
  keywords: [
    "The Colour Galaxy",
    "Automotive Paints Pune",
    "Pimpri-Chinchwad Paint Solutions",
    "Industrial Coatings Pune",
    "3M Products",
    "Norton Abrasives",
    "Esdee Paints",
    "Jotun Protective Coatings",
    "Asian Paints",
    "Colour Matching Solutions",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-white text-[#172B3A] antialiased selection:bg-[#FFC928] selection:text-[#071A2D]">
        {children}
      </body>
    </html>
  );
}
