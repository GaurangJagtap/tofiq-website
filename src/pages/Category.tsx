import React from "react";
import { useParams, Link } from "react-router-dom";
import { getCategoryBySlug, categories } from "../data/categories";
import { products } from "../data/products";
import { ProductCard } from "../components/product/ProductCard";

export const CategoryPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();

  const currentCategory = getCategoryBySlug(slug || "");
  const categoryProducts = products.filter((p) => p.category === slug);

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

        {/* Hero Banner for Category */}
        <div className="relative rounded-3xl overflow-hidden mb-12 border border-[#383631]/15 bg-[#25221F] shadow-lg flex flex-col md:flex-row items-center justify-between">
          <div 
            className="absolute inset-0 bg-cover bg-center blur-2xl opacity-40 scale-110 pointer-events-none"
            style={{ backgroundImage: `url("${currentCategory.image}")` }}
          />

          <div className="relative z-10 max-w-xl p-6 sm:p-10 text-white">
            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.25em] text-[#B5A695] block mb-1">
              HANDCRAFTED SHOWROOM SERIES
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-white mt-1">
              {currentCategory.name}
            </h1>
            <p className="text-xs sm:text-sm text-[#EAE7E0]/90 mt-2 font-normal leading-relaxed">
              {currentCategory.description}
            </p>
          </div>

          <div className="relative z-10 w-full md:w-80 h-56 md:h-64 p-4 flex items-center justify-center">
            <img
              src={currentCategory.image}
              alt={currentCategory.name}
              className="w-full h-full object-contain drop-shadow-xl hover:scale-105 transition-transform duration-500"
            />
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

        {/* Products Grid */}
        {categoryProducts.length === 0 ? (
          <div className="bg-[#FFFFFF] p-12 text-center border border-[#B5A695]/30">
            <p className="font-serif text-lg font-bold text-[#383631]">New acquisitions in progress for this category.</p>
            <p className="text-xs text-[#75695D] mt-1">Please enquire with our showroom team directly for custom orders or upcoming designs.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {categoryProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
