import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { 
  Heart, 
  MessageCircle, 
  ShieldCheck, 
  Truck, 
  Maximize2, 
  ChevronLeft, 
  ChevronRight 
} from "lucide-react";
import { getProductBySlug, getRelatedProducts } from "../data/products";
import { siteConfig, getWhatsAppLink } from "../config/siteConfig";
import { useWishlist } from "../context/WishlistContext";
import { ProductCard } from "../components/product/ProductCard";

export const ProductDetails: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const product = getProductBySlug(slug || "");

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"desc" | "specs" | "care" | "delivery">("desc");

  const { isInWishlist, toggleWishlist } = useWishlist();

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center">
        <h1 className="text-2xl font-semibold text-[#383631]">Product Not Found</h1>
        <p className="text-xs text-[#75695D] mt-2">The furniture piece you requested may have been relocated.</p>
        <Link to="/shop" className="mt-6 inline-block px-6 py-2 bg-[#383631] text-white text-xs font-semibold uppercase">
          Back to Catalogue
        </Link>
      </div>
    );
  }

  const wishlisted = isInWishlist(product.id);
  const relatedProducts = getRelatedProducts(product.id, product.category, 4);

  // WhatsApp Enquiry Message with dynamic product context
  const currentUrl = typeof window !== "undefined" ? window.location.href : "";
  const whatsappProductMessage = `Hello! I am interested in ${product.name} (SKU: ${product.sku}). Could you please share more details about its availability, pricing, and high-resolution videos?`;
  const whatsappUrl = getWhatsAppLink(whatsappProductMessage, currentUrl);

  return (
    <div className="bg-[#F5F3EE] min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="text-xs text-[#75695D] mb-8 flex items-center space-x-2">
          <Link to="/" className="hover:text-[#383631]">Home</Link>
          <span>/</span>
          <Link to="/shop" className="hover:text-[#383631]">Catalogue</Link>
          <span>/</span>
          <Link to={`/category/${product.category}`} className="hover:text-[#383631]">{product.categoryName}</Link>
          <span>/</span>
          <span className="text-[#383631] font-medium">{product.name}</span>
        </nav>

        {/* Main Product Section: Gallery (Left) + Information (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* LEFT: IMAGE GALLERY */}
          <div className="lg:col-span-7 space-y-4">
            {/* Main Stage Image */}
            <div className="relative aspect-4/3 w-full bg-[#FFFFFF] border border-[#B5A695]/30 overflow-hidden group">
              <img
                src={product.images[activeImageIndex]}
                alt={`${product.name} - View ${activeImageIndex + 1}`}
                className="w-full h-full object-cover object-center transition-transform duration-500"
              />

              {/* Status Badge */}
              <div className="absolute top-4 left-4 bg-[#383631] text-white text-xs font-medium px-2.5 py-1 uppercase tracking-wider">
                {product.availability}
              </div>

              {/* Lightbox / Zoom Trigger */}
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                className="absolute top-4 right-4 bg-[#FFFFFF]/90 hover:bg-[#FFFFFF] p-2 text-[#383631] shadow-xs cursor-pointer"
                title="Expand image view"
                aria-label="Expand image view"
              >
                <Maximize2 className="w-4 h-4" />
              </button>

              {/* Prev / Next controls for gallery */}
              {product.images.length > 1 && (
                <>
                  <button
                    onClick={() => setActiveImageIndex((prev) => (prev > 0 ? prev - 1 : product.images.length - 1))}
                    className="absolute left-3 top-1/2 -translate-y-1/2 bg-[#FFFFFF]/80 hover:bg-[#FFFFFF] p-2 text-[#383631] shadow-xs transition-opacity"
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => setActiveImageIndex((prev) => (prev < product.images.length - 1 ? prev + 1 : 0))}
                    className="absolute right-3 top-1/2 -translate-y-1/2 bg-[#FFFFFF]/80 hover:bg-[#FFFFFF] p-2 text-[#383631] shadow-xs transition-opacity"
                    aria-label="Next image"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {/* Thumbnail Strip */}
            {product.images.length > 1 && (
              <div className="flex items-center space-x-3 overflow-x-auto pb-2">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveImageIndex(idx)}
                    className={`relative w-20 h-20 shrink-0 border overflow-hidden cursor-pointer bg-[#FFFFFF] transition-all ${
                      activeImageIndex === idx
                        ? "border-[#383631] ring-1 ring-[#383631]"
                        : "border-[#B5A695]/30 hover:border-[#B5A695]"
                    }`}
                  >
                    <img src={img} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* RIGHT: PRODUCT INFO & ENQUIRY ACTIONS */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div className="space-y-6">
              {/* Category & Collection Tagline */}
              <div className="flex items-center justify-between text-xs text-[#75695D]">
                <span className="uppercase tracking-widest font-semibold">{product.collectionName}</span>
                <span className="font-mono text-[11px] text-[#75695D]/80">SKU: {product.sku}</span>
              </div>

              {/* Title */}
              <h1 className="text-2xl sm:text-3xl font-semibold text-[#383631] leading-tight">
                {product.name}
              </h1>

              {/* Price & Availability Banner */}
              <div className="flex items-baseline space-x-4 py-2 border-y border-[#B5A695]/20">
                {product.priceFormatted ? (
                  <span className="text-2xl font-semibold text-[#383631]">
                    {product.priceFormatted}
                  </span>
                ) : (
                  <span className="text-lg font-medium text-[#75695D]">
                    Price Upon Request
                  </span>
                )}
                <span className="text-xs px-2 py-0.5 bg-[#EAE7E0] text-[#383631] font-medium uppercase tracking-wider">
                  {product.availability}
                </span>
              </div>

              {/* Short Description */}
              <p className="text-sm text-[#75695D] leading-relaxed">
                {product.shortDescription}
              </p>

              {/* Quick Specification Highlights */}
              <div className="bg-[#FFFFFF] border border-[#B5A695]/25 p-4 space-y-2 text-xs">
                <div className="flex justify-between py-1 border-b border-[#EAE7E0]">
                  <span className="text-[#75695D]">Material:</span>
                  <span className="text-[#383631] font-medium">{product.material}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-[#EAE7E0]">
                  <span className="text-[#75695D]">Dimensions:</span>
                  <span className="text-[#383631] font-medium">{product.dimensions}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-[#EAE7E0]">
                  <span className="text-[#75695D]">Finish:</span>
                  <span className="text-[#383631] font-medium">{product.finish}</span>
                </div>
                {product.origin && (
                  <div className="flex justify-between py-1">
                    <span className="text-[#75695D]">Regional Origin:</span>
                    <span className="text-[#383631] font-medium">{product.origin}</span>
                  </div>
                )}
              </div>

              {/* Actions: Primary Enquire & WhatsApp Enquiry */}
              <div className="space-y-3 pt-2">
                {siteConfig.whatsappNumber && (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center py-3.5 bg-[#25D366] text-white text-xs font-semibold uppercase tracking-widest hover:bg-[#1EBE5D] transition-colors shadow-xs"
                  >
                    <MessageCircle className="w-4 h-4 mr-2 fill-current" />
                    <span>ENQUIRE ON WHATSAPP</span>
                  </a>
                )}

                <div className="flex gap-3">
                  <Link
                    to={`/contact?subject=Enquiry about ${encodeURIComponent(product.name)} (${product.sku})`}
                    className="flex-1 inline-flex items-center justify-center py-3 bg-[#383631] text-white text-xs font-semibold uppercase tracking-widest hover:bg-[#75695D] transition-colors"
                  >
                    <span>ENQUIRE ABOUT THIS PIECE</span>
                  </Link>

                  <button
                    type="button"
                    onClick={() => toggleWishlist(product.id)}
                    aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
                    className={`px-4 py-3 border transition-colors flex items-center justify-center cursor-pointer ${
                      wishlisted
                        ? "bg-[#383631] border-[#383631] text-white"
                        : "bg-[#FFFFFF] border-[#B5A695] text-[#383631] hover:bg-[#EAE7E0]"
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${wishlisted ? "fill-current" : ""}`} />
                  </button>
                </div>
              </div>

              {/* Assurance Notes */}
              <div className="pt-4 border-t border-[#B5A695]/20 grid grid-cols-2 gap-4 text-[11px] text-[#75695D]">
                <div className="flex items-center space-x-2">
                  <ShieldCheck className="w-4 h-4 text-[#B5A695] shrink-0" />
                  <span>Curated & Structural Inspection</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Truck className="w-4 h-4 text-[#B5A695] shrink-0" />
                  <span>White-Glove Transport Available</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* DETAILS TABS (Description, Specifications, Care, Delivery) */}
        <div className="mt-16 bg-[#FFFFFF] border border-[#B5A695]/25 p-6 sm:p-8">
          <div className="flex flex-wrap border-b border-[#B5A695]/20 gap-6 text-xs font-semibold uppercase tracking-widest">
            <button
              onClick={() => setActiveTab("desc")}
              className={`pb-3 transition-colors cursor-pointer ${
                activeTab === "desc"
                  ? "border-b-2 border-[#383631] text-[#383631]"
                  : "text-[#75695D] hover:text-[#383631]"
              }`}
            >
              Detailed Overview
            </button>
            <button
              onClick={() => setActiveTab("specs")}
              className={`pb-3 transition-colors cursor-pointer ${
                activeTab === "specs"
                  ? "border-b-2 border-[#383631] text-[#383631]"
                  : "text-[#75695D] hover:text-[#383631]"
              }`}
            >
              Dimensions & Specifications
            </button>
            <button
              onClick={() => setActiveTab("care")}
              className={`pb-3 transition-colors cursor-pointer ${
                activeTab === "care"
                  ? "border-b-2 border-[#383631] text-[#383631]"
                  : "text-[#75695D] hover:text-[#383631]"
              }`}
            >
              Care & Maintenance
            </button>
            <button
              onClick={() => setActiveTab("delivery")}
              className={`pb-3 transition-colors cursor-pointer ${
                activeTab === "delivery"
                  ? "border-b-2 border-[#383631] text-[#383631]"
                  : "text-[#75695D] hover:text-[#383631]"
              }`}
            >
              Delivery & Inspection
            </button>
          </div>

          <div className="py-6 text-sm text-[#75695D] leading-relaxed">
            {activeTab === "desc" && (
              <div className="space-y-4 max-w-3xl">
                <p>{product.description}</p>
                {product.condition && (
                  <p>
                    <strong className="text-[#383631]">Condition Note: </strong>
                    {product.condition}
                  </p>
                )}
              </div>
            )}

            {activeTab === "specs" && (
              <div className="max-w-xl space-y-2 text-xs">
                <div className="flex justify-between py-2 border-b border-[#EAE7E0]">
                  <span className="text-[#75695D]">Dimensions</span>
                  <span className="font-medium text-[#383631]">{product.dimensions}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-[#EAE7E0]">
                  <span className="text-[#75695D]">Primary Wood / Material</span>
                  <span className="font-medium text-[#383631]">{product.material}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-[#EAE7E0]">
                  <span className="text-[#75695D]">Tone / Finish</span>
                  <span className="font-medium text-[#383631]">{product.finish} ({product.colour})</span>
                </div>
                {product.weight && (
                  <div className="flex justify-between py-2 border-b border-[#EAE7E0]">
                    <span className="text-[#75695D]">Weight</span>
                    <span className="font-medium text-[#383631]">{product.weight}</span>
                  </div>
                )}
                <div className="flex justify-between py-2">
                  <span className="text-[#75695D]">Identification / SKU</span>
                  <span className="font-mono text-[#383631]">{product.sku}</span>
                </div>
              </div>
            )}

            {activeTab === "care" && (
              <div className="space-y-3 max-w-2xl text-xs sm:text-sm">
                <p>{product.careInstructions || "Dust regularly with a dry lint-free cloth. Nourish solid timbers with high-grade natural beeswax twice a year to maintain deep patina and prevent dryness."}</p>
                <ul className="list-disc pl-5 space-y-1 text-xs">
                  <li>Keep away from continuous direct sun exposure to prevent grain fading.</li>
                  <li>Avoid aggressive domestic chemicals, ammonia, and alcohol sprays.</li>
                  <li>Use protective pads under damp vases or hot serving dishes.</li>
                </ul>
              </div>
            )}

            {activeTab === "delivery" && (
              <div className="space-y-3 max-w-2xl text-xs sm:text-sm">
                <p>
                  Because antique pieces are irreplaceable and heavy, our logistical partners employ customized wooden crating and blanket wrapping to ensure safe carriage.
                </p>
                <p className="text-xs">
                  Local and pan-regional transportation is scheduled upon enquiry alignment. For ground floor placement or staircase clearances, our team will confirm entryway dimensions beforehand.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* RELATED PRODUCTS */}
        {relatedProducts.length > 0 && (
          <div className="mt-20">
            <div className="flex items-center justify-between pb-4 mb-8 border-b border-[#B5A695]/20">
              <h2 className="text-xl sm:text-2xl font-semibold text-[#383631]">
                Related Pieces
              </h2>
              <Link to={`/category/${product.category}`} className="text-xs font-semibold uppercase tracking-wider text-[#383631] hover:text-[#B5A695]">
                View All in {product.categoryName} &rarr;
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* FULLSCREEN LIGHTBOX MODAL */}
      {lightboxOpen && (
        <div className="fixed inset-0 z-50 bg-[#383631]/95 flex flex-col justify-between p-4 sm:p-8 animate-fadeIn">
          <div className="flex justify-between items-center text-white pb-4">
            <span className="text-sm font-medium">{product.name} — Full High-Res View</span>
            <button
              onClick={() => setLightboxOpen(false)}
              className="text-white hover:text-[#B5A695] text-xs uppercase tracking-widest font-semibold p-2 cursor-pointer"
            >
              Close [ESC]
            </button>
          </div>
          <div className="flex-1 flex items-center justify-center p-4">
            <img
              src={product.images[activeImageIndex]}
              alt={product.name}
              className="max-h-[80vh] max-w-full object-contain"
            />
          </div>
          <div className="flex justify-center space-x-3 pt-4">
            {product.images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImageIndex(idx)}
                className={`w-14 h-14 border cursor-pointer ${
                  activeImageIndex === idx ? "border-white" : "border-white/30"
                }`}
              >
                <img src={img} alt="Thumb" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
