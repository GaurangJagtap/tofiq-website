import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";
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
          <span className="text-[#383631] font-bold">Curated Collections</span>
        </nav>

        {/* Header */}
        <div className="max-w-3xl mb-14 border-b border-[#B5A695]/30 pb-8">
          <span className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.25em] text-[#75695D]">
            HANDCRAFTED SHOWROOM SERIES
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#383631] tracking-tight mt-1">
            Curated Collections
          </h1>
          <p className="text-xs sm:text-sm text-[#75695D] mt-2 leading-relaxed">
            Each collection explores a distinct room narrative — from commanding living room suites and royal maharaja jhulas to sanctuary bedroom armoires and brass-inlaid credenzas.
          </p>
        </div>

        {/* Collections Stack */}
        <div className="space-y-24">
          {collections.map((col, idx) => {
            const colProducts = products.filter((p) => p.collection === col.slug);
            const isReversed = idx % 2 === 1;

            // Determine if the collection featured piece is tall/vertical (Jhula, Crockery, Wardrobe)
            const isVerticalPiece = 
              col.slug === "royal-swings" || 
              col.slug === "dining-displays" || 
              col.slug === "bedroom-sanctuary";

            return (
              <section 
                key={col.id} 
                id={col.slug} 
                className="scroll-mt-24 border-b border-[#B5A695]/30 pb-20 last:border-b-0"
              >
                {/* Asymmetric Editorial Hero Card */}
                <div className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-12`}>
                  
                  {/* Visual Image Showcase Container (Adaptive Framing - No Empty White Gutters) */}
                  <div className={`lg:col-span-7 ${isReversed ? "lg:order-2" : ""}`}>
                    <div className="group relative rounded-3xl overflow-hidden shadow-xl border border-[#383631]/15 bg-[#25221F]">
                      
                      {/* Ambient Blurred Backdrop to smoothly dissolve any non-conforming letterbox edges */}
                      <div 
                        className="absolute inset-0 bg-cover bg-center blur-2xl opacity-45 scale-110 pointer-events-none"
                        style={{ backgroundImage: `url("${col.coverImage}")` }}
                      />
                      
                      {/* Main Image Stage */}
                      <div className={`relative w-full ${isVerticalPiece ? "aspect-4/3 sm:aspect-16/11" : "aspect-16/10"} flex items-center justify-center p-3 sm:p-5 overflow-hidden`}>
                        <img
                          src={col.coverImage}
                          alt={col.name}
                          className={`relative z-10 w-full h-full ${
                            isVerticalPiece 
                              ? "object-contain max-h-[480px] drop-shadow-2xl group-hover:scale-104" 
                              : "object-cover rounded-2xl group-hover:scale-106"
                          } transition-transform duration-700 ease-out`}
                        />
                      </div>

                      {/* Bottom Floating Subtle Pill Badge */}
                      <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 z-20 pointer-events-none">
                        <span className="bg-[#1C1A18]/85 backdrop-blur-md text-[#F5F3EE] text-[10px] sm:text-xs font-bold tracking-widest uppercase px-3.5 py-1.5 rounded-full border border-white/10 shadow-md inline-flex items-center space-x-1.5">
                          <Sparkles className="w-3.5 h-3.5 text-[#B5A695]" />
                          <span>Showroom Masterpiece</span>
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Text Editorial Column */}
                  <div className={`lg:col-span-5 space-y-5 ${isReversed ? "lg:order-1" : ""}`}>
                    <span className="text-[10px] sm:text-xs font-bold tracking-[0.25em] uppercase text-[#B5A695] block">
                      {col.tagline}
                    </span>
                    <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#383631] tracking-tight leading-tight">
                      {col.name}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#75695D] leading-relaxed">
                      {col.description}
                    </p>

                    <div className="pt-3">
                      <Link
                        to={`/shop?collection=${col.slug}`}
                        className="inline-flex items-center justify-center px-7 py-3.5 bg-[#383631] text-white text-xs font-bold uppercase tracking-widest hover:bg-[#75695D] transition-all rounded-full shadow-md hover:shadow-lg hover:scale-102"
                      >
                        <span>Explore All {col.name}</span>
                        <ArrowRight className="w-3.5 h-3.5 ml-2" />
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Associated Products Preview Grid */}
                {colProducts.length > 0 && (
                  <div>
                    <div className="flex items-center justify-between pb-3 mb-6 border-b border-[#B5A695]/20">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#75695D]">
                        Designs in this collection ({colProducts.length})
                      </span>
                      <Link
                        to={`/shop?collection=${col.slug}`}
                        className="text-xs text-[#383631] hover:text-[#B5A695] font-bold uppercase tracking-wider transition-colors"
                      >
                        View Collection Catalogue &rarr;
                      </Link>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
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
