import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { Heart, ArrowRight } from "lucide-react";
import type { Product } from "../../data/products";
import { useWishlist } from "../../context/WishlistContext";

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { isInWishlist, toggleWishlist } = useWishlist();
  const wishlisted = isInWishlist(product.id);
  const navigate = useNavigate();

  const handleCardClick = () => {
    navigate(`/product/${product.slug}`);
  };

  const badgeText = product.feature || (product.room === "living" ? "Living Room" : product.categoryName);

  return (
    <div
      onClick={handleCardClick}
      className="group cursor-pointer bg-white border border-[#B5A695]/30 hover:border-[#383631] transition-all duration-300 flex flex-col justify-between shadow-xs hover:shadow-lg"
    >
      {/* 1. Large High-Clarity Image Stage (Entire area clickable) */}
      <div className="relative aspect-4/3 w-full overflow-hidden bg-[#FAF9F5]">
        <img
          src={product.images[0]}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-106"
        />

        {/* Feature / Category Badge Tag */}
        <div className="absolute top-3 left-3 z-10">
          <span className="bg-[#383631]/90 backdrop-blur-xs text-white text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 shadow-xs">
            {badgeText}
          </span>
        </div>

        {/* Wishlist Button (Stop propagation so click only favorites) */}
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
          className={`absolute top-3 right-3 z-10 w-9 h-9 flex items-center justify-center transition-all duration-200 cursor-pointer shadow-sm ${
            wishlisted
              ? "bg-[#383631] text-white"
              : "bg-white/95 text-[#383631] hover:bg-[#383631] hover:text-white"
          }`}
        >
          <Heart className={`w-4 h-4 ${wishlisted ? "fill-current" : ""}`} />
        </button>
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

        {/* Big, Clear "View Details" Callout Bar */}
        <div className="mt-4 pt-3 border-t border-[#EAE7E0] flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#383631] group-hover:text-[#B5A695] transition-colors">
          <span className="flex items-center">
            <span>View Details</span>
            <ArrowRight className="w-4 h-4 ml-1.5 transition-transform duration-300 group-hover:translate-x-1" />
          </span>
          <span className="text-[10px] font-mono text-[#75695D] font-normal">
            {product.sku}
          </span>
        </div>
      </div>
    </div>
  );
};
