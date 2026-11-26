import Link from "next/link";
import { ChevronRight, ArrowRight, Layers, ShieldCheck, CheckCircle2, Download } from "lucide-react";
import { TopContactBar } from "@/components/layout/TopContactBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/shared/FloatingWhatsApp";
import { ProductCard } from "@/components/catalogue/ProductCard";
import { INITIAL_PRODUCTS } from "@/data/catalogue";

export const metadata = {
  title: "Automotive Paints | The Colour Galaxy | Pune",
  description: "High-solid 2K clearcoats, OEM automotive basecoats, primers, and polyurethane paints in Pimpri-Chinchwad, Pune.",
};

export default function AutomotivePaintsPage() {
  const products = INITIAL_PRODUCTS.filter((p) => p.category === "Automotive Paints" || p.category === "Automotive Refinish");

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
            <span className="text-[#C5A04A] font-semibold">Automotive Paints</span>
          </div>
          <span className="inline-block px-3 py-1 rounded bg-[#C5A04A]/20 border border-[#C5A04A] text-[#C5A04A] text-xs font-bold tracking-wider uppercase">
            Refinish Systems
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Automotive Paints & 2K Clearcoats
          </h1>
          <p className="text-base sm:text-lg text-gray-300 max-w-3xl font-light leading-relaxed">
            Professional 2-component polyurethane topcoats, high-build primer surfacers, metallic basecoats, and OEM refinishing solutions.
          </p>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 flex-1 w-full space-y-16">
        {/* Architectural Technical Spec Matrix (No cards, no borders, no bullet lists) */}
        <section className="relative">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 divide-y md:divide-y-0 md:divide-x divide-gray-200">
            {/* Feature 01 */}
            <div className="pt-6 md:pt-0 md:px-6 first:pl-0 last:pr-0 space-y-3">
              <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#C5A04A]">
                01 · Clearcoat
              </span>
              <h3 className="text-xl font-extrabold text-[#111111] tracking-tight">
                High Solids Clearcoats
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed font-light">
                Exceptional DOI (Distinction of Image), UV protection, and mirror finish scratch resistance.
              </p>
            </div>

            {/* Feature 02 */}
            <div className="pt-6 md:pt-0 md:px-6 first:pl-0 last:pr-0 space-y-3">
              <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#C5A04A]">
                02 · Formulation
              </span>
              <h3 className="text-xl font-extrabold text-[#111111] tracking-tight">
                OEM Basecoats
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed font-light">
                Metallic, pearl, and solid formulations matching Maruti, Hyundai, Tata, Mahindra, and luxury imports.
              </p>
            </div>

            {/* Feature 03 */}
            <div className="pt-6 md:pt-0 md:px-6 first:pl-0 last:pr-0 space-y-3">
              <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#C5A04A]">
                03 · Undercoat
              </span>
              <h3 className="text-xl font-extrabold text-[#111111] tracking-tight">
                High-Build Surfacers
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed font-light">
                Quick-drying 4:1 acrylic primers with smooth sandability and zero pinhole shrinkage.
              </p>
            </div>
          </div>
        </section>

        <div>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-extrabold text-[#111111]">Available Products in this Category</h2>
            <Link href="/products" className="text-xs font-bold text-[#C5A04A] hover:underline flex items-center gap-1">
              View All Catalogue <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>

        <div className="p-8 rounded-2xl bg-[#111111] text-white flex flex-col sm:flex-row justify-between items-center gap-6 border-l-4 border-[#C5A04A]">
          <div>
            <h3 className="text-lg font-bold">Need Bulk Automotive Paint Supply?</h3>
            <p className="text-xs text-gray-300 mt-1">Get custom trade rates and delivery schedules for your body shop.</p>
          </div>
          <Link href="/request-a-quote?category=Automotive+Paints" className="px-6 py-3 rounded bg-[#C5A04A] hover:bg-[#A88432] text-black font-extrabold text-xs uppercase tracking-wider transition shrink-0">
            Request Quotation
          </Link>
        </div>
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
