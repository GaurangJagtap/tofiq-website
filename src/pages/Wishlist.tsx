import React from "react";
import { Link } from "react-router-dom";
import { Trash2, MessageCircle, ArrowRight, Heart } from "lucide-react";
import { useWishlist } from "../context/WishlistContext";
import { getWhatsAppLink } from "../config/siteConfig";

export const Wishlist: React.FC = () => {
  const { wishlistItems, removeFromWishlist, clearWishlist } = useWishlist();

  const handleShareWishlistWhatsApp = () => {
    if (wishlistItems.length === 0) return;
    const names = wishlistItems.map((item, idx) => `${idx + 1}. ${item.name} (${item.sku})`).join("\n");
    const msg = `Hello TOFIQ Furniture! I have saved these pieces to my wishlist and would like to check availability:\n\n${names}`;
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
                className="inline-flex items-center px-5 py-2.5 bg-[#25D366] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#1EBE5D] transition-colors cursor-pointer"
              >
                <MessageCircle className="w-3.5 h-3.5 mr-1.5 fill-current" />
                <span>Enquire List on WhatsApp</span>
              </button>

              <button
                onClick={clearWishlist}
                className="text-xs text-[#75695D] hover:text-[#383631] underline cursor-pointer"
              >
                Clear All
              </button>
            </div>
          )}
        </div>

        {wishlistItems.length === 0 ? (
          <div className="bg-[#FFFFFF] border border-[#B5A695]/30 p-16 text-center space-y-4 max-w-lg mx-auto shadow-xs">
            <Heart className="w-12 h-12 text-[#B5A695]/60 mx-auto" />
            <h2 className="font-serif text-2xl font-bold text-[#383631]">Your wishlist is currently empty</h2>
            <p className="text-xs text-[#75695D] leading-relaxed">
              Explore our handcrafted showroom catalogue and tap the heart icon on any piece you wish to save for design consultation.
            </p>
            <div className="pt-2">
              <Link
                to="/shop"
                className="inline-flex items-center px-7 py-3 bg-[#383631] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#75695D] transition-colors"
              >
                <span>Browse Furniture Showroom</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {wishlistItems.map((product) => (
              <div
                key={product.id}
                className="bg-[#FFFFFF] border border-[#B5A695]/30 flex flex-col justify-between shadow-2xs hover:shadow-xs"
              >
                <div className="relative aspect-4/3 overflow-hidden bg-[#FAF9F5] p-3 flex items-center justify-center">
                  <Link to={`/product/${product.slug}`} className="block w-full h-full">
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="w-full h-full object-contain"
                    />
                  </Link>
                  <button
                    onClick={() => removeFromWishlist(product.id)}
                    className="absolute top-3 right-3 p-2 bg-[#FFFFFF]/90 hover:bg-[#FFFFFF] text-red-700 shadow-xs cursor-pointer"
                    title="Remove item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-[#75695D] tracking-widest">
                      {product.categoryName}
                    </span>
                    <Link
                      to={`/product/${product.slug}`}
                      className="block font-serif text-base font-bold text-[#383631] hover:text-[#B5A695] mt-0.5 line-clamp-1"
                    >
                      {product.name}
                    </Link>
                    <p className="text-xs text-[#75695D] font-mono mt-1">
                      SKU: {product.sku}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#EAE7E0] flex items-center justify-between">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#75695D]">
                      Bespoke Order
                    </span>
                    <Link
                      to={`/product/${product.slug}`}
                      className="text-xs font-bold uppercase tracking-wider text-[#383631] hover:text-[#B5A695]"
                    >
                      View Piece &rarr;
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
