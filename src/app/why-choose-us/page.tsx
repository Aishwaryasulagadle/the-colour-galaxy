import Link from "next/link";
import { 
  ShieldCheck, 
  Layers, 
  DollarSign, 
  Truck, 
  CheckCircle2, 
  ChevronRight, 
  ArrowRight,
  Headphones,
  Award
} from "lucide-react";
import { SpectroShadeIcon } from "@/components/shared/BrandLogo";
import { TopContactBar } from "@/components/layout/TopContactBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/shared/FloatingWhatsApp";

export const metadata = {
  title: "Why Choose Us | The Colour Galaxy | Pune",
  description: "Discover why automotive workshops and industrial fabricators choose The Colour Galaxy for paints, abrasives, and refinishing supplies.",
};

export default function WhyChooseUsPage() {
  const differentiators = [
    {
      icon: ShieldCheck,
      title: "100% Genuine Branded Inventory",
      description: "Direct ties with major brands like 3M, Norton, Esdee, and Jotun. Every can, disc, and compound is original with complete batch integrity."
    },
    {
      icon: SpectroShadeIcon,
      title: "Automated Precision Colour Matching",
      description: "Equipped with advanced shade matching tools to formulate OEM solid, metallic, and pearl coats for all domestic and imported car models."
    },
    {
      icon: DollarSign,
      title: "Transparent Quotation-Based B2B Rates",
      description: "No inflated retail markups. We provide custom quotations based on your project volume, workshop size, or ongoing contract."
    },
    {
      icon: Layers,
      title: "Comprehensive All-Under-One-Roof Range",
      description: "From P80 rough shaping abrasives to 2K surfacers, basecoats, 2K clears, compounding pastes, and masking tapes."
    },
    {
      icon: Truck,
      title: "Fast Local Pune & Pimpri Dispatch",
      description: "Strategically located in Pimpri-Chinchwad to ensure rapid material delivery so your paint booths and lines never sit idle."
    },
    {
      icon: Headphones,
      title: "Practical Technical Guidance",
      description: "Our staff understands refinishing stages: grit progression, flash-off times, nozzle setups, and curing requirements."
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
            <Link href="/about-us" className="hover:text-[#3B82F6] transition">About Us</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#3B82F6] font-semibold">Why Choose Us</span>
          </div>
          <span className="inline-block px-3 py-1 rounded bg-[#9333EA]/20 border border-[#1F3558] text-[#3B82F6] text-xs font-bold tracking-wider uppercase">
            Proven Differentiators
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Why Choose The Colour Galaxy
          </h1>
          <p className="text-base sm:text-lg text-gray-300 max-w-3xl font-light leading-relaxed">
            Your single-point destination for professional-grade automotive paints, heavy industrial coatings, high-precision sanding supplies, and technical support.
          </p>
        </div>
      </section>

      {/* Sub-Navigation */}
      <div className="bg-[#F8FAFC] border-b border-[#E2E8F0] sticky top-20 z-30">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap gap-2 py-3 text-xs font-bold uppercase tracking-wider">
          <Link href="/about-us" className="px-4 py-2 rounded-md hover:bg-white text-gray-700 hover:text-black border border-transparent hover:border-gray-200 transition">
            Overview
          </Link>
          <Link href="/vision-mission" className="px-4 py-2 rounded-md hover:bg-white text-gray-700 hover:text-black border border-transparent hover:border-gray-200 transition">
            Vision & Mission
          </Link>
          <Link href="/why-choose-us" className="px-4 py-2 rounded-md bg-gradient-to-r from-[#14213D] to-[#9333EA] text-white">
            Why Choose Us
          </Link>
          <Link href="/infrastructure" className="px-4 py-2 rounded-md hover:bg-white text-gray-700 hover:text-black border border-transparent hover:border-gray-200 transition">
            Our Infrastructure
          </Link>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex-1 w-full space-y-16">
        {/* Core Value Props Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {differentiators.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="p-8 rounded-2xl border border-[#E2E8F0] bg-white hover:border-[#1F3558] hover:shadow-xl transition-all space-y-4 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-[#14213D] to-[#9333EA] text-white flex items-center justify-center font-bold mb-4 shadow">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-lg text-[#14213D] mb-2">{item.title}</h3>
                  <p className="text-xs text-gray-600 leading-relaxed">{item.description}</p>
                </div>
                <div className="pt-4 border-t border-gray-100 flex items-center gap-1.5 text-xs text-[#14213D] font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-[#3B82F6]" /> Verified Quality
                </div>
              </div>
            );
          })}
        </div>

        {/* Comparison: The Colour Galaxy vs Generic Outlets */}
        <div className="p-8 sm:p-10 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold text-[#3B82F6] tracking-widest uppercase">The Professional Advantage</span>
            <h2 className="text-2xl font-extrabold text-[#14213D]">
              How We Compare Against General Stores
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs bg-white rounded-xl border border-gray-200 overflow-hidden">
              <thead className="bg-[#14213D] text-white">
                <tr>
                  <th className="p-4 w-1/3">Feature / Capability</th>
                  <th className="p-4 text-[#3B82F6] w-1/3">The Colour Galaxy</th>
                  <th className="p-4 text-gray-400 w-1/3">Generic Paint Outlets</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-gray-700">
                <tr>
                  <td className="p-4 font-semibold text-black">Product Focus</td>
                  <td className="p-4 font-semibold text-black">Automotive Refinishing & Industrial Coatings Specialized</td>
                  <td className="p-4 text-gray-500">Primarily home decorative paints</td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-black">Colour Matching</td>
                  <td className="p-4 font-semibold text-black">Computerized OEM Auto Code & Custom Spectro Matching</td>
                  <td className="p-4 text-gray-500">Basic manual visual approximations</td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-black">Trade Quotation System</td>
                  <td className="p-4 font-semibold text-black">Formal, decimal-safe GST quotation with volume tiers</td>
                  <td className="p-4 text-gray-500">Retail counter pricing only</td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-black">Abrasive & Refinish Line</td>
                  <td className="p-4 font-semibold text-black">Full 3M, Norton dry sanding discs & compounding liquids</td>
                  <td className="p-4 text-gray-500">Limited generic emery paper</td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-black">Technical Support</td>
                  <td className="p-4 font-semibold text-black">Advice on mixing ratios, curing times & surface prep</td>
                  <td className="p-4 text-gray-500">Basic sales counter only</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* CTA Banner */}
        <div className="p-10 rounded-2xl bg-[#14213D] text-white flex flex-col sm:flex-row justify-between items-center gap-6 border-l-4 border-[#1F3558]">
          <div>
            <h3 className="text-xl font-bold text-white">Need a Dedicated Supply Partner?</h3>
            <p className="text-xs text-gray-300 mt-1">
              Contact our sales desk to set up bulk workshop deliveries or periodic quotation schedules.
            </p>
          </div>
          <Link
            href="/contact-us"
            className="px-6 py-3 rounded bg-[#9333EA] hover:from-[#9333EA] hover:to-[#EC4899] text-white font-extrabold text-xs uppercase tracking-wider transition shadow-md shrink-0"
          >
            Contact Our Team
          </Link>
        </div>
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
