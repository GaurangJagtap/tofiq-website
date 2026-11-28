import React from "react";
import { Link } from "react-router-dom";
import type { Product } from "../../data/products";
import { useWishlist } from "../../context/WishlistContext";
import { Heart, ArrowUpRight } from "lucide-react";

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { isInWishlist, toggleWishlist } = useWishlist();
  const wishlisted = isInWishlist(product.id);

  return (
    <div className="group flex flex-col bg-[#FFFFFF] border border-[#B5A695]/20 hover:border-[#B5A695]/60 transition-all duration-300 relative">
      {/* Image Container */}
      <div className="relative aspect-4/3 w-full overflow-hidden bg-[#EAE7E0]">
        <Link to={`/product/${product.slug}`} className="block w-full h-full">
          <img
            src={product.images[0]}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
          />
        </Link>

        {/* Wishlist Button */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
          className={`absolute top-3 right-3 p-2 rounded-full transition-all duration-200 cursor-pointer ${
            wishlisted
              ? "bg-[#383631] text-[#FFFFFF]"
              : "bg-[#FFFFFF]/90 text-[#383631] hover:bg-[#FFFFFF] hover:text-[#B5A695]"
          }`}
        >
          <Heart className={`w-4 h-4 ${wishlisted ? "fill-current" : ""}`} />
        </button>

        {/* Status / Availability Badge */}
        {product.availability !== "Available" && (
          <div className="absolute top-3 left-3 bg-[#383631]/90 text-white text-[10px] tracking-wider uppercase font-semibold px-2 py-0.5">
            {product.availability}
          </div>
        )}
      </div>

      {/* Card Body */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          <p className="text-[11px] uppercase tracking-wider text-[#75695D] font-medium mb-1">
            {product.categoryName}
          </p>
          <Link
            to={`/product/${product.slug}`}
            className="block text-sm sm:text-base font-medium text-[#383631] hover:text-[#B5A695] transition-colors line-clamp-1 mb-2"
          >
            {product.name}
          </Link>
          <p className="text-xs text-[#75695D] line-clamp-2 mb-3 font-normal leading-relaxed">
            {product.shortDescription}
          </p>
        </div>

        <div className="pt-3 border-t border-[#EAE7E0] flex items-center justify-between">
          <div>
            {product.priceFormatted ? (
              <span className="text-sm sm:text-base font-semibold text-[#383631]">
                {product.priceFormatted}
              </span>
            ) : (
              <span className="text-xs font-medium text-[#75695D] uppercase tracking-wider">
                Price On Enquiry
              </span>
            )}
          </div>

          <Link
            to={`/product/${product.slug}`}
            className="inline-flex items-center text-xs font-semibold uppercase tracking-wider text-[#383631] group-hover:text-[#B5A695] transition-colors"
          >
            <span>Details</span>
            <ArrowUpRight className="w-3.5 h-3.5 ml-0.5" />
          </Link>
        </div>
      </div>
    </div>
  );
};
