"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  ChevronRight, 
  Send, 
  FileText, 
  CheckCircle2, 
  Phone, 
  MessageCircle,
  Building,
  User,
  Mail,
  MapPin
} from "lucide-react";
import { TopContactBar } from "@/components/layout/TopContactBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/shared/FloatingWhatsApp";
import { CATEGORIES_LIST } from "@/data/catalogue";

export default function RequestAQuotePage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    email: "",
    company: "",
    city: "Pimpri-Chinchwad",
    category: "Automotive Paints",
    requirement: "",
    isBulk: false
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#111111]">
      <TopContactBar />
      <Header />

      {/* Header Banner */}
      <div className="bg-fluid-banner text-white py-12 px-4 border-b-2 border-[#C5A04A]">
        <div className="max-w-4xl mx-auto text-center space-y-3">
          <div className="flex items-center justify-center gap-2 text-xs text-gray-400">
            <Link href="/" className="hover:text-[#C5A04A] transition">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#C5A04A] font-semibold">Request a Quote</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Official Quotation & Enquiry Request
          </h1>
          <p className="text-sm text-gray-300 max-w-xl mx-auto font-light">
            Submit your individual product or bulk requirement details. Our commercial sales desk will prepare a verified quotation.
          </p>
        </div>
      </div>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 flex-1 w-full">
        {submitted ? (
          <div className="p-10 rounded-2xl border border-[#C5A04A] bg-[#F9F9F9] text-center space-y-4 max-w-xl mx-auto shadow-xl">
            <div className="w-16 h-16 rounded-full bg-[#C5A04A] text-black flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h2 className="text-2xl font-extrabold text-[#111111]">Enquiry Received Successfully!</h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              Thank you, <strong className="text-black">{formData.name}</strong>. Our team in Pimpri-Chinchwad has received your requirements. An official quotation will be shared with you shortly.
            </p>
            <div className="pt-4 flex justify-center gap-4">
              <button
                onClick={() => setSubmitted(false)}
                className="px-6 py-2.5 rounded bg-[#111111] text-white font-bold text-xs uppercase"
              >
                Submit Another Request
              </button>
              <Link
                href="/products"
                className="px-6 py-2.5 rounded bg-[#C5A04A] text-black font-bold text-xs uppercase"
              >
                Browse Catalogue
              </Link>
            </div>
          </div>
        ) : (
          <div className="bg-white border border-[#E5E5E5] rounded-2xl shadow-lg p-6 sm:p-10">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Customer Contact Information */}
              <div className="space-y-4">
                <h3 className="text-base font-bold text-[#111111] pb-2 border-b border-gray-100 flex items-center gap-2">
                  <User className="w-4 h-4 text-[#C5A04A]" />
                  Contact & Business Details
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Rahul Sharma"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full p-3 text-xs rounded-lg border border-[#D1D5DB] focus:outline-none focus:border-[#C5A04A]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      Mobile Number (WhatsApp Preferred) *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. +91 98765 43210"
                      value={formData.mobile}
                      onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                      className="w-full p-3 text-xs rounded-lg border border-[#D1D5DB] focus:outline-none focus:border-[#C5A04A]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      Email Address (Optional)
                    </label>
                    <input
                      type="email"
                      placeholder="e.g. rahul@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full p-3 text-xs rounded-lg border border-[#D1D5DB] focus:outline-none focus:border-[#C5A04A]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      Company / Workshop Name
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Precision Bodyshop"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="w-full p-3 text-xs rounded-lg border border-[#D1D5DB] focus:outline-none focus:border-[#C5A04A]"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      City / Location *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Pimpri-Chinchwad, Pune"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className="w-full p-3 text-xs rounded-lg border border-[#D1D5DB] focus:outline-none focus:border-[#C5A04A]"
                    />
                  </div>
                </div>
              </div>

              {/* Requirement Details */}
              <div className="space-y-4 pt-4 border-t border-gray-100">
                <h3 className="text-base font-bold text-[#111111] pb-2 border-b border-gray-100 flex items-center gap-2">
                  <FileText className="w-4 h-4 text-[#C5A04A]" />
                  Product Requirement
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      Primary Category *
                    </label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full p-3 text-xs rounded-lg border border-[#D1D5DB] focus:outline-none focus:border-[#C5A04A] bg-white"
                    >
                      {CATEGORIES_LIST.map((c) => (
                        <option key={c.slug} value={c.name}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex items-center pt-6">
                    <label className="flex items-center gap-2 text-xs font-semibold text-gray-800 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.isBulk}
                        onChange={(e) => setFormData({ ...formData, isBulk: e.target.checked })}
                        className="rounded border-gray-300 text-[#C5A04A] focus:ring-[#C5A04A] w-4 h-4"
                      />
                      <span>This is a Bulk / Multi-Product Order Requirement</span>
                    </label>
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      Requirement Details, Product Names, Quantity or Shade Code *
                    </label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Please list the products, quantities (e.g. 10 litres 2K Clearcoat, 20 boxes Norton Sanding Discs P320), or specific shade code..."
                      value={formData.requirement}
                      onChange={(e) => setFormData({ ...formData, requirement: e.target.value })}
                      className="w-full p-3 text-xs rounded-lg border border-[#D1D5DB] focus:outline-none focus:border-[#C5A04A]"
                    />
                  </div>
                </div>
              </div>

              {/* Submit CTA */}
              <div className="pt-4">
                <button
                  type="submit"
                  className="w-full py-4 rounded-xl bg-[#C5A04A] hover:bg-[#A88432] text-black font-extrabold text-sm uppercase tracking-wider transition shadow-lg flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" /> Submit Quotation Request
                </button>
                <p className="text-[11px] text-gray-500 text-center mt-2">
                  No public payment or cart. All enquiries are addressed personally with authorized rates.
                </p>
              </div>
            </form>
          </div>
        )}
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
