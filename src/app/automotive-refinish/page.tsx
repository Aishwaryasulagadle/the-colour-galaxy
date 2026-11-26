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
    <div className="min-h-screen flex flex-col bg-white text-[#111111]">
      <TopContactBar />
      <Header />

      <section className="bg-fluid-banner text-white py-16 px-4 sm:px-6 lg:px-8 border-b-2 border-[#C5A04A]">
        <div className="max-w-7xl mx-auto space-y-4">
          <div className="flex items-center gap-2 text-xs text-gray-400">
            <Link href="/" className="hover:text-[#C5A04A] transition">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link href="/products" className="hover:text-[#C5A04A] transition">Products</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#C5A04A] font-semibold">Automotive Refinish</span>
          </div>
          <span className="inline-block px-3 py-1 rounded bg-[#C5A04A]/20 border border-[#C5A04A] text-[#C5A04A] text-xs font-bold tracking-wider uppercase">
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
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-xl border border-[#E5E5E5] bg-[#F9F9F9] space-y-2">
            <h3 className="font-bold text-sm text-[#111111]">Body Fillers & Putties</h3>
            <p className="text-xs text-gray-600">Soft-spreading, pinhole-resistant polyester body fillers for deep dent leveling and fine contouring.</p>
          </div>
          <div className="p-6 rounded-xl border border-[#E5E5E5] bg-[#F9F9F9] space-y-2">
            <h3 className="font-bold text-sm text-[#111111]">Plastic Adhesion Promoters</h3>
            <p className="text-xs text-gray-600">Specialized 1K primers providing permanent bond adhesion on automotive bumpers and trim plastics.</p>
          </div>
          <div className="p-6 rounded-xl border border-[#E5E5E5] bg-[#F9F9F9] space-y-2">
            <h3 className="font-bold text-sm text-[#111111]">Specialized 2K Thinners</h3>
            <p className="text-xs text-gray-600">Slow, medium, and fast reactive thinners engineered to prevent solvent boiling and orange peel.</p>
          </div>
        </div>

        <div>
          <h2 className="text-xl font-extrabold text-[#111111] mb-6">Refinish Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>

        <div className="p-8 rounded-2xl bg-[#111111] text-white flex flex-col sm:flex-row justify-between items-center gap-6 border-l-4 border-[#C5A04A]">
          <div>
            <h3 className="text-lg font-bold">Workshop Monthly Supply Contracts</h3>
            <p className="text-xs text-gray-300 mt-1">Direct deliveries to multi-brand bodyshops and insurance claim repair centers in Pune.</p>
          </div>
          <Link href="/request-a-quote?category=Automotive+Refinish" className="px-6 py-3 rounded bg-[#C5A04A] hover:bg-[#A88432] text-black font-extrabold text-xs uppercase tracking-wider transition shrink-0">
            Request Refinish Rates
          </Link>
        </div>
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
