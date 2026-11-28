import Link from "next/link";
import { Phone, Mail, MapPin, ArrowRight } from "lucide-react";
import { BrandLogo } from "@/components/shared/BrandLogo";

export function Footer() {
  return (
    <footer className="bg-[#080B1B] text-white relative">
      {/* Thin purple-pink-orange gradient divider */}
      <div className="h-[2px] w-full bg-gradient-1" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Col 1: Company Logo & Description */}
          <div className="space-y-4">
            <BrandLogo
              className="h-12 w-auto bg-white/5 p-1.5 rounded-lg"
              width={150}
              height={66}
              variant="footer"
            />
            <p className="text-sm text-[#C8C5D5] leading-relaxed">
              The Colour Galaxy delivers premium decorative paints, skilled painting services, and advanced industrial &amp; protective coating solutions.
            </p>
            <p className="text-xs uppercase tracking-widest text-[#F7B36C] font-semibold">
              Pimpri-Chinchwad, Pune, Maharashtra
            </p>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white pb-2 border-b border-white/10">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-sm text-[#C8C5D5]">
              <li><Link href="/" className="hover:text-white transition">Home</Link></li>
              <li><Link href="/about-us" className="hover:text-white transition">About Us</Link></li>
              <li><Link href="/products" className="hover:text-white transition">Products</Link></li>
              <li><Link href="/#services" className="hover:text-white transition">Services</Link></li>
              <li><Link href="/industrial-paints" className="hover:text-white transition">Industrial Coatings</Link></li>
              <li><Link href="/gallery" className="hover:text-white transition">Projects</Link></li>
              <li><Link href="/contact-us" className="hover:text-white transition">Contact</Link></li>
            </ul>
          </div>

          {/* Col 3: Product Categories & Services */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white pb-2 border-b border-white/10">
              Solutions
            </h4>
            <ul className="space-y-2.5 text-sm text-[#C8C5D5]">
              <li><Link href="/products" className="hover:text-white transition">Decorative Paints</Link></li>
              <li><Link href="/products" className="hover:text-white transition">Interior &amp; Exterior Paints</Link></li>
              <li><Link href="/industrial-paints" className="hover:text-white transition">Industrial Coatings</Link></li>
              <li><Link href="/industrial-paints" className="hover:text-white transition">Protective Coatings</Link></li>
              <li><Link href="/#services" className="hover:text-white transition">Skilled Painter Services</Link></li>
              <li><Link href="/colour-matching-solutions" className="hover:text-white transition">Colour Matching</Link></li>
            </ul>
          </div>

          {/* Col 4: Contact Information */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white pb-2 border-b border-white/10">
              Contact Information
            </h4>
            <div className="space-y-3 text-sm text-[#C8C5D5]">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C45DAF] shrink-0 mt-1" />
                <span>Pimpri-Chinchwad, Pune, Maharashtra 411019, India</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#7962E9] shrink-0" />
                <a href="tel:+919876543210" className="hover:text-white transition">
                  +91 98765 43210
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#F28C79] shrink-0" />
                <a href="mailto:info@thecolourgalaxy.com" className="hover:text-white transition">
                  info@thecolourgalaxy.com
                </a>
              </div>
              <div className="pt-2">
                <Link
                  href="/request-a-quote"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-1 text-white font-semibold text-xs uppercase tracking-wider shadow-lg hover:opacity-95 transition"
                >
                  Request a Quote <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-[#9290A6]">
          <p>&copy; {new Date().getFullYear()} The Colour Galaxy. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">
              WhatsApp
            </a>
            <Link href="/contact-us" className="hover:text-white transition">
              Enquiry
            </Link>
            <Link href="/faqs" className="hover:text-white transition">
              FAQs
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
