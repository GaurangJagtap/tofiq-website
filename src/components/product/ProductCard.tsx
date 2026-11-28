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

  // Extract primary tag or room
  const badgeLabel = product.room === "living" ? "Living Room" : product.categoryName;

  return (
    <div className="group relative rounded-2xl overflow-hidden bg-[#2D2A26] shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-1.5 flex flex-col justify-end border border-[#383631]/15">
      {/* Background Image Stage with High-End Lifestyle Tint */}
      <div className="relative aspect-4/3 sm:aspect-5/4 w-full overflow-hidden bg-[#1E1C1A]">
        <Link to={`/product/${product.slug}`} className="block w-full h-full">
          <img
            src={product.images[0]}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-700 ease-out opacity-90 group-hover:opacity-100"
          />
        </Link>

        {/* Luxury Dark Radial/Linear Gradient Overlay for crisp typography */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#1A1816]/95 via-[#1A1816]/55 to-transparent pointer-events-none transition-opacity duration-300" />

        {/* Top Header Pill + Wishlist Button */}
        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between z-10">
          {/* Pill Badge */}
          <span className="bg-[#FFFFFF]/90 backdrop-blur-md text-[#383631] text-[10px] font-bold tracking-wider px-3 py-1 rounded-full shadow-md uppercase">
            {product.feature || badgeLabel}
          </span>

          {/* Wishlist Circular Button */}
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleWishlist(product.id);
            }}
            aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
            className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 cursor-pointer shadow-md ${
              wishlisted
                ? "bg-[#383631] text-[#FFFFFF]"
                : "bg-[#FFFFFF]/90 text-[#383631] hover:bg-[#FFFFFF] hover:scale-110"
            }`}
          >
            <Heart className={`w-4 h-4 ${wishlisted ? "fill-current text-[#E07A5F]" : ""}`} />
          </button>
        </div>

        {/* Bottom Content Area Overlaid like the reference design */}
        <div className="absolute bottom-0 left-0 right-0 p-5 text-white flex flex-col justify-end z-10">
          <Link to={`/product/${product.slug}`} className="group/title">
            <h3 className="font-serif font-bold text-lg sm:text-xl text-white tracking-wide leading-snug group-hover/title:text-[#FAF9F5] transition-colors line-clamp-1 drop-shadow-sm">
              {product.name}
            </h3>
          </Link>

          <p className="text-xs text-[#EAE7E0]/85 font-light line-clamp-1 mt-1 drop-shadow-xs">
            {product.shortDescription || product.description}
          </p>

          {/* Action Row */}
          <div className="mt-3.5 pt-3 border-t border-white/15 flex items-center justify-between">
            <Link
              to={`/product/${product.slug}`}
              className="text-[11px] font-bold uppercase tracking-wider text-[#EAE7E0] group-hover:text-white transition-colors flex items-center space-x-1"
            >
              <span>View Details</span>
              <span className="group-hover:translate-x-1 transition-transform duration-300">&rarr;</span>
            </Link>

            <Link
              to={`/product/${product.slug}`}
              className="w-8 h-8 rounded-full bg-white/15 backdrop-blur-md flex items-center justify-center text-white group-hover:bg-white group-hover:text-[#383631] transition-all duration-300 shadow-xs group-hover:rotate-45"
            >
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
