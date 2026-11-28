import Link from "next/link";
import { ChevronRight, ArrowRight, Wrench, ShieldCheck, CheckCircle2 } from "lucide-react";
import { TopContactBar } from "@/components/layout/TopContactBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/shared/FloatingWhatsApp";
import { ProductCard } from "@/components/catalogue/ProductCard";
import { INITIAL_PRODUCTS } from "@/data/catalogue";

export const metadata = {
  title: "Automotive Refinish Systems | The Colour Galaxy | Pune",
  description: "Body fillers, 2K surfacers, thinners, and crash repair refinishing solutions in Pimpri-Chinchwad, Pune.",
};

export default function AutomotiveRefinishPage() {
  const products = INITIAL_PRODUCTS.filter((p) => p.category === "Automotive Refinish" || p.category === "Automotive Paints");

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
            <span className="text-[#3B82F6] font-semibold">Automotive Refinish</span>
          </div>
          <span className="inline-block px-3 py-1 rounded bg-[#9333EA]/20 border border-[#1F3558] text-[#3B82F6] text-xs font-bold tracking-wider uppercase">
            Body Shop Crash Repair
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Automotive Refinishing Systems
          </h1>
          <p className="text-base sm:text-lg text-gray-300 max-w-3xl font-light leading-relaxed">
            Engineered materials for vehicle crash repair: lightweight polyester putties, high-build primer surfacers, degreasers, plastic adhesion promoters, and specialty thinners.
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
                01 · Leveling
              </span>
              <h3 className="text-xl font-extrabold text-[#14213D] tracking-tight">
                Body Fillers & Putties
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed font-light">
                Soft-spreading, pinhole-resistant polyester body fillers for deep dent leveling and fine contouring.
              </p>
            </div>

            {/* Feature 02 */}
            <div className="pt-6 md:pt-0 md:px-6 first:pl-0 last:pr-0 space-y-3">
              <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#3B82F6]">
                02 · Substrate Bond
              </span>
              <h3 className="text-xl font-extrabold text-[#14213D] tracking-tight">
                Plastic Adhesion Promoters
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed font-light">
                Specialized 1K primers providing permanent bond adhesion on automotive bumpers and trim plastics.
              </p>
            </div>

            {/* Feature 03 */}
            <div className="pt-6 md:pt-0 md:px-6 first:pl-0 last:pr-0 space-y-3">
              <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#3B82F6]">
                03 · Viscosity & Flow
              </span>
              <h3 className="text-xl font-extrabold text-[#14213D] tracking-tight">
                Specialized 2K Thinners
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed font-light">
                Slow, medium, and fast reactive thinners engineered to prevent solvent boiling and orange peel.
              </p>
            </div>
          </div>
        </section>

        <div>
          <h2 className="text-xl font-extrabold text-[#14213D] mb-6">Refinish Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>

        <div className="p-8 rounded-2xl bg-[#14213D] text-white flex flex-col sm:flex-row justify-between items-center gap-6 border-l-4 border-[#1F3558]">
          <div>
            <h3 className="text-lg font-bold">Workshop Monthly Supply Contracts</h3>
            <p className="text-xs text-gray-300 mt-1">Direct deliveries to multi-brand bodyshops and insurance claim repair centers in Pune.</p>
          </div>
          <Link href="/request-a-quote?category=Automotive+Refinish" className="px-6 py-3 rounded bg-[#9333EA] hover:from-[#9333EA] hover:to-[#EC4899] text-white font-extrabold text-xs uppercase tracking-wider transition shrink-0">
            Request Refinish Rates
          </Link>
        </div>
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
