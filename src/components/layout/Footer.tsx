import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ArrowRight,
  Globe,
  Share2,
} from "lucide-react";
import { BrandLogo } from "@/components/shared/BrandLogo";
import { WhatsAppIcon } from "@/components/shared/FloatingWhatsApp";
import { HOME_PRODUCT_CATEGORIES, INDUSTRIES_SHOWCASE } from "@/data/catalogue";

export function Footer() {
  return (
    <footer className="bg-[#071A2D] text-white border-t border-[#1265A8]/30 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Col 1: Brand & Description (4 cols) */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-block">
              <BrandLogo
                className="h-16 w-auto"
                width={220}
                height={88}
                variant="footer"
              />
            </Link>
            <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
              Premier supplier of automotive refinish paints, heavy-duty industrial protective coatings, decorative finishes, abrasives, and computerized colour matching solutions in Pimpri-Chinchwad, Pune.
            </p>

            {/* Social / Direct Connect Links */}
            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://wa.me/919876543210?text=Hello%20The%20Colour%20Galaxy,%20I%20would%20like%20to%20enquire."
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                title="Chat on WhatsApp"
                className="w-9 h-9 rounded-lg bg-[#0B2239] border border-white/10 hover:border-[#FFC928] hover:text-[#FFC928] flex items-center justify-center text-slate-300 transition"
              >
                <WhatsAppIcon className="w-4 h-4" />
              </a>
              <a
                href="mailto:info@thecolourgalaxy.com"
                aria-label="Email The Colour Galaxy"
                title="Email Us"
                className="w-9 h-9 rounded-lg bg-[#0B2239] border border-white/10 hover:border-[#FFC928] hover:text-[#FFC928] flex items-center justify-center text-slate-300 transition"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href="tel:+919876543210"
                aria-label="Call The Colour Galaxy"
                title="Call +91 98765 43210"
                className="w-9 h-9 rounded-lg bg-[#0B2239] border border-white/10 hover:border-[#FFC928] hover:text-[#FFC928] flex items-center justify-center text-slate-300 transition"
              >
                <Phone className="w-4 h-4" />
              </a>
              <Link
                href="/contact-us"
                aria-label="Location and Directions"
                title="Visit Pimpri-Chinchwad Studio"
                className="w-9 h-9 rounded-lg bg-[#0B2239] border border-white/10 hover:border-[#FFC928] hover:text-[#FFC928] flex items-center justify-center text-slate-300 transition"
              >
                <Globe className="w-4 h-4" />
              </Link>
              <Link
                href="/brands"
                aria-label="Authorized Brand Partners"
                title="Authorized Brand Partners"
                className="w-9 h-9 rounded-lg bg-[#0B2239] border border-white/10 hover:border-[#FFC928] hover:text-[#FFC928] flex items-center justify-center text-slate-300 transition"
              >
                <Share2 className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Col 2: Quick Links (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#FFC928] pb-2 border-b border-white/10">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <Link href="/" className="hover:text-[#FFC928] transition">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about-us" className="hover:text-[#FFC928] transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/brands" className="hover:text-[#FFC928] transition">
                  Authorized Brands
                </Link>
              </li>
              <li>
                <Link href="/applications" className="hover:text-[#FFC928] transition">
                  Applications
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-[#FFC928] transition">
                  Gallery
                </Link>
              </li>
              <li>
                <Link href="/technical-resources" className="hover:text-[#FFC928] transition">
                  Resources &amp; TDS
                </Link>
              </li>
              <li>
                <Link href="/contact-us" className="hover:text-[#FFC928] transition">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Product Categories (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#FFC928] pb-2 border-b border-white/10">
              Products
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-300">
              {HOME_PRODUCT_CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <Link href={cat.href} className="hover:text-[#FFC928] transition">
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Industries (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#FFC928] pb-2 border-b border-white/10">
              Industries
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-300">
              {INDUSTRIES_SHOWCASE.map((ind) => (
                <li key={ind.id}>
                  <Link href={ind.href} className="hover:text-[#FFC928] transition">
                    {ind.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 5: Contact Details (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#FFC928] pb-2 border-b border-white/10">
              Contact Details
            </h4>
            <div className="space-y-3 text-xs text-slate-300 leading-relaxed">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#FFC928] shrink-0 mt-0.5" />
                <span>Pimpri-Chinchwad Industrial Corridor, Pune, Maharashtra 411019, India</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#FFC928] shrink-0" />
                <a href="tel:+919876543210" className="hover:text-white transition font-medium">
                  +91 98765 43210
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#FFC928] shrink-0" />
                <a href="mailto:info@thecolourgalaxy.com" className="hover:text-white transition break-all">
                  info@thecolourgalaxy.com
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#FFC928] shrink-0 mt-0.5" />
                <span>Mon–Sat: 9:30 AM – 7:30 PM</span>
              </div>
              <div className="pt-2">
                <Link
                  href="/request-a-quote"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#FFC928] hover:bg-[#E5B21A] text-[#071A2D] font-bold text-xs uppercase tracking-wider transition shadow-md"
                >
                  Request Quote <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-400">
          <div>
            &copy; {new Date().getFullYear()} The Colour Galaxy. All rights reserved.
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/about-us" className="hover:text-[#FFC928] transition">
              Corporate Profile
            </Link>
            <Link href="/technical-resources" className="hover:text-[#FFC928] transition">
              TDS &amp; Catalogues
            </Link>
            <Link href="/faqs" className="hover:text-[#FFC928] transition">
              FAQs
            </Link>
            <Link href="/contact-us" className="hover:text-[#FFC928] transition">
              Support Desk
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
