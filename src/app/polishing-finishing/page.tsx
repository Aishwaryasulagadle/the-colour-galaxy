import Link from "next/link";
import { ChevronRight, ArrowRight, ShieldCheck, CheckCircle2 } from "lucide-react";
import { TopContactBar } from "@/components/layout/TopContactBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/shared/FloatingWhatsApp";
import { ProductCard } from "@/components/catalogue/ProductCard";
import { INITIAL_PRODUCTS } from "@/data/catalogue";

export const metadata = {
  title: "Polishing & Finishing | The Colour Galaxy | Pune",
  description: "3M Perfect-It rubbing compounds, foam pads, microfibre cloths, glazes, and ceramic finishing in Pune.",
};

export default function PolishingFinishingPage() {
  const products = INITIAL_PRODUCTS.filter((p) => p.category === "Polishing & Finishing");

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
            <span className="text-[#3B82F6] font-semibold">Polishing & Finishing</span>
          </div>
          <span className="inline-block px-3 py-1 rounded bg-[#9333EA]/20 border border-[#1F3558] text-[#3B82F6] text-xs font-bold tracking-wider uppercase">
            Mirror Gloss Detailing
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Polishing, Compounding & Surface Finishing
          </h1>
          <p className="text-base sm:text-lg text-gray-300 max-w-3xl font-light leading-relaxed">
            Professional 3M and premium detailing compounds that eliminate P1500-P3000 sanding scratches, eliminate holograms, and restore factory clearcoat gloss.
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
                01 · Scratch Elimination
              </span>
              <h3 className="text-xl font-extrabold text-[#14213D] tracking-tight">
                Fast Cut Compounds
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed font-light">
                High-removal rate abrasive pastes that eliminate sanding marks without excessive dusting.
              </p>
            </div>

            {/* Feature 02 */}
            <div className="pt-6 md:pt-0 md:px-6 first:pl-0 last:pr-0 space-y-3">
              <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#3B82F6]">
                02 · Hologram Polish
              </span>
              <h3 className="text-xl font-extrabold text-[#14213D] tracking-tight">
                Swirl & Hologram Glazes
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed font-light">
                Ultra-fine machine polishes providing deep reflective optical clarity on dark and metallic paintwork.
              </p>
            </div>

            {/* Feature 03 */}
            <div className="pt-6 md:pt-0 md:px-6 first:pl-0 last:pr-0 space-y-3">
              <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#3B82F6]">
                03 · Thermal Dissipation
              </span>
              <h3 className="text-xl font-extrabold text-[#14213D] tracking-tight">
                Wool & Waffle Foam Pads
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed font-light">
                Engineered foam structures with thermal dissipating channels for rotary and dual-action polishers.
              </p>
            </div>
          </div>
        </section>

        <div>
          <h2 className="text-xl font-extrabold text-[#14213D] mb-6">Polishing Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>

        <div className="p-8 rounded-2xl bg-[#14213D] text-white flex flex-col sm:flex-row justify-between items-center gap-6 border-l-4 border-[#1F3558]">
          <div>
            <h3 className="text-lg font-bold">Detailing Studio Consumables</h3>
            <p className="text-xs text-gray-300 mt-1">Special package pricing on full 3M 1-Step and 3-Step polishing systems.</p>
          </div>
          <Link href="/request-a-quote?category=Polishing+%26+Finishing" className="px-6 py-3 rounded bg-[#9333EA] hover:from-[#9333EA] hover:to-[#EC4899] text-white font-extrabold text-xs uppercase tracking-wider transition shrink-0">
            Request Detailing Rates
          </Link>
        </div>
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
