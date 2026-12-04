"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import {
  ChevronDown,
  Search,
  Menu,
  X,
  ArrowRight,
  Phone,
} from "lucide-react";
import { BrandLogo } from "@/components/shared/BrandLogo";
import { INITIAL_PRODUCTS, HOME_PRODUCT_CATEGORIES } from "@/data/catalogue";

export function Header() {
  const router = useRouter();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => searchInputRef.current?.focus(), 60);
    }
  }, [searchOpen]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    setSearchOpen(false);
    if (trimmed) {
      router.push(`/products?q=${encodeURIComponent(trimmed)}`);
    } else {
      router.push("/products");
    }
  };

  const quickMatches =
    searchQuery.trim().length >= 2
      ? INITIAL_PRODUCTS.filter(
          (p) =>
            p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.category.toLowerCase().includes(searchQuery.toLowerCase())
        ).slice(0, 5)
      : [];

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname?.startsWith(href);

  const toggleMobileSection = (key: string) => {
    setMobileSection((prev) => (prev === key ? null : key));
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 border-b ${
        scrolled
          ? "bg-[#071A2D]/95 backdrop-blur-md border-[#1265A8]/30 shadow-[0_8px_30px_rgba(7,26,45,0.35)]"
          : "bg-[#071A2D] border-white/10"
      } text-white`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-24 gap-4">
          {/* Logo on the Left */}
          <Link href="/" className="flex items-center gap-3 shrink-0 group py-1">
            <BrandLogo
              className="h-14 sm:h-16 lg:h-[68px] w-auto group-hover:scale-[1.03] transition-transform duration-300"
              width={220}
              height={88}
              variant="header"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-4 xl:gap-6 text-[13px] xl:text-sm font-medium whitespace-nowrap"
          >
            <Link
              href="/"
              className={`py-2 transition-colors ${
                isActive("/")
                  ? "text-[#FFC928] font-semibold"
                  : "text-slate-100 hover:text-[#FFC928]"
              }`}
            >
              Home
            </Link>

            {/* About Us Dropdown */}
            <div className="relative group py-2">
              <Link
                href="/about-us"
                className={`flex items-center gap-1 transition-colors ${
                  isActive("/about-us") ||
                  isActive("/vision-mission") ||
                  isActive("/why-choose-us") ||
                  isActive("/infrastructure")
                    ? "text-[#FFC928] font-semibold"
                    : "text-slate-100 hover:text-[#FFC928]"
                }`}
              >
                <span>About Us</span>
                <ChevronDown className="w-3.5 h-3.5 transition-transform duration-200 group-hover:rotate-180" />
              </Link>
              <div className="absolute top-full left-0 pt-2 opacity-0 invisible translate-y-1 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 transition-all duration-200 z-50">
                <div className="w-56 bg-[#0B2239] border border-white/15 rounded-xl shadow-2xl py-2 overflow-hidden">
                  <Link
                    href="/about-us"
                    className="block px-4 py-2.5 text-sm text-slate-100 hover:bg-[#1265A8]/30 hover:text-[#FFC928] transition"
                  >
                    Company Overview
                  </Link>
                  <Link
                    href="/vision-mission"
                    className="block px-4 py-2.5 text-sm text-slate-100 hover:bg-[#1265A8]/30 hover:text-[#FFC928] transition"
                  >
                    Vision &amp; Mission
                  </Link>
                  <Link
                    href="/why-choose-us"
                    className="block px-4 py-2.5 text-sm text-slate-100 hover:bg-[#1265A8]/30 hover:text-[#FFC928] transition"
                  >
                    Why Choose Us
                  </Link>
                  <Link
                    href="/infrastructure"
                    className="block px-4 py-2.5 text-sm text-slate-100 hover:bg-[#1265A8]/30 hover:text-[#FFC928] transition"
                  >
                    Our Infrastructure
                  </Link>
                </div>
              </div>
            </div>

            {/* Products Mega Dropdown */}
            <div className="relative group py-2">
              <Link
                href="/products"
                className={`flex items-center gap-1 transition-colors ${
                  isActive("/products") ||
                  isActive("/automotive-paints") ||
                  isActive("/industrial-paints") ||
                  isActive("/polishing-finishing") ||
                  isActive("/paint-accessories")
                    ? "text-[#FFC928] font-semibold"
                    : "text-slate-100 hover:text-[#FFC928]"
                }`}
              >
                <span>Products</span>
                <ChevronDown className="w-3.5 h-3.5 transition-transform duration-200 group-hover:rotate-180" />
              </Link>
              <div className="absolute top-full -left-24 pt-2 opacity-0 invisible translate-y-1 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 transition-all duration-200 z-50">
                <div className="w-[620px] bg-[#0B2239] border border-white/15 rounded-2xl shadow-2xl p-6">
                  <div className="flex justify-between items-center pb-3.5 mb-4 border-b border-white/10">
                    <div>
                      <h4 className="text-white font-bold text-sm">
                        Product Range &amp; Coating Systems
                      </h4>
                      <p className="text-xs text-slate-400">
                        Explore paints, primers, thinners, abrasives &amp; accessories
                      </p>
                    </div>
                    <Link
                      href="/products"
                      className="text-xs text-[#FFC928] hover:underline flex items-center gap-1 font-semibold"
                    >
                      All Products <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    {HOME_PRODUCT_CATEGORIES.map((cat) => (
                      <Link
                        key={cat.id}
                        href={cat.href}
                        className="p-2.5 rounded-xl hover:bg-[#1265A8]/25 border border-transparent hover:border-[#1265A8]/50 transition group/item"
                      >
                        <div className="font-semibold text-white group-hover/item:text-[#FFC928] text-sm">
                          {cat.name}
                        </div>
                        <p className="text-[11px] text-slate-400 mt-0.5 line-clamp-1">
                          {cat.tagline}
                        </p>
                      </Link>
                    ))}
                  </div>

                  <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs">
                    <Link
                      href="/abrasives-sanding"
                      className="text-slate-300 hover:text-[#FFC928] transition"
                    >
                      Abrasives &amp; Sanding
                    </Link>
                    <Link
                      href="/colour-matching-solutions"
                      className="text-[#FFC928] font-semibold hover:underline flex items-center gap-1"
                    >
                      Computerized Colour Matching <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Brands Dropdown */}
            <div className="relative group py-2">
              <Link
                href="/brands"
                className={`flex items-center gap-1 transition-colors ${
                  isActive("/brands")
                    ? "text-[#FFC928] font-semibold"
                    : "text-slate-100 hover:text-[#FFC928]"
                }`}
              >
                <span>Brands</span>
                <ChevronDown className="w-3.5 h-3.5 transition-transform duration-200 group-hover:rotate-180" />
              </Link>
              <div className="absolute top-full left-0 pt-2 opacity-0 invisible translate-y-1 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 transition-all duration-200 z-50">
                <div className="w-52 bg-[#0B2239] border border-white/15 rounded-xl shadow-2xl py-2 overflow-hidden">
                  <Link
                    href="/brands"
                    className="block px-4 py-2.5 text-sm font-semibold text-[#FFC928] hover:bg-[#1265A8]/30 border-b border-white/10 transition"
                  >
                    All Authorized Brands
                  </Link>
                  <Link
                    href="/brands/3m"
                    className="block px-4 py-2 text-sm text-slate-100 hover:bg-[#1265A8]/30 hover:text-[#FFC928] transition"
                  >
                    3M
                  </Link>
                  <Link
                    href="/brands/norton"
                    className="block px-4 py-2 text-sm text-slate-100 hover:bg-[#1265A8]/30 hover:text-[#FFC928] transition"
                  >
                    Norton
                  </Link>
                  <Link
                    href="/brands/esdee-paints"
                    className="block px-4 py-2 text-sm text-slate-100 hover:bg-[#1265A8]/30 hover:text-[#FFC928] transition"
                  >
                    Esdee Paints
                  </Link>
                  <Link
                    href="/brands/jotun"
                    className="block px-4 py-2 text-sm text-slate-100 hover:bg-[#1265A8]/30 hover:text-[#FFC928] transition"
                  >
                    Jotun
                  </Link>
                  <Link
                    href="/brands/asian-paints"
                    className="block px-4 py-2 text-sm text-slate-100 hover:bg-[#1265A8]/30 hover:text-[#FFC928] transition"
                  >
                    Asian Paints
                  </Link>
                </div>
              </div>
            </div>

            <Link
              href="/industries-we-serve"
              className={`py-2 transition-colors ${
                isActive("/industries-we-serve")
                  ? "text-[#FFC928] font-semibold"
                  : "text-slate-100 hover:text-[#FFC928]"
              }`}
            >
              Industries
            </Link>

            <Link
              href="/applications"
              className={`py-2 transition-colors ${
                isActive("/applications")
                  ? "text-[#FFC928] font-semibold"
                  : "text-slate-100 hover:text-[#FFC928]"
              }`}
            >
              Applications
            </Link>

            <Link
              href="/gallery"
              className={`py-2 transition-colors ${
                isActive("/gallery")
                  ? "text-[#FFC928] font-semibold"
                  : "text-slate-100 hover:text-[#FFC928]"
              }`}
            >
              Gallery
            </Link>

            {/* Resources Dropdown */}
            <div className="relative group py-2">
              <Link
                href="/technical-resources"
                className={`flex items-center gap-1 transition-colors ${
                  isActive("/technical-resources") ||
                  isActive("/blog") ||
                  isActive("/faqs")
                    ? "text-[#FFC928] font-semibold"
                    : "text-slate-100 hover:text-[#FFC928]"
                }`}
              >
                <span>Resources</span>
                <ChevronDown className="w-3.5 h-3.5 transition-transform duration-200 group-hover:rotate-180" />
              </Link>
              <div className="absolute top-full left-0 pt-2 opacity-0 invisible translate-y-1 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 transition-all duration-200 z-50">
                <div className="w-52 bg-[#0B2239] border border-white/15 rounded-xl shadow-2xl py-2 overflow-hidden">
                  <Link
                    href="/technical-resources"
                    className="block px-4 py-2.5 text-sm text-slate-100 hover:bg-[#1265A8]/30 hover:text-[#FFC928] transition"
                  >
                    Technical Resources
                  </Link>
                  <Link
                    href="/blog"
                    className="block px-4 py-2.5 text-sm text-slate-100 hover:bg-[#1265A8]/30 hover:text-[#FFC928] transition"
                  >
                    Blog &amp; Knowledge
                  </Link>
                  <Link
                    href="/faqs"
                    className="block px-4 py-2.5 text-sm text-slate-100 hover:bg-[#1265A8]/30 hover:text-[#FFC928] transition"
                  >
                    FAQs
                  </Link>
                </div>
              </div>
            </div>

            <Link
              href="/contact-us"
              className={`py-2 transition-colors ${
                isActive("/contact-us")
                  ? "text-[#FFC928] font-semibold"
                  : "text-slate-100 hover:text-[#FFC928]"
              }`}
            >
              Contact
            </Link>
          </nav>

          {/* Right Actions: Search Icon & Quote CTA */}
          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              className="p-2.5 rounded-full text-slate-200 hover:text-[#FFC928] hover:bg-white/10 transition-colors"
              aria-label="Search Products"
              title="Search Products"
            >
              {searchOpen ? <X className="w-5 h-5" /> : <Search className="w-5 h-5" />}
            </button>
            <Link
              href="/request-a-quote"
              className="px-4 py-2.5 rounded-lg bg-[#FFC928] hover:bg-[#E5B21A] text-[#071A2D] font-bold text-xs uppercase tracking-wider transition-all shadow-md hover:shadow-lg whitespace-nowrap"
            >
              Get Quote
            </Link>
          </div>

          {/* Mobile Controls */}
          <div className="lg:hidden flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              className="p-2 rounded-lg text-slate-200 hover:text-[#FFC928] hover:bg-white/10 transition"
              aria-label="Search Products"
            >
              <Search className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="p-2 rounded-lg text-slate-200 hover:text-white hover:bg-white/10 transition"
              aria-label="Toggle Navigation Menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Expandable Search Bar */}
      {searchOpen && (
        <div className="border-t border-white/10 bg-[#0B2239] px-4 sm:px-6 lg:px-8 py-4 animate-fade-in">
          <div className="max-w-3xl mx-auto relative">
            <form onSubmit={handleSearchSubmit} className="flex gap-2">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search paints, clearcoats, 3M compounds, Norton discs, thinners..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-[#071A2D] border border-white/20 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-[#FFC928]"
                />
              </div>
              <button
                type="submit"
                className="px-5 py-2.5 rounded-lg bg-[#FFC928] hover:bg-[#E5B21A] text-[#071A2D] font-bold text-xs uppercase tracking-wider transition"
              >
                Search
              </button>
            </form>

            {quickMatches.length > 0 && (
              <div className="mt-3 bg-[#071A2D] border border-white/15 rounded-xl overflow-hidden divide-y divide-white/10">
                {quickMatches.map((item) => (
                  <Link
                    key={item.id}
                    href={`/products/${item.slug}`}
                    onClick={() => setSearchOpen(false)}
                    className="flex items-center justify-between px-4 py-2.5 hover:bg-[#1265A8]/25 transition text-xs"
                  >
                    <div>
                      <span className="font-semibold text-white">{item.name}</span>
                      <span className="ml-2 text-[11px] text-[#FFC928]">{item.brand}</span>
                    </div>
                    <span className="text-slate-400">{item.category}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Responsive Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0B2239] border-t border-white/10 px-4 pt-3 pb-6 space-y-1 max-h-[80vh] overflow-y-auto">
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2.5 px-2 text-white hover:text-[#FFC928] font-semibold text-sm border-b border-white/5"
          >
            Home
          </Link>

          {/* About Us Accordion */}
          <div className="border-b border-white/5">
            <button
              type="button"
              onClick={() => toggleMobileSection("about")}
              className="w-full flex justify-between items-center py-2.5 px-2 text-white hover:text-[#FFC928] font-semibold text-sm"
            >
              <span>About Us</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${
                  mobileSection === "about" ? "rotate-180 text-[#FFC928]" : ""
                }`}
              />
            </button>
            {mobileSection === "about" && (
              <div className="pl-4 pb-2.5 space-y-2 text-sm text-slate-300 border-l-2 border-[#FFC928] ml-2">
                <Link href="/about-us" onClick={() => setMobileMenuOpen(false)} className="block hover:text-[#FFC928]">
                  Company Overview
                </Link>
                <Link href="/vision-mission" onClick={() => setMobileMenuOpen(false)} className="block hover:text-[#FFC928]">
                  Vision &amp; Mission
                </Link>
                <Link href="/why-choose-us" onClick={() => setMobileMenuOpen(false)} className="block hover:text-[#FFC928]">
                  Why Choose Us
                </Link>
                <Link href="/infrastructure" onClick={() => setMobileMenuOpen(false)} className="block hover:text-[#FFC928]">
                  Our Infrastructure
                </Link>
              </div>
            )}
          </div>

          {/* Products Accordion */}
          <div className="border-b border-white/5">
            <button
              type="button"
              onClick={() => toggleMobileSection("products")}
              className="w-full flex justify-between items-center py-2.5 px-2 text-white hover:text-[#FFC928] font-semibold text-sm"
            >
              <span>Products</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${
                  mobileSection === "products" ? "rotate-180 text-[#FFC928]" : ""
                }`}
              />
            </button>
            {mobileSection === "products" && (
              <div className="pl-4 pb-2.5 space-y-2 text-sm text-slate-300 border-l-2 border-[#FFC928] ml-2">
                <Link href="/products" onClick={() => setMobileMenuOpen(false)} className="block font-semibold text-[#FFC928]">
                  All Products
                </Link>
                {HOME_PRODUCT_CATEGORIES.map((cat) => (
                  <Link
                    key={cat.id}
                    href={cat.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block hover:text-[#FFC928]"
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Brands Accordion */}
          <div className="border-b border-white/5">
            <button
              type="button"
              onClick={() => toggleMobileSection("brands")}
              className="w-full flex justify-between items-center py-2.5 px-2 text-white hover:text-[#FFC928] font-semibold text-sm"
            >
              <span>Brands</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${
                  mobileSection === "brands" ? "rotate-180 text-[#FFC928]" : ""
                }`}
              />
            </button>
            {mobileSection === "brands" && (
              <div className="pl-4 pb-2.5 space-y-2 text-sm text-slate-300 border-l-2 border-[#FFC928] ml-2">
                <Link href="/brands" onClick={() => setMobileMenuOpen(false)} className="block font-semibold text-[#FFC928]">
                  All Brands
                </Link>
                <Link href="/brands/3m" onClick={() => setMobileMenuOpen(false)} className="block hover:text-[#FFC928]">
                  3M
                </Link>
                <Link href="/brands/norton" onClick={() => setMobileMenuOpen(false)} className="block hover:text-[#FFC928]">
                  Norton
                </Link>
                <Link href="/brands/esdee-paints" onClick={() => setMobileMenuOpen(false)} className="block hover:text-[#FFC928]">
                  Esdee Paints
                </Link>
                <Link href="/brands/jotun" onClick={() => setMobileMenuOpen(false)} className="block hover:text-[#FFC928]">
                  Jotun
                </Link>
                <Link href="/brands/asian-paints" onClick={() => setMobileMenuOpen(false)} className="block hover:text-[#FFC928]">
                  Asian Paints
                </Link>
              </div>
            )}
          </div>

          <Link
            href="/industries-we-serve"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2.5 px-2 text-white hover:text-[#FFC928] font-semibold text-sm border-b border-white/5"
          >
            Industries
          </Link>
          <Link
            href="/applications"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2.5 px-2 text-white hover:text-[#FFC928] font-semibold text-sm border-b border-white/5"
          >
            Applications
          </Link>
          <Link
            href="/gallery"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2.5 px-2 text-white hover:text-[#FFC928] font-semibold text-sm border-b border-white/5"
          >
            Gallery
          </Link>

          {/* Resources Accordion */}
          <div className="border-b border-white/5">
            <button
              type="button"
              onClick={() => toggleMobileSection("resources")}
              className="w-full flex justify-between items-center py-2.5 px-2 text-white hover:text-[#FFC928] font-semibold text-sm"
            >
              <span>Resources</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${
                  mobileSection === "resources" ? "rotate-180 text-[#FFC928]" : ""
                }`}
              />
            </button>
            {mobileSection === "resources" && (
              <div className="pl-4 pb-2.5 space-y-2 text-sm text-slate-300 border-l-2 border-[#FFC928] ml-2">
                <Link href="/technical-resources" onClick={() => setMobileMenuOpen(false)} className="block hover:text-[#FFC928]">
                  Technical Resources
                </Link>
                <Link href="/blog" onClick={() => setMobileMenuOpen(false)} className="block hover:text-[#FFC928]">
                  Blog &amp; Knowledge
                </Link>
                <Link href="/faqs" onClick={() => setMobileMenuOpen(false)} className="block hover:text-[#FFC928]">
                  FAQs
                </Link>
              </div>
            )}
          </div>

          <Link
            href="/contact-us"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2.5 px-2 text-white hover:text-[#FFC928] font-semibold text-sm"
          >
            Contact
          </Link>

          <div className="pt-3 flex flex-col gap-2.5">
            <Link
              href="/request-a-quote"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-3 rounded-lg bg-[#FFC928] text-[#071A2D] font-extrabold text-xs uppercase tracking-wider text-center"
            >
              Request Quotation
            </Link>
            <a
              href="tel:+919876543210"
              className="w-full py-2.5 rounded-lg border border-white/20 text-white font-semibold text-xs text-center flex items-center justify-center gap-2"
            >
              <Phone className="w-3.5 h-3.5 text-[#FFC928]" /> +91 98765 43210
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
