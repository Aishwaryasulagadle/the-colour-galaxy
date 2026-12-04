"use client";

import { useState, useMemo, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Search,
  Filter,
  RotateCcw,
  Layers,
  ChevronRight,
} from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/shared/FloatingWhatsApp";
import { ProductCard } from "@/components/catalogue/ProductCard";
import { ComparisonTray } from "@/components/catalogue/ComparisonTray";
import {
  INITIAL_PRODUCTS,
  ProductItem,
  BRANDS_LIST,
  CATEGORIES_LIST,
} from "@/data/catalogue";

function normalizeCategory(val: string): string {
  const cleaned = val.toLowerCase().replace(/[^a-z0-9]/g, "");
  if (cleaned === "industrialcoatings") return "industrialpaints";
  if (cleaned === "polishingcompounds") return "polishingfinishing";
  return cleaned;
}

function ProductsInner({
  initialQuery,
  initialCategory,
  initialBrand,
}: {
  initialQuery: string;
  initialCategory: string;
  initialBrand: string;
}) {
  const [searchTerm, setSearchTerm] = useState(initialQuery);
  const [selectedBrand, setSelectedBrand] = useState(initialBrand);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [sortBy, setSortBy] = useState("name-asc");
  const [comparedProducts, setComparedProducts] = useState<ProductItem[]>([]);

  const filteredProducts = useMemo(() => {
    return INITIAL_PRODUCTS.filter((prod) => {
      const matchesSearch =
        searchTerm === "" ||
        prod.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        prod.shortDescription.toLowerCase().includes(searchTerm.toLowerCase()) ||
        prod.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
        prod.category.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesBrand =
        selectedBrand === "all" ||
        prod.brand.toLowerCase() === selectedBrand.toLowerCase();

      const matchesCategory =
        selectedCategory === "all" ||
        normalizeCategory(prod.category) === normalizeCategory(selectedCategory);

      return matchesSearch && matchesBrand && matchesCategory;
    }).sort((a, b) => {
      if (sortBy === "name-asc") return a.name.localeCompare(b.name);
      if (sortBy === "name-desc") return b.name.localeCompare(a.name);
      return 0;
    });
  }, [searchTerm, selectedBrand, selectedCategory, sortBy]);

  const handleToggleCompare = (product: ProductItem) => {
    setComparedProducts((prev) => {
      const exists = prev.some((p) => p.id === product.id);
      if (exists) {
        return prev.filter((p) => p.id !== product.id);
      }
      if (prev.length >= 4) {
        alert("Maximum 4 products can be compared simultaneously.");
        return prev;
      }
      return [...prev, product];
    });
  };

  const handleClearFilters = () => {
    setSearchTerm("");
    setSelectedBrand("all");
    setSelectedCategory("all");
    setSortBy("name-asc");
  };

  return (
    <>
      {/* Breadcrumb Header */}
      <div className="bg-fluid-banner text-white py-14 px-4 sm:px-6 lg:px-8 border-b border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-2 text-xs text-slate-300 mb-3">
            <Link href="/" className="hover:text-[#FFC928] transition">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#FFC928] font-semibold">Products Catalogue</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            {selectedCategory !== "all"
              ? `${selectedCategory} — Product Range`
              : "Product Catalogue & Coating Systems"}
          </h1>
          <p className="text-sm text-slate-200 mt-2 max-w-2xl leading-relaxed">
            Browse our complete range of automotive refinish paints, industrial protective coatings, decorative finishes, thinners, abrasives, and detailing products.
          </p>
        </div>
      </div>

      {/* Main Catalogue Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-1 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Filters */}
          <aside className="lg:col-span-1 space-y-6">
            <div className="p-6 rounded-2xl border border-slate-200 bg-white shadow-sm space-y-6">
              <div className="flex justify-between items-center pb-4 border-b border-slate-100">
                <h3 className="font-bold text-sm text-[#172B3A] flex items-center gap-2">
                  <Filter className="w-4 h-4 text-[#1265A8]" />
                  Filters
                </h3>
                <button
                  type="button"
                  onClick={handleClearFilters}
                  className="text-xs text-[#64748B] hover:text-[#071A2D] flex items-center gap-1 transition"
                >
                  <RotateCcw className="w-3 h-3" /> Reset
                </button>
              </div>

              {/* Search filter input */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-[#172B3A] uppercase tracking-wider">
                  Search
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search product name..."
                    className="w-full pl-9 pr-3 py-2.5 text-xs rounded-lg border border-slate-300 focus:outline-none focus:border-[#1265A8] bg-[#F4F7FA]/50 focus:bg-white"
                  />
                  <Search className="w-4 h-4 text-[#64748B] absolute left-3 top-2.5" />
                </div>
              </div>

              {/* Brand filter */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-[#172B3A] uppercase tracking-wider">
                  Brand
                </label>
                <select
                  value={selectedBrand}
                  onChange={(e) => setSelectedBrand(e.target.value)}
                  className="w-full p-2.5 text-xs rounded-lg border border-slate-300 focus:outline-none focus:border-[#1265A8] bg-white"
                >
                  <option value="all">All Brands</option>
                  {BRANDS_LIST.map((b) => (
                    <option key={b.slug} value={b.name}>
                      {b.name}
                    </option>
                  ))}
                  <option value="The Colour Galaxy">The Colour Galaxy</option>
                </select>
              </div>

              {/* Category filter */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-[#172B3A] uppercase tracking-wider">
                  Category
                </label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full p-2.5 text-xs rounded-lg border border-slate-300 focus:outline-none focus:border-[#1265A8] bg-white"
                >
                  <option value="all">All Categories</option>
                  {CATEGORIES_LIST.map((c) => (
                    <option key={c.slug} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Bulk Enquiry Direct Banner */}
            <div className="p-6 rounded-2xl bg-[#071A2D] text-white space-y-4 border border-[#1265A8]/30 shadow-md">
              <h4 className="font-bold text-sm text-[#FFC928] flex items-center gap-1.5">
                <Layers className="w-4 h-4" />
                Bulk Requirements?
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Looking for regular workshop supply, industrial tenders, or multi-product requirements? Submit one bulk quotation request.
              </p>
              <Link
                href="/request-a-quote?bulk=true"
                className="block text-center py-2.5 px-3 rounded-lg bg-[#FFC928] hover:bg-[#E5B21A] text-[#071A2D] font-bold text-xs uppercase tracking-wider transition"
              >
                Submit Bulk Enquiry
              </Link>
            </div>
          </aside>

          {/* Products Grid Area */}
          <main className="lg:col-span-3 space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pb-4 border-b border-slate-200">
              <span className="text-xs text-[#64748B] font-medium">
                Showing <strong className="text-[#172B3A]">{filteredProducts.length}</strong> products
              </span>

              <div className="flex items-center gap-2 text-xs">
                <span className="text-[#64748B] font-medium">Sort By:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="p-2 rounded-lg border border-slate-300 focus:outline-none focus:border-[#1265A8] bg-white text-xs font-semibold text-[#172B3A]"
                >
                  <option value="name-asc">Product Name (A - Z)</option>
                  <option value="name-desc">Product Name (Z - A)</option>
                </select>
              </div>
            </div>

            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map((prod) => (
                  <ProductCard
                    key={prod.id}
                    product={prod}
                    isCompared={comparedProducts.some((p) => p.id === prod.id)}
                    onToggleCompare={handleToggleCompare}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-16 px-4 border border-dashed border-slate-300 rounded-2xl bg-white space-y-4">
                <p className="text-base font-bold text-[#172B3A]">
                  No products match your criteria
                </p>
                <p className="text-xs text-[#64748B]">
                  Try adjusting or clearing your filters to see all available systems.
                </p>
                <button
                  type="button"
                  onClick={handleClearFilters}
                  className="px-5 py-2.5 rounded-lg bg-[#071A2D] text-[#FFC928] font-bold text-xs uppercase tracking-wider hover:bg-[#0B2239] transition"
                >
                  Reset Filters
                </button>
              </div>
            )}
          </main>
        </div>
      </div>

      <ComparisonTray
        items={comparedProducts}
        onRemove={(id) =>
          setComparedProducts((prev) => prev.filter((p) => p.id !== id))
        }
        onClear={() => setComparedProducts([])}
      />
    </>
  );
}

function ProductsContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") || "";
  const initialCategory = searchParams.get("category") || "all";
  const initialBrand = searchParams.get("brand") || "all";

  return (
    <ProductsInner
      key={searchParams.toString()}
      initialQuery={initialQuery}
      initialCategory={initialCategory}
      initialBrand={initialBrand}
    />
  );
}

export default function ProductsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F4F7FA] text-[#172B3A]">
      <Header />
      <Suspense
        fallback={
          <div className="flex-1 flex items-center justify-center py-24 text-sm text-[#64748B]">
            Loading product catalogue...
          </div>
        }
      >
        <ProductsContent />
      </Suspense>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
