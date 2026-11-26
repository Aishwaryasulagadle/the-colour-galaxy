"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronRight, CheckCircle2, Send, MessageCircle } from "lucide-react";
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
    <div className="min-h-screen flex flex-col bg-white text-[#111111]">
      <TopContactBar />
      <Header />

      <section className="bg-fluid-banner text-white py-16 px-4 sm:px-6 lg:px-8 border-b-2 border-[#C5A04A]">
        <div className="max-w-7xl mx-auto space-y-4">
          <div className="flex items-center gap-2 text-xs text-gray-400">
            <Link href="/" className="hover:text-[#C5A04A] transition">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link href="/products" className="hover:text-[#C5A04A] transition">Products</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#C5A04A] font-semibold">Colour Matching Solutions</span>
          </div>
          <span className="inline-block px-3 py-1 rounded bg-[#C5A04A]/20 border border-[#C5A04A] text-[#C5A04A] text-xs font-bold tracking-wider uppercase">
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
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-xl border border-[#E5E5E5] bg-[#F9F9F9] space-y-2">
            <h3 className="font-bold text-sm text-[#111111]">OEM Code Matching</h3>
            <p className="text-xs text-gray-600">Extensive formula database for Maruti, Hyundai, Tata, Mahindra, Toyota, Honda, VW, and luxury imports.</p>
          </div>
          <div className="p-6 rounded-xl border border-[#E5E5E5] bg-[#F9F9F9] space-y-2">
            <h3 className="font-bold text-sm text-[#111111]">Spectrophotometer Analysis</h3>
            <p className="text-xs text-gray-600">Direct optical scan of vehicle fuel lids or panel fragments to formulate weathered and aged paint nuances.</p>
          </div>
          <div className="p-6 rounded-xl border border-[#E5E5E5] bg-[#F9F9F9] space-y-2">
            <h3 className="font-bold text-sm text-[#111111]">Metallic & Pearl Tints</h3>
            <p className="text-xs text-gray-600">Advanced flip-flop mica and aluminum flake orientation control for exact angle-of-light alignment.</p>
          </div>
        </div>

        {/* Dedicated Shade Request Form */}
        <div className="bg-[#111111] text-white p-8 sm:p-12 rounded-2xl border-l-4 border-[#C5A04A] max-w-3xl mx-auto shadow-2xl">
          <div className="space-y-2 mb-8">
            <span className="text-xs font-bold text-[#C5A04A] uppercase tracking-wider">Shade Order Desk</span>
            <h2 className="text-2xl font-extrabold text-white">Submit Paint Code or Sample Details</h2>
            <p className="text-xs text-gray-300">
              Provide your vehicle details and required batch quantity. Our technicians will verify the formula and prepare your batch.
            </p>
          </div>

          {submitted ? (
            <div className="p-6 rounded-xl bg-[#1f1f1f] border border-[#C5A04A] text-center space-y-3">
              <CheckCircle2 className="w-10 h-10 text-[#C5A04A] mx-auto" />
              <h3 className="text-lg font-bold text-white">Shade Request Logged</h3>
              <p className="text-xs text-gray-300">
                Thank you, <strong>{formData.name}</strong>. Our mixing lab in Pimpri-Chinchwad will contact you shortly regarding formula confirmation.
              </p>
              <button onClick={() => setSubmitted(false)} className="mt-2 text-xs text-[#C5A04A] underline">
                Submit another shade
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">Your Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ramesh Patil"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full p-2.5 text-xs rounded border border-gray-700 bg-[#1c1c1c] text-white focus:outline-none focus:border-[#C5A04A]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">Mobile / WhatsApp Number *</label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. +91 98765 43210"
                    value={formData.mobile}
                    onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                    className="w-full p-2.5 text-xs rounded border border-gray-700 bg-[#1c1c1c] text-white focus:outline-none focus:border-[#C5A04A]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">Vehicle Make & Model *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Hyundai Creta / White"
                    value={formData.vehicle}
                    onChange={(e) => setFormData({ ...formData, vehicle: e.target.value })}
                    className="w-full p-2.5 text-xs rounded border border-gray-700 bg-[#1c1c1c] text-white focus:outline-none focus:border-[#C5A04A]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">Paint / Shade Code (If Known)</label>
                  <input
                    type="text"
                    placeholder="e.g. NH-0 / 2K Pearl White"
                    value={formData.shadeCode}
                    onChange={(e) => setFormData({ ...formData, shadeCode: e.target.value })}
                    className="w-full p-2.5 text-xs rounded border border-gray-700 bg-[#1c1c1c] text-white focus:outline-none focus:border-[#C5A04A]"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-gray-300 mb-1">Required Volume</label>
                  <select
                    value={formData.quantity}
                    onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                    className="w-full p-2.5 text-xs rounded border border-gray-700 bg-[#1c1c1c] text-white focus:outline-none focus:border-[#C5A04A]"
                  >
                    <option value="500ml">500 ml (Touch-up / Small Panel)</option>
                    <option value="1 Litre">1 Litre (Standard Bumper / Door)</option>
                    <option value="2 Litres">2 Litres (Multiple Panels)</option>
                    <option value="4+ Litres">4+ Litres (Full Respray / Bulk)</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded bg-[#C5A04A] hover:bg-[#A88432] text-black font-extrabold text-xs uppercase tracking-wider transition shadow-md flex items-center justify-center gap-2 mt-4"
              >
                <Send className="w-4 h-4" /> Submit Colour Matching Request
              </button>
            </form>
          )}
        </div>
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
