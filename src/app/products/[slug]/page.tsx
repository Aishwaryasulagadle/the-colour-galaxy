"use client";

import { use } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ChevronRight,
  ArrowLeft,
  Layers,
  ShieldCheck,
  FileCheck2,
  CheckCircle2,
} from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp, WhatsAppIcon } from "@/components/shared/FloatingWhatsApp";
import { INITIAL_PRODUCTS } from "@/data/catalogue";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default function ProductDetailPage({ params }: PageProps) {
  const resolvedParams = use(params);
  const product = INITIAL_PRODUCTS.find((p) => p.slug === resolvedParams.slug);

  if (!product) {
    notFound();
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F7FA] text-[#172B3A]">
      <Header />

      {/* Breadcrumb Bar */}
      <div className="bg-[#071A2D] text-white py-5 px-4 border-b border-white/10">
        <div className="max-w-7xl mx-auto flex items-center gap-2 text-xs text-slate-300">
          <Link href="/" className="hover:text-[#FFC928] transition">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link href="/products" className="hover:text-[#FFC928] transition">
            Products
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-slate-300">{product.category}</span>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[#FFC928] font-semibold truncate max-w-[200px] sm:max-w-none">
            {product.name}
          </span>
        </div>
      </div>

      {/* Product Detail Layout */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-1 w-full">
        <Link
          href="/products"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#64748B] hover:text-[#071A2D] mb-8 transition"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Catalogue
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Visual Showcase */}
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm relative">
              <span className="absolute top-4 left-4 px-3 py-1 rounded-md bg-[#071A2D] text-[#FFC928] text-xs font-bold tracking-wider uppercase z-10 shadow">
                {product.brand}
              </span>
              <div className="relative h-80 sm:h-96 w-full bg-[#F4F7FA]">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="p-5 rounded-xl border border-slate-200 bg-white text-xs text-[#64748B] space-y-2">
              <div className="flex items-center gap-2 font-bold text-[#172B3A]">
                <ShieldCheck className="w-4 h-4 text-[#1265A8]" />
                Genuine Certified Product
              </div>
              <p>
                Direct supply from authorized manufacturer and distributor channels with complete batch traceability.
              </p>
            </div>
          </div>

          {/* Right Column: Information & Enquiries */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-3">
              <span className="text-xs font-extrabold text-[#1265A8] uppercase tracking-wider">
                {product.category}
              </span>
              <h1 className="text-2xl sm:text-4xl font-extrabold text-[#172B3A] tracking-tight">
                {product.name}
              </h1>
              <p className="text-sm sm:text-base text-[#64748B] leading-relaxed">
                {product.shortDescription}
              </p>
            </div>

            {/* Wholesale & Trade Quotation Policy Banner */}
            <div className="p-6 rounded-2xl bg-[#071A2D] text-white space-y-4 border-l-4 border-[#FFC928] shadow-lg">
              <div className="flex justify-between items-center">
                <div>
                  <span className="text-xs text-slate-300">Pricing Policy</span>
                  <div className="text-lg font-bold text-[#FFC928]">
                    Wholesale &amp; Retail Quotation Only
                  </div>
                </div>
                <span className="text-[11px] px-3 py-1 rounded-full bg-[#0B2239] border border-white/15 text-slate-200 font-semibold">
                  Enquiry Driven
                </span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                To obtain competitive volume rates, trade discounts, or workshop bulk supply pricing, please submit a quotation request.
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href={`/request-a-quote?product=${encodeURIComponent(product.name)}`}
                  className="flex-1 py-3 px-5 rounded-lg bg-[#FFC928] hover:bg-[#E5B21A] text-[#071A2D] font-extrabold text-xs uppercase tracking-wider text-center transition shadow-md"
                >
                  Request Official Quotation
                </Link>
                <a
                  href={`https://wa.me/919876543210?text=Hello%20The%20Colour%20Galaxy,%20I%20am%20interested%20in%20${encodeURIComponent(
                    product.name
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3 px-5 rounded-lg bg-[#25D366] hover:bg-[#20ba59] text-white font-bold text-xs uppercase tracking-wider transition flex items-center justify-center gap-1.5"
                >
                  <WhatsAppIcon className="w-4 h-4" /> WhatsApp
                </a>
              </div>
            </div>

            {/* Technical Specifications */}
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-[#172B3A] pb-2 border-b border-slate-200 flex items-center gap-2">
                <FileCheck2 className="w-5 h-5 text-[#1265A8]" />
                Technical Specifications
              </h3>
              <div className="rounded-xl border border-slate-200 overflow-hidden bg-white shadow-xs">
                <table className="w-full text-left text-xs">
                  <tbody className="divide-y divide-slate-100">
                    {Object.entries(product.specs).map(([label, val], idx) => (
                      <tr
                        key={label}
                        className={idx % 2 === 0 ? "bg-[#F4F7FA]/60" : "bg-white"}
                      >
                        <td className="p-3.5 font-bold text-[#172B3A] w-1/3">
                          {label}
                        </td>
                        <td className="p-3.5 text-[#64748B]">{val}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Applications */}
            <div className="space-y-3">
              <h3 className="text-lg font-bold text-[#172B3A] pb-2 border-b border-slate-200 flex items-center gap-2">
                <Layers className="w-5 h-5 text-[#1265A8]" />
                Recommended Applications
              </h3>
              <div className="flex flex-wrap gap-2">
                {product.applications.map((app) => (
                  <span
                    key={app}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-xs text-[#172B3A] font-medium shadow-2xs"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#1265A8]" />
                    {app}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
