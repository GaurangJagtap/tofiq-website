import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import type { Product } from "../../data/products";

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const navigate = useNavigate();

  const handleCardClick = () => {
    navigate(`/product/${product.slug}`);
  };

  const badgeText = product.feature || (product.room === "living" ? "Living Room" : product.categoryName);

  // Check if this item is naturally tall/vertical or special piece (Mandir, Crockery, Wardrobe, Bar Unit, Jhula, Mirror, Table & Mirror set, Modular)
  const isModular = product.category === "modular-furniture";
  const isTallItem = 
    product.category === "mandirs" || 
    product.category === "mandir" ||
    product.category === "crockery-units" || 
    product.category === "wardrobes" || 
    product.category === "bar-units" ||
    product.category === "jhulas" ||
    product.category === "mirrors" ||
    isModular ||
    product.id === "tofiq-con-03";

  return (
    <div
      onClick={handleCardClick}
      className="group cursor-pointer bg-white border border-[#B5A695]/30 hover:border-[#383631] transition-all duration-300 flex flex-col justify-between shadow-xs hover:shadow-lg"
    >
      {/* 1. Large High-Clarity Image Stage (Entire area clickable, full product shown without cropping) */}
      <div className={`relative ${isTallItem ? "aspect-4/4 sm:aspect-5/4 py-2" : "aspect-4/3"} w-full overflow-hidden bg-[#FAF9F5] flex items-center justify-center`}>
        <img
          src={product.images[0]}
          alt={product.name}
          loading="lazy"
          className={`w-full h-full ${
            isTallItem ? "object-contain p-2" : "object-cover"
          } object-center transition-transform duration-700 ease-out group-hover:scale-105`}
        />

        {/* Feature / Category Badge Tag */}
        <div className="absolute top-3 left-3 z-10 pointer-events-none">
          <span className="bg-[#383631]/90 backdrop-blur-xs text-white text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 shadow-xs">
            {badgeText}
          </span>
        </div>
      </div>

      {/* 2. Clear, Unobstructed Content Section Below Image */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between bg-white">
        <div>
          <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-[#75695D] block mb-1">
            {product.categoryName}
          </span>
          <h3 className="font-serif font-bold text-base sm:text-lg text-[#383631] group-hover:text-[#75695D] transition-colors leading-snug line-clamp-2">
            {product.name}
          </h3>
          <p className="text-xs text-[#75695D] font-normal line-clamp-2 mt-1.5 leading-relaxed">
            {product.shortDescription || product.description}
          </p>
        </div>

        {/* Big, Clear "View Details" Callout Bar (Cleaned of SKU code) */}
        <div className="mt-4 pt-3 border-t border-[#EAE7E0] flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#383631] group-hover:text-[#B5A695] transition-colors">
          <span className="flex items-center">
            <span>View Details</span>
            <ArrowRight className="w-4 h-4 ml-1.5 transition-transform duration-300 group-hover:translate-x-1" />
          </span>
          <span className="text-[11px] font-serif italic text-[#75695D] font-normal normal-case">
            {isModular ? "Bespoke Modular Design" : "Handcrafted Sheesham"}
          </span>
        </div>
      </div>
    </div>
  );
};
