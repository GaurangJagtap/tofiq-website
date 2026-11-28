import React from "react";
import { useParams, Link } from "react-router-dom";
import { categories } from "../data/categories";
import { products } from "../data/products";
import { ProductCard } from "../components/product/ProductCard";

export const CategoryPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();

  const currentCategory = categories.find((c) => c.slug === slug);
  const categoryProducts = products.filter((p) => p.category === slug);

  if (!currentCategory) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-semibold text-[#383631]">Category Not Found</h1>
        <p className="text-xs text-[#75695D] mt-2">The selected furniture collection could not be located.</p>
        <Link to="/shop" className="mt-6 inline-block px-6 py-2 bg-[#383631] text-white text-xs font-semibold uppercase">
          Back to Catalogue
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
          <span className="text-[#383631] font-medium">{currentCategory.name}</span>
        </nav>

        {/* Hero Banner for Category */}
        <div className="relative aspect-16/6 min-h-[220px] max-h-[360px] w-full overflow-hidden mb-12 border border-[#B5A695]/30 bg-[#EAE7E0]">
          <img
            src={currentCategory.image}
            alt={currentCategory.name}
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-[#383631]/50 flex items-center">
            <div className="px-6 sm:px-12 max-w-2xl text-white">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#B5A695]">
                Curated Collection
              </span>
              <h1 className="text-2xl sm:text-4xl font-semibold tracking-tight text-white mt-1">
                {currentCategory.name}
              </h1>
              <p className="text-xs sm:text-sm text-[#EAE7E0] mt-2 font-light leading-relaxed">
                {currentCategory.description}
              </p>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="flex items-center justify-between pb-4 mb-8 border-b border-[#B5A695]/20">
          <p className="text-xs text-[#75695D]">
            Displaying <strong className="text-[#383631]">{categoryProducts.length}</strong> items in this category
          </p>
          <Link to="/shop" className="text-xs font-semibold text-[#383631] hover:text-[#B5A695] uppercase tracking-wider">
            View All Categories &rarr;
          </Link>
        </div>

        {categoryProducts.length === 0 ? (
          <div className="bg-[#FFFFFF] p-12 text-center border border-[#B5A695]/30">
            <p className="text-sm font-medium text-[#383631]">New acquisitions in progress for this category.</p>
            <p className="text-xs text-[#75695D] mt-1">Check back shortly or enquire with us directly for unlisted showroom items.</p>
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
