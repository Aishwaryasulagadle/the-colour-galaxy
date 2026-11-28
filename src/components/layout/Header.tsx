"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, ArrowRight } from "lucide-react";
import { BrandLogo } from "@/components/shared/BrandLogo";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about-us" },
  { label: "Products", href: "/products" },
  { label: "Services", href: "/#services" },
  { label: "Industrial Coatings", href: "/industrial-paints" },
  { label: "Projects", href: "/gallery" },
  { label: "Contact", href: "/contact-us" },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#080B1B]/80 backdrop-blur-md border-b border-white/10 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo on the left */}
          <Link href="/" className="flex items-center gap-3 group py-1 shrink-0">
            <BrandLogo
              className="h-11 sm:h-12 w-auto drop-shadow-md group-hover:scale-105 transition-transform duration-300"
              width={150}
              height={64}
            />
          </Link>

          {/* Navigation links in the centre */}
          <nav className="hidden lg:flex items-center gap-7 text-[14px] font-medium text-[#C8C5D5]">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="relative py-1.5 hover:text-white transition-colors duration-200 group"
              >
                <span>{item.label}</span>
                <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-gradient-1 transition-all duration-300 group-hover:w-full rounded-full" />
              </Link>
            ))}
          </nav>

          {/* Get a Quote button on the right */}
          <div className="hidden lg:flex items-center gap-4 shrink-0">
            <Link
              href="/request-a-quote"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-1 text-white text-[14px] font-semibold shadow-[0_0_24px_rgba(121,98,233,0.35)] hover:shadow-[0_0_32px_rgba(196,93,175,0.55)] hover:scale-[1.02] transition-all duration-300"
            >
              <span>Get a Quote</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-lg text-[#C8C5D5] hover:text-white hover:bg-white/10 transition"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#11152D]/95 backdrop-blur-xl border-t border-white/10 px-4 py-6 space-y-3">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-[15px] font-medium text-[#C8C5D5] hover:text-white hover:bg-white/5 transition"
            >
              {item.label}
            </Link>
          ))}
          <div className="pt-3 border-t border-white/10">
            <Link
              href="/request-a-quote"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-gradient-1 text-white text-[15px] font-semibold"
            >
              <span>Get a Quote</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
