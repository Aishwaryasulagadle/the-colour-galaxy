import Link from "next/link";
import { 
  Building2, 
  MapPin, 
  Layers, 
  CheckCircle2, 
  ChevronRight, 
  ArrowRight,
  ShieldCheck,
  Palette,
  Truck,
  PackageCheck
} from "lucide-react";
import { TopContactBar } from "@/components/layout/TopContactBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/shared/FloatingWhatsApp";

export const metadata = {
  title: "Our Infrastructure | The Colour Galaxy | Pune",
  description: "Explore the facilities, warehousing, and computerized shade formulation studio of The Colour Galaxy in Pimpri-Chinchwad, Pune.",
};

export default function InfrastructurePage() {
  const facilities = [
    {
      title: "Computerized Shade Matching Studio",
      icon: Palette,
      description: "Dedicated mixing facility equipped with computerized paint formulation software, precision digital scales, and spectrophotometer colour verification."
    },
    {
      title: "Temperature-Regulated Inventory Storage",
      icon: PackageCheck,
      description: "Carefully organized warehousing preserving basecoats, 2K isocyanate hardeners, clearcoats, and epoxy primers from moisture and thermal degradation."
    },
    {
      title: "Abrasives & Sanding Consumables Depo",
      icon: Layers,
      description: "Substantial ready-stock of 3M and Norton hook & loop discs, compounding pastes, foam pads, and masking materials for rapid order dispatch."
    },
    {
      title: "Dedicated B2B Customer Interaction Desk",
      icon: Building2,
      description: "Consultation space where bodyshops, car enthusiasts, and industrial procurement managers can inspect shade cards and discuss bulk quotation needs."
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
            <span className="text-[#3B82F6] font-semibold">Our Infrastructure</span>
          </div>
          <span className="inline-block px-3 py-1 rounded bg-[#9333EA]/20 border border-[#1F3558] text-[#3B82F6] text-xs font-bold tracking-wider uppercase">
            Facilities & Capabilities
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Our Infrastructure
          </h1>
          <p className="text-base sm:text-lg text-gray-300 max-w-3xl font-light leading-relaxed">
            Strategically located in Pimpri-Chinchwad, Pune — modern storage, advanced shade matching technology, and prompt dispatch logistics.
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
          <Link href="/why-choose-us" className="px-4 py-2 rounded-md hover:bg-white text-gray-700 hover:text-black border border-transparent hover:border-gray-200 transition">
            Why Choose Us
          </Link>
          <Link href="/infrastructure" className="px-4 py-2 rounded-md bg-gradient-to-r from-[#14213D] to-[#9333EA] text-white">
            Our Infrastructure
          </Link>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex-1 w-full space-y-16">
        {/* Intro */}
        <div className="max-w-3xl space-y-4">
          <span className="text-xs font-bold text-[#3B82F6] tracking-widest uppercase">
            Facility Overview
          </span>
          <h2 className="text-3xl font-extrabold text-[#14213D]">
            Designed for Precision, Safety & Immediate Availability
          </h2>
          <p className="text-sm text-gray-700 leading-relaxed">
            Handling high-grade chemical paints, volatile thinners, and sensitive 2K isocyanate hardeners requires stringent quality discipline. Our premises in <strong>Pimpri-Chinchwad</strong> are planned to ensure safe storage, zero contamination, and instant order turnaround for automotive and industrial customers.
          </p>
        </div>

        {/* Infrastructure Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {facilities.map((fac, idx) => {
            const Icon = fac.icon;
            return (
              <div
                key={idx}
                className="p-8 rounded-2xl border border-[#E2E8F0] bg-white hover:border-[#1F3558] hover:shadow-xl transition-all space-y-4"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-[#14213D] to-[#9333EA] text-white flex items-center justify-center font-bold shadow">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-lg text-[#14213D]">{fac.title}</h3>
                <p className="text-xs text-gray-600 leading-relaxed">{fac.description}</p>
                <div className="pt-3 border-t border-gray-100 flex items-center gap-2 text-xs text-[#14213D] font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-[#3B82F6]" /> Certified Operation
                </div>
              </div>
            );
          })}
        </div>

        {/* Location & Visiting Details */}
        <div className="p-8 sm:p-10 rounded-2xl bg-[#14213D] text-white border-l-4 border-[#1F3558] shadow-xl space-y-6">
          <div className="flex items-center gap-3">
            <MapPin className="w-6 h-6 text-[#3B82F6]" />
            <h3 className="text-xl font-bold text-white">Visit Our Facility</h3>
          </div>
          <p className="text-xs text-gray-300 max-w-2xl leading-relaxed">
            We welcome workshop managers, automotive painters, and procurement officers to inspect our shade library, review product samples, and verify specifications in person.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-gray-400 pt-2 border-t border-[#262626]">
            <div>
              <strong className="text-white block mb-1">Location</strong>
              <span>Pimpri-Chinchwad, Pune, Maharashtra 411019</span>
            </div>
            <div>
              <strong className="text-white block mb-1">Hours</strong>
              <span>Mon - Sat: 9:30 AM to 7:30 PM</span>
            </div>
            <div>
              <strong className="text-white block mb-1">Contact</strong>
              <span>+91 98765 43210 / info@thecolourgalaxy.com</span>
            </div>
          </div>

          <div className="pt-2 flex flex-wrap gap-4">
            <Link
              href="/contact-us"
              className="px-6 py-3 rounded bg-[#9333EA] hover:from-[#9333EA] hover:to-[#EC4899] text-white font-extrabold text-xs uppercase tracking-wider transition shadow-md"
            >
              Get Directions & Contact
            </Link>
            <Link
              href="/gallery"
              className="px-6 py-3 rounded bg-transparent hover:bg-white/10 text-white border border-gray-600 font-bold text-xs uppercase tracking-wider transition"
            >
              View Projects & Gallery
            </Link>
          </div>
        </div>
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
