import React, { useState, useMemo } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { Filter, X, SlidersHorizontal, Search } from "lucide-react";
import { products } from "../data/products";
import { categories } from "../data/categories";
import { collections } from "../data/collections";
import { ProductCard } from "../components/product/ProductCard";

export const Shop: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  // Filters from query params or state
  const currentCategory = searchParams.get("category") || "all";
  const currentCollection = searchParams.get("collection") || "all";
  const currentSearch = searchParams.get("search") || "";

  const [selectedCategory, setSelectedCategory] = useState<string>(currentCategory);
  const [selectedCollection, setSelectedCollection] = useState<string>(currentCollection);
  const [selectedAvailability, setSelectedAvailability] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("featured");
  const [priceMax, setPriceMax] = useState<number>(200000);
  const [mobileFilterOpen, setMobileFilterOpen] = useState<boolean>(false);
  const [searchTerm, setSearchTerm] = useState<string>(currentSearch);

  // Sync state if URL changes
  React.useEffect(() => {
    setSelectedCategory(searchParams.get("category") || "all");
    setSelectedCollection(searchParams.get("collection") || "all");
    setSearchTerm(searchParams.get("search") || "");
  }, [searchParams]);

  // Handle Search Input Change
  const handleSearch = (term: string) => {
    setSearchTerm(term);
    const newParams = new URLSearchParams(searchParams);
    if (term.trim()) {
      newParams.set("search", term.trim());
    } else {
      newParams.delete("search");
    }
    setSearchParams(newParams);
  };

  // Filter & Sort Logic
  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        // Category Filter
        if (selectedCategory !== "all" && p.category !== selectedCategory) {
          return false;
        }
        // Collection Filter
        if (selectedCollection !== "all" && p.collection !== selectedCollection) {
          return false;
        }
        // Availability Filter
        if (selectedAvailability !== "all" && p.availability !== selectedAvailability) {
          return false;
        }
        // Price Max Filter
        if (p.price && p.price > priceMax) {
          return false;
        }
        // Search Term Filter
        if (searchTerm.trim()) {
          const q = searchTerm.toLowerCase();
          const matchName = p.name.toLowerCase().includes(q);
          const matchCat = p.categoryName.toLowerCase().includes(q);
          const matchDesc = p.description.toLowerCase().includes(q);
          const matchMaterial = p.material.toLowerCase().includes(q);
          const matchSku = p.sku.toLowerCase().includes(q);
          if (!matchName && !matchCat && !matchDesc && !matchMaterial && !matchSku) {
            return false;
          }
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === "price-low") {
          return (a.price || 0) - (b.price || 0);
        }
        if (sortBy === "price-high") {
          return (b.price || 0) - (a.price || 0);
        }
        if (sortBy === "name-asc") {
          return a.name.localeCompare(b.name);
        }
        if (sortBy === "newest") {
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        }
        // Default "featured"
        return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
      });
  }, [selectedCategory, selectedCollection, selectedAvailability, priceMax, searchTerm, sortBy]);

  const clearAllFilters = () => {
    setSelectedCategory("all");
    setSelectedCollection("all");
    setSelectedAvailability("all");
    setPriceMax(200000);
    setSearchTerm("");
    setSearchParams({});
  };

  return (
    <div className="bg-[#F5F3EE] min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb Navigation */}
        <nav className="text-xs text-[#75695D] mb-6 flex items-center space-x-2">
          <Link to="/" className="hover:text-[#383631]">
            Home
          </Link>
          <span>/</span>
          <span className="text-[#383631] font-medium">Furniture Catalogue</span>
        </nav>

        {/* Page Heading & Intro */}
        <div className="border-b border-[#B5A695]/20 pb-8 mb-8">
          <h1 className="text-3xl font-semibold text-[#383631] tracking-tight">
            All Furniture & Decor
          </h1>
          <p className="text-sm text-[#75695D] mt-2 max-w-2xl leading-relaxed">
            Browse our curated collection of antique wooden cabinets, hand-carved heritage chairs, vintage tables, and distinctive architectural accents.
          </p>
        </div>

        {/* Top Control Bar (Mobile filter toggle, Search, Sorting, Count) */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 mb-8 border-b border-[#B5A695]/15">
          {/* Search bar inside catalogue */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-[#75695D]" />
            <input
              type="text"
              placeholder="Filter by keyword (teak, armchair, cabinet)..."
              value={searchTerm}
              onChange={(e) => handleSearch(e.target.value)}
              className="w-full bg-[#FFFFFF] border border-[#B5A695]/30 py-2 pl-9 pr-3 text-xs text-[#383631] focus:outline-none focus:border-[#383631]"
            />
            {searchTerm && (
              <button
                onClick={() => handleSearch("")}
                className="absolute right-2.5 top-2.5 text-[#75695D] hover:text-[#383631]"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex items-center justify-between md:justify-end space-x-4">
            {/* Mobile Filter Button */}
            <button
              onClick={() => setMobileFilterOpen(true)}
              className="lg:hidden inline-flex items-center space-x-1.5 px-3 py-2 bg-[#FFFFFF] border border-[#B5A695]/30 text-xs font-semibold text-[#383631]"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Filters</span>
            </button>

            {/* Total Results Count */}
            <span className="text-xs text-[#75695D]">
              Showing <strong className="text-[#383631]">{filteredProducts.length}</strong> items
            </span>

            {/* Sort Control */}
            <div className="flex items-center space-x-2">
              <span className="text-xs text-[#75695D] hidden sm:inline">Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-[#FFFFFF] border border-[#B5A695]/30 text-xs py-2 px-3 text-[#383631] focus:outline-none focus:border-[#383631]"
              >
                <option value="featured">Featured Curations</option>
                <option value="newest">Newest Acquisitions</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="name-asc">Alphabetical (A-Z)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Layout Grid: Sidebar Filters (Desktop) + Product Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* DESKTOP FILTER SIDEBAR */}
          <aside className="hidden lg:block space-y-8 pr-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#B5A695]/20">
              <h2 className="text-xs font-semibold uppercase tracking-widest text-[#383631] flex items-center">
                <Filter className="w-3.5 h-3.5 mr-1.5" />
                Filters
              </h2>
              <button
                onClick={clearAllFilters}
                className="text-[11px] text-[#75695D] hover:text-[#383631] underline cursor-pointer"
              >
                Reset All
              </button>
            </div>

            {/* Category Filter */}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#75695D] mb-3">
                Categories
              </h3>
              <div className="space-y-1.5 text-xs">
                <button
                  onClick={() => setSelectedCategory("all")}
                  className={`block w-full text-left py-1 px-2 transition-colors ${
                    selectedCategory === "all"
                      ? "bg-[#383631] text-white font-semibold"
                      : "text-[#383631] hover:bg-[#EAE7E0]"
                  }`}
                >
                  All Categories
                </button>
                {categories.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => setSelectedCategory(c.slug)}
                    className={`block w-full text-left py-1 px-2 transition-colors ${
                      selectedCategory === c.slug
                        ? "bg-[#383631] text-white font-semibold"
                        : "text-[#383631] hover:bg-[#EAE7E0]"
                    }`}
                  >
                    {c.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Collections Filter */}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#75695D] mb-3">
                Collections
              </h3>
              <div className="space-y-1.5 text-xs">
                <button
                  onClick={() => setSelectedCollection("all")}
                  className={`block w-full text-left py-1 px-2 transition-colors ${
                    selectedCollection === "all"
                      ? "bg-[#383631] text-white font-semibold"
                      : "text-[#383631] hover:bg-[#EAE7E0]"
                  }`}
                >
                  All Collections
                </button>
                {collections.map((col) => (
                  <button
                    key={col.id}
                    onClick={() => setSelectedCollection(col.slug)}
                    className={`block w-full text-left py-1 px-2 transition-colors ${
                      selectedCollection === col.slug
                        ? "bg-[#383631] text-white font-semibold"
                        : "text-[#383631] hover:bg-[#EAE7E0]"
                    }`}
                  >
                    {col.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Availability Filter */}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#75695D] mb-3">
                Status
              </h3>
              <div className="space-y-1.5 text-xs">
                {["all", "Available", "Reserved", "Enquiry Only"].map((status) => (
                  <button
                    key={status}
                    onClick={() => setSelectedAvailability(status)}
                    className={`block w-full text-left py-1 px-2 transition-colors ${
                      selectedAvailability === status
                        ? "bg-[#383631] text-white font-semibold"
                        : "text-[#383631] hover:bg-[#EAE7E0]"
                    }`}
                  >
                    {status === "all" ? "All Pieces" : status}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Max Filter */}
            <div>
              <div className="flex justify-between text-xs text-[#75695D] mb-2 font-medium">
                <span>Max Price:</span>
                <span className="text-[#383631] font-semibold">₹{priceMax.toLocaleString()}</span>
              </div>
              <input
                type="range"
                min="15000"
                max="200000"
                step="5000"
                value={priceMax}
                onChange={(e) => setPriceMax(Number(e.target.value))}
                className="w-full accent-[#383631] cursor-pointer"
              />
            </div>
          </aside>

          {/* MAIN PRODUCT GRID */}
          <main className="lg:col-span-3">
            {filteredProducts.length === 0 ? (
              <div className="bg-[#FFFFFF] border border-[#B5A695]/30 p-12 text-center space-y-4">
                <p className="text-base font-medium text-[#383631]">
                  No matching furniture pieces found.
                </p>
                <p className="text-xs text-[#75695D] max-w-sm mx-auto">
                  Try broadening your keyword, resetting the filters, or adjusting the price threshold.
                </p>
                <button
                  onClick={clearAllFilters}
                  className="px-6 py-2.5 bg-[#383631] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#75695D] transition-colors"
                >
                  Clear All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </main>
        </div>
      </div>

      {/* MOBILE FILTER MODAL DRAWER */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setMobileFilterOpen(false)}
          />
          <div className="relative ml-auto w-full max-w-xs bg-[#F5F3EE] h-full p-6 flex flex-col justify-between overflow-y-auto">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#B5A695]/20 mb-6">
                <span className="text-sm font-semibold uppercase tracking-wider text-[#383631]">
                  Filter Pieces
                </span>
                <button onClick={() => setMobileFilterOpen(false)}>
                  <X className="w-5 h-5 text-[#383631]" />
                </button>
              </div>

              {/* Mobile Category */}
              <div className="mb-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#75695D] mb-2">Category</p>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full bg-[#FFFFFF] border border-[#B5A695]/30 text-xs p-2 text-[#383631]"
                >
                  <option value="all">All Categories</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.slug}>{c.name}</option>
                  ))}
                </select>
              </div>

              {/* Mobile Collection */}
              <div className="mb-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#75695D] mb-2">Collection</p>
                <select
                  value={selectedCollection}
                  onChange={(e) => setSelectedCollection(e.target.value)}
                  className="w-full bg-[#FFFFFF] border border-[#B5A695]/30 text-xs p-2 text-[#383631]"
                >
                  <option value="all">All Collections</option>
                  {collections.map((col) => (
                    <option key={col.id} value={col.slug}>{col.name}</option>
                  ))}
                </select>
              </div>

              {/* Mobile Status */}
              <div className="mb-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#75695D] mb-2">Availability</p>
                <select
                  value={selectedAvailability}
                  onChange={(e) => setSelectedAvailability(e.target.value)}
                  className="w-full bg-[#FFFFFF] border border-[#B5A695]/30 text-xs p-2 text-[#383631]"
                >
                  <option value="all">All Availability</option>
                  <option value="Available">Available</option>
                  <option value="Reserved">Reserved</option>
                  <option value="Enquiry Only">Enquiry Only</option>
                </select>
              </div>
            </div>

            <div className="pt-4 border-t border-[#B5A695]/20 space-y-2">
              <button
                onClick={() => setMobileFilterOpen(false)}
                className="w-full py-3 bg-[#383631] text-white text-xs font-semibold uppercase tracking-wider"
              >
                Apply Filters ({filteredProducts.length})
              </button>
              <button
                onClick={clearAllFilters}
                className="w-full py-2 bg-transparent border border-[#B5A695] text-[#383631] text-xs font-semibold uppercase"
              >
                Reset
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
