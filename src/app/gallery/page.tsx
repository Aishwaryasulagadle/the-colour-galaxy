"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  Camera, 
  Filter, 
  ChevronRight, 
  X, 
  Eye, 
  Layers, 
  ShieldCheck, 
  CheckCircle2, 
  ArrowRight
} from "lucide-react";
import { TopContactBar } from "@/components/layout/TopContactBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/shared/FloatingWhatsApp";

interface GalleryItem {
  id: string;
  title: string;
  category: string;
  description: string;
  tag: string;
  colorScheme: string;
}

const GALLERY_DATA: GalleryItem[] = [
  {
    id: "g-01",
    title: "High-Solid 2K Clearcoat Mirror Finish",
    category: "Automotive Refinish",
    description: "Multi-layer polyurethane high-solid clearcoat application on luxury automotive body panels delivering deep distinction of image.",
    tag: "Mirror Finish",
    colorScheme: "from-amber-600 to-amber-950"
  },
  {
    id: "g-02",
    title: "Computerized Shade Matching Studio",
    category: "Infrastructure",
    description: "Our dedicated mixing laboratory in Pimpri-Chinchwad featuring spectrophotometer color formulation and calibrated scales.",
    tag: "Facility",
    colorScheme: "from-slate-800 to-zinc-950"
  },
  {
    id: "g-03",
    title: "Norton Dry Sanding Disc Inventory",
    category: "Products & Warehouse",
    description: "Ready-stock pallets of Norton ceramic-grain hook & loop sanding discs and multi-hole dust extraction abrasives.",
    tag: "Abrasives",
    colorScheme: "from-blue-700 to-slate-900"
  },
  {
    id: "g-04",
    title: "Heavy-Duty Epoxy Machinery Coating",
    category: "Industrial Applications",
    description: "Two-pack polyamide epoxy barrier primer and polyurethane enamel on custom fabricated industrial assembly machinery.",
    tag: "Anti-Corrosion",
    colorScheme: "from-zinc-700 to-neutral-900"
  },
  {
    id: "g-05",
    title: "3M Perfect-It Detailing & Gloss Restoring",
    category: "Automotive Refinish",
    description: "Elimination of P1500-P3000 fine sanding marks using 3M 1-Step Fast Cut compound and waffle foam pad polishing.",
    tag: "Paint Correction",
    colorScheme: "from-purple-800 to-slate-950"
  },
  {
    id: "g-06",
    title: "Temperature-Regulated Paint Storage",
    category: "Infrastructure",
    description: "Organized storage bays preventing thermal degradation of volatile 2K isocyanate hardeners, thinners, and basecoats.",
    tag: "Storage Facility",
    colorScheme: "from-stone-800 to-stone-950"
  },
  {
    id: "g-07",
    title: "Accident Crash Repair Surfacing",
    category: "Automotive Refinish",
    description: "Polyester body filler dent contouring followed by 4:1 high-build acrylic primer surfacer with zero pinhole shrinkage.",
    tag: "Body Work",
    colorScheme: "from-emerald-800 to-zinc-950"
  },
  {
    id: "g-08",
    title: "Structural Steel Epoxy Barrier Coat",
    category: "Industrial Applications",
    description: "High-build zinc phosphate epoxy primer coat on industrial shed structural I-beams and piping lines.",
    tag: "Structural Steel",
    colorScheme: "from-cyan-900 to-slate-950"
  },
  {
    id: "g-09",
    title: "Custom OEM Metallic Shade Formulations",
    category: "Products & Warehouse",
    description: "Freshly tinted 1-litre batch cans of OEM metallic basecoats matched exactly to vehicle manufacturer paint codes.",
    tag: "Custom Batches",
    colorScheme: "from-yellow-700 to-zinc-950"
  }
];

const CATEGORIES = [
  "All",
  "Automotive Refinish",
  "Industrial Applications",
  "Products & Warehouse",
  "Infrastructure"
];

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeModalItem, setActiveModalItem] = useState<GalleryItem | null>(null);

  const filteredItems = selectedCategory === "All"
    ? GALLERY_DATA
    : GALLERY_DATA.filter((item) => item.category === selectedCategory);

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
            <span className="text-[#3B82F6] font-semibold">Projects & Gallery</span>
          </div>
          <span className="inline-block px-3 py-1 rounded bg-[#9333EA]/20 border border-[#1F3558] text-[#3B82F6] text-xs font-bold tracking-wider uppercase">
            Visual Portfolio
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Projects & Operations Gallery
          </h1>
          <p className="text-base sm:text-lg text-gray-300 max-w-3xl font-light leading-relaxed">
            Take a visual tour of our Pimpri-Chinchwad facilities, automotive refinish projects, heavy industrial protective coating applications, and stocked brand inventory.
          </p>
        </div>
      </section>

      {/* Category Filter Controls */}
      <div className="bg-[#F8FAFC] border-b border-[#E2E8F0] sticky top-20 z-30">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap gap-2 py-4">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
                selectedCategory === cat
                  ? "bg-gradient-to-r from-[#14213D] to-[#9333EA] text-white shadow"
                  : "bg-white text-gray-700 hover:text-black border border-gray-200 hover:border-gray-300"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Main Gallery Grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex-1 w-full space-y-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setActiveModalItem(item)}
              className="rounded-2xl border border-[#E2E8F0] bg-white overflow-hidden hover:border-[#1F3558] hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col justify-between group"
            >
              {/* Visual Box / Placeholder Showcase */}
              <div className={`relative h-56 bg-gradient-to-tr ${item.colorScheme} flex flex-col items-center justify-center p-6 text-white group-hover:scale-[1.02] transition-transform duration-300`}>
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-black/60 backdrop-blur-md text-[#3B82F6] text-[10px] font-bold uppercase tracking-wider">
                  {item.category}
                </span>
                <span className="absolute top-3 right-3 px-2 py-0.5 rounded bg-white/20 text-white text-[10px] font-medium">
                  {item.tag}
                </span>

                <Camera className="w-10 h-10 text-white/70 mb-2 group-hover:scale-110 transition-transform" />
                <span className="text-xs font-semibold tracking-wide text-center px-4">
                  {item.title}
                </span>

                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                  <Eye className="w-5 h-5 text-[#3B82F6]" />
                  <span className="text-xs font-bold text-white uppercase tracking-wider">View Details</span>
                </div>
              </div>

              {/* Caption & Metadata */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-base text-[#14213D] group-hover:text-[#14213D] transition">
                    {item.title}
                  </h3>
                  <p className="text-xs text-gray-500 mt-2 line-clamp-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-gray-100 flex items-center justify-between text-xs font-semibold text-[#14213D] group-hover:text-[#3B82F6]">
                  <span>Inspect Photograph Details</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Modal Lightbox Popup */}
        {activeModalItem && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-[#14213D] text-white border border-[#2e2e2e] rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl relative animate-in fade-in zoom-in-95 duration-200">
              <button
                onClick={() => setActiveModalItem(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-black/60 text-gray-400 hover:text-white transition z-10"
                aria-label="Close Preview"
              >
                <X className="w-5 h-5" />
              </button>

              <div className={`h-64 bg-gradient-to-tr ${activeModalItem.colorScheme} flex flex-col items-center justify-center p-6 text-white text-center`}>
                <Camera className="w-12 h-12 text-[#3B82F6] mb-3" />
                <span className="text-xs font-bold uppercase tracking-widest text-[#3B82F6]">
                  {activeModalItem.category}
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold mt-1">
                  {activeModalItem.title}
                </h3>
              </div>

              <div className="p-6 sm:p-8 space-y-4">
                <span className="inline-block px-2.5 py-1 rounded bg-[#222222] text-[#3B82F6] text-xs font-bold uppercase tracking-wider">
                  Tag: {activeModalItem.tag}
                </span>
                <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                  {activeModalItem.description}
                </p>

                <div className="pt-4 border-t border-[#262626] flex flex-wrap justify-between items-center gap-4">
                  <div className="text-[11px] text-gray-400">
                    Location: The Colour Galaxy, Pimpri-Chinchwad, Pune
                  </div>
                  <Link
                    href={`/request-a-quote?requirement=${encodeURIComponent(activeModalItem.title)}`}
                    className="px-5 py-2.5 rounded bg-[#9333EA] hover:from-[#9333EA] hover:to-[#EC4899] text-white font-extrabold text-xs uppercase tracking-wider transition"
                  >
                    Enquire for this System
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Verification Banner */}
        <div className="p-8 rounded-2xl bg-[#14213D] text-white flex flex-col sm:flex-row justify-between items-center gap-6 border-l-4 border-[#1F3558]">
          <div>
            <h3 className="text-lg font-bold">Have Specific Refinish or Industrial Specifications?</h3>
            <p className="text-xs text-gray-300 mt-1">Visit our Pimpri-Chinchwad studio to inspect physical paint sample panels.</p>
          </div>
          <Link
            href="/contact-us"
            className="px-6 py-3 rounded bg-[#9333EA] hover:from-[#9333EA] hover:to-[#EC4899] text-white font-extrabold text-xs uppercase tracking-wider transition shrink-0"
          >
            Schedule a Visit
          </Link>
        </div>
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
