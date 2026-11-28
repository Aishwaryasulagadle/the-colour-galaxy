import Link from "next/link";
import { 
  Car, 
  Factory, 
  Wrench, 
  Truck, 
  Building2, 
  ShieldCheck, 
  CheckCircle2, 
  ChevronRight, 
  ArrowRight,
  Phone
} from "lucide-react";
import { RotaryBufferIcon } from "@/components/shared/BrandLogo";
import { TopContactBar } from "@/components/layout/TopContactBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/shared/FloatingWhatsApp";

export const metadata = {
  title: "Industries We Serve | The Colour Galaxy | Pune",
  description: "Specialized paint and abrasive solutions for automotive body shops, industrial manufacturing, detailing studios, and commercial fabricators in Pune.",
};

export default function IndustriesWeServePage() {
  const industries = [
    {
      id: "automotive-refinish",
      title: "Automotive Body Shops & Crash Repair",
      icon: Car,
      description: "Dedicated supplies for multi-brand collision repair centers, insurance claim body shops, and vehicle restoration workshops.",
      challenges: ["Panel-to-panel color mismatch", "Pinhole shrinkage in body filler", "Long booth baking cycles"],
      solutions: "Spectrophotometer shade matching, high-build quick-drying 2K surfacers, and fast-curing polyurethane clearcoats.",
      recommendedProducts: ["2K High-Solid Clearcoats", "Polyester Body Putties", "Norton Dry Sanding Discs", "Custom OEM Basecoats"],
      link: "/automotive-refinish"
    },
    {
      id: "industrial-manufacturing",
      title: "Industrial Manufacturing & Equipment",
      icon: Factory,
      description: "Engineered protective barrier finishes for machine tool builders, industrial equipment manufacturers, and sheet metal fabricators.",
      challenges: ["Chemical & coolant exposure", "Corrosion in coastal/saline environments", "Surface abrasion during transit"],
      solutions: "Polyamide-cured epoxy primers and aliphatic polyurethane topcoats with superior UV and chemical resistance.",
      recommendedProducts: ["Epoxy Barrier Primers", "Polyurethane Enamels", "Etch Primers", "Anti-Corrosive Zinc Phosphate"],
      link: "/industrial-paints"
    },
    {
      id: "detailing-studios",
      title: "Automotive Detailing & Ceramic Studios",
      icon: RotaryBufferIcon,
      description: "High-tier consumables for paint correction studios, ceramic coating applicators, and high-end automotive grooming salons.",
      challenges: ["Micro-swirls and holograms on dark paint", "Excessive compounding dust", "Clearcoat haze"],
      solutions: "3M Perfect-It 1-Step compounding liquids, swirl-eliminating glazes, and waffle foam pads.",
      recommendedProducts: ["3M Fast Cut Compounds", "Microfibre Buffing Cloths", "Dual-Action Waffle Pads", "Surface Prep Clays"],
      link: "/polishing-finishing"
    },
    {
      id: "garages-workshops",
      title: "Commercial Workshops & Fleet Operators",
      icon: Wrench,
      description: "Routine maintenance and paint touch-up supplies for state transport buses, commercial fleets, and general auto repair garages.",
      challenges: ["Tight maintenance turnarounds", "Consistent color formulation for fleets", "Budget bulk consumables"],
      solutions: "Pre-batched fleet shade formulations, bulk carton abrasive discs, and volume trade discount tiers.",
      recommendedProducts: ["Commercial Enamels", "Fast-Drying Primers", "Masking Tapes", "Mixing Cups & Strainers"],
      link: "/products"
    },
    {
      id: "contractors-fabricators",
      title: "Structural Fabricators & Contractors",
      icon: Building2,
      description: "Protective coating supply for PEB (Pre-Engineered Building) manufacturers, steel structures, pipelines, and storage tanks.",
      challenges: ["Long-term weathering", "Moisture barrier longevity", "DFT (Dry Film Thickness) compliance"],
      solutions: "Heavy-build high-solids industrial primers and high-durability external protective coats.",
      recommendedProducts: ["Jotun Barrier Epoxy", "Zinc Chromate Primers", "Polyurethane Structural Finishes"],
      link: "/industrial-paints"
    },
    {
      id: "paint-dealers-distributors",
      title: "Dealers, Sub-Stockists & Retail Counters",
      icon: Truck,
      description: "Wholesale consignment and stock supply for regional paint merchants across Pune, Pimpri-Chinchwad, and Western Maharashtra.",
      challenges: ["Stock availability in peak season", "Reliable delivery schedules", "Original brand certifications"],
      solutions: "Direct wholesale pricing, ready warehouse stock in Pimpri, and complete batch documentation.",
      recommendedProducts: ["Carton Sanding Discs", "2K Clearcoat Cases", "3M Detailing Pastes", "Thinner Drums"],
      link: "/request-a-quote"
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
            <span className="text-[#3B82F6] font-semibold">Industries We Serve</span>
          </div>
          <span className="inline-block px-3 py-1 rounded bg-[#9333EA]/20 border border-[#1F3558] text-[#3B82F6] text-xs font-bold tracking-wider uppercase">
            Sector-Specific Solutions
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Industries We Serve
          </h1>
          <p className="text-base sm:text-lg text-gray-300 max-w-3xl font-light leading-relaxed">
            Supplying specialized coatings, abrasives, and refinishing consumables tailored to the exact performance demands of bodyshops, factories, and detailing studios.
          </p>
        </div>
      </section>

      {/* Main Grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex-1 w-full space-y-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {industries.map((ind) => {
            const Icon = ind.icon;
            return (
              <div
                key={ind.id}
                className="rounded-2xl border border-[#E2E8F0] bg-white hover:border-[#1F3558] hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden group"
              >
                <div className="p-8 space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-[#14213D] to-[#9333EA] text-white flex items-center justify-center font-bold shadow-md group-hover:scale-105 transition-transform">
                    <Icon className="w-6 h-6" />
                  </div>

                  <h2 className="text-lg font-extrabold text-[#14213D] group-hover:text-[#14213D] transition">
                    {ind.title}
                  </h2>

                  <p className="text-xs text-gray-600 leading-relaxed">
                    {ind.description}
                  </p>

                  <div className="pt-3 border-t border-gray-100 space-y-3">
                    <div>
                      <span className="text-[11px] font-bold text-gray-800 uppercase tracking-wider block mb-1">
                        Typical Challenges:
                      </span>
                      <ul className="space-y-1 text-xs text-gray-500">
                        {ind.challenges.map((c, i) => (
                          <li key={i} className="flex items-center gap-1.5">
                            <span className="w-1 h-1 rounded-full bg-[#9333EA]" />
                            <span>{c}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <span className="text-[11px] font-bold text-gray-800 uppercase tracking-wider block mb-1">
                        Our Solution:
                      </span>
                      <p className="text-xs text-gray-600 leading-relaxed">
                        {ind.solutions}
                      </p>
                    </div>

                    <div>
                      <span className="text-[11px] font-bold text-gray-800 uppercase tracking-wider block mb-1">
                        Key Products:
                      </span>
                      <div className="flex flex-wrap gap-1">
                        {ind.recommendedProducts.map((p, i) => (
                          <span key={i} className="px-2 py-0.5 rounded bg-[#F1F5F9] border border-gray-200 text-[10px] text-gray-700">
                            {p}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-[#F8FAFC] border-t border-gray-100">
                  <Link
                    href={`/request-a-quote?industry=${encodeURIComponent(ind.title)}`}
                    className="w-full py-2.5 px-4 rounded-xl bg-[#14213D] hover:bg-black text-[#3B82F6] font-bold text-xs uppercase tracking-wider text-center block transition shadow-sm group-hover:bg-[#9333EA] group-hover:text-black flex items-center justify-center gap-2"
                  >
                    Request Industry Quotation <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Corporate Callout */}
        <div className="p-10 rounded-2xl bg-[#14213D] text-white flex flex-col sm:flex-row justify-between items-center gap-6 border-l-4 border-[#1F3558] shadow-xl">
          <div>
            <h3 className="text-xl font-bold text-white">Require an On-Site Technical Evaluation?</h3>
            <p className="text-xs text-gray-300 mt-1 max-w-xl">
              Our technical specialists can visit your workshop or manufacturing plant in Pimpri-Chinchwad or Pune to evaluate coating procedures and recommend optimized product systems.
            </p>
          </div>
          <Link
            href="/contact-us"
            className="px-6 py-3.5 rounded bg-[#9333EA] hover:from-[#9333EA] hover:to-[#EC4899] text-white font-extrabold text-xs uppercase tracking-wider transition shadow-md shrink-0"
          >
            Contact Technical Team
          </Link>
        </div>
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
