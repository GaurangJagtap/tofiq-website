import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { collections } from "../data/collections";
import { products } from "../data/products";
import { ProductCard } from "../components/product/ProductCard";

export const CollectionsPage: React.FC = () => {
  return (
    <div className="bg-[#F5F3EE] min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="text-xs text-[#75695D] mb-6 flex items-center space-x-2">
          <Link to="/" className="hover:text-[#383631]">Home</Link>
          <span>/</span>
          <span className="text-[#383631] font-medium">Curated Collections</span>
        </nav>

        {/* Header */}
        <div className="max-w-3xl mb-14 border-b border-[#B5A695]/20 pb-8">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#75695D]">
            Curated Series
          </span>
          <h1 className="text-3xl sm:text-4xl font-semibold text-[#383631] tracking-tight mt-1">
            Collections & Curations
          </h1>
          <p className="text-sm text-[#75695D] mt-2 leading-relaxed">
            Each collection explores a distinct aesthetic narrative — from monumental royal haveli architectural woodwork to understated vintage pieces crafted for modern minimalist residences.
          </p>
        </div>

        {/* Collections Stack */}
        <div className="space-y-24">
          {collections.map((col, idx) => {
            const colProducts = products.filter((p) => p.collection === col.slug);

            return (
              <section key={col.id} id={col.slug} className="scroll-mt-24">
                {/* Editorial Collection Banner */}
                <div className={`grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-10 ${idx % 2 === 1 ? "lg:flex-row-reverse" : ""}`}>
                  <div className={`lg:col-span-7 overflow-hidden border border-[#B5A695]/30 bg-[#FFFFFF] ${idx % 2 === 1 ? "lg:order-2" : ""}`}>
                    <img
                      src={col.coverImage}
                      alt={col.name}
                      className="w-full h-[320px] sm:h-[400px] object-cover"
                    />
                  </div>

                  <div className={`lg:col-span-5 space-y-4 ${idx % 2 === 1 ? "lg:order-1" : ""}`}>
                    <span className="text-xs font-semibold tracking-widest uppercase text-[#B5A695]">
                      {col.tagline}
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-semibold text-[#383631]">
                      {col.name}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#75695D] leading-relaxed">
                      {col.description}
                    </p>
                    <div className="pt-2">
                      <Link
                        to={`/shop?collection=${col.slug}`}
                        className="inline-flex items-center text-xs font-semibold uppercase tracking-wider text-[#383631] hover:text-[#B5A695] transition-colors"
                      >
                        <span>Filter Shop by {col.name}</span>
                        <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Associated Products Preview Grid */}
                {colProducts.length > 0 && (
                  <div>
                    <div className="flex items-center justify-between pb-3 mb-6 border-b border-[#B5A695]/15">
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#75695D]">
                        Pieces in this collection
                      </span>
                      <Link
                        to={`/shop?collection=${col.slug}`}
                        className="text-xs text-[#383631] hover:underline"
                      >
                        View All ({colProducts.length})
                      </Link>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                      {colProducts.slice(0, 4).map((p) => (
                        <ProductCard key={p.id} product={p} />
                      ))}
                    </div>
                  </div>
                )}
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
};
