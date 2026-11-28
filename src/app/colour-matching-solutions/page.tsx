"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronRight, CheckCircle2, Send, MessageCircle, Clock, Sparkles, Phone, MapPin } from "lucide-react";
import { TopContactBar } from "@/components/layout/TopContactBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/shared/FloatingWhatsApp";

export default function ColourMatchingSolutionsPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    vehicle: "",
    shadeCode: "",
    quantity: "1 Litre",
    notes: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#14213D]">
      <TopContactBar />
      <Header />

      <section className="bg-fluid-banner text-white py-16 px-4 sm:px-6 lg:px-8 border-b-2 border-[#1F3558]">
        <div className="max-w-7xl mx-auto space-y-4">
          <div className="flex items-center gap-2 text-xs text-gray-400">
            <Link href="/" className="hover:text-[#3B82F6] transition">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link href="/products" className="hover:text-[#3B82F6] transition">Products</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#3B82F6] font-semibold">Colour Matching Solutions</span>
          </div>
          <span className="inline-block px-3 py-1 rounded bg-[#9333EA]/20 border border-[#1F3558] text-[#3B82F6] text-xs font-bold tracking-wider uppercase">
            Precision Shade Formulation
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Automotive & Industrial Colour Matching
          </h1>
          <p className="text-base sm:text-lg text-gray-300 max-w-3xl font-light leading-relaxed">
            Eliminate panel mismatch in crash repairs. Precision computerized shade formulations matched against OEM global paint codes and physical customer samples.
          </p>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 flex-1 w-full space-y-16">
        {/* Architectural Technical Spec Matrix (No cards, no borders, no bullet lists) */}
        <section className="relative">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 divide-y md:divide-y-0 md:divide-x divide-gray-200">
            {/* Feature 01 */}
            <div className="pt-6 md:pt-0 md:px-6 first:pl-0 last:pr-0 space-y-3">
              <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#3B82F6]">
                01 · OEM Database
              </span>
              <h3 className="text-xl font-extrabold text-[#14213D] tracking-tight">
                OEM Code Matching
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed font-light">
                Extensive formula database for Maruti, Hyundai, Tata, Mahindra, Toyota, Honda, VW, and luxury imports.
              </p>
            </div>

            {/* Feature 02 */}
            <div className="pt-6 md:pt-0 md:px-6 first:pl-0 last:pr-0 space-y-3">
              <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#3B82F6]">
                02 · Optical Measurement
              </span>
              <h3 className="text-xl font-extrabold text-[#14213D] tracking-tight">
                Spectrophotometer Analysis
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed font-light">
                Direct optical scan of vehicle fuel lids or panel fragments to formulate weathered and aged paint nuances.
              </p>
            </div>

            {/* Feature 03 */}
            <div className="pt-6 md:pt-0 md:px-6 first:pl-0 last:pr-0 space-y-3">
              <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#3B82F6]">
                03 · Flake Alignment
              </span>
              <h3 className="text-xl font-extrabold text-[#14213D] tracking-tight">
                Metallic & Pearl Tints
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed font-light">
                Advanced flip-flop mica and aluminum flake orientation control for exact angle-of-light alignment.
              </p>
            </div>
          </div>
        </section>

        {/* Dedicated Shade Request Section (Two Column Layout: Left Details / Right Form) */}
        <section className="pt-6 border-t border-gray-200">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Side: Shade Order Desk Information & Workflow */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-3">
                <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#3B82F6]">
                  Shade Order Desk
                </span>
                <h2 className="text-3xl font-extrabold text-[#14213D] tracking-tight">
                  Submit Paint Code or Sample Details
                </h2>
                <p className="text-sm text-gray-600 leading-relaxed font-light">
                  Provide your vehicle specifications, OEM color code, or physical sample details. Our computerized lab in Pimpri-Chinchwad will formulate and verify your batch with zero shade deviation.
                </p>
              </div>

              {/* Informative Step-by-Step Overview */}
              <div className="space-y-6 pt-2">
                <div className="flex items-start gap-4">
                  <span className="font-mono text-xs font-bold text-[#3B82F6] pt-0.5">
                    01
                  </span>
                  <div className="space-y-1">
                    <h4 className="text-sm font-bold text-[#14213D]">Digital Code Formulation</h4>
                    <p className="text-xs text-gray-600 leading-relaxed">
                      Cross-referenced against global OEM database libraries for Indian, Japanese, Korean, and European models.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="font-mono text-xs font-bold text-[#3B82F6] pt-0.5">
                    02
                  </span>
                  <div className="space-y-1">
                    <h4 className="text-sm font-bold text-[#14213D]">Physical Sample Scanning</h4>
                    <p className="text-xs text-gray-600 leading-relaxed">
                      Send fuel filler flap or panel cutoff to our Pimpri lab for multi-angle spectrophotometer formula creation.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="font-mono text-xs font-bold text-[#3B82F6] pt-0.5">
                    03
                  </span>
                  <div className="space-y-1">
                    <h4 className="text-sm font-bold text-[#14213D]">Rapid Batch Dispatch</h4>
                    <p className="text-xs text-gray-600 leading-relaxed">
                      Ready-to-spray 2K basecoats supplied in 500ml touch-up cans to bulk 20-litre workshop drums.
                    </p>
                  </div>
                </div>
              </div>

              {/* Support Hotline / Direct Contact */}
              <div className="pt-4 border-t border-gray-100 flex flex-col sm:flex-row items-start sm:items-center gap-4 text-xs">
                <div className="flex items-center gap-2 text-gray-700">
                  <Phone className="w-4 h-4 text-[#3B82F6]" />
                  <a href="tel:+919876543210" className="font-semibold hover:text-[#3B82F6] transition">
                    +91 98765 43210
                  </a>
                </div>
                <span className="hidden sm:inline text-gray-300">|</span>
                <div className="flex items-center gap-2 text-gray-500">
                  <Clock className="w-4 h-4 text-[#3B82F6]" />
                  <span>Mon - Sat: 9:30 AM – 7:30 PM</span>
                </div>
              </div>
            </div>

            {/* Right Side: Clean Dark Elevation Form */}
            <div className="lg:col-span-7">
              <div className="bg-[#14213D] text-white p-8 sm:p-10 rounded-2xl shadow-xl">
                <div className="mb-6 pb-4 border-b border-gray-800">
                  <span className="text-[11px] font-mono uppercase tracking-widest text-[#3B82F6]">
                    Shade Specification Form
                  </span>
                  <h3 className="text-xl font-extrabold text-white mt-1">
                    Order Formulation
                  </h3>
                  <p className="text-xs text-gray-400 mt-1 font-light">
                    Fill in your vehicle & paint details below. Our technicians will review and confirm within 30 minutes.
                  </p>
                </div>

                {submitted ? (
                  <div className="p-8 rounded-xl bg-[#1c1c1c] border border-[#1F3558] text-center space-y-3">
                    <CheckCircle2 className="w-12 h-12 text-[#3B82F6] mx-auto" />
                    <h4 className="text-lg font-bold text-white">Shade Request Logged</h4>
                    <p className="text-xs text-gray-300 max-w-sm mx-auto leading-relaxed">
                      Thank you, <strong>{formData.name}</strong>. Our mixing lab in Pimpri-Chinchwad will contact you shortly with batch formulation details.
                    </p>
                    <button 
                      onClick={() => setSubmitted(false)} 
                      className="mt-4 px-4 py-2 rounded bg-gradient-to-r from-[#14213D] to-[#9333EA] text-white font-bold text-xs uppercase tracking-wider hover:bg-[#14213D] transition"
                    >
                      Submit Another Shade
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-gray-300 mb-1.5">Your Name *</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Ramesh Patil"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full p-3 text-xs rounded-lg border border-gray-700 bg-[#1c1c1c] text-white focus:outline-none focus:border-[#1F3558] transition"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gray-300 mb-1.5">Mobile / WhatsApp Number *</label>
                        <input
                          type="tel"
                          required
                          placeholder="e.g. +91 98765 43210"
                          value={formData.mobile}
                          onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                          className="w-full p-3 text-xs rounded-lg border border-gray-700 bg-[#1c1c1c] text-white focus:outline-none focus:border-[#1F3558] transition"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gray-300 mb-1.5">Vehicle Make & Model *</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Hyundai Creta / Pearl White"
                          value={formData.vehicle}
                          onChange={(e) => setFormData({ ...formData, vehicle: e.target.value })}
                          className="w-full p-3 text-xs rounded-lg border border-gray-700 bg-[#1c1c1c] text-white focus:outline-none focus:border-[#1F3558] transition"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gray-300 mb-1.5">Paint / Shade Code (If Known)</label>
                        <input
                          type="text"
                          placeholder="e.g. NH-0 / 2K Pearl White"
                          value={formData.shadeCode}
                          onChange={(e) => setFormData({ ...formData, shadeCode: e.target.value })}
                          className="w-full p-3 text-xs rounded-lg border border-gray-700 bg-[#1c1c1c] text-white focus:outline-none focus:border-[#1F3558] transition"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="block text-xs font-semibold text-gray-300 mb-1.5">Required Volume *</label>
                        <select
                          value={formData.quantity}
                          onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                          className="w-full p-3 text-xs rounded-lg border border-gray-700 bg-[#1c1c1c] text-white focus:outline-none focus:border-[#1F3558] transition"
                        >
                          <option value="500ml">500 ml (Touch-up / Small Panel)</option>
                          <option value="1 Litre">1 Litre (Standard Bumper / Single Door)</option>
                          <option value="2 Litres">2 Litres (Multiple Panels / Side Body)</option>
                          <option value="4+ Litres">4+ Litres (Full Respray / Bulk Supply)</option>
                        </select>
                      </div>
                      <div className="sm:col-span-2">
                        <label className="block text-xs font-semibold text-gray-300 mb-1.5">Special Instructions / Notes (Optional)</label>
                        <textarea
                          rows={3}
                          placeholder="e.g. Needs higher metallic flop, sending fuel lid by courier, etc."
                          value={formData.notes}
                          onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                          className="w-full p-3 text-xs rounded-lg border border-gray-700 bg-[#1c1c1c] text-white focus:outline-none focus:border-[#1F3558] transition"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3.5 rounded-xl bg-[#9333EA] hover:from-[#9333EA] hover:to-[#EC4899] text-white font-extrabold text-xs uppercase tracking-wider transition shadow-md flex items-center justify-center gap-2 mt-4"
                    >
                      <Send className="w-4 h-4" /> Submit Colour Matching Request
                    </button>
                    <p className="text-[11px] text-gray-400 text-center font-light">
                      All shade requests are formulated using calibrated precision scales and spectrophotometer verification.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
