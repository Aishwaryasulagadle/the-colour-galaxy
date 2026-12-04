import Link from "next/link";
import { ChevronRight, ArrowRight, CheckCircle2 } from "lucide-react";
import { TopContactBar } from "@/components/layout/TopContactBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/shared/FloatingWhatsApp";
import { ProductCard } from "@/components/catalogue/ProductCard";
import { INITIAL_PRODUCTS } from "@/data/catalogue";

export const metadata = {
  title: "Paint Accessories & Allied Consumables | The Colour Galaxy | Pune",
  description: "Masking tapes, paint strainers, mixing cups, spray gun accessories, and surface cleaners in Pune.",
};

export default function PaintAccessoriesPage() {
  const products = INITIAL_PRODUCTS.filter(
    (p) =>
      p.category === "Spray Guns & Accessories" ||
      p.category === "Sealants & Adhesives"
  );
  const accessories = [
    { title: "High-Temperature Masking Tapes", desc: "Automotive automotive crepe tapes resistant to 120°C booth bake cycles with clean peel and zero adhesive residue." },
    { title: "Graduated Mixing Cups & Sticks", desc: "Solvent-resistant PP cups calibrated with 2:1, 4:1, and 5:1 volume scales for error-free hardener mixing." },
    { title: "Nylon Mesh Paint Strainers", desc: "Fine 125 & 190 micron cone strainers removing micro dust and agglomerations before gun filling." },
    { title: "Anti-Static Tack Rags", desc: "Tacky lint-free cloth picking up airborne dust particles and sanding residues prior to basecoat spraying." },
    { title: "Booth Protection Films", desc: "Electrostatic cling masking sheeting with paint absorption coating to prevent overspray flaking." },
    { title: "Degreasers & Wax Removers", desc: "Fast-evaporating solvent and waterborne cleaners eliminating silicones, road grime, and fingerprint grease." }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F7FA] text-[#172B3A]">
      <TopContactBar />
      <Header />

      <section className="bg-fluid-banner text-white py-16 px-4 sm:px-6 lg:px-8 border-b border-white/10">
        <div className="max-w-7xl mx-auto space-y-4">
          <div className="flex items-center gap-2 text-xs text-gray-400">
            <Link href="/" className="hover:text-[#FFC928] transition">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link href="/products" className="hover:text-[#FFC928] transition">Products</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#FFC928] font-semibold">Paint Accessories</span>
          </div>
          <span className="inline-block px-3 py-1 rounded bg-[#0B2239] border border-[#FFC928]/40 text-[#FFC928] text-xs font-bold tracking-wider uppercase">
            Essential Consumables
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Paint Accessories & Allied Consumables
          </h1>
          <p className="text-base sm:text-lg text-gray-300 max-w-3xl font-light leading-relaxed">
            High-reliability body shop accessories that prevent contamination, ensure accurate mixing ratios, and maintain paint booth cleanliness.
          </p>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 flex-1 w-full space-y-16">
        {/* Architectural Technical Spec Matrix (No cards, no borders, no bullet lists) */}
        <section className="relative">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 divide-y md:divide-y-0 md:divide-x divide-gray-200">
            {accessories.slice(0, 3).map((item, idx) => (
              <div key={idx} className="pt-6 md:pt-0 md:px-6 first:pl-0 last:pr-0 space-y-3">
                <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#1265A8]">
                  {`0${idx + 1} · Consumable`}
                </span>
                <h3 className="text-xl font-extrabold text-[#172B3A] tracking-tight">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed font-light">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 divide-y md:divide-y-0 md:divide-x divide-gray-200 pt-10 border-t border-gray-200 mt-10">
            {accessories.slice(3, 6).map((item, idx) => (
              <div key={idx} className="pt-6 md:pt-0 md:px-6 first:pl-0 last:pr-0 space-y-3">
                <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#1265A8]">
                  {`0${idx + 4} · Consumable`}
                </span>
                <h3 className="text-xl font-extrabold text-[#172B3A] tracking-tight">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed font-light">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        <div>
          <h2 className="text-xl font-extrabold text-[#172B3A] mb-6">
            Spray Guns, Cup Systems &amp; Accessories
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>

        <div className="p-8 rounded-2xl bg-[#071A2D] text-white flex flex-col sm:flex-row justify-between items-center gap-6 border-l-4 border-[#FFC928]">
          <div>
            <h3 className="text-lg font-bold">Bundle Accessories with Your Paint Order</h3>
            <p className="text-xs text-gray-300 mt-1">Combine masking tapes, cups, and strainers with your bulk paint shipment.</p>
          </div>
          <Link href="/request-a-quote?category=Paint+Accessories" className="px-6 py-3 rounded bg-[#FFC928] hover:bg-[#E5B21A] text-[#071A2D] font-extrabold text-xs uppercase tracking-wider transition shrink-0">
            Request Consumables Quote
          </Link>
        </div>
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
