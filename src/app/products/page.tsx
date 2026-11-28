"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { 
  Search, 
  Filter, 
  RotateCcw, 
  Layers, 
  ChevronRight,
  ArrowRight
} from "lucide-react";
import { TopContactBar } from "@/components/layout/TopContactBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/shared/FloatingWhatsApp";
import { ProductCard } from "@/components/catalogue/ProductCard";
import { ComparisonTray } from "@/components/catalogue/ComparisonTray";
import { INITIAL_PRODUCTS, ProductItem, BRANDS_LIST, CATEGORIES_LIST } from "@/data/catalogue";

export default function ProductsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedBrand, setSelectedBrand] = useState("all");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState("name-asc");
  const [comparedProducts, setComparedProducts] = useState<ProductItem[]>([]);

  // Filter & Search Logic
  const filteredProducts = useMemo(() => {
    return INITIAL_PRODUCTS.filter((prod) => {
      const matchesSearch =
        searchTerm === "" ||
        prod.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        prod.shortDescription.toLowerCase().includes(searchTerm.toLowerCase()) ||
        prod.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
        prod.category.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesBrand =
        selectedBrand === "all" || prod.brand.toLowerCase() === selectedBrand.toLowerCase();

      const matchesCategory =
        selectedCategory === "all" ||
        prod.category.toLowerCase().replace(/[^a-z0-9]/g, "") ===
          selectedCategory.toLowerCase().replace(/[^a-z0-9]/g, "");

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
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#14213D]">
      <TopContactBar />
      <Header />

      {/* Breadcrumb Header */}
      <div className="bg-fluid-banner text-white py-12 px-4 border-b-2 border-[#1F3558]">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-2 text-xs text-gray-400 mb-3">
            <Link href="/" className="hover:text-[#3B82F6] transition">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#3B82F6] font-semibold">Products Catalogue</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Product Catalogue & Solutions
          </h1>
          <p className="text-sm text-gray-300 mt-2 max-w-2xl font-light">
            Browse our complete range of automotive refinishing paints, protective industrial coatings, sanding abrasives, and detailing products. All prices are quotation-based.
          </p>
        </div>
      </div>

      {/* Main Catalogue Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-1 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Filters */}
          <aside className="lg:col-span-1 space-y-6">
            <div className="p-6 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] space-y-6">
              <div className="flex justify-between items-center pb-4 border-b border-[#E2E8F0]">
                <h3 className="font-bold text-sm text-[#14213D] flex items-center gap-2">
                  <Filter className="w-4 h-4 text-[#3B82F6]" />
                  Filters
                </h3>
                <button
                  onClick={handleClearFilters}
                  className="text-xs text-gray-500 hover:text-black flex items-center gap-1 transition"
                >
                  <RotateCcw className="w-3 h-3" /> Reset
                </button>
              </div>

              {/* Search filter input */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">
                  Search
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search product name..."
                    className="w-full pl-9 pr-3 py-2 text-xs rounded-lg border border-[#D1D5DB] focus:outline-none focus:border-[#1F3558] bg-white"
                  />
                  <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
                </div>
              </div>

              {/* Brand filter */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">
                  Brand
                </label>
                <select
                  value={selectedBrand}
                  onChange={(e) => setSelectedBrand(e.target.value)}
                  className="w-full p-2 text-xs rounded-lg border border-[#D1D5DB] focus:outline-none focus:border-[#1F3558] bg-white"
                >
                  <option value="all">All Brands</option>
                  {BRANDS_LIST.map((b) => (
                    <option key={b.slug} value={b.name}>
                      {b.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Category filter */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">
                  Category
                </label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full p-2 text-xs rounded-lg border border-[#D1D5DB] focus:outline-none focus:border-[#1F3558] bg-white"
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
            <div className="p-6 rounded-xl bg-[#14213D] text-white space-y-4 border border-[#2b2b2b]">
              <h4 className="font-bold text-sm text-[#3B82F6] flex items-center gap-1.5">
                <Layers className="w-4 h-4" />
                Bulk Requirements?
              </h4>
              <p className="text-xs text-gray-300 leading-relaxed">
                Looking for regular supply, workshop wholesale, or multi-product requirements? Submit one single bulk enquiry list.
              </p>
              <Link
                href="/request-a-quote?bulk=true"
                className="block text-center py-2 px-3 rounded bg-[#9333EA] hover:from-[#9333EA] hover:to-[#EC4899] text-white font-bold text-xs uppercase tracking-wider transition"
              >
                Submit Bulk Enquiry
              </Link>
            </div>
          </aside>

          {/* Products Grid Area */}
          <main className="lg:col-span-3 space-y-6">
            {/* Top Bar Sort and Results Count */}
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pb-4 border-b border-[#E2E8F0]">
              <span className="text-xs text-gray-500 font-medium">
                Showing <strong className="text-black">{filteredProducts.length}</strong> products
              </span>

              <div className="flex items-center gap-2 text-xs">
                <span className="text-gray-500 font-medium">Sort By:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="p-1.5 rounded border border-[#D1D5DB] focus:outline-none focus:border-[#1F3558] bg-white text-xs font-semibold"
                >
                  <option value="name-asc">Product Name (A - Z)</option>
                  <option value="name-desc">Product Name (Z - A)</option>
                </select>
              </div>
            </div>

            {/* Grid */}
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
              <div className="text-center py-16 px-4 border border-dashed border-gray-300 rounded-xl space-y-4">
                <p className="text-base font-bold text-gray-700">No products match your criteria</p>
                <p className="text-xs text-gray-500">
                  Try adjusting or clearing your filters to see more results.
                </p>
                <button
                  onClick={handleClearFilters}
                  className="px-4 py-2 rounded bg-gradient-to-r from-[#14213D] to-[#9333EA] text-white font-bold text-xs uppercase"
                >
                  Reset Filters
                </button>
              </div>
            )}
          </main>
        </div>
      </div>

      <Footer />
      <FloatingWhatsApp />
      <ComparisonTray
        items={comparedProducts}
        onRemove={(id) => setComparedProducts((prev) => prev.filter((p) => p.id !== id))}
        onClear={() => setComparedProducts([])}
      />
    </div>
  );
}
