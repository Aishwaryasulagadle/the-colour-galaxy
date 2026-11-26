import Link from "next/link";
import { ChevronRight, ArrowRight, Factory, ShieldCheck, CheckCircle2 } from "lucide-react";
import { TopContactBar } from "@/components/layout/TopContactBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/shared/FloatingWhatsApp";
import { ProductCard } from "@/components/catalogue/ProductCard";
import { INITIAL_PRODUCTS } from "@/data/catalogue";

export const metadata = {
  title: "Industrial Paints & Protective Coatings | The Colour Galaxy | Pune",
  description: "High-build epoxy primers, polyurethane topcoats, pipeline coatings, and anti-corrosive industrial paints in Pune.",
};

export default function IndustrialPaintsPage() {
  const products = INITIAL_PRODUCTS.filter((p) => p.category === "Industrial Paints");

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
            <span className="text-[#C5A04A] font-semibold">Industrial Paints</span>
          </div>
          <span className="inline-block px-3 py-1 rounded bg-[#C5A04A]/20 border border-[#C5A04A] text-[#C5A04A] text-xs font-bold tracking-wider uppercase">
            Heavy Duty Protection
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Industrial Paints & Protective Coatings
          </h1>
          <p className="text-base sm:text-lg text-gray-300 max-w-3xl font-light leading-relaxed">
            Engineered anti-corrosive epoxies, polyurethane coatings, heat-resistant systems, and structural steel finishes from brands like Jotun and Asian Paints.
          </p>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 flex-1 w-full space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-xl border border-[#E5E5E5] bg-[#F9F9F9] space-y-2">
            <h3 className="font-bold text-sm text-[#111111]">Epoxy Anti-Corrosives</h3>
            <p className="text-xs text-gray-600">Polyamide and amine-cured barrier primers for extreme industrial environment protection.</p>
          </div>
          <div className="p-6 rounded-xl border border-[#E5E5E5] bg-[#F9F9F9] space-y-2">
            <h3 className="font-bold text-sm text-[#111111]">Polyurethane Enamels</h3>
            <p className="text-xs text-gray-600">Non-yellowing aliphatic PU topcoats providing outstanding gloss and weather resistance.</p>
          </div>
          <div className="p-6 rounded-xl border border-[#E5E5E5] bg-[#F9F9F9] space-y-2">
            <h3 className="font-bold text-sm text-[#111111]">Factory Machinery Finishes</h3>
            <p className="text-xs text-gray-600">Fast-drying industrial machinery enamels resistant to cutting oils, lubricants, and abrasion.</p>
          </div>
        </div>

        <div>
          <h2 className="text-xl font-extrabold text-[#111111] mb-6">Industrial Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>

        <div className="p-8 rounded-2xl bg-[#111111] text-white flex flex-col sm:flex-row justify-between items-center gap-6 border-l-4 border-[#C5A04A]">
          <div>
            <h3 className="text-lg font-bold">Technical Specifications & Project Bids</h3>
            <p className="text-xs text-gray-300 mt-1">Submit your engineering coating specification sheet for official rate estimates.</p>
          </div>
          <Link href="/request-a-quote?category=Industrial+Paints" className="px-6 py-3 rounded bg-[#C5A04A] hover:bg-[#A88432] text-black font-extrabold text-xs uppercase tracking-wider transition shrink-0">
            Submit Project RFQ
          </Link>
        </div>
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
