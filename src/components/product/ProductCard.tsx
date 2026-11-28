import React from "react";
import { Link } from "react-router-dom";
import { Heart, ArrowUpRight } from "lucide-react";
import type { Product } from "../../data/products";
import { useWishlist } from "../../context/WishlistContext";

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { isInWishlist, toggleWishlist } = useWishlist();
  const wishlisted = isInWishlist(product.id);

  return (
    <div className="group flex flex-col bg-[#FFFFFF] border border-[#B5A695]/20 hover:border-[#B5A695]/70 transition-all duration-300 relative shadow-xs hover:shadow-md">
      {/* Product Image Stage (Ashley Style High-End Presentation) */}
      <div className="relative aspect-4/3 w-full overflow-hidden bg-[#FAF9F5] p-2 flex items-center justify-center">
        <Link to={`/product/${product.slug}`} className="block w-full h-full">
          <img
            src={product.images[0]}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-contain object-center group-hover:scale-105 transition-transform duration-700 ease-out"
          />
        </Link>

        {/* Wishlist Button */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
          className={`absolute top-3 right-3 p-2 rounded-full transition-all duration-200 cursor-pointer shadow-xs ${
            wishlisted
              ? "bg-[#383631] text-[#FFFFFF]"
              : "bg-[#FFFFFF]/90 text-[#383631] hover:bg-[#FFFFFF] hover:text-[#B5A695]"
          }`}
        >
          <Heart className={`w-4 h-4 ${wishlisted ? "fill-current" : ""}`} />
        </button>

        {/* Feature / Badge */}
        {product.feature && (
          <div className="absolute top-3 left-3 bg-[#383631]/90 text-white text-[9px] tracking-widest uppercase font-semibold px-2 py-0.5">
            {product.feature}
          </div>
        )}
      </div>

      {/* Card Details */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          <p className="text-[10px] uppercase tracking-widest text-[#75695D] font-semibold mb-1">
            {product.categoryName}
          </p>
          <Link
            to={`/product/${product.slug}`}
            className="block font-serif text-base sm:text-lg font-semibold text-[#383631] group-hover:text-[#75695D] transition-colors line-clamp-1 mb-1.5"
          >
            {product.name}
          </Link>
          <p className="text-xs text-[#75695D] line-clamp-2 mb-3 font-normal leading-relaxed">
            {product.shortDescription}
          </p>

          {/* Supported Specifications Badges (Only displayed if known) */}
          <div className="flex flex-wrap gap-1.5 mb-2">
            {product.material && (
              <span className="text-[10px] bg-[#F5F3EE] text-[#383631] px-2 py-0.5 border border-[#B5A695]/30">
                {product.material}
              </span>
            )}
            {product.dimensions && (
              <span className="text-[10px] bg-[#F5F3EE] text-[#383631] px-2 py-0.5 border border-[#B5A695]/30">
                {product.dimensions}
              </span>
            )}
            {product.size && (
              <span className="text-[10px] bg-[#F5F3EE] text-[#383631] px-2 py-0.5 border border-[#B5A695]/30">
                {product.size}
              </span>
            )}
          </div>
        </div>

        {/* Card Footer */}
        <div className="pt-3 border-t border-[#EAE7E0] flex items-center justify-between">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#75695D]">
            Showroom Enquiries
          </span>

          <Link
            to={`/product/${product.slug}`}
            className="inline-flex items-center text-xs font-semibold uppercase tracking-wider text-[#383631] group-hover:text-[#B5A695] transition-colors"
          >
            <span>View Details</span>
            <ArrowUpRight className="w-3.5 h-3.5 ml-0.5" />
          </Link>
        </div>
      </div>
    </div>
  );
};
