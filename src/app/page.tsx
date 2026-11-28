"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Brush,
  Building2,
  CheckCircle2,
  Factory,
  Home,
  Layers,
  Mail,
  MapPin,
  MessageCircle,
  PaintBucket,
  Palette,
  Phone,
  ShieldCheck,
  Sparkles,
  Wrench,
} from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/shared/FloatingWhatsApp";

const PRODUCTS = [
  {
    title: "Decorative Paints",
    description:
      "Richly pigmented designer finishes that bring depth, warmth, and lasting elegance to modern living spaces.",
    href: "/products",
    image: "/assets/product/p1.png",
    gradient: "from-[#7962E9]/50 via-[#C45DAF]/40 to-[#F28C79]/50",
    swatch: ["#7962E9", "#C45DAF", "#F7B36C"],
  },
  {
    title: "Interior Paints",
    description:
      "Low-VOC, washable, and velvety emulsions crafted for serene bedrooms, vibrant lounges, and refined interiors.",
    href: "/products",
    image: "/assets/product/p2.png",
    gradient: "from-[#769CD6]/50 via-[#7962E9]/40 to-[#C45DAF]/50",
    swatch: ["#769CD6", "#C8C5D5", "#7962E9"],
  },
  {
    title: "Exterior Paints",
    description:
      "Weather-shielded architectural coatings engineered to resist UV fading, monsoon moisture, and dust.",
    href: "/products",
    image: "/assets/product/p3.png",
    gradient: "from-[#54278F]/50 via-[#9333EA]/40 to-[#EC4899]/50",
    swatch: ["#54278F", "#9333EA", "#F28C79"],
  },
  {
    title: "Industrial Coatings",
    description:
      "High-build epoxy and polyurethane systems formulated for manufacturing plants, machinery, and heavy-duty floors.",
    href: "/industrial-paints",
    image: "/assets/product/p4.png",
    gradient: "from-[#7962E9]/50 via-[#9333EA]/40 to-[#769CD6]/50",
    swatch: ["#211735", "#7962E9", "#769CD6"],
  },
  {
    title: "Protective Coatings",
    description:
      "Anti-corrosive, chemical-resistant barriers that safeguard steel structures, pipelines, and critical assets.",
    href: "/industrial-paints",
    image: "/assets/product/p5.png",
    gradient: "from-[#C45DAF]/50 via-[#F28C79]/40 to-[#F7B36C]/50",
    swatch: ["#C45DAF", "#F28C79", "#F7B36C"],
  },
  {
    title: "Specialty Coatings",
    description:
      "Textured finishes, heat-resistant coatings, and precision colour-matched solutions tailored to unique surfaces.",
    href: "/colour-matching-solutions",
    image: "/assets/product/p6.png",
    gradient: "from-[#769CD6]/50 via-[#C45DAF]/40 to-[#F7B36C]/50",
    swatch: ["#769CD6", "#C45DAF", "#F7B36C"],
  },
];

const SERVICES = [
  {
    title: "Residential Painting",
    description:
      "Complete interior and exterior home painting with clean execution, colour consultation, and lasting finishes.",
    icon: Home,
  },
  {
    title: "Commercial Painting",
    description:
      "Scheduled, minimal-disruption painting for offices, showrooms, hospitality venues, and retail spaces.",
    icon: Building2,
  },
  {
    title: "Industrial Painting",
    description:
      "High-performance coating application for factories, warehouses, structural steel, and industrial floors.",
    icon: Factory,
  },
  {
    title: "Skilled Painter Services",
    description:
      "Trained applicators experienced in decorative textures, precision masking, and flawless multi-coat systems.",
    icon: Brush,
  },
  {
    title: "Surface Preparation",
    description:
      "Thorough sanding, crack filling, priming, and moisture treatment to ensure maximum adhesion and durability.",
    icon: Wrench,
  },
  {
    title: "Protective Coating Application",
    description:
      "Controlled film-thickness application of epoxy, PU, and anti-corrosive systems for demanding environments.",
    icon: ShieldCheck,
  },
];

const WHY_CHOOSE_US = [
  {
    title: "Quality Products",
    description:
      "Curated decorative, architectural, and industrial coating systems formulated for consistent colour and durability.",
  },
  {
    title: "Professional Expertise",
    description:
      "Practical guidance on shade selection, substrate compatibility, and coating specifications for every project.",
  },
  {
    title: "Reliable Services",
    description:
      "Disciplined timelines, tidy workspaces, and dependable execution from initial inspection to final walkthrough.",
  },
  {
    title: "Customer Satisfaction",
    description:
      "Transparent communication and attentive support tailored to homeowners, contractors, and facility teams.",
  },
  {
    title: "Complete Painting Solutions",
    description:
      "Everything under one roof—from surface preparation and primers to topcoats and skilled application.",
  },
  {
    title: "Industrial Coating Knowledge",
    description:
      "Deep familiarity with protective, anti-corrosive, and high-build systems for challenging industrial sites.",
  },
];

const PROJECTS = [
  {
    title: "Velvet Twilight Living Room",
    category: "Residential",
    caption: "Matte decorative emulsion with warm accent wall",
    image: "/assets/background/home.png",
    gradient: "from-[#211735]/60 via-[#7962E9]/30 to-[#C45DAF]/30",
  },
  {
    title: "Minimalist Villa Facade",
    category: "Residential",
    caption: "Weather-shielded exterior architectural finish",
    image: "/assets/background/home2.png",
    gradient: "from-[#11152D]/60 via-[#769CD6]/30 to-[#7962E9]/30",
  },
  {
    title: "Executive Corporate Lounge",
    category: "Commercial",
    caption: "Low-VOC satin interior system for modern offices",
    image: "/assets/background/home3.png",
    gradient: "from-[#17152B]/60 via-[#C45DAF]/30 to-[#F28C79]/30",
  },
  {
    title: "Boutique Hospitality Atrium",
    category: "Commercial",
    caption: "Custom-matched palette with textured feature walls",
    image: "/assets/background/corporate_highlights.jpg",
    gradient: "from-[#211735]/60 via-[#9333EA]/30 to-[#F7B36C]/25",
  },
  {
    title: "Manufacturing Plant Floor",
    category: "Industrial",
    caption: "High-build epoxy floor coating for heavy traffic",
    image: "/assets/product/p7.png",
    gradient: "from-[#080B1B]/60 via-[#769CD6]/30 to-[#54278F]/40",
  },
  {
    title: "Structural Steel Facility",
    category: "Industrial",
    caption: "Anti-corrosive protective barrier system",
    image: "/assets/product/p8.png",
    gradient: "from-[#11152D]/60 via-[#7962E9]/30 to-[#9333EA]/35",
  },
];

export default function HomePage() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [formSubmitted, setFormSubmitted] = useState(false);

  const filteredProjects =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#080B1B]">
      <Header />

      {/* 1. HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-white py-20 lg:py-28 px-4 sm:px-6 lg:px-8">
        {/* Ambient Glows & Flowing Waves */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -top-32 -left-24 w-[520px] h-[520px] rounded-full bg-[#7962E9]/20 blur-[130px] animate-pulse-glow" />
          <div className="absolute top-1/4 right-0 w-[480px] h-[480px] rounded-full bg-[#C45DAF]/20 blur-[140px] animate-pulse-glow" />
          <div className="absolute -bottom-24 left-1/3 w-[420px] h-[420px] rounded-full bg-[#F7B36C]/15 blur-[130px]" />

          {/* Flowing SVG Wave */}
          <svg
            className="absolute bottom-0 left-0 w-[110%] -ml-[5%] h-64 opacity-35 animate-wave"
            viewBox="0 0 1440 320"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="heroWaveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#7962E9" />
                <stop offset="50%" stopColor="#C45DAF" />
                <stop offset="100%" stopColor="#F28C79" />
              </linearGradient>
            </defs>
            <path
              fill="url(#heroWaveGrad)"
              fillOpacity="0.28"
              d="M0,192L60,181.3C120,171,240,149,360,160C480,171,600,213,720,218.7C840,224,960,192,1080,170.7C1200,149,1320,139,1380,133.3L1440,128L1440,320L1380,320C1320,320,1200,320,1080,320C960,320,840,320,720,320C600,320,480,320,360,320C240,320,120,320,60,320L0,320Z"
            />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Editorial Heading */}
          <div className="lg:col-span-7 space-y-7">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full glass-card text-xs uppercase tracking-[0.2em] text-[#4A4860]">
              <Sparkles className="w-3.5 h-3.5 text-[#C45DAF]" />
              <span>The Colour Galaxy · Creative Paint &amp; Coating Studio</span>
            </div>

            <h1 className="font-editorial font-semibold text-[44px] sm:text-[60px] lg:text-[84px] leading-[0.98] tracking-tight text-[#080B1B]">
              Discover the{" "}
              <span className="text-[#7962E9]">World</span>{" "}
              <span className="block sm:inline">
                of <span className="text-gradient-1">Colours</span>
              </span>
            </h1>

            <p className="text-[16px] sm:text-[17px] text-[#4A4860] max-w-xl leading-relaxed">
              Transforming spaces with premium paints, professional painting services and advanced industrial coating solutions.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/products"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-1 text-white font-semibold text-[15px] shadow-[0_0_30px_rgba(121,98,233,0.3)] hover:shadow-[0_0_40px_rgba(196,93,175,0.5)] hover:scale-[1.02] transition-all duration-300"
              >
                <span>Explore Our Products</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/request-a-quote"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full glass-card text-[#080B1B] font-semibold text-[15px] hover:border-[#C45DAF]/60 hover:bg-[#F7F7FB] transition-all duration-300"
              >
                <span>Request a Quote</span>
              </Link>
            </div>
          </div>

          {/* Right Visual Composition: Swatch Cards, Palette Fan, Paint Textures */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            <div className="relative w-full max-w-md h-[420px] sm:h-[460px]">
              {/* Glowing Gradient Circle */}
              <div className="absolute inset-6 rounded-full bg-gradient-2 opacity-30 blur-2xl animate-pulse-glow" />

              {/* Palette Fan Cards */}
              <div className="absolute top-6 left-4 w-44 h-56 rounded-2xl glass-card p-3 -rotate-12 animate-float-slow">
                <div className="w-full h-36 rounded-xl relative overflow-hidden bg-[#54278F]">
                  <Image
                    src="/assets/background/home2.png"
                    alt="Cosmic Violet paint finish"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-br from-[#7962E9]/60 to-[#54278F]/50 mix-blend-multiply" />
                </div>
                <div className="mt-3 flex items-center justify-between text-xs">
                  <span className="font-semibold text-white">Cosmic Violet</span>
                  <span className="text-[#9290A6]">#7962E9</span>
                </div>
              </div>

              <div className="absolute top-14 right-4 w-48 h-60 rounded-2xl glass-card p-3 rotate-6 animate-float-slow">
                <div className="w-full h-40 rounded-xl relative overflow-hidden bg-[#C45DAF]">
                  <Image
                    src="/assets/background/home3.png"
                    alt="Solaris Coral paint finish"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-br from-[#C45DAF]/50 via-[#F28C79]/45 to-[#F7B36C]/50 mix-blend-multiply" />
                </div>
                <div className="mt-3 flex items-center justify-between text-xs">
                  <span className="font-semibold text-white">Solaris Coral</span>
                  <span className="text-[#9290A6]">#F28C79</span>
                </div>
              </div>

              {/* Centre Hero Swatch Card */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-64 rounded-2xl glass-card p-4 shadow-2xl border border-white/15">
                <div className="h-32 rounded-xl relative overflow-hidden bg-[#7962E9]">
                  <Image
                    src="/assets/background/home.png"
                    alt="Galaxy Signature paint swirl"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-1 opacity-45 mix-blend-screen" />
                </div>
                <div className="mt-3.5 flex items-center justify-between">
                  <div>
                    <p className="font-editorial text-xl font-semibold text-white">
                      Galaxy Signature
                    </p>
                    <p className="text-xs text-[#C8C5D5]">Silk Matte &amp; Protective</p>
                  </div>
                  <div className="flex -space-x-1.5">
                    <span className="w-5 h-5 rounded-full bg-[#7962E9] ring-2 ring-[#17152B]" />
                    <span className="w-5 h-5 rounded-full bg-[#C45DAF] ring-2 ring-[#17152B]" />
                    <span className="w-5 h-5 rounded-full bg-[#F7B36C] ring-2 ring-[#17152B]" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ABOUT SECTION (Clean Light Section for Balanced Contrast) */}
      <section className="bg-[#F7F7FB] text-[#080B1B] py-20 lg:py-28 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#7962E9]">
              About The Colour Galaxy
            </span>
            <h2 className="font-editorial font-semibold text-4xl sm:text-5xl lg:text-[54px] leading-[1.05] text-[#080B1B]">
              Where Colours Meet{" "}
              <span className="text-gradient-1">Creativity</span>
            </h2>
            <p className="text-[16px] text-[#3A3852] leading-relaxed">
              At The Colour Galaxy, we bring together rich architectural pigments, skilled painter craftsmanship, and high-performance industrial coatings. Whether refreshing a private residence or protecting a large-scale facility in Pimpri-Chinchwad and Pune, every surface receives thoughtful preparation and enduring finish.
            </p>
            <div className="pt-2">
              <Link
                href="/about-us"
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#080B1B] text-white font-semibold text-[14px] hover:bg-[#211735] transition"
              >
                <span>Learn More</span>
                <ArrowRight className="w-4 h-4 text-[#F7B36C]" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="p-[2px] rounded-3xl bg-gradient-1 shadow-2xl group">
              <div className="rounded-[22px] overflow-hidden bg-[#11152D] aspect-[4/3] relative flex items-center justify-center">
                <Image
                  src="/assets/background/home.png"
                  alt="The Colour Galaxy creative paint and interior finishes"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080B1B]/85 via-[#211735]/35 to-transparent" />
                <div className="relative z-10 mt-auto w-full p-8 flex items-end justify-between gap-4">
                  <div>
                    <p className="font-editorial text-3xl text-white font-semibold">
                      Crafted for Every Surface
                    </p>
                    <p className="text-sm text-[#C8C5D5] mt-1">
                      Decorative emulsions, precision colour matching, and protective industrial systems.
                    </p>
                  </div>
                  <div className="w-12 h-12 shrink-0 rounded-xl bg-gradient-1 flex items-center justify-center shadow-lg">
                    <Palette className="w-6 h-6 text-white" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. PRODUCTS SECTION */}
      <section className="bg-white py-20 lg:py-28 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl mb-14 space-y-3">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C45DAF]">
              Our Product Range
            </span>
            <h2 className="font-editorial font-semibold text-4xl sm:text-5xl lg:text-[54px] leading-[1.05] text-[#080B1B]">
              A Spectrum of{" "}
              <span className="text-gradient-1">Coating Solutions</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {PRODUCTS.map((product) => (
              <div
                key={product.title}
                className="group relative rounded-2xl p-[1px] bg-[#E6E4F0] hover:bg-gradient-1 transition-all duration-300 shadow-sm hover:shadow-xl"
              >
                <div className="h-full rounded-[15px] bg-white p-6 flex flex-col justify-between space-y-6">
                  <div>
                    {/* Visual Swatch Header with Product Image */}
                    <div className="h-44 rounded-xl relative overflow-hidden mb-5 bg-[#F7F7FB]">
                      <Image
                        src={product.image}
                        alt={product.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className={`absolute inset-0 bg-gradient-to-t ${product.gradient} mix-blend-multiply opacity-75`} />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#080B1B]/60 via-transparent to-transparent" />
                      <div className="absolute bottom-3 left-3 flex gap-1.5 z-10">
                        {product.swatch.map((hex) => (
                          <span
                            key={hex}
                            className="w-5 h-5 rounded-full border border-white/80 shadow"
                            style={{ backgroundColor: hex }}
                          />
                        ))}
                      </div>
                    </div>

                    <h3 className="font-editorial text-2xl font-semibold text-[#080B1B] mb-2">
                      {product.title}
                    </h3>
                    <p className="text-[15px] text-[#4A4860] leading-relaxed">
                      {product.description}
                    </p>
                  </div>

                  <Link
                    href={product.href}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#7962E9] hover:text-[#C45DAF] transition"
                  >
                    <span>Explore More</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SERVICES SECTION */}
      <section id="services" className="bg-[#F7F7FB] py-20 lg:py-28 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl mb-14 space-y-3">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7962E9]">
              Professional Services
            </span>
            <h2 className="font-editorial font-semibold text-4xl sm:text-5xl lg:text-[54px] leading-[1.05] text-[#080B1B]">
              Expertise That{" "}
              <span className="text-gradient-3">Transforms Spaces</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {SERVICES.map((service) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.title}
                  className="glass-card glass-card-hover rounded-2xl p-7 space-y-4"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-1 flex items-center justify-center shadow-lg">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-editorial text-2xl font-semibold text-[#080B1B]">
                    {service.title}
                  </h3>
                  <p className="text-[15px] text-[#4A4860] leading-relaxed">
                    {service.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE US */}
      <section className="bg-white py-20 lg:py-28 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="pointer-events-none absolute top-0 right-0 w-96 h-96 bg-[#7962E9]/10 rounded-full blur-[120px]" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F28C79]">
              Why The Colour Galaxy
            </span>
            <h2 className="font-editorial font-semibold text-4xl sm:text-5xl text-[#080B1B]">
              Built on Craft, Colour &amp;{" "}
              <span className="text-gradient-1">Care</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_CHOOSE_US.map((item) => (
              <div
                key={item.title}
                className="glass-card glass-card-hover rounded-2xl p-7 space-y-3"
              >
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#7962E9] shrink-0" />
                  <h3 className="font-editorial text-2xl font-semibold text-[#080B1B]">
                    {item.title}
                  </h3>
                </div>
                <p className="text-[15px] text-[#4A4860] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. PROJECT GALLERY (Clean Light Section with Category Filters) */}
      <section className="bg-[#F7F7FB] text-[#080B1B] py-20 lg:py-28 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-3">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7962E9]">
                Project Gallery
              </span>
              <h2 className="font-editorial font-semibold text-4xl sm:text-5xl text-[#080B1B]">
                Inspiration in{" "}
                <span className="text-gradient-1">Every Project</span>
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {["All", "Residential", "Commercial", "Industrial"].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                    activeCategory === cat
                      ? "bg-[#080B1B] text-white shadow-md"
                      : "bg-white text-[#3A3852] border border-[#E2E0EC] hover:border-[#7962E9]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredProjects.map((project) => (
              <div
                key={project.title}
                className="group rounded-2xl overflow-hidden bg-white border border-[#E6E4F0] shadow-sm hover:shadow-xl transition-all duration-300"
              >
                <div className="h-56 relative overflow-hidden bg-[#11152D]">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${project.gradient}`} />
                  <span className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full bg-[#080B1B]/80 backdrop-blur-md text-white text-xs font-medium">
                    {project.category}
                  </span>
                </div>
                <div className="p-6 space-y-1.5">
                  <h3 className="font-editorial text-2xl font-semibold text-[#080B1B]">
                    {project.title}
                  </h3>
                  <p className="text-sm text-[#5A5872]">{project.caption}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CALL TO ACTION */}
      <section className="relative bg-white py-24 lg:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden text-center">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[320px] bg-gradient-2 opacity-15 blur-[130px]" />
          <svg
            className="absolute bottom-0 left-0 w-full h-40 opacity-20 animate-wave"
            viewBox="0 0 1440 320"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              fill="#7962E9"
              fillOpacity="0.25"
              d="M0,160L80,176C160,192,320,224,480,213.3C640,203,800,149,960,138.7C1120,128,1280,160,1360,176L1440,192L1440,320L0,320Z"
            />
          </svg>
        </div>

        <div className="max-w-4xl mx-auto relative z-10 space-y-8">
          <h2 className="font-editorial font-semibold text-5xl sm:text-6xl lg:text-7xl leading-[1.02] text-[#080B1B]">
            Let&apos;s Create Something{" "}
            <span className="text-gradient-1">Beautiful</span>
          </h2>
          <p className="text-[16px] sm:text-[18px] text-[#4A4860] max-w-2xl mx-auto">
            Speak with our team for shade recommendations, site inspections, and tailored coating specifications.
          </p>
          <div>
            <Link
              href="/contact-us"
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-gradient-1 text-white font-semibold text-[15px] shadow-[0_0_32px_rgba(196,93,175,0.35)] hover:scale-[1.03] transition-all duration-300"
            >
              <span>Talk to Our Experts</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 8. CONTACT SECTION */}
      <section className="bg-[#F7F7FB] py-20 lg:py-28 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-6">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7962E9]">
              Get in Touch
            </span>
            <h2 className="font-editorial font-semibold text-4xl sm:text-5xl text-[#080B1B]">
              Visit or Message{" "}
              <span className="text-gradient-1">Our Team</span>
            </h2>
            <p className="text-[15px] text-[#4A4860] leading-relaxed">
              Reach out for decorative paints, skilled painting services, or industrial &amp; protective coating enquiries.
            </p>

            <div className="space-y-4 pt-2">
              <div className="glass-card rounded-xl p-4 flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-[#C45DAF] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#6E6C85]">Address</p>
                  <p className="text-sm text-[#080B1B]">Pimpri-Chinchwad, Pune, Maharashtra 411019, India</p>
                </div>
              </div>
              <div className="glass-card rounded-xl p-4 flex items-center gap-3.5">
                <Phone className="w-5 h-5 text-[#7962E9] shrink-0" />
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#6E6C85]">Phone</p>
                  <a href="tel:+919876543210" className="text-sm text-[#080B1B] hover:text-[#7962E9] transition">
                    +91 98765 43210
                  </a>
                </div>
              </div>
              <div className="glass-card rounded-xl p-4 flex items-center gap-3.5">
                <Mail className="w-5 h-5 text-[#F28C79] shrink-0" />
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#6E6C85]">Email</p>
                  <a href="mailto:info@thecolourgalaxy.com" className="text-sm text-[#080B1B] hover:text-[#7962E9] transition">
                    info@thecolourgalaxy.com
                  </a>
                </div>
              </div>
            </div>

            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#25D366]/15 border border-[#25D366]/40 text-[#080B1B] font-semibold text-sm hover:bg-[#25D366]/25 transition"
            >
              <MessageCircle className="w-4 h-4 text-[#16A34A]" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>

          <div className="lg:col-span-7">
            <div className="glass-card rounded-2xl p-7 sm:p-9">
              {formSubmitted ? (
                <div className="py-12 text-center space-y-3">
                  <CheckCircle2 className="w-10 h-10 text-[#7962E9] mx-auto" />
                  <h3 className="font-editorial text-3xl font-semibold text-[#080B1B]">
                    Thank You for Reaching Out
                  </h3>
                  <p className="text-sm text-[#4A4860]">
                    Our team will review your enquiry and get back to you shortly.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setFormSubmitted(true);
                  }}
                  className="space-y-5"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-[#4A4860] mb-2">
                        Your Name
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Full name"
                        className="w-full rounded-xl bg-white border border-[#E2E0EC] px-4 py-3 text-sm text-[#080B1B] placeholder:text-[#9290A6] focus:outline-none focus:border-[#7962E9]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-[#4A4860] mb-2">
                        Phone or Email
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="+91 ... or email"
                        className="w-full rounded-xl bg-white border border-[#E2E0EC] px-4 py-3 text-sm text-[#080B1B] placeholder:text-[#9290A6] focus:outline-none focus:border-[#7962E9]"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#4A4860] mb-2">
                      Requirement
                    </label>
                    <textarea
                      rows={4}
                      required
                      placeholder="Tell us about your painting or coating requirement..."
                      className="w-full rounded-xl bg-white border border-[#E2E0EC] px-4 py-3 text-sm text-[#080B1B] placeholder:text-[#9290A6] focus:outline-none focus:border-[#7962E9]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-1 text-white font-semibold text-sm shadow-lg hover:opacity-95 transition"
                  >
                    <span>Send Enquiry</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
