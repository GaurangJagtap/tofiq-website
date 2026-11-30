import React from "react";
import { Link } from "react-router-dom";
import { MessageCircle, Heart } from "lucide-react";
import { useWishlist } from "../context/WishlistContext";
import { getWhatsAppLink } from "../config/siteConfig";
import { ProductCard } from "../components/product/ProductCard";

export const Wishlist: React.FC = () => {
  const { wishlistItems, clearWishlist } = useWishlist();

  const handleShareWishlistWhatsApp = () => {
    if (wishlistItems.length === 0) return;
    const names = wishlistItems.map((item, idx) => `${idx + 1}. ${item.name} (${item.sku})`).join("\n");
    const msg = `Hello Mr. Tofik Ali, I have saved these pieces to my wishlist on HandCrafted Wood Elegance and would like to check availability:\n\n${names}`;
    window.open(getWhatsAppLink(msg), "_blank");
  };

  return (
    <div className="bg-[#F5F3EE] min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="text-xs text-[#75695D] mb-8 flex items-center space-x-2">
          <Link to="/" className="hover:text-[#383631]">Home</Link>
          <span>/</span>
          <span className="text-[#383631] font-bold">My Saved Curations</span>
        </nav>

        {/* Title */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-[#B5A695]/30 pb-6 mb-10 gap-4">
          <div>
            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.25em] text-[#75695D]">
              PERSONAL SHOWROOM SELECTION
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#383631] tracking-tight mt-1">
              My Saved Pieces ({wishlistItems.length})
            </h1>
          </div>

          {wishlistItems.length > 0 && (
            <div className="flex items-center space-x-4">
              <button
                onClick={handleShareWishlistWhatsApp}
                className="inline-flex items-center px-5 py-2.5 bg-[#25D366] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#1EBE5D] transition-colors rounded-full shadow-md cursor-pointer"
              >
                <MessageCircle className="w-3.5 h-3.5 mr-1.5 fill-current" />
                <span>Enquire List on WhatsApp</span>
              </button>

              <button
                onClick={clearWishlist}
                className="text-xs text-[#75695D] hover:text-[#383631] underline cursor-pointer"
              >
                Clear Wishlist
              </button>
            </div>
          )}
        </div>

        {/* Empty State */}
        {wishlistItems.length === 0 ? (
          <div className="text-center max-w-md mx-auto rounded-3xl bg-[#FFFFFF] border border-[#B5A695]/30 p-12 space-y-4 shadow-sm">
            <div className="w-16 h-16 rounded-full bg-[#FAF9F5] border border-[#B5A695]/40 flex items-center justify-center mx-auto text-[#B5A695]">
              <Heart className="w-8 h-8" />
            </div>
            <h2 className="font-serif text-2xl font-bold text-[#383631]">No Pieces Saved Yet</h2>
            <p className="text-xs text-[#75695D] leading-relaxed">
              Explore our handcrafted collections and save your favorite living, dining, and bedroom furniture centerpieces.
            </p>
            <div className="pt-2">
              <Link
                to="/shop"
                className="inline-block px-7 py-3.5 bg-[#383631] text-white text-xs font-bold uppercase tracking-widest hover:bg-[#75695D] transition-colors rounded-full shadow-md"
              >
                Explore Catalogue
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {wishlistItems.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
