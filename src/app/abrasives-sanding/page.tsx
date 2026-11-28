import Link from "next/link";
import { ChevronRight, ArrowRight, Layers, ShieldCheck, CheckCircle2 } from "lucide-react";
import { TopContactBar } from "@/components/layout/TopContactBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/shared/FloatingWhatsApp";
import { ProductCard } from "@/components/catalogue/ProductCard";
import { INITIAL_PRODUCTS } from "@/data/catalogue";

export const metadata = {
  title: "Abrasives & Sanding Products | The Colour Galaxy | Pune",
  description: "Norton and 3M sanding discs, dry sanding rolls, abrasive sheets, and foam interfaces in Pune.",
};

export default function AbrasivesSandingPage() {
  const products = INITIAL_PRODUCTS.filter((p) => p.category === "Abrasives & Sanding");

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#14213D]">
      <TopContactBar />
      <Header />

      <section className="bg-fluid-banner text-white py-16 px-4 sm:px-6 lg:px-8 border-b-2 border-[#1F3558]">
        <div className="max-w-7xl mx-auto space-y-4">
          <div className="flex items-center gap-2 text-xs text-gray-400">
            <Link href="/" className="hover:text-[#3B82F6] transition">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link href="/products" className="hover:text-[#3B82F6] transition">Products</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#3B82F6] font-semibold">Abrasives & Sanding</span>
          </div>
          <span className="inline-block px-3 py-1 rounded bg-[#9333EA]/20 border border-[#1F3558] text-[#3B82F6] text-xs font-bold tracking-wider uppercase">
            Surface Preparation
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Abrasives & Sanding Solutions
          </h1>
          <p className="text-base sm:text-lg text-gray-300 max-w-3xl font-light leading-relaxed">
            High-efficiency hook-and-loop sanding discs, multi-hole dust extraction systems, ceramic grain abrasives, and waterproof sanding papers from Norton and 3M.
          </p>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 flex-1 w-full space-y-12">
        {/* Architectural Technical Spec Matrix (No cards, no borders, no bullet lists) */}
        <section className="relative">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 divide-y md:divide-y-0 md:divide-x divide-gray-200">
            {/* Feature 01 */}
            <div className="pt-6 md:pt-0 md:px-6 first:pl-0 last:pr-0 space-y-3">
              <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#3B82F6]">
                01 · Machine Disc
              </span>
              <h3 className="text-xl font-extrabold text-[#14213D] tracking-tight">
                Dry Machine Sanding Discs
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed font-light">
                P80 to P800 multi-air ceramic discs that cut faster and resist loading during filler sanding.
              </p>
            </div>

            {/* Feature 02 */}
            <div className="pt-6 md:pt-0 md:px-6 first:pl-0 last:pr-0 space-y-3">
              <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#3B82F6]">
                02 · Wet Sanding
              </span>
              <h3 className="text-xl font-extrabold text-[#14213D] tracking-tight">
                Waterproof Sanding Sheets
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed font-light">
                Silicon carbide wet paper up to P3000 for ultra-fine blend transitions and clearcoat leveling.
              </p>
            </div>

            {/* Feature 03 */}
            <div className="pt-6 md:pt-0 md:px-6 first:pl-0 last:pr-0 space-y-3">
              <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#3B82F6]">
                03 · Contour Finishing
              </span>
              <h3 className="text-xl font-extrabold text-[#14213D] tracking-tight">
                Foam Hand Sanding Pads
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed font-light">
                Flexible sponge pads ideal for curved bumpers, contours, and complex panel edges.
              </p>
            </div>
          </div>
        </section>

        <div>
          <h2 className="text-xl font-extrabold text-[#14213D] mb-6">Abrasive Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>

        <div className="p-8 rounded-2xl bg-[#14213D] text-white flex flex-col sm:flex-row justify-between items-center gap-6 border-l-4 border-[#1F3558]">
          <div>
            <h3 className="text-lg font-bold">Bulk Box & Cartons Available</h3>
            <p className="text-xs text-gray-300 mt-1">Get discounted carton pricing on 3M Purple Clean Sanding and Norton Pro Plus discs.</p>
          </div>
          <Link href="/request-a-quote?category=Abrasives+%26+Sanding" className="px-6 py-3 rounded bg-[#9333EA] hover:from-[#9333EA] hover:to-[#EC4899] text-white font-extrabold text-xs uppercase tracking-wider transition shrink-0">
            Request Abrasives Quote
          </Link>
        </div>
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
