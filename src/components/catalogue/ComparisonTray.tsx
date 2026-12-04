"use client";

import Link from "next/link";
import { X, ArrowRight, Layers } from "lucide-react";
import { ProductItem } from "@/data/catalogue";

interface ComparisonTrayProps {
  items: ProductItem[];
  onRemove: (id: string) => void;
  onClear: () => void;
}

export function ComparisonTray({ items, onRemove, onClear }: ComparisonTrayProps) {
  if (items.length === 0) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-[#071A2D] text-white border-t-2 border-[#FFC928] shadow-2xl p-4 animate-fade-in-up">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Left Count & Title */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-[#FFC928] text-[#071A2D] font-extrabold flex items-center justify-center">
            {items.length}
          </div>
          <div>
            <h4 className="text-sm font-bold text-white flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-[#FFC928]" />
              Product Comparison Tray
            </h4>
            <p className="text-xs text-slate-300">Compare up to 4 products side-by-side</p>
          </div>
        </div>

        {/* Selected Products Thumbnails */}
        <div className="flex flex-wrap items-center gap-2">
          {items.map((prod) => (
            <div
              key={prod.id}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#0B2239] border border-white/15 text-xs text-slate-100"
            >
              <span className="font-semibold text-[#FFC928]">{prod.brand}:</span>
              <span className="max-w-[120px] truncate">{prod.name}</span>
              <button
                type="button"
                onClick={() => onRemove(prod.id)}
                className="text-slate-400 hover:text-white transition ml-1"
                aria-label={`Remove ${prod.name}`}
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onClear}
            className="text-xs text-slate-300 hover:text-white underline transition"
          >
            Clear All
          </button>
          <Link
            href={`/products/compare?ids=${items.map((i) => i.id).join(",")}`}
            className="px-5 py-2.5 rounded-lg bg-[#FFC928] hover:bg-[#E5B21A] text-[#071A2D] font-bold text-xs uppercase tracking-wider transition shadow-md flex items-center gap-1.5"
          >
            Compare Now <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
