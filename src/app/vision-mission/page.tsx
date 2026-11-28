import Link from "next/link";
import { 
  Target, 
  Eye, 
  Award, 
  HeartHandshake, 
  ChevronRight, 
  ArrowRight,
  ShieldCheck,
  CheckCircle2
} from "lucide-react";
import { SpectroShadeIcon } from "@/components/shared/BrandLogo";
import { TopContactBar } from "@/components/layout/TopContactBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/shared/FloatingWhatsApp";

export const metadata = {
  title: "Vision & Mission | The Colour Galaxy | Pune",
  description: "Read the long-term vision, mission, and core values of The Colour Galaxy — setting the standard for automotive refinish and industrial coatings.",
};

export default function VisionMissionPage() {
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
            <span className="text-[#3B82F6] font-semibold">Vision & Mission</span>
          </div>
          <span className="inline-block px-3 py-1 rounded bg-[#9333EA]/20 border border-[#1F3558] text-[#3B82F6] text-xs font-bold tracking-wider uppercase">
            Purpose & Commitment
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Our Vision, Mission & Values
          </h1>
          <p className="text-base sm:text-lg text-gray-300 max-w-3xl font-light leading-relaxed">
            Guiding principles that define our commitment to automotive bodyshops, industrial manufacturers, and paint professionals across Maharashtra.
          </p>
        </div>
      </section>

      {/* Sub-Navigation */}
      <div className="bg-[#F8FAFC] border-b border-[#E2E8F0] sticky top-20 z-30">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap gap-2 py-3 text-xs font-bold uppercase tracking-wider">
          <Link href="/about-us" className="px-4 py-2 rounded-md hover:bg-white text-gray-700 hover:text-black border border-transparent hover:border-gray-200 transition">
            Overview
          </Link>
          <Link href="/vision-mission" className="px-4 py-2 rounded-md bg-gradient-to-r from-[#14213D] to-[#9333EA] text-white">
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

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex-1 w-full space-y-16">
        {/* Dual Cards: Vision & Mission with Custom Fluid Liquid Marble Background */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Vision */}
          <div className="relative rounded-2xl overflow-hidden shadow-2xl border-2 border-[#1F3558]/60 group transition-all duration-500 hover:shadow-3xl">
            {/* Background Gradient */}
            <div 
              className="absolute inset-0 bg-gradient-to-br from-[#0F2027] via-[#203A43] to-[#2C5364]"
            />
            {/* Contrast Overlay for Clear White & Gold Typography */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/60 to-black/80 backdrop-blur-[2px]" />

            <div className="relative z-10 p-8 sm:p-10 text-white space-y-5">
              <div className="flex items-center justify-between">
                <div className="w-14 h-14 rounded-xl bg-white/15 backdrop-blur-md text-[#E8D18C] border border-white/20 flex items-center justify-center font-bold shadow-lg">
                  <Eye className="w-7 h-7" />
                </div>
                <span className="text-xs font-mono px-3 py-1 rounded bg-[#9333EA]/30 text-[#E8D18C] border border-[#1F3558]/50 font-bold backdrop-blur-md">
                  VISION
                </span>
              </div>

              <div>
                <span className="text-xs font-bold text-[#E8D18C] uppercase tracking-widest block">
                  Long-Term Aspiration
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1 drop-shadow">
                  Our Vision
                </h2>
              </div>

              <p className="text-sm text-gray-200 leading-relaxed font-normal">
                To be the premier and most dependable provider of automotive refinish systems, industrial coatings, and colour formulation solutions in Western India — recognized for technical excellence, authentic product standards, and relentless dedication to trade craftsmanship.
              </p>

              <ul className="space-y-2.5 text-xs text-gray-200 pt-4 border-t border-white/15">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#E8D18C] shrink-0" />
                  <span>Empowering body shops with modern European and global paint standards</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#E8D18C] shrink-0" />
                  <span>Zero-compromise authenticity in materials and abrasive grains</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#E8D18C] shrink-0" />
                  <span>Championing sustainable, low-VOC, and durable industrial protection</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Mission */}
          <div className="relative rounded-2xl overflow-hidden shadow-2xl border-2 border-[#1F3558]/60 group transition-all duration-500 hover:shadow-3xl">
            {/* Background Gradient (Mirrored) */}
            <div 
              className="absolute inset-0 bg-gradient-to-br from-[#2C5364] via-[#203A43] to-[#0F2027]"
            />
            {/* Contrast Overlay for Clear White & Gold Typography */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/60 to-black/80 backdrop-blur-[2px]" />

            <div className="relative z-10 p-8 sm:p-10 text-white space-y-5">
              <div className="flex items-center justify-between">
                <div className="w-14 h-14 rounded-xl bg-white/15 backdrop-blur-md text-[#E8D18C] border border-white/20 flex items-center justify-center font-bold shadow-lg">
                  <Target className="w-7 h-7" />
                </div>
                <span className="text-xs font-mono px-3 py-1 rounded bg-[#9333EA]/30 text-[#E8D18C] border border-[#1F3558]/50 font-bold backdrop-blur-md">
                  MISSION
                </span>
              </div>

              <div>
                <span className="text-xs font-bold text-[#E8D18C] uppercase tracking-widest block">
                  Everyday Purpose
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1 drop-shadow">
                  Our Mission
                </h2>
              </div>

              <p className="text-sm text-gray-200 leading-relaxed font-normal">
                To empower paint professionals, refinishers, and industrial clients with fast, reliable access to genuine branded coatings, precise shade formulations, and complete application expertise — enabling our clients to achieve flawless surface finishes on every job.
              </p>

              <ul className="space-y-2.5 text-xs text-gray-200 pt-4 border-t border-white/15">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#E8D18C] shrink-0" />
                  <span>Quick turnaround for customized vehicle shade matching and tinting</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#E8D18C] shrink-0" />
                  <span>Transparent quotation-based trade pricing tailored to volume requirements</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#E8D18C] shrink-0" />
                  <span>Uninterrupted supply for commercial workshops and manufacturing lines</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Core Values Section */}
        <div className="space-y-8 pt-8 border-t border-[#E2E8F0]">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold text-[#3B82F6] tracking-widest uppercase">The Pillars of Our Business</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#14213D]">
              Core Business Values
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] space-y-3">
              <ShieldCheck className="w-8 h-8 text-[#3B82F6]" />
              <h3 className="font-bold text-base text-[#14213D]">Integrity & Authenticity</h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                We supply 100% genuine products directly sourced from reputed brands. No counterfeit or adulterated batches.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] space-y-3">
              <SpectroShadeIcon className="w-8 h-8 text-[#3B82F6]" />
              <h3 className="font-bold text-base text-[#14213D]">Precision & Accuracy</h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Whether formulating a metallic automotive shade or measuring mixing ratios, accuracy is our primary benchmark.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] space-y-3">
              <HeartHandshake className="w-8 h-8 text-[#3B82F6]" />
              <h3 className="font-bold text-base text-[#14213D]">Customer Commitment</h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                We work alongside body shop painters and plant engineers with technical guidance on proper curing and preparation.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] space-y-3">
              <Award className="w-8 h-8 text-[#3B82F6]" />
              <h3 className="font-bold text-base text-[#14213D]">Reliable Partnership</h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Timely quotation response, transparent invoicing, and local Pune stock availability to prevent workshop downtime.
              </p>
            </div>
          </div>
        </div>

        {/* CTA Banner */}
        <div className="p-10 rounded-2xl bg-[#14213D] text-white flex flex-col sm:flex-row justify-between items-center gap-6 border-l-4 border-[#1F3558]">
          <div className="space-y-2">
            <h3 className="text-xl font-bold text-white">Experience Our Quality Standard</h3>
            <p className="text-xs text-gray-300">
              Submit your specific product requirements or visit our premises in Pimpri-Chinchwad.
            </p>
          </div>
          <Link
            href="/request-a-quote"
            className="px-6 py-3 rounded bg-[#9333EA] hover:from-[#9333EA] hover:to-[#EC4899] text-white font-extrabold text-xs uppercase tracking-wider transition shadow-md shrink-0"
          >
            Request Quotation
          </Link>
        </div>
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
