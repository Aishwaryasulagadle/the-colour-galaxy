import Link from "next/link";
import { 
  FileText, 
  Download, 
  ChevronRight, 
  ArrowRight, 
  ShieldCheck, 
  CheckCircle2, 
  Layers,
  FileCheck2
} from "lucide-react";
import { TopContactBar } from "@/components/layout/TopContactBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/shared/FloatingWhatsApp";

export const metadata = {
  title: "Technical Resources & Catalogues | The Colour Galaxy | Pune",
  description: "Download complete product catalogues, category brochures, and technical refinish guides for automotive and industrial paints in Pune.",
};

export default function TechnicalResourcesPage() {
  const catalogues = [
    {
      title: "Complete Corporate Product Catalogue 2026",
      category: "Full Catalogue",
      size: "8.4 MB",
      format: "PDF Document",
      desc: "Comprehensive overview of all automotive paints, 2K clearcoats, industrial coatings, 3M and Norton abrasives.",
      actionLabel: "Download Complete Catalogue"
    },
    {
      title: "Automotive Refinish & 2K Systems Brochure",
      category: "Category Catalogue",
      size: "4.2 MB",
      format: "PDF Document",
      desc: "Detailed mixing ratios, flash-off periods, and drying intervals for high-build surfacers and clearcoats.",
      actionLabel: "Download Refinish Brochure"
    },
    {
      title: "Norton & 3M Surface Sanding Abrasives Guide",
      category: "Abrasives Guide",
      size: "3.8 MB",
      format: "PDF Document",
      desc: "Grit progression selection chart (P80 to P3000), multi-hole vacuum disc extraction, and dry machine sanding tips.",
      actionLabel: "Download Sanding Chart"
    },
    {
      title: "Heavy Industrial Protective Coatings Manual",
      category: "Industrial Coatings",
      size: "5.1 MB",
      format: "PDF Document",
      desc: "Epoxy anti-corrosive primer specifications, DFT recommendations, and polyurethane topcoat chemical resistance tables.",
      actionLabel: "Download Industrial Manual"
    },
    {
      title: "Automotive Paint Accessories & Consumables Leaflet",
      category: "Consumables",
      size: "2.1 MB",
      format: "PDF Document",
      desc: "High-temperature masking tapes, paint strainers, PP graduated mixing cups, and degreasing wipes.",
      actionLabel: "Download Consumables Leaflet"
    },
    {
      title: "Automated Shade Formulation & Code Guide",
      category: "Colour Matching",
      size: "2.9 MB",
      format: "PDF Document",
      desc: "How to locate vehicle OEM paint codes, submission instructions, and sample preparation guidelines.",
      actionLabel: "Download Shade Guide"
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#14213D]">
      <TopContactBar />
      <Header />

      {/* Hero Banner */}
      <section className="bg-fluid-banner text-white py-16 px-4 sm:px-6 lg:px-8 border-b-2 border-[#1F3558]">
        <div className="max-w-7xl mx-auto space-y-4">
          <div className="flex items-center gap-2 text-xs text-gray-400">
            <Link href="/" className="hover:text-[#3B82F6] transition">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#3B82F6] font-semibold">Technical Resources</span>
          </div>
          <span className="inline-block px-3 py-1 rounded bg-[#9333EA]/20 border border-[#1F3558] text-[#3B82F6] text-xs font-bold tracking-wider uppercase">
            Downloadable Catalogues
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Technical Resources & PDF Catalogues
          </h1>
          <p className="text-base sm:text-lg text-gray-300 max-w-3xl font-light leading-relaxed">
            Access official downloadable product brochures, category catalogues, application guides, and technical reference charts.
          </p>
        </div>
      </section>

      {/* Main Catalogues Grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex-1 w-full space-y-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {catalogues.map((cat, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-[#E2E8F0] bg-white hover:border-[#1F3558] hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden group"
            >
              <div className="p-8 space-y-4">
                <div className="flex justify-between items-center">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-[#14213D] to-[#9333EA] text-white flex items-center justify-center font-bold shadow-md group-hover:scale-105 transition-transform">
                    <FileText className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider bg-[#F1F5F9] px-2.5 py-1 rounded border border-gray-200">
                    {cat.format} · {cat.size}
                  </span>
                </div>

                <span className="text-xs font-bold text-[#3B82F6] uppercase tracking-wider block">
                  {cat.category}
                </span>

                <h2 className="text-lg font-extrabold text-[#14213D] group-hover:text-[#14213D] transition">
                  {cat.title}
                </h2>

                <p className="text-xs text-gray-600 leading-relaxed">
                  {cat.desc}
                </p>
              </div>

              <div className="p-6 bg-[#F8FAFC] border-t border-gray-100">
                <Link
                  href="/request-a-quote?resource=true"
                  className="w-full py-3 px-4 rounded-xl bg-[#14213D] hover:bg-black text-[#3B82F6] font-bold text-xs uppercase tracking-wider text-center block transition shadow-sm group-hover:bg-[#9333EA] group-hover:text-black flex items-center justify-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  {cat.actionLabel}
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Future Scope Notice (Document 03 & 04 Compliance) */}
        <div className="p-6 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs text-gray-600 space-y-2">
          <div className="flex items-center gap-2 font-semibold text-gray-800">
            <FileCheck2 className="w-4 h-4 text-[#3B82F6]" />
            Technical Data Sheets (TDS) & Material Safety Data Sheets (MSDS)
          </div>
          <p>
            Official TDS and SDS/MSDS compliance certificates for specific industrial batches and 2K polyurethane chemicals are provided on customer request alongside commercial quotation packages.
          </p>
        </div>
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
