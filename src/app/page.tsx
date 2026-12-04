"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  Headphones,
  Layers,
  Mail,
  MapPin,
  Phone,
  Send,
  ShieldCheck,
  ThumbsUp,
  Wrench,
} from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/shared/FloatingWhatsApp";
import { Reveal } from "@/components/shared/Reveal";
import {
  BRANDS_LIST,
  HOME_PRODUCT_CATEGORIES,
  INDUSTRIES_SHOWCASE,
} from "@/data/catalogue";

const WHY_CHOOSE_FEATURES = [
  {
    icon: Award,
    title: "Premium Quality Products",
    description:
      "100% genuine, factory-sealed coatings, clearcoats, and abrasives sourced directly from authorized global and Indian manufacturers.",
  },
  {
    icon: Headphones,
    title: "Expert Technical Support",
    description:
      "Practical guidance on mixing ratios, hardener selection, spray booth curing, grit progression, and TDS/MSDS specifications.",
  },
  {
    icon: Layers,
    title: "Wide Product Range",
    description:
      "Complete end-to-end systems under one roof — from decorative enamels and automotive 2K refinishing to heavy-duty industrial epoxies.",
  },
  {
    icon: ShieldCheck,
    title: "Reliable Solutions",
    description:
      "Computerized spectrophotometer colour matching and consistent batch formulation engineered for zero panel mismatch and high durability.",
  },
  {
    icon: Wrench,
    title: "Professional Service",
    description:
      "Dedicated B2B quotation desk and fast dispatch across Pimpri-Chinchwad, Chakan, Bhosari, and Pune industrial corridors.",
  },
  {
    icon: ThumbsUp,
    title: "Customer Satisfaction",
    description:
      "Trusted by bodyshops, industrial fabricators, detailing studios, and contractors for transparent trade pricing and dependable stock.",
  },
];

const GALLERY_ITEMS = [
  {
    id: "gal-1",
    title: "Automotive Spray Booth Painting",
    category: "Automotive Painting",
    image: "/assets/redesign/hero-spray-painter.jpg",
  },
  {
    id: "gal-2",
    title: "Protective Epoxy Tank Coating",
    category: "Industrial Coating",
    image: "/assets/redesign/ind-facilities.jpg",
  },
  {
    id: "gal-3",
    title: "Architectural & Interior Finishes",
    category: "Decorative Painting",
    image: "/assets/redesign/cat-decorative.jpg",
  },
  {
    id: "gal-4",
    title: "HVLP Spray Guns & PPS Cup Systems",
    category: "Painting Equipment",
    image: "/assets/redesign/cat-sprayguns.jpg",
  },
  {
    id: "gal-5",
    title: "Structural Steel Bridge Infrastructure",
    category: "Industrial Projects",
    image: "/assets/redesign/ind-infrastructure.jpg",
  },
  {
    id: "gal-6",
    title: "Clearcoat Polishing & Gloss Correction",
    category: "Product Applications",
    image: "/assets/redesign/cat-polishing.jpg",
  },
];

export default function HomePage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    category: "Automotive Paints",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#172B3A]">
      <Header />

      {/* 1. HERO SECTION */}
      <section className="relative bg-[#071A2D] text-white overflow-hidden min-h-[580px] lg:min-h-[660px] flex items-center">
        {/* Background Automotive Spray Painter Image */}
        <Image
          src="/assets/redesign/hero-spray-painter.jpg"
          alt="Professional automotive spray painter coating a car panel inside a spray booth"
          fill
          priority
          sizes="100vw"
          className="object-cover object-right lg:object-center"
        />

        {/* Dark Navy Gradient Overlay on Left for Crisp Typography */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#071A2D] via-[#071A2D]/85 to-[#071A2D]/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#071A2D]/70 via-transparent to-[#071A2D]/30" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 relative z-10 w-full">
          <div className="max-w-2xl space-y-6 animate-fade-in-up">
            {/* Small Heading */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#0B2239]/90 border border-[#FFC928]/40 backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-[#FFC928]" />
              <span className="text-[#FFC928] text-xs font-extrabold tracking-[0.2em] uppercase">
                PREMIUM PAINT SOLUTIONS
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight leading-[1.12] text-white">
              PRECISION IN EVERY DROP,
              <br />
              <span className="text-[#FFC928]">PERFECTION</span> ON EVERY SURFACE.
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg font-semibold tracking-wide text-slate-200 flex items-center gap-3">
              <span>Automotive</span>
              <span className="text-[#FFC928]">|</span>
              <span>Industrial</span>
              <span className="text-[#FFC928]">|</span>
              <span>Decorative</span>
            </p>

            <p className="text-sm sm:text-base text-slate-300 max-w-xl leading-relaxed">
              Authorized supplier of high-performance coatings, 2K refinish systems, abrasives, and computerized colour matching in Pimpri-Chinchwad, Pune.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                href="/products"
                className="px-7 py-3.5 rounded-lg bg-[#FFC928] hover:bg-[#E5B21A] text-[#071A2D] font-extrabold text-sm uppercase tracking-wider shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200 inline-flex items-center gap-2"
              >
                <span>Explore Our Products</span>
                <ArrowRight className="w-4 h-4 stroke-[2.5]" />
              </Link>

              <Link
                href="/request-a-quote"
                className="px-7 py-3.5 rounded-lg bg-transparent hover:bg-white/10 text-white border-2 border-white/80 hover:border-[#FFC928] hover:text-[#FFC928] font-bold text-sm uppercase tracking-wider transition-all duration-200 inline-flex items-center gap-2"
              >
                <span>Request Quotation</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. BRAND PARTNERS SHOWCASE STRIP */}
      <section
        aria-label="Authorized Brand Partners"
        className="bg-white border-b border-slate-200/80 py-10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-6">
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#64748B]">
              Authorized Supply Portfolio
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6 items-center">
            {BRANDS_LIST.map((brand) => (
              <Link
                key={brand.slug}
                href={`/brands/${brand.slug}`}
                className="group flex flex-col items-center justify-center p-5 rounded-xl bg-white border border-slate-200/70 hover:border-[#1265A8]/40 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 h-24"
                title={`Explore ${brand.name} products`}
              >
                <div className="relative w-full h-12 flex items-center justify-center">
                  <Image
                    src={brand.logo}
                    alt={`${brand.name} Official Logo`}
                    width={130}
                    height={48}
                    className="object-contain max-h-11 w-auto opacity-85 group-hover:opacity-100 group-hover:scale-105 transition-all duration-300"
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. OUR PRODUCTS SECTION */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#1265A8]">
                  OUR PRODUCTS
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#172B3A] mt-2 tracking-tight">
                  Explore Our Product Range
                </h2>
              </div>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#1265A8] hover:text-[#071A2D] transition-colors shrink-0"
              >
                <span>View Full Catalogue</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {HOME_PRODUCT_CATEGORIES.map((cat, idx) => (
              <Reveal key={cat.id} delayMs={idx * 50}>
                <Link
                  href={cat.href}
                  className="group block rounded-2xl bg-[#F4F7FA] border border-slate-200/80 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 overflow-hidden h-full"
                >
                  <div className="relative h-48 w-full overflow-hidden bg-slate-100">
                    <Image
                      src={cat.image}
                      alt={cat.name}
                      width={480}
                      height={360}
                      className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
                    />
                  </div>

                  <div className="p-5 flex items-center justify-between gap-3">
                    <div>
                      <h3 className="text-base font-bold text-[#172B3A] group-hover:text-[#1265A8] transition-colors">
                        {cat.name}
                      </h3>
                      <p className="text-xs text-[#64748B] mt-0.5 line-clamp-1">
                        {cat.tagline}
                      </p>
                    </div>

                    <span className="w-9 h-9 rounded-full bg-white border border-slate-200 text-[#071A2D] group-hover:bg-[#FFC928] group-hover:border-[#FFC928] flex items-center justify-center shrink-0 transition-all duration-300 shadow-xs">
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. INDUSTRIES WE SERVE SECTION */}
      <section className="py-20 bg-[#071A2D] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#FFC928]">
                  INDUSTRIES WE SERVE
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2 tracking-tight">
                  Trusted by Professionals Across Industries.
                </h2>
              </div>

              <Link
                href="/applications"
                className="px-6 py-3 rounded-lg bg-[#FFC928] hover:bg-[#E5B21A] text-[#071A2D] font-extrabold text-xs uppercase tracking-wider transition-all shadow-md inline-flex items-center gap-2 shrink-0 self-start md:self-auto"
              >
                <span>Our Applications</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
            {INDUSTRIES_SHOWCASE.map((ind, idx) => (
              <Reveal key={ind.id} delayMs={idx * 55}>
                <Link
                  href={ind.href}
                  className="group relative block h-72 sm:h-80 rounded-2xl overflow-hidden border border-white/10 hover:border-[#FFC928]/70 shadow-lg transition-all duration-300"
                >
                  <Image
                    src={ind.image}
                    alt={ind.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1280px) 33vw, 17vw"
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#071A2D] via-[#071A2D]/45 to-transparent opacity-90 group-hover:opacity-95 transition-opacity" />

                  <div className="absolute inset-x-0 bottom-0 p-4 space-y-1.5">
                    <span className="block w-7 h-0.5 bg-[#FFC928] group-hover:w-12 transition-all duration-300" />
                    <h3 className="text-base font-bold text-white leading-snug">
                      {ind.title}
                    </h3>
                    <p className="text-[11px] text-slate-300 leading-snug">
                      {ind.subtitle}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. ABOUT US SECTION */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left: Large Industrial Lab & Coating Image */}
            <Reveal className="lg:col-span-6">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-200 group">
                <Image
                  src="/assets/redesign/about-lab.jpg"
                  alt="Computerized paint mixing and spectrophotometer colour matching laboratory at The Colour Galaxy"
                  width={720}
                  height={540}
                  className="w-full h-[380px] sm:h-[440px] object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute bottom-5 left-5 right-5 bg-[#071A2D]/90 backdrop-blur-md text-white p-4 rounded-xl border border-white/15 flex items-center justify-between gap-4">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#FFC928] block">
                      Pimpri-Chinchwad, Pune
                    </span>
                    <span className="text-sm font-bold">
                      Computerized Shade Matching &amp; Trade Supply Hub
                    </span>
                  </div>
                  <CheckCircle2 className="w-6 h-6 text-[#FFC928] shrink-0" />
                </div>
              </div>
            </Reveal>

            {/* Right: Company Introduction & Expertise */}
            <Reveal className="lg:col-span-6 space-y-6" delayMs={100}>
              <div>
                <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#1265A8]">
                  ABOUT THE COLOUR GALAXY
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#172B3A] mt-2 leading-tight tracking-tight">
                  Engineering Surface Excellence Across Automotive &amp; Industrial Sectors
                </h2>
              </div>

              <p className="text-sm sm:text-base text-[#64748B] leading-relaxed">
                Headquartered in the automotive and manufacturing corridor of <strong className="text-[#172B3A]">Pimpri-Chinchwad, Pune</strong>, The Colour Galaxy is a trusted partner for bodyshops, industrial fabricators, detailing studios, and commercial contractors.
              </p>

              <p className="text-sm text-[#64748B] leading-relaxed">
                We combine genuine inventory from world-class brands with in-house spectrophotometer shade formulation and hands-on technical guidance—ensuring durable protection, accurate colour match, and uninterrupted workshop productivity.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-xl bg-[#F4F7FA] border border-slate-200/70">
                  <h3 className="font-bold text-sm text-[#172B3A]">
                    Our Expertise
                  </h3>
                  <p className="text-xs text-[#64748B] mt-1 leading-relaxed">
                    2K automotive refinish systems, protective epoxy/PU industrial coatings, and OEM metallic/pearl shade matching.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-[#F4F7FA] border border-slate-200/70">
                  <h3 className="font-bold text-sm text-[#172B3A]">
                    Quality Commitment
                  </h3>
                  <p className="text-xs text-[#64748B] mt-1 leading-relaxed">
                    100% factory-sealed authentic materials with batch traceability, TDS documentation, and technical support.
                  </p>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-4">
                <Link
                  href="/about-us"
                  className="px-6 py-3 rounded-lg bg-[#071A2D] hover:bg-[#0B2239] text-white font-bold text-xs uppercase tracking-wider transition inline-flex items-center gap-2 shadow-md"
                >
                  <span>Discover Our Company</span>
                  <ArrowRight className="w-4 h-4 text-[#FFC928]" />
                </Link>
                <Link
                  href="/colour-matching-solutions"
                  className="px-6 py-3 rounded-lg border border-slate-300 hover:border-[#1265A8] text-[#172B3A] hover:text-[#1265A8] font-bold text-xs uppercase tracking-wider transition"
                >
                  Colour Matching Lab
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 6. WHY CHOOSE US SECTION */}
      <section className="py-20 bg-[#F4F7FA] border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto mb-14">
              <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#1265A8]">
                WHY CHOOSE US
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#172B3A] mt-2 tracking-tight">
                Built for Industrial Reliability &amp; Refinish Precision
              </h2>
              <p className="text-sm text-[#64748B] mt-3 leading-relaxed">
                Every product and technical recommendation is backed by authentic brand sourcing, precision colour science, and responsive local support.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_CHOOSE_FEATURES.map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <Reveal key={feat.title} delayMs={idx * 60}>
                  <div className="h-full p-7 rounded-2xl bg-white border border-slate-200/80 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
                    <div className="w-12 h-12 rounded-xl bg-[#071A2D] text-[#FFC928] group-hover:bg-[#1265A8] group-hover:text-white flex items-center justify-center mb-5 transition-colors duration-300 shadow-sm">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-bold text-[#172B3A] mb-2">
                      {feat.title}
                    </h3>
                    <p className="text-sm text-[#64748B] leading-relaxed">
                      {feat.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. GALLERY SECTION */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#1265A8]">
                  GALLERY &amp; PROJECTS
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#172B3A] mt-2 tracking-tight">
                  Craftsmanship &amp; Coating Applications
                </h2>
              </div>
              <Link
                href="/gallery"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#1265A8] hover:text-[#071A2D] transition-colors shrink-0"
              >
                <span>Explore Full Gallery</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {GALLERY_ITEMS.map((item, idx) => (
              <Reveal key={item.id} delayMs={idx * 60}>
                <Link
                  href="/gallery"
                  className="group relative block h-72 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 bg-[#071A2D]"
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover group-hover:scale-108 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#071A2D]/95 via-[#071A2D]/30 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />

                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full bg-[#071A2D]/80 backdrop-blur-sm border border-white/15 text-[#FFC928] text-[11px] font-bold uppercase tracking-wider">
                      {item.category}
                    </span>
                  </div>

                  <div className="absolute inset-x-0 bottom-0 p-5 flex items-end justify-between gap-3">
                    <h3 className="text-base font-bold text-white leading-snug">
                      {item.title}
                    </h3>
                    <span className="w-8 h-8 rounded-full bg-[#FFC928] text-[#071A2D] flex items-center justify-center shrink-0 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. CONTACT / REQUEST QUOTATION SECTION */}
      <section
        id="request-quotation"
        className="py-20 bg-[#F4F7FA] border-t border-slate-200/80"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left: Verified Branch & Contact Details */}
            <Reveal className="lg:col-span-5 space-y-6">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#1265A8]">
                  GET IN TOUCH
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#172B3A] mt-2 tracking-tight">
                  Request a Quotation or Technical Consultation
                </h2>
                <p className="text-sm text-[#64748B] mt-3 leading-relaxed">
                  Connect with our commercial desk in Pimpri-Chinchwad for bulk workshop supply, industrial coating tenders, or custom OEM shade formulation.
                </p>
              </div>

              <div className="space-y-4">
                <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-xs flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#071A2D] text-[#FFC928] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-[#172B3A]">
                      Head Office &amp; Shade Studio
                    </h3>
                    <p className="text-xs text-[#64748B] mt-1 leading-relaxed">
                      The Colour Galaxy, Pimpri-Chinchwad Industrial Corridor, Pune, Maharashtra 411019, India
                    </p>
                    <p className="text-[11px] font-semibold text-[#1265A8] mt-1">
                      Dispatch Corridor: Pimpri, Chinchwad, Bhosari, Chakan &amp; Talegaon
                    </p>
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-xs flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#071A2D] text-[#FFC928] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-[#172B3A]">
                      Phone &amp; WhatsApp Desk
                    </h3>
                    <a
                      href="tel:+919876543210"
                      className="text-sm font-bold text-[#1265A8] hover:underline mt-1 block"
                    >
                      +91 98765 43210
                    </a>
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-xs flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#071A2D] text-[#FFC928] flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-[#172B3A]">
                      Official Email
                    </h3>
                    <a
                      href="mailto:info@thecolourgalaxy.com"
                      className="text-sm font-bold text-[#1265A8] hover:underline mt-1 block"
                    >
                      info@thecolourgalaxy.com
                    </a>
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-xs flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#071A2D] text-[#FFC928] flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-[#172B3A]">
                      Business Hours
                    </h3>
                    <p className="text-xs text-[#64748B] mt-1">
                      Mon – Sat: 9:30 AM – 7:30 PM | Sunday: Online Enquiries
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Right: Quotation Inquiry Form */}
            <Reveal className="lg:col-span-7" delayMs={120}>
              <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xl p-6 sm:p-10">
                <div className="pb-5 mb-6 border-b border-slate-100">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#1265A8]">
                    Direct Inquiry Form
                  </span>
                  <h3 className="text-2xl font-extrabold text-[#172B3A] mt-1">
                    Submit Your Product Requirement
                  </h3>
                </div>

                {submitted ? (
                  <div className="p-8 rounded-2xl bg-[#F4F7FA] border border-[#1265A8]/30 text-center space-y-4">
                    <div className="w-14 h-14 rounded-full bg-[#071A2D] text-[#FFC928] flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-7 h-7" />
                    </div>
                    <h4 className="text-xl font-extrabold text-[#172B3A]">
                      Inquiry Received Successfully
                    </h4>
                    <p className="text-sm text-[#64748B] max-w-md mx-auto">
                      Thank you, <strong className="text-[#172B3A]">{formData.name}</strong>. Our Pimpri-Chinchwad commercial sales desk will contact you shortly with a tailored quotation for <strong className="text-[#172B3A]">{formData.category}</strong>.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="px-6 py-2.5 rounded-lg bg-[#071A2D] text-white font-bold text-xs uppercase tracking-wider hover:bg-[#0B2239] transition"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleInquirySubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="home-name"
                          className="block text-xs font-bold text-[#172B3A] mb-1.5"
                        >
                          Name *
                        </label>
                        <input
                          id="home-name"
                          type="text"
                          required
                          placeholder="Full Name"
                          value={formData.name}
                          onChange={(e) =>
                            setFormData({ ...formData, name: e.target.value })
                          }
                          className="w-full px-4 py-3 text-sm rounded-lg border border-slate-300 bg-[#F4F7FA]/50 text-[#172B3A] focus:bg-white focus:outline-none focus:border-[#1265A8] transition"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="home-email"
                          className="block text-xs font-bold text-[#172B3A] mb-1.5"
                        >
                          Email *
                        </label>
                        <input
                          id="home-email"
                          type="email"
                          required
                          placeholder="name@company.com"
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          className="w-full px-4 py-3 text-sm rounded-lg border border-slate-300 bg-[#F4F7FA]/50 text-[#172B3A] focus:bg-white focus:outline-none focus:border-[#1265A8] transition"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="home-phone"
                          className="block text-xs font-bold text-[#172B3A] mb-1.5"
                        >
                          Phone Number *
                        </label>
                        <input
                          id="home-phone"
                          type="tel"
                          required
                          placeholder="+91 98765 43210"
                          value={formData.phone}
                          onChange={(e) =>
                            setFormData({ ...formData, phone: e.target.value })
                          }
                          className="w-full px-4 py-3 text-sm rounded-lg border border-slate-300 bg-[#F4F7FA]/50 text-[#172B3A] focus:bg-white focus:outline-none focus:border-[#1265A8] transition"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="home-company"
                          className="block text-xs font-bold text-[#172B3A] mb-1.5"
                        >
                          Company Name
                        </label>
                        <input
                          id="home-company"
                          type="text"
                          placeholder="Workshop / Organization"
                          value={formData.company}
                          onChange={(e) =>
                            setFormData({ ...formData, company: e.target.value })
                          }
                          className="w-full px-4 py-3 text-sm rounded-lg border border-slate-300 bg-[#F4F7FA]/50 text-[#172B3A] focus:bg-white focus:outline-none focus:border-[#1265A8] transition"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label
                          htmlFor="home-category"
                          className="block text-xs font-bold text-[#172B3A] mb-1.5"
                        >
                          Product Category *
                        </label>
                        <select
                          id="home-category"
                          value={formData.category}
                          onChange={(e) =>
                            setFormData({ ...formData, category: e.target.value })
                          }
                          className="w-full px-4 py-3 text-sm rounded-lg border border-slate-300 bg-[#F4F7FA]/50 text-[#172B3A] focus:bg-white focus:outline-none focus:border-[#1265A8] transition"
                        >
                          {HOME_PRODUCT_CATEGORIES.map((cat) => (
                            <option key={cat.id} value={cat.name}>
                              {cat.name}
                            </option>
                          ))}
                          <option value="Colour Matching Solutions">
                            Colour Matching Solutions
                          </option>
                        </select>
                      </div>

                      <div className="sm:col-span-2">
                        <label
                          htmlFor="home-message"
                          className="block text-xs font-bold text-[#172B3A] mb-1.5"
                        >
                          Message *
                        </label>
                        <textarea
                          id="home-message"
                          required
                          rows={4}
                          placeholder="Describe your paint requirements, approximate volume, shade codes, or delivery timeline..."
                          value={formData.message}
                          onChange={(e) =>
                            setFormData({ ...formData, message: e.target.value })
                          }
                          className="w-full px-4 py-3 text-sm rounded-lg border border-slate-300 bg-[#F4F7FA]/50 text-[#172B3A] focus:bg-white focus:outline-none focus:border-[#1265A8] transition"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-4 rounded-xl bg-[#FFC928] hover:bg-[#E5B21A] text-[#071A2D] font-extrabold text-sm uppercase tracking-wider transition shadow-md hover:shadow-lg flex items-center justify-center gap-2 mt-2 cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      <span>Submit Inquiry</span>
                    </button>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
