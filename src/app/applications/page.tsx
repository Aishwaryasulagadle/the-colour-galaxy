import Link from "next/link";
import { 
  Layers, 
  ShieldCheck, 
  CheckCircle2, 
  ChevronRight, 
  ArrowRight, 
  Wrench,
  Palette,
  Factory
} from "lucide-react";
import { RotaryBufferIcon } from "@/components/shared/BrandLogo";
import { TopContactBar } from "@/components/layout/TopContactBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/shared/FloatingWhatsApp";

export const metadata = {
  title: "Applications & Use Cases | The Colour Galaxy | Pune",
  description: "Product applications covering surface preparation, body filling, 2K primer surfacing, OEM topcoats, and clearcoat polishing.",
};

export default function ApplicationsPage() {
  const applicationStages = [
    {
      stage: "Step 01",
      title: "Surface Preparation & Degreasing",
      icon: Wrench,
      description: "Thorough removal of grease, road grime, tar, silicones, and oxidation prior to sanding.",
      recommendedProducts: ["Solvent Degreasers", "Anti-Static Tack Cloths", "Pre-Cleaners"],
      guidelines: "Ensure the substrate is thoroughly dry before mechanical sanding to avoid trapping moisture under the primer."
    },
    {
      stage: "Step 02",
      title: "Dent Leveling & Body Filling",
      icon: Layers,
      description: "Filling collision repair dents and smoothing sheet metal imperfections with polyester putties.",
      recommendedProducts: ["Lightweight Polyester Body Fillers", "Glazing Putties", "Plastic Spreaders"],
      guidelines: "Feather-edge into surrounding paint using coarse P80-P120 abrasives for seamless transitions."
    },
    {
      stage: "Step 03",
      title: "Primer Surfacing & Sanding",
      icon: ShieldCheck,
      description: "Applying 4:1 or 2:1 acrylic primer surfacer to seal filler marks and build a flat foundation.",
      recommendedProducts: ["2K High-Build Primer Surfacers", "Norton P320-P500 Discs", "Guide Coats"],
      guidelines: "Use a dry guide coat powder while block sanding to detect and eliminate any remaining low spots."
    },
    {
      stage: "Step 04",
      title: "Basecoat Application & Shade Matching",
      icon: Palette,
      description: "Spraying OEM solid, metallic, or pearl basecoats formulated to the exact vehicle code.",
      recommendedProducts: ["Automated Computerized Basecoats", "Pearl Tints", "Viscosity Cups"],
      guidelines: "Allow proper flash-off between coats until a uniform matt appearance is achieved before clearcoat application."
    },
    {
      stage: "Step 05",
      title: "Clearcoat Gloss Protection",
      icon: RotaryBufferIcon,
      description: "Applying 2-component polyurethane high-solid clearcoat for deep optical gloss and UV defense.",
      recommendedProducts: ["2K HS Clearcoats", "Isocyanate Hardeners", "Slow/Medium Reactive Thinners"],
      guidelines: "Follow the 2:1 mixing ratio precisely. Allow minimum 8 hours curing before compounding or polishing."
    },
    {
      stage: "Step 06",
      title: "Compounding, Polishing & Detailing",
      icon: CheckCircle2,
      description: "Eliminating orange peel, nibs, and P1500-P3000 sanding scratches to achieve a flawless mirror finish.",
      recommendedProducts: ["3M Fast Cut Compounds", "Waffle Foam Pads", "Ultra-Fine Swirl Glazes"],
      guidelines: "Use controlled rotary or dual-action machine speed to prevent excessive heat buildup on edge panels."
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
            <span className="text-[#3B82F6] font-semibold">Applications</span>
          </div>
          <span className="inline-block px-3 py-1 rounded bg-[#9333EA]/20 border border-[#1F3558] text-[#3B82F6] text-xs font-bold tracking-wider uppercase">
            Refinish Workflow Guidance
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Applications & Process Stages
          </h1>
          <p className="text-base sm:text-lg text-gray-300 max-w-3xl font-light leading-relaxed">
            Understanding the sequential refinishing workflow: from initial metal preparation to final ceramic gloss finishing.
          </p>
        </div>
      </section>

      {/* Main Workflow Grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex-1 w-full space-y-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {applicationStages.map((stage, idx) => {
            const Icon = stage.icon;
            return (
              <div
                key={idx}
                className="rounded-2xl border border-[#E2E8F0] bg-white hover:border-[#1F3558] hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden group"
              >
                <div className="p-8 space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-[#3B82F6] uppercase tracking-wider bg-[#14213D] px-2.5 py-1 rounded">
                      {stage.stage}
                    </span>
                    <Icon className="w-5 h-5 text-gray-400 group-hover:text-[#3B82F6] transition-colors" />
                  </div>

                  <h2 className="text-lg font-extrabold text-[#14213D] group-hover:text-[#14213D] transition">
                    {stage.title}
                  </h2>

                  <p className="text-xs text-gray-600 leading-relaxed">
                    {stage.description}
                  </p>

                  <div className="pt-3 border-t border-gray-100 space-y-2">
                    <span className="text-[11px] font-bold text-gray-800 uppercase tracking-wider block">
                      Recommended Supplies:
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {stage.recommendedProducts.map((p, i) => (
                        <span key={i} className="px-2 py-0.5 rounded bg-[#F1F5F9] text-[10px] text-gray-700">
                          {p}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="p-3 rounded-lg bg-[#F8FAFC] border border-gray-100 text-[11px] text-gray-600 leading-relaxed">
                    <strong className="text-black block mb-0.5">Technician Tip:</strong>
                    {stage.guidelines}
                  </div>
                </div>

                <div className="p-5 bg-[#F8FAFC] border-t border-gray-100">
                  <Link
                    href={`/products?application=${encodeURIComponent(stage.title)}`}
                    className="text-xs font-bold text-[#14213D] hover:text-[#3B82F6] flex items-center justify-between transition"
                  >
                    <span>View Related Products</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Technical Support Banner */}
        <div className="p-10 rounded-2xl bg-[#14213D] text-white flex flex-col sm:flex-row justify-between items-center gap-6 border-l-4 border-[#1F3558]">
          <div>
            <h3 className="text-xl font-bold text-white">Need Specific Mixing Ratios or TDS Data?</h3>
            <p className="text-xs text-gray-300 mt-1 max-w-xl">
              Contact our Pimpri-Chinchwad technical counter for exact hardener ratios, recommended air pressures, and spray gun nozzle tips.
            </p>
          </div>
          <Link
            href="/contact-us"
            className="px-6 py-3 rounded bg-[#9333EA] hover:from-[#9333EA] hover:to-[#EC4899] text-white font-extrabold text-xs uppercase tracking-wider transition shadow-md shrink-0"
          >
            Contact Technical Desk
          </Link>
        </div>
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
