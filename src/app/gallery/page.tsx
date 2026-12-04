"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight, X, Eye, ArrowRight } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/shared/FloatingWhatsApp";

interface GalleryItem {
  id: string;
  title: string;
  category: string;
  description: string;
  tag: string;
  image: string;
}

const GALLERY_DATA: GalleryItem[] = [
  {
    id: "g-01",
    title: "Automotive Booth Spray Painting",
    category: "Automotive Refinish",
    description:
      "Multi-layer polyurethane high-solid clearcoat and OEM metallic basecoat application in a temperature-controlled automotive paint booth.",
    tag: "Automotive Painting",
    image: "/assets/redesign/hero-spray-painter.jpg",
  },
  {
    id: "g-02",
    title: "Computerized Shade Matching Studio",
    category: "Infrastructure",
    description:
      "Our dedicated mixing laboratory in Pimpri-Chinchwad featuring spectrophotometer colour analysis, calibrated scales, and automated tinting.",
    tag: "Colour Lab",
    image: "/assets/redesign/about-lab.jpg",
  },
  {
    id: "g-03",
    title: "Heavy-Duty Epoxy Storage Tank Coating",
    category: "Industrial Applications",
    description:
      "Two-pack polyamide epoxy barrier primer and polyurethane protective finish engineered for chemical and atmospheric corrosion resistance.",
    tag: "Industrial Coating",
    image: "/assets/redesign/ind-facilities.jpg",
  },
  {
    id: "g-04",
    title: "Decorative Architectural Paint Systems",
    category: "Products & Warehouse",
    description:
      "High-durability interior and exterior architectural paints, primers, and colour fan decks for commercial and residential spaces.",
    tag: "Decorative Painting",
    image: "/assets/redesign/cat-decorative.jpg",
  },
  {
    id: "g-05",
    title: "HVLP Spray Guns & PPS Cup Systems",
    category: "Products & Warehouse",
    description:
      "Precision HVLP spray equipment paired with closed disposable PPS mixing cups and high-temperature automotive masking tapes.",
    tag: "Painting Equipment",
    image: "/assets/redesign/cat-sprayguns.jpg",
  },
  {
    id: "g-06",
    title: "Structural Steel Bridge Infrastructure",
    category: "Industrial Applications",
    description:
      "Zinc-rich epoxy primers and aliphatic polyurethane topcoats safeguarding major steel truss bridges and highway structures.",
    tag: "Industrial Projects",
    image: "/assets/redesign/ind-infrastructure.jpg",
  },
  {
    id: "g-07",
    title: "3M Polishing & Defect Rectification",
    category: "Automotive Refinish",
    description:
      "Elimination of P1500–P3000 sanding scratches using rotary polishers, waffle foam pads, and fast-cut rubbing compounds.",
    tag: "Product Applications",
    image: "/assets/redesign/cat-polishing.jpg",
  },
  {
    id: "g-08",
    title: "OEM Bodyshop & Booth Finishing",
    category: "Automotive Refinish",
    description:
      "Precision surface preparation, primer surfacing, and dust-free paint booth workflows for luxury and commercial vehicles.",
    tag: "Refinish Studio",
    image: "/assets/redesign/ind-automotive.jpg",
  },
  {
    id: "g-09",
    title: "Industrial CNC & Plant Equipment Finishes",
    category: "Industrial Applications",
    description:
      "Oil- and chemical-resistant polyurethane enamels applied to precision CNC machinery and factory assembly lines.",
    tag: "Manufacturing",
    image: "/assets/redesign/ind-manufacturing.jpg",
  },
];

const CATEGORIES = [
  "All",
  "Automotive Refinish",
  "Industrial Applications",
  "Products & Warehouse",
  "Infrastructure",
];

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeModalItem, setActiveModalItem] = useState<GalleryItem | null>(
    null
  );

  const filteredItems =
    selectedCategory === "All"
      ? GALLERY_DATA
      : GALLERY_DATA.filter((item) => item.category === selectedCategory);

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F7FA] text-[#172B3A]">
      <Header />

      {/* Hero Banner */}
      <section className="bg-fluid-banner text-white py-16 px-4 sm:px-6 lg:px-8 border-b border-white/10">
        <div className="max-w-7xl mx-auto space-y-4">
          <div className="flex items-center gap-2 text-xs text-slate-300">
            <Link href="/" className="hover:text-[#FFC928] transition">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#FFC928] font-semibold">
              Projects &amp; Gallery
            </span>
          </div>
          <span className="inline-block px-3 py-1 rounded-full bg-[#0B2239] border border-[#FFC928]/40 text-[#FFC928] text-xs font-bold tracking-wider uppercase">
            Visual Portfolio
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Projects &amp; Operations Gallery
          </h1>
          <p className="text-base sm:text-lg text-slate-200 max-w-3xl font-light leading-relaxed">
            Explore our Pimpri-Chinchwad colour matching studio, automotive refinish workflows, industrial protective coating projects, and equipment systems.
          </p>
        </div>
      </section>

      {/* Category Filter Controls */}
      <div className="bg-white border-b border-slate-200 sticky top-20 z-30">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap gap-2 py-4">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
                selectedCategory === cat
                  ? "bg-[#071A2D] text-[#FFC928] shadow"
                  : "bg-[#F4F7FA] text-[#172B3A] hover:bg-slate-200"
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
              className="rounded-2xl border border-slate-200 bg-white overflow-hidden hover:border-[#1265A8] hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col justify-between group"
            >
              <div className="relative h-60 overflow-hidden bg-[#071A2D]">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover group-hover:scale-108 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071A2D]/80 via-transparent to-transparent" />

                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[#071A2D]/85 backdrop-blur-md text-[#FFC928] text-[10px] font-bold uppercase tracking-wider">
                  {item.category}
                </span>
                <span className="absolute top-3 right-3 px-2.5 py-1 rounded-md bg-white/90 text-[#172B3A] text-[10px] font-semibold">
                  {item.tag}
                </span>

                <div className="absolute inset-0 bg-[#071A2D]/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                  <Eye className="w-5 h-5 text-[#FFC928]" />
                  <span className="text-xs font-bold text-white uppercase tracking-wider">
                    View Details
                  </span>
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-base text-[#172B3A] group-hover:text-[#1265A8] transition">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#64748B] mt-2 line-clamp-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#1265A8]">
                  <span>Inspect Details</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Modal Lightbox Popup */}
        {activeModalItem && (
          <div className="fixed inset-0 z-50 bg-[#071A2D]/85 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-[#0B2239] text-white border border-white/15 rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl relative animate-fade-in">
              <button
                type="button"
                onClick={() => setActiveModalItem(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-[#071A2D]/80 text-slate-300 hover:text-white transition z-10"
                aria-label="Close Preview"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative h-72 w-full bg-[#071A2D]">
                <Image
                  src={activeModalItem.image}
                  alt={activeModalItem.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B2239] via-transparent to-transparent" />
              </div>

              <div className="p-6 sm:p-8 space-y-4">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded bg-[#071A2D] text-[#FFC928] text-xs font-bold uppercase tracking-wider">
                    {activeModalItem.category}
                  </span>
                  <span className="px-2.5 py-1 rounded bg-white/10 text-slate-200 text-xs font-medium">
                    {activeModalItem.tag}
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-extrabold">
                  {activeModalItem.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {activeModalItem.description}
                </p>

                <div className="pt-4 border-t border-white/10 flex flex-wrap justify-between items-center gap-4">
                  <div className="text-[11px] text-slate-400">
                    Location: The Colour Galaxy, Pimpri-Chinchwad, Pune
                  </div>
                  <Link
                    href={`/request-a-quote?requirement=${encodeURIComponent(
                      activeModalItem.title
                    )}`}
                    className="px-5 py-2.5 rounded-lg bg-[#FFC928] hover:bg-[#E5B21A] text-[#071A2D] font-extrabold text-xs uppercase tracking-wider transition"
                  >
                    Enquire for this System
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Verification Banner */}
        <div className="p-8 rounded-2xl bg-[#071A2D] text-white flex flex-col sm:flex-row justify-between items-center gap-6 border-l-4 border-[#FFC928] shadow-xl">
          <div>
            <h3 className="text-lg font-bold">
              Have Specific Refinish or Industrial Specifications?
            </h3>
            <p className="text-xs text-slate-300 mt-1">
              Visit our Pimpri-Chinchwad studio to inspect physical paint sample panels.
            </p>
          </div>
          <Link
            href="/contact-us"
            className="px-6 py-3 rounded-lg bg-[#FFC928] hover:bg-[#E5B21A] text-[#071A2D] font-extrabold text-xs uppercase tracking-wider transition shrink-0"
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
