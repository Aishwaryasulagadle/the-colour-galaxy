import Image from "next/image";
import Link from "next/link";
import { ChevronRight, ArrowRight, ShieldCheck, CheckCircle2, Award } from "lucide-react";
import { TopContactBar } from "@/components/layout/TopContactBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/shared/FloatingWhatsApp";
import { BRANDS_LIST, INITIAL_PRODUCTS } from "@/data/catalogue";

export const metadata = {
  title: "Brand Directory | The Colour Galaxy | Pune",
  description: "Explore genuine paint, abrasive, and detailing products from 3M, Norton, Esdee Paints, Jotun, and Asian Paints.",
};

export default function BrandsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#111111]">
      <TopContactBar />
      <Header />

      {/* Hero Banner */}
      <section className="bg-fluid-banner text-white py-16 px-4 sm:px-6 lg:px-8 border-b-2 border-[#C5A04A]">
        <div className="max-w-7xl mx-auto space-y-4">
          <div className="flex items-center gap-2 text-xs text-gray-400">
            <Link href="/" className="hover:text-[#C5A04A] transition">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#C5A04A] font-semibold">Brands</span>
          </div>
          <span className="inline-block px-3 py-1 rounded bg-[#C5A04A]/20 border border-[#C5A04A] text-[#C5A04A] text-xs font-bold tracking-wider uppercase">
            Brand Directory
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Our Brand Portfolio
          </h1>
          <p className="text-base sm:text-lg text-gray-300 max-w-3xl font-light leading-relaxed">
            We partner with industry-leading manufacturers to supply 100% genuine automotive refinishing, heavy-duty industrial coatings, and professional surface sanding abrasives.
          </p>
        </div>
      </section>

      {/* Main Brands Grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex-1 w-full space-y-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {BRANDS_LIST.map((brand) => {
            const count = INITIAL_PRODUCTS.filter((p) => p.brand.toLowerCase() === brand.name.toLowerCase()).length;
            return (
              <div
                key={brand.slug}
                className="rounded-2xl bg-white shadow-sm hover:shadow-2xl transition-all duration-300 flex flex-col justify-between overflow-hidden group"
              >
                <div className="p-8 border-b border-gray-100 bg-[#F9F9F9] flex flex-col items-center text-center">
                  <div className="w-full h-20 relative flex items-center justify-center p-3 mb-2 group-hover:scale-105 transition-transform">
                    <Image
                      src={brand.logo}
                      alt={`${brand.name} Official Logo`}
                      width={160}
                      height={60}
                      className="object-contain max-h-16 w-auto"
                    />
                  </div>
                  <h2 className="text-xl font-extrabold text-[#111111] group-hover:text-[#A88432] transition mt-2">
                    {brand.name}
                  </h2>
                  <p className="text-xs text-gray-500 mt-1">{brand.tagline}</p>
                </div>

                <div className="p-6 space-y-4">
                  <div className="flex justify-between items-center text-xs text-gray-600">
                    <span>Catalogue Items:</span>
                    <strong className="text-black">{count > 0 ? `${count} Active Products` : "Complete Range Available"}</strong>
                  </div>

                  <div className="pt-2">
                    <Link
                      href={`/brands/${brand.slug}`}
                      className="w-full py-3 px-4 rounded-xl bg-[#111111] hover:bg-black text-[#C5A04A] font-bold text-xs uppercase tracking-wider text-center block transition shadow-sm flex items-center justify-center gap-2 group-hover:bg-[#C5A04A] group-hover:text-black"
                    >
                      View {brand.name} Products <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Verification Note (Document 02 & Document 04 Compliance) */}
        <div className="p-6 rounded-xl bg-[#F9F9F9] border border-[#E5E5E5] text-xs text-gray-600 space-y-2">
          <div className="flex items-center gap-2 font-semibold text-gray-800">
            <ShieldCheck className="w-4 h-4 text-[#C5A04A]" />
            Brand Authenticity & Verification
          </div>
          <p>
            The Colour Galaxy guarantees authentic supplies. All brand names, logos, and trademarks (3M, Norton, Esdee Paints, Jotun, Asian Paints) are properties of their respective manufacturers. Product availability and batch integrity are verified for every commercial dispatch.
          </p>
        </div>
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
