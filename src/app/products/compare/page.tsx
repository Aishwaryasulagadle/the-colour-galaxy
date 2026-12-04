"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Suspense } from "react";
import { ArrowLeft } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/shared/FloatingWhatsApp";
import { INITIAL_PRODUCTS } from "@/data/catalogue";

function CompareContent() {
  const searchParams = useSearchParams();
  const ids = searchParams.get("ids")?.split(",") || [];
  const selectedProducts = INITIAL_PRODUCTS.filter((p) => ids.includes(p.id));

  const specKeys = Array.from(
    new Set(selectedProducts.flatMap((p) => Object.keys(p.specs || {})))
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-1 w-full">
      <Link
        href="/products"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#64748B] hover:text-[#071A2D] mb-8 transition"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Products Catalogue
      </Link>

      <div className="mb-8">
        <span className="text-xs font-extrabold text-[#1265A8] uppercase tracking-wider">
          Side-by-Side Comparison
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#172B3A] mt-1">
          Comparing {selectedProducts.length} Selected Products
        </h1>
        <p className="text-xs text-[#64748B] mt-1">
          Review specifications, applications, and recommended use cases. All products available on quotation enquiry.
        </p>
      </div>

      {selectedProducts.length > 0 ? (
        <div className="overflow-x-auto border border-slate-200 rounded-2xl bg-white shadow-sm">
          <table className="w-full text-left text-xs min-w-[700px]">
            <thead>
              <tr className="bg-[#071A2D] text-white">
                <th className="p-4 w-48 text-[#FFC928] font-bold uppercase tracking-wider text-[11px]">
                  Feature / Product
                </th>
                {selectedProducts.map((p) => (
                  <th key={p.id} className="p-4 w-64 align-top">
                    <span className="text-[10px] text-[#FFC928] font-bold uppercase tracking-wider block">
                      {p.brand}
                    </span>
                    <span className="text-sm font-bold text-white block mt-1">
                      {p.name}
                    </span>
                    <Link
                      href={`/request-a-quote?product=${encodeURIComponent(p.name)}`}
                      className="inline-block mt-3 px-3.5 py-1.5 rounded-md bg-[#FFC928] hover:bg-[#E5B21A] text-[#071A2D] font-bold text-[10px] uppercase tracking-wide transition"
                    >
                      Get Quote
                    </Link>
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100 text-[#172B3A]">
              <tr className="bg-[#F4F7FA]">
                <td className="p-4 font-bold">Category</td>
                {selectedProducts.map((p) => (
                  <td key={p.id} className="p-4 font-semibold">
                    {p.category}
                  </td>
                ))}
              </tr>

              <tr>
                <td className="p-4 font-bold">Description</td>
                {selectedProducts.map((p) => (
                  <td key={p.id} className="p-4 leading-relaxed text-[#64748B]">
                    {p.shortDescription}
                  </td>
                ))}
              </tr>

              <tr className="bg-[#F4F7FA]">
                <td className="p-4 font-bold">Applications</td>
                {selectedProducts.map((p) => (
                  <td key={p.id} className="p-4">
                    <div className="flex flex-wrap gap-1">
                      {p.applications.map((app) => (
                        <span
                          key={app}
                          className="px-2 py-0.5 rounded bg-slate-200 text-[#172B3A] text-[10px]"
                        >
                          {app}
                        </span>
                      ))}
                    </div>
                  </td>
                ))}
              </tr>

              {specKeys.map((key) => (
                <tr key={key}>
                  <td className="p-4 font-semibold">{key}</td>
                  {selectedProducts.map((p) => (
                    <td key={p.id} className="p-4 text-[#64748B]">
                      {p.specs[key] || "—"}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="text-center py-20 px-4 border border-dashed border-slate-300 rounded-2xl bg-white space-y-4">
          <p className="text-base font-bold text-[#172B3A]">
            No products selected for comparison
          </p>
          <p className="text-xs text-[#64748B]">
            Go to the product catalogue and click the compare icon on up to 4 items.
          </p>
          <Link
            href="/products"
            className="inline-block px-5 py-2.5 rounded-lg bg-[#071A2D] text-[#FFC928] font-bold text-xs uppercase"
          >
            Browse Products
          </Link>
        </div>
      )}
    </div>
  );
}

export default function ComparePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F4F7FA] text-[#172B3A]">
      <Header />
      <Suspense fallback={<div className="p-12 text-center text-xs">Loading comparison...</div>}>
        <CompareContent />
      </Suspense>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
