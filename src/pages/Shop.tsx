import React, { useState, useMemo } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { Filter, X, SlidersHorizontal, Search } from "lucide-react";
import { products } from "../data/products";
import { categories } from "../data/categories";
import { collections } from "../data/collections";
import { ProductCard } from "../components/product/ProductCard";
import { useSeo } from "../hooks/useSeo";

export const Shop: React.FC = () => {
  useSeo({
    title: "All Sheesham & Shisham Wood Antique Furniture Catalogue — Pune | HandCrafted Wood Elegance",
    description:
      "Browse all 50+ solid Sheesham (Shisham) & Teak wood furniture pieces, antique brass-inlaid cabinets, sofas, beds, mandirs & jhulas at HandCrafted Wood Elegance, Creaticity Mall, Yerawada, Pune.",
    canonicalPath: "/shop",
    keywords:
      "Sheesham wood furniture catalogue, Shisham wood furniture Pune, antique wood furniture, solid wood sofas, mandir, jhula, Creaticity Mall Pune",
  });

  const [searchParams, setSearchParams] = useSearchParams();

  const currentCategory = searchParams.get("category") || "all";
  const currentCollection = searchParams.get("collection") || "all";
  const currentRoom = searchParams.get("room") || "all";
  const currentSearch = searchParams.get("search") || "";

  const [selectedCategory, setSelectedCategory] = useState<string>(currentCategory);
  const [selectedCollection, setSelectedCollection] = useState<string>(currentCollection);
  const [selectedRoom, setSelectedRoom] = useState<string>(currentRoom);
  const [sortBy, setSortBy] = useState<string>("featured");
  const [mobileFilterOpen, setMobileFilterOpen] = useState<boolean>(false);
  const [searchTerm, setSearchTerm] = useState<string>(currentSearch);

  React.useEffect(() => {
    setSelectedCategory(searchParams.get("category") || "all");
    setSelectedCollection(searchParams.get("collection") || "all");
    setSelectedRoom(searchParams.get("room") || "all");
    setSearchTerm(searchParams.get("search") || "");
  }, [searchParams]);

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

  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        if (selectedCategory !== "all" && p.category !== selectedCategory) {
          return false;
        }
        if (selectedCollection !== "all" && p.collection !== selectedCollection) {
          return false;
        }
        if (selectedRoom !== "all" && p.room !== selectedRoom) {
          return false;
        }
        if (searchTerm.trim()) {
          const q = searchTerm.toLowerCase().replace(/shisham/g, "sheesham");
          const normalize = (s?: string) => (s ? s.toLowerCase().replace(/shisham/g, "sheesham") : "");
          const matchName = normalize(p.name).includes(q);
          const matchCat = normalize(p.categoryName).includes(q);
          const matchDesc = normalize(p.description).includes(q);
          const matchMat = normalize(p.material).includes(q);
          const matchDim = normalize(p.dimensions).includes(q);
          const matchSku = normalize(p.sku).includes(q);
          if (!matchName && !matchCat && !matchDesc && !matchMat && !matchDim && !matchSku) {
            return false;
          }
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === "name-asc") {
          return a.name.localeCompare(b.name);
        }
        return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
      });
  }, [selectedCategory, selectedCollection, selectedRoom, searchTerm, sortBy]);

  const clearAllFilters = () => {
    setSelectedCategory("all");
    setSelectedCollection("all");
    setSelectedRoom("all");
    setSearchTerm("");
    setSearchParams({});
  };

  return (
    <div className="bg-[#F5F3EE] min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb Navigation */}
        <nav className="text-xs text-[#75695D] mb-6 flex items-center space-x-2">
          <Link to="/" className="hover:text-[#383631]">Home</Link>
          <span>/</span>
          <span className="text-[#383631] font-bold">Furniture Catalogue</span>
        </nav>

        {/* Page Heading & Ashley-Inspired Room Switcher */}
        <div className="border-b border-[#B5A695]/30 pb-8 mb-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#75695D]">
                COMPLETE HANDCRAFTED WOOD ELEGANCE SHOWROOM
              </span>
              <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#383631] tracking-tight mt-1">
                All Furniture & Handcrafted Collections
              </h1>
            </div>

            {/* Room Tabs Filter */}
            <div className="flex flex-wrap gap-2 text-xs font-bold uppercase tracking-wider">
              {[
                { label: "All Furniture", value: "all" },
                { label: "Living Room", value: "living" },
                { label: "Bedroom", value: "bedroom" },
                { label: "Dining", value: "dining" },
                { label: "Modular", value: "modular" },
              ].map((tab) => (
                <button
                  key={tab.value}
                  onClick={() => {
                    setSelectedRoom(tab.value);
                    const newP = new URLSearchParams(searchParams);
                    if (tab.value === "all") newP.delete("room");
                    else newP.set("room", tab.value);
                    setSearchParams(newP);
                  }}
                  className={`px-4 py-2 transition-colors cursor-pointer ${
                    selectedRoom === tab.value
                      ? "bg-[#383631] text-white"
                      : "bg-[#FFFFFF] border border-[#B5A695]/40 text-[#383631] hover:bg-[#EAE7E0]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Top Control Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 mb-8 border-b border-[#B5A695]/20">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3.5 top-2.5 w-4 h-4 text-[#75695D]" />
            <input
              type="text"
              placeholder="Search by name, wood, brass, dimensions (72, king size, tiles)..."
              value={searchTerm}
              onChange={(e) => handleSearch(e.target.value)}
              className="w-full bg-[#FFFFFF] border border-[#B5A695]/40 py-2.5 pl-10 pr-4 text-xs text-[#383631] focus:outline-none focus:border-[#383631]"
            />
            {searchTerm && (
              <button
                onClick={() => handleSearch("")}
                className="absolute right-3 top-2.5 text-[#75695D] hover:text-[#383631]"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex items-center justify-between md:justify-end space-x-4">
            <button
              onClick={() => setMobileFilterOpen(true)}
              className="lg:hidden inline-flex items-center space-x-1.5 px-3 py-2 bg-[#FFFFFF] border border-[#B5A695]/40 text-xs font-bold text-[#383631]"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Filters</span>
            </button>

            <span className="text-xs text-[#75695D]">
              Showing <strong className="text-[#383631]">{filteredProducts.length}</strong> handcrafted pieces
            </span>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-[#FFFFFF] border border-[#B5A695]/40 text-xs py-2 px-3 text-[#383631] focus:outline-none focus:border-[#383631]"
            >
              <option value="featured">Featured Curations</option>
              <option value="name-asc">Alphabetical (A-Z)</option>
            </select>
          </div>
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* DESKTOP FILTER SIDEBAR */}
          <aside className="hidden lg:block space-y-8 pr-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#B5A695]/30">
              <h2 className="text-xs font-bold uppercase tracking-widest text-[#383631] flex items-center">
                <Filter className="w-3.5 h-3.5 mr-1.5" />
                Category Filters
              </h2>
              <button
                onClick={clearAllFilters}
                className="text-[11px] text-[#75695D] hover:text-[#383631] underline cursor-pointer"
              >
                Reset
              </button>
            </div>

            {/* Category Filter */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#75695D] mb-3">
                Furniture Categories
              </h3>
              <div className="space-y-1 text-xs">
                <button
                  onClick={() => setSelectedCategory("all")}
                  className={`block w-full text-left py-1.5 px-2 transition-colors ${
                    selectedCategory === "all"
                      ? "bg-[#383631] text-white font-bold"
                      : "text-[#383631] hover:bg-[#EAE7E0]"
                  }`}
                >
                  All Categories ({products.length})
                </button>
                {categories.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => setSelectedCategory(c.slug)}
                    className={`flex items-center justify-between w-full text-left py-1.5 px-2 transition-colors ${
                      selectedCategory === c.slug
                        ? "bg-[#383631] text-white font-bold"
                        : "text-[#383631] hover:bg-[#EAE7E0]"
                    }`}
                  >
                    <span>{c.name}</span>
                    <span className="text-[10px]">({c.itemCount})</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Collections Filter */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#75695D] mb-3">
                Curated Series
              </h3>
              <div className="space-y-1 text-xs">
                <button
                  onClick={() => setSelectedCollection("all")}
                  className={`block w-full text-left py-1.5 px-2 transition-colors ${
                    selectedCollection === "all"
                      ? "bg-[#383631] text-white font-bold"
                      : "text-[#383631] hover:bg-[#EAE7E0]"
                  }`}
                >
                  All Series
                </button>
                {collections.map((col) => (
                  <button
                    key={col.id}
                    onClick={() => setSelectedCollection(col.slug)}
                    className={`block w-full text-left py-1.5 px-2 transition-colors ${
                      selectedCollection === col.slug
                        ? "bg-[#383631] text-white font-bold"
                        : "text-[#383631] hover:bg-[#EAE7E0]"
                    }`}
                  >
                    {col.name}
                  </button>
                ))}
              </div>
            </div>
          </aside>

          {/* MAIN PRODUCT GRID */}
          <main className="lg:col-span-3">
            {filteredProducts.length === 0 ? (
              <div className="bg-[#FFFFFF] border border-[#B5A695]/30 p-12 text-center space-y-4">
                <p className="font-serif text-lg font-bold text-[#383631]">
                  No matching furniture pieces found.
                </p>
                <p className="text-xs text-[#75695D] max-w-sm mx-auto">
                  Try clearing your search keyword or switching category tabs.
                </p>
                <button
                  onClick={clearAllFilters}
                  className="px-6 py-2.5 bg-[#383631] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#75695D] transition-colors"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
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
          <div className="fixed inset-0 bg-black/50" onClick={() => setMobileFilterOpen(false)} />
          <div className="relative ml-auto w-full max-w-xs bg-[#F5F3EE] h-full p-6 flex flex-col justify-between overflow-y-auto">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#B5A695]/30 mb-6">
                <span className="text-sm font-bold uppercase tracking-wider text-[#383631]">
                  Filter Pieces
                </span>
                <button onClick={() => setMobileFilterOpen(false)}>
                  <X className="w-5 h-5 text-[#383631]" />
                </button>
              </div>

              <div className="mb-6">
                <p className="text-xs font-bold uppercase tracking-wider text-[#75695D] mb-2">Category</p>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full bg-[#FFFFFF] border border-[#B5A695]/40 text-xs p-2 text-[#383631]"
                >
                  <option value="all">All Categories</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.slug}>{c.name}</option>
                  ))}
                </select>
              </div>

              <div className="mb-6">
                <p className="text-xs font-bold uppercase tracking-wider text-[#75695D] mb-2">Curated Series</p>
                <select
                  value={selectedCollection}
                  onChange={(e) => setSelectedCollection(e.target.value)}
                  className="w-full bg-[#FFFFFF] border border-[#B5A695]/40 text-xs p-2 text-[#383631]"
                >
                  <option value="all">All Collections</option>
                  {collections.map((col) => (
                    <option key={col.id} value={col.slug}>{col.name}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="pt-4 border-t border-[#B5A695]/30 space-y-2">
              <button
                onClick={() => setMobileFilterOpen(false)}
                className="w-full py-3 bg-[#383631] text-white text-xs font-bold uppercase tracking-wider"
              >
                Apply ({filteredProducts.length} Pieces)
              </button>
              <button
                onClick={clearAllFilters}
                className="w-full py-2 bg-transparent border border-[#B5A695] text-[#383631] text-xs font-bold uppercase"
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
