"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Scale, Check } from "lucide-react";
import { ProductItem } from "@/data/catalogue";

interface ProductCardProps {
  product: ProductItem;
  isCompared?: boolean;
  onToggleCompare?: (product: ProductItem) => void;
}

export function ProductCard({
  product,
  isCompared,
  onToggleCompare,
}: ProductCardProps) {
  return (
    <div className="group rounded-2xl bg-white border border-slate-200/80 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between overflow-hidden">
      {/* Visual Product Box */}
      <div className="relative h-56 bg-[#F4F7FA] overflow-hidden flex items-center justify-center">
        {/* Brand Tag */}
        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[#071A2D] text-[#FFC928] text-[11px] font-bold tracking-wider uppercase z-10 shadow-sm">
          {product.brand}
        </span>

        {/* Category Pill */}
        <span className="absolute top-3 right-3 px-2.5 py-1 rounded-md bg-white/90 backdrop-blur-sm text-[#172B3A] text-[10px] font-semibold z-10 shadow-sm">
          {product.category}
        </span>

        <Image
          src={product.image}
          alt={product.name}
          width={480}
          height={320}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>

      {/* Product Content Details */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="text-base font-bold text-[#172B3A] group-hover:text-[#1265A8] transition-colors line-clamp-2">
            <Link href={`/products/${product.slug}`}>{product.name}</Link>
          </h3>
          <p className="text-xs text-[#64748B] mt-2 line-clamp-2 leading-relaxed">
            {product.shortDescription}
          </p>

          {/* Quick Specs highlights */}
          <div className="mt-3 pt-3 border-t border-slate-100 space-y-1.5">
            {Object.entries(product.specs)
              .slice(0, 2)
              .map(([key, val]) => (
                <div key={key} className="flex justify-between text-[11px] text-[#64748B] gap-2">
                  <span className="font-semibold text-[#172B3A] shrink-0">{key}:</span>
                  <span className="truncate text-right">{val}</span>
                </div>
              ))}
          </div>
        </div>

        {/* Action Controls & Quotation-Driven Supply */}
        <div className="pt-4 mt-4 border-t border-slate-100 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <Link
              href={`/request-a-quote?product=${encodeURIComponent(product.name)}`}
              className="flex-1 py-2.5 px-3 rounded-lg bg-[#FFC928] hover:bg-[#E5B21A] text-[#071A2D] font-bold text-xs tracking-wider uppercase text-center transition shadow-sm"
            >
              Request Quote
            </Link>

            {onToggleCompare && (
              <button
                type="button"
                onClick={() => onToggleCompare(product)}
                className={`p-2.5 rounded-lg border transition flex items-center justify-center text-xs ${
                  isCompared
                    ? "bg-[#071A2D] border-[#071A2D] text-[#FFC928]"
                    : "border-slate-300 text-[#64748B] hover:border-[#071A2D] hover:text-[#071A2D]"
                }`}
                title={isCompared ? "Remove from comparison" : "Add to compare"}
              >
                {isCompared ? <Check className="w-4 h-4" /> : <Scale className="w-4 h-4" />}
              </button>
            )}
          </div>

          <Link
            href={`/products/${product.slug}`}
            className="w-full text-center block text-[11px] text-[#1265A8] hover:text-[#071A2D] font-semibold hover:underline"
          >
            View Technical Specs <ArrowUpRight className="inline w-3 h-3" />
          </Link>
        </div>
      </div>
    </div>
  );
}
