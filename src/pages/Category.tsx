import React from "react";
import { useParams, Link } from "react-router-dom";
import { getCategoryBySlug, categories } from "../data/categories";
import { products } from "../data/products";
import { ProductCard } from "../components/product/ProductCard";
import { useSeo } from "../hooks/useSeo";

export const CategoryPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();

  const currentCategory = getCategoryBySlug(slug || "");
  const categoryProducts = products.filter((p) => p.category === slug);

  const isModularCategory = currentCategory?.slug === "modular-furniture";

  useSeo({
    title: currentCategory
      ? isModularCategory
        ? `${currentCategory.name} — Kitchens, Wardrobes & Dressing Units | Pune | HandCrafted Wood Elegance`
        : `${currentCategory.name} in Sheesham & Shisham Wood — Pune | HandCrafted Wood Elegance`
      : "Furniture Collection — HandCrafted Wood Elegance | Pune",
    description: currentCategory
      ? `${currentCategory.description} Available at HandCrafted Wood Elegance, Creaticity Mall, Yerawada, Pune with a 10-year warranty.`
      : "Explore solid Sheesham (Shisham) & Teak wood antique furniture at HandCrafted Wood Elegance, Creaticity Mall, Pune.",
    canonicalPath: currentCategory ? `/category/${currentCategory.slug}` : "/shop",
    keywords: currentCategory
      ? isModularCategory
        ? `Modular Furniture Pune, Modular Kitchen Creaticity Mall, Floor to Ceiling Modular Wardrobe, Modern Dressing Unit Yerawada`
        : `${currentCategory.name}, ${currentCategory.name} Pune, Sheesham wood ${currentCategory.name}, Shisham wood furniture, antique wood furniture Creaticity Mall Yerawada`
      : undefined,
  });

  if (!currentCategory) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h1 className="font-serif text-3xl font-bold text-[#383631]">Category Not Found</h1>
        <p className="text-xs text-[#75695D] mt-2">The selected furniture collection could not be located.</p>
        <Link to="/shop" className="mt-6 inline-block px-6 py-2.5 bg-[#383631] text-white text-xs font-bold uppercase">
          Back to All Furniture
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-[#F5F3EE] min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="text-xs text-[#75695D] mb-6 flex items-center space-x-2">
          <Link to="/" className="hover:text-[#383631]">Home</Link>
          <span>/</span>
          <Link to="/shop" className="hover:text-[#383631]">Catalogue</Link>
          <span>/</span>
          <span className="text-[#383631] font-bold">{currentCategory.name}</span>
        </nav>

        {/* Hero Banner for Category: Elegant Editorial Header (No duplicate unclickable product image) */}
        <div className="relative overflow-hidden mb-12 border border-[#B5A695]/30 bg-white p-6 sm:p-10 shadow-xs">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#F5F2EC]/60 rounded-full blur-3xl -z-0 pointer-events-none" />
          <div className="relative z-10 max-w-2xl">
            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.28em] text-[#75695D]">
              HANDCRAFTED SHOWROOM SERIES
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-[#383631] mt-2 mb-3">
              {currentCategory.name}
            </h1>
            <p className="text-xs sm:text-sm text-[#75695D] font-normal leading-relaxed max-w-xl">
              {currentCategory.description}
            </p>
          </div>
        </div>

        {/* Filter / Category Count Bar */}
        <div className="flex items-center justify-between pb-4 mb-8 border-b border-[#B5A695]/30">
          <p className="text-xs text-[#75695D]">
            Displaying <strong className="text-[#383631] font-bold">{categoryProducts.length}</strong> handcrafted designs
          </p>
          <div className="flex items-center space-x-3 text-xs">
            <span className="text-[#75695D] hidden sm:inline">Other Collections:</span>
            {categories.filter((c) => c.slug !== currentCategory.slug).slice(0, 4).map((c) => (
              <Link
                key={c.id}
                to={`/category/${c.slug}`}
                className="hover:text-[#383631] text-[#75695D] underline font-medium"
              >
                {c.name}
              </Link>
            ))}
          </div>
        </div>

        {/* Products Grid: 2 large luxury images per row */}
        {categoryProducts.length === 0 ? (
          <div className="bg-[#FFFFFF] p-12 text-center border border-[#B5A695]/30">
            <p className="font-serif text-lg font-bold text-[#383631]">New acquisitions in progress for this category.</p>
            <p className="text-xs text-[#75695D] mt-1">Please enquire with our showroom team directly for custom orders or upcoming designs.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            {categoryProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
