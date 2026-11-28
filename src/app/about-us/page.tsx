import Link from "next/link";
import { 
  Building2, 
  Target, 
  ShieldCheck, 
  ChevronRight, 
  ArrowRight, 
  Layers,
  MapPin,
  CheckCircle2,
  Phone,
  Compass,
  Award,
  Sparkle
} from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/shared/FloatingWhatsApp";

export const metadata = {
  title: "About Us | The Colour Galaxy | Paint & Refinish Solutions Pune",
  description: "Learn about The Colour Galaxy, premier supplier of automotive refinish, industrial paints, abrasives, and precision colour matching in Pimpri-Chinchwad, Pune.",
};

export default function AboutUsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#14213D]">
      <Header />

      {/* Hero Banner */}
      <section className="bg-fluid-banner text-white py-16 px-4 sm:px-6 lg:px-8 border-b-2 border-[#1F3558]">
        <div className="max-w-7xl mx-auto space-y-4">
          <div className="flex items-center gap-2 text-xs text-gray-400">
            <Link href="/" className="hover:text-[#3B82F6] transition">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#3B82F6] font-semibold">About Us</span>
          </div>
          <span className="inline-block px-3 py-1 rounded bg-[#9333EA]/20 border border-[#1F3558] text-[#3B82F6] text-xs font-bold tracking-wider uppercase">
            Corporate Profile
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            About The Colour Galaxy
          </h1>
          <p className="text-base sm:text-lg text-gray-300 max-w-3xl font-light leading-relaxed">
            Leading distributor & solution provider for Automotive Refinishing, Industrial Protective Coatings, Precision Sanding Abrasives, and Computerized Colour Matching in Pune.
          </p>
        </div>
      </section>

      {/* Quick Sub-Navigation for About Section */}
      <div className="bg-[#F8FAFC] border-b border-[#E2E8F0] sticky top-20 z-30">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap gap-2 py-3 text-xs font-bold uppercase tracking-wider">
          <Link href="/about-us" className="px-4 py-2 rounded-md bg-gradient-to-r from-[#14213D] to-[#9333EA] text-white">
            Overview
          </Link>
          <Link href="/vision-mission" className="px-4 py-2 rounded-md hover:bg-white text-gray-700 hover:text-black border border-transparent hover:border-gray-200 transition">
            Vision & Mission
          </Link>
          <Link href="/why-choose-us" className="px-4 py-2 rounded-md hover:bg-white text-gray-700 hover:text-black border border-transparent hover:border-gray-200 transition">
            Why Choose Us
          </Link>
          <Link href="/infrastructure" className="px-4 py-2 rounded-md hover:bg-white text-gray-700 hover:text-black border border-transparent hover:border-gray-200 transition">
            Our Infrastructure
          </Link>
        </div>
      </div>

      {/* Main Content - Dynamic Multicolour Seamless Flow */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex-1 w-full space-y-20">
        {/* Section 1: Who We Are & Fluid Multicolour Gradient Highlight Flow */}
        <div className="relative">
          {/* Subtle fluid galaxy ambient aura */}
          <div className="absolute -top-10 left-1/4 w-96 h-96 bg-gradient-to-tr from-blue-500/10 via-amber-500/10 to-purple-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch relative z-10">
            {/* Left Narrative Flow */}
            <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#9333EA] animate-pulse" />
                  <span className="text-xs font-bold text-[#3B82F6] tracking-widest uppercase">
                    Who We Are
                  </span>
                </div>

                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#14213D] leading-tight">
                  A Passion for Surface Perfection &amp; Professional Paint Systems
                </h2>

                <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                  Based in the industrial automotive heart of <strong className="text-black">Pimpri-Chinchwad, Pune</strong>, The Colour Galaxy was founded to bridge the gap between frontier paint technology and local automotive workshops, commercial refinishers, and industrial coaters.
                </p>

                <p className="text-sm text-gray-600 leading-relaxed">
                  We supply genuine automotive paints, high-solid 2K clearcoats, heavy-duty epoxy primers, dry sanding abrasives, rubbing compounds, and custom shade matching. Operating as an authorized technical partner, we elevate refinish quality and application productivity across the region.
                </p>
              </div>

              {/* 4 Core Pillars - Clean, Borderless & Elegant Screen Text */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3">
                <div className="flex flex-col space-y-1">
                  <span className="text-[10px] font-black uppercase tracking-wider text-blue-600">Pillar 01</span>
                  <span className="text-sm font-bold text-gray-900 tracking-tight">Authorized Genuine Sourcing</span>
                  <span className="text-xs text-gray-600">100% factory-sealed original inventory direct from OEM manufacturing partners.</span>
                </div>

                <div className="flex flex-col space-y-1">
                  <span className="text-[10px] font-black uppercase tracking-wider text-[#3B82F6]">Pillar 02</span>
                  <span className="text-sm font-bold text-gray-900 tracking-tight">Precision Automated Shade Formulations</span>
                  <span className="text-xs text-gray-600">Computerized tinting dispensations with computerized OEM color matching.</span>
                </div>

                <div className="flex flex-col space-y-1">
                  <span className="text-[10px] font-black uppercase tracking-wider text-emerald-600">Pillar 03</span>
                  <span className="text-sm font-bold text-gray-900 tracking-tight">Direct Wholesale &amp; Workshop Pricing</span>
                  <span className="text-xs text-gray-600">Competitive bulk and tier rates engineered for commercial bodyshops and coaters.</span>
                </div>

                <div className="flex flex-col space-y-1">
                  <span className="text-[10px] font-black uppercase tracking-wider text-purple-600">Pillar 04</span>
                  <span className="text-sm font-bold text-gray-900 tracking-tight">Expert Technical Application Support</span>
                  <span className="text-xs text-gray-600">On-ground refinish guidance, TDS data sheets, and surface prep troubleshooting.</span>
                </div>
              </div>
            </div>

            {/* Right Multicolour Fluid Flow Panel with Custom Liquid Marble Background */}
            <div className="lg:col-span-5 relative rounded-2xl overflow-hidden shadow-2xl border-2 border-[#1F3558]/50">
              {/* Background Fluid Blue & Gold Galaxy Artwork */}
              <div 
                className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-700 hover:scale-105"
                style={{ backgroundImage: `url('/assets/background/corporate_highlights.jpg')` }}
              />
              {/* Subtle Darkening Overlay for Perfect Text Legibility */}
              <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/45 to-black/75 backdrop-blur-[2px]" />

              <div className="relative z-10 h-full w-full text-white p-7 sm:p-8 flex flex-col justify-between space-y-6">
                <div>
                  <div className="flex items-center justify-between pb-4 border-b border-white/20">
                    <div>
                      <span className="text-[10px] font-bold text-[#E8D18C] uppercase tracking-wider block">
                        Enterprise DNA
                      </span>
                      <h3 className="text-xl sm:text-2xl font-black text-white drop-shadow">
                        Corporate Highlights
                      </h3>
                    </div>
                    <span className="text-xs font-mono px-2.5 py-1 rounded bg-[#9333EA]/30 text-[#E8D18C] border border-[#1F3558]/60 font-bold backdrop-blur-md">
                      TCG PUNE
                    </span>
                  </div>

                  {/* Flowing Information Stream with High-Contrast Glass Badges */}
                  <div className="divide-y divide-white/15 text-xs">
                    <div className="py-3 flex items-start gap-3">
                      <div className="w-8 h-8 rounded-md bg-white/15 backdrop-blur-md text-[#E8D18C] border border-white/20 flex items-center justify-center shrink-0 font-bold shadow">
                        <MapPin className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="font-bold text-white block text-xs drop-shadow-sm">Strategic Location</span>
                        <p className="text-gray-200 mt-0.5 font-normal">Pimpri-Chinchwad, Pune, Maharashtra, India</p>
                      </div>
                    </div>

                    <div className="py-3 flex items-start gap-3">
                      <div className="w-8 h-8 rounded-md bg-white/15 backdrop-blur-md text-[#E8D18C] border border-white/20 flex items-center justify-center shrink-0 font-bold shadow">
                        <Award className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="font-bold text-white block text-xs drop-shadow-sm">Principal Brand Portfolio</span>
                        <p className="text-gray-200 mt-0.5 font-normal">3M, Norton Saint-Gobain, Esdee Paints, Jotun, Asian Paints PPG</p>
                      </div>
                    </div>

                    <div className="py-3 flex items-start gap-3">
                      <div className="w-8 h-8 rounded-md bg-white/15 backdrop-blur-md text-[#E8D18C] border border-white/20 flex items-center justify-center shrink-0 font-bold shadow">
                        <Compass className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="font-bold text-white block text-xs drop-shadow-sm">Trade Business Model</span>
                        <p className="text-gray-200 mt-0.5 font-normal">Technical Consultation, Enquiry-Based Supply, Batch Bulk Rates</p>
                      </div>
                    </div>

                    <div className="py-3 flex items-start gap-3">
                      <div className="w-8 h-8 rounded-md bg-white/15 backdrop-blur-md text-[#E8D18C] border border-white/20 flex items-center justify-center shrink-0 font-bold shadow">
                        <Layers className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="font-bold text-white block text-xs drop-shadow-sm">Core Capabilities</span>
                        <p className="text-gray-200 mt-0.5 font-normal">Automotive 2K Systems, Heavy Anti-Corrosive Epoxies, Spectrophotometer Matching</p>
                      </div>
                    </div>
                  </div>
                </div>

                <Link
                  href="/request-a-quote"
                  className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-[#9333EA] via-[#E8D18C] to-[#9333EA] hover:brightness-110 text-black font-black text-xs uppercase tracking-wider text-center block transition shadow-2xl"
                >
                  Request a Trade Quotation
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Section 2: Flowing Multicolour Process / Market Segments */}
        <div className="space-y-10 pt-10 border-t border-gray-200">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
            <div>
              <span className="text-xs font-bold text-[#3B82F6] tracking-widest uppercase">
                Target Sectors
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#14213D] mt-1">
                Who Relies on Our Paint &amp; Refinish Systems
              </h2>
            </div>
            <Link
              href="/industries-we-serve"
              className="text-xs font-bold text-[#14213D] hover:text-[#3B82F6] flex items-center gap-1.5 transition"
            >
              <span>Explore All Industries</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Clean Modern Sector Rows (No Icons, No Cards, No Borders, No Mouse Hover Effects) */}
          <div className="divide-y divide-gray-100">
            {/* Sector 1: Automobile Body Shops */}
            <div className="py-7 flex flex-col md:flex-row md:items-baseline justify-between gap-4">
              <div className="flex items-baseline gap-4 md:w-1/3 shrink-0">
                <span className="font-mono text-sm font-semibold text-gray-400">
                  01
                </span>
                <h3 className="text-lg font-bold text-[#14213D]">
                  Automobile Body Shops
                </h3>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed md:w-1/2">
                OEM paint supplies, high-build surfacers, quick-dry putties, and scratch-resistant clears for accident repairs and full restorations.
              </p>
              <div className="md:w-1/6 md:text-right shrink-0">
                <Link
                  href="/industries-we-serve#automotive-body-shops"
                  className="text-xs font-semibold text-[#14213D] hover:text-[#3B82F6] inline-flex items-center gap-1.5"
                >
                  Learn more <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Sector 2: Industrial Fabricators */}
            <div className="py-7 flex flex-col md:flex-row md:items-baseline justify-between gap-4">
              <div className="flex items-baseline gap-4 md:w-1/3 shrink-0">
                <span className="font-mono text-sm font-semibold text-gray-400">
                  02
                </span>
                <h3 className="text-lg font-bold text-[#14213D]">
                  Industrial Fabricators
                </h3>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed md:w-1/2">
                High-performance epoxy and polyurethane primers for pipelines, manufacturing machinery, structural steel, and plant assets.
              </p>
              <div className="md:w-1/6 md:text-right shrink-0">
                <Link
                  href="/industries-we-serve#industrial-coatings"
                  className="text-xs font-semibold text-[#14213D] hover:text-[#3B82F6] inline-flex items-center gap-1.5"
                >
                  Learn more <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Sector 3: Detailing Studios */}
            <div className="py-7 flex flex-col md:flex-row md:items-baseline justify-between gap-4">
              <div className="flex items-baseline gap-4 md:w-1/3 shrink-0">
                <span className="font-mono text-sm font-semibold text-gray-400">
                  03
                </span>
                <h3 className="text-lg font-bold text-[#14213D]">
                  Detailing Studios
                </h3>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed md:w-1/2">
                Professional 3M compounding liquids, polishing pads, microfinishing abrasives, and high-gloss paint protection accessories.
              </p>
              <div className="md:w-1/6 md:text-right shrink-0">
                <Link
                  href="/industries-we-serve#detailing-studios"
                  className="text-xs font-semibold text-[#14213D] hover:text-[#3B82F6] inline-flex items-center gap-1.5"
                >
                  Learn more <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Sector 4: Commercial Fleet Operators */}
            <div className="py-7 flex flex-col md:flex-row md:items-baseline justify-between gap-4">
              <div className="flex items-baseline gap-4 md:w-1/3 shrink-0">
                <span className="font-mono text-sm font-semibold text-gray-400">
                  04
                </span>
                <h3 className="text-lg font-bold text-[#14213D]">
                  Commercial Fleet Operators
                </h3>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed md:w-1/2">
                Durable polyurethane topcoats, weathering-resistant primers, and fast-turnaround batch supply for buses, trucks, and fleets.
              </p>
              <div className="md:w-1/6 md:text-right shrink-0">
                <Link
                  href="/industries-we-serve#commercial-fleets"
                  className="text-xs font-semibold text-[#14213D] hover:text-[#3B82F6] inline-flex items-center gap-1.5"
                >
                  Learn more <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Section 3: Value Proposition Bar */}
        <div className="rounded-lg p-8 bg-gradient-to-r from-[#0F2027] via-[#203A43] to-[#2C5364] text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-xl sm:text-2xl font-bold text-white">
              Need a Custom Formulation or Bulk Trade Quotation?
            </h3>
            <p className="text-xs sm:text-sm text-gray-300 max-w-xl">
              Connect with our technical paint team in Pimpri-Chinchwad for computerized shade matching and direct batch supply rates.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/colour-matching-solutions"
              className="px-5 py-2.5 rounded bg-white/10 hover:bg-white/20 text-white border border-white/20 text-xs font-bold uppercase tracking-wider transition"
            >
              Shade Matching
            </Link>
            <Link
              href="/request-a-quote"
              className="px-6 py-2.5 rounded bg-[#9333EA] hover:from-[#9333EA] hover:to-[#EC4899] text-white text-xs font-extrabold uppercase tracking-wider transition shadow-md"
            >
              Request Quotation
            </Link>
          </div>
        </div>
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
