import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { 
  MessageCircle, 
  ShieldCheck, 
  Maximize2, 
  ChevronLeft, 
  ChevronRight,
  Factory
} from "lucide-react";
import { getProductBySlug, getRelatedProducts, products } from "../data/products";
import { siteConfig, getProductWhatsAppLink } from "../config/siteConfig";
import { ProductCard } from "../components/product/ProductCard";
import { useSeo } from "../hooks/useSeo";

export const ProductDetails: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const product = getProductBySlug(slug || "");

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useSeo({
    title: product
      ? `${product.name} | HandCrafted Wood Elegance — Pune`
      : "Handcrafted Solid Wood Piece | HandCrafted Wood Elegance",
    description: product
      ? `${product.shortDescription || product.description} ${
          product.category === "modular-furniture"
            ? `Custom modular installation crafted in ${product.material || "architectural modular finishes"}.`
            : `Handcrafted in ${product.material || "solid Sheesham wood"}.`
        } Visit Creaticity Mall, Yerawada, Pune.`
      : "Explore antique solid Sheesham and Teak wood furniture at HandCrafted Wood Elegance, Creaticity Mall, Yerawada, Pune.",
    canonicalPath: product ? `/product/${product.slug}` : "/shop",
    keywords: product
      ? product.category === "modular-furniture"
        ? `${product.name}, ${product.categoryName}, Modular Kitchen Pune, Modular Wardrobe Yerawada, Creaticity Mall`
        : `${product.name}, ${product.categoryName}, Sheesham wood furniture Pune, Shisham wood, antique furniture Creaticity Mall`
      : undefined,
  });

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center">
        <h1 className="font-serif text-3xl font-bold text-[#383631]">Product Not Found</h1>
        <p className="text-xs text-[#75695D] mt-2">The requested furniture piece could not be located in our current catalogue.</p>
        <Link to="/shop" className="mt-6 inline-block px-8 py-3 bg-[#383631] text-white text-xs font-bold uppercase tracking-wider">
          Return to Showroom
        </Link>
      </div>
    );
  }

  const relatedProducts = getRelatedProducts(product.id, product.category, 4);

  // Determine if this item is tall/vertical (mandirs, crockery, wardrobes, bar units, jhulas, mirrors, table & mirror ensemble, modular)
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

  // Previous & Next Navigation in the same category
  const categoryProducts = products.filter((p) => p.category === product.category);
  const currentIndex = categoryProducts.findIndex((p) => p.id === product.id);
  const prevProduct = currentIndex > 0 ? categoryProducts[currentIndex - 1] : null;
  const nextProduct = currentIndex < categoryProducts.length - 1 ? categoryProducts[currentIndex + 1] : null;

  // WhatsApp Enquiry Context with Official Mr. Tofik Ali messaging
  const currentUrl = typeof window !== "undefined" ? window.location.href : "";
  const whatsappUrl = getProductWhatsAppLink(product.name, currentUrl);

  return (
    <div className="bg-[#F5F3EE] min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Bar: Breadcrumb + Prev / Next navigation */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 mb-8 border-b border-[#B5A695]/30 gap-4">
          <nav className="text-xs text-[#75695D] flex items-center space-x-2">
            <Link to="/" className="hover:text-[#383631]">Home</Link>
            <span>/</span>
            <Link to="/shop" className="hover:text-[#383631]">Catalogue</Link>
            <span>/</span>
            <Link to={`/category/${product.category}`} className="hover:text-[#383631] font-medium">{product.categoryName}</Link>
            <span>/</span>
            <span className="text-[#383631] font-bold line-clamp-1">{product.name}</span>
          </nav>

          <div className="flex items-center space-x-4 text-xs font-bold uppercase tracking-wider text-[#75695D]">
            {prevProduct && (
              <Link to={`/product/${prevProduct.slug}`} className="hover:text-[#383631] flex items-center">
                <ChevronLeft className="w-3.5 h-3.5 mr-0.5" />
                <span>Prev Piece</span>
              </Link>
            )}
            {prevProduct && nextProduct && <span>|</span>}
            {nextProduct && (
              <Link to={`/product/${nextProduct.slug}`} className="hover:text-[#383631] flex items-center">
                <span>Next Piece</span>
                <ChevronRight className="w-3.5 h-3.5 ml-0.5" />
              </Link>
            )}
          </div>
        </div>

        {/* Main Product Showcase: Large High-Res Visual (Left) + Specifications & Enquiry (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* LEFT: IMMERSIVE IMAGE GALLERY */}
          <div className="lg:col-span-7 space-y-4">
            {/* Main Stage: High resolution full image without cropping */}
            <div className={`relative ${isTallItem ? "min-h-[460px] sm:min-h-[560px] py-4 bg-[#FFFFFF]" : "aspect-4/3 sm:aspect-5/4 bg-transparent"} w-full overflow-hidden border border-[#B5A695]/30 flex items-center justify-center group shadow-sm`}>
              <img
                src={product.images[activeImageIndex]}
                alt={`${product.name} - View ${activeImageIndex + 1}`}
                className={`w-full h-full ${isTallItem ? "max-h-[580px] object-contain p-2" : "object-cover"} object-center transition-transform duration-700 ease-out group-hover:scale-105`}
              />

              {/* Fullscreen Expand Trigger */}
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                className="absolute top-4 right-4 z-20 bg-black/60 hover:bg-black/80 backdrop-blur-md p-2.5 text-white shadow-md cursor-pointer border border-white/20 transition-all hover:scale-110"
                title="Expand full screen"
                aria-label="Expand full screen"
              >
                <Maximize2 className="w-4 h-4" />
              </button>

              {/* Feature Badge */}
              {product.feature && (
                <div className="absolute top-4 left-4 z-20 bg-[#383631]/90 backdrop-blur-md text-white text-[10px] font-bold px-3 py-1 uppercase tracking-widest border border-white/10">
                  {product.feature}
                </div>
              )}

              {/* Image Prev/Next arrows if multiple photos */}
              {product.images.length > 1 && (
                <>
                  <button
                    onClick={() => setActiveImageIndex((prev) => (prev > 0 ? prev - 1 : product.images.length - 1))}
                    className="absolute left-3 top-1/2 -translate-y-1/2 bg-[#FFFFFF]/90 hover:bg-[#FFFFFF] p-2 text-[#383631] shadow-xs cursor-pointer"
                    aria-label="Previous view"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => setActiveImageIndex((prev) => (prev < product.images.length - 1 ? prev + 1 : 0))}
                    className="absolute right-3 top-1/2 -translate-y-1/2 bg-[#FFFFFF]/90 hover:bg-[#FFFFFF] p-2 text-[#383631] shadow-xs cursor-pointer"
                    aria-label="Next view"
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
                    className={`relative w-20 h-20 shrink-0 border p-1 cursor-pointer bg-[#FFFFFF] transition-all ${
                      activeImageIndex === idx
                        ? "border-[#383631] ring-2 ring-[#383631]"
                        : "border-[#B5A695]/40 hover:border-[#B5A695]"
                    }`}
                  >
                    <img src={img} alt={`View ${idx + 1}`} className="w-full h-full object-contain" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* RIGHT: PRODUCT INFORMATION & SPECIFICATIONS */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div className="space-y-6">
              {/* Category */}
              <div className="flex items-center justify-between text-xs text-[#75695D]">
                <span className="uppercase tracking-widest font-bold text-[#B5A695]">{product.categoryName}</span>
                <span className="text-[11px] font-serif italic text-[#75695D]">
                  {isModular ? "Bespoke Modular Craftsmanship" : "Authentic Handcrafted Timber"}
                </span>
              </div>

              {/* Title */}
              <h1 className="font-serif text-2xl sm:text-4xl font-bold text-[#383631] leading-tight">
                {product.name}
              </h1>

              {/* Short Marketing Description */}
              <p className="text-sm text-[#75695D] leading-relaxed">
                {product.description}
              </p>

              {/* ACCURATE SPECIFICATIONS CARD */}
              <div className="bg-[#FFFFFF] border border-[#B5A695]/30 p-5 space-y-2.5 text-xs shadow-2xs">
                <h3 className="font-serif font-bold text-sm text-[#383631] uppercase tracking-wider pb-2 border-b border-[#EAE7E0]">
                  Furniture Specifications
                </h3>

                <div className="flex justify-between py-1 border-b border-[#EAE7E0]">
                  <span className="text-[#75695D] font-medium">Category</span>
                  <span className="font-semibold text-[#383631]">{product.categoryName}</span>
                </div>

                {product.material && (
                  <div className="flex justify-between py-1 border-b border-[#EAE7E0]">
                    <span className="text-[#75695D] font-medium">Material / Speciality</span>
                    <span className="font-semibold text-[#383631]">{product.material}</span>
                  </div>
                )}

                {product.dimensions && (
                  <div className="flex justify-between py-1 border-b border-[#EAE7E0]">
                    <span className="text-[#75695D] font-medium">Dimensions</span>
                    <span className="font-semibold text-[#383631]">{product.dimensions}</span>
                  </div>
                )}

                {product.size && (
                  <div className="flex justify-between py-1 border-b border-[#EAE7E0]">
                    <span className="text-[#75695D] font-medium">Size</span>
                    <span className="font-semibold text-[#383631]">{product.size}</span>
                  </div>
                )}

                {product.feature && (
                  <div className="flex justify-between py-1 border-b border-[#EAE7E0]">
                    <span className="text-[#75695D] font-medium">Craft Technique</span>
                    <span className="font-semibold text-[#383631]">{product.feature}</span>
                  </div>
                )}

                {product.colour && (
                  <div className="flex justify-between py-1 border-b border-[#EAE7E0]">
                    <span className="text-[#75695D] font-medium">Colour Tone</span>
                    <span className="font-semibold text-[#383631]">{product.colour}</span>
                  </div>
                )}

                {product.finish && (
                  <div className="flex justify-between py-1 border-b border-[#EAE7E0]">
                    <span className="text-[#75695D] font-medium">Finish</span>
                    <span className="font-semibold text-[#383631]">{product.finish}</span>
                  </div>
                )}

                <div className="flex justify-between py-1 border-b border-[#EAE7E0]">
                  <span className="text-[#75695D] font-medium">Warranty</span>
                  <span className="font-semibold text-[#383631]">10-Year Warranty</span>
                </div>

                <div className="flex justify-between py-1">
                  <span className="text-[#75695D] font-medium">Curated Series</span>
                  <span className="font-semibold text-[#383631]">{product.collectionName}</span>
                </div>
              </div>

              {/* ACTION BUTTONS: WHATSAPP ENQUIRY & SCHEDULE VISIT */}
              <div className="space-y-3 pt-2">
                {siteConfig.whatsappNumber && (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center py-4 bg-[#25D366] text-white text-xs font-bold uppercase tracking-widest hover:bg-[#1EBE5D] transition-colors shadow-sm"
                  >
                    <MessageCircle className="w-4 h-4 mr-2 fill-current" />
                    <span>ENQUIRE ON WHATSAPP (+91 9834044163)</span>
                  </a>
                )}

                <div>
                  <Link
                    to={`/contact?subject=Showroom Enquiry for ${encodeURIComponent(product.name)}`}
                    className="w-full inline-flex items-center justify-center py-3.5 bg-[#383631] text-white text-xs font-bold uppercase tracking-widest hover:bg-[#75695D] transition-colors"
                  >
                    <span>CUSTOMIZE / SCHEDULE VISIT</span>
                  </Link>
                </div>
              </div>

              {/* Assurance Flags */}
              <div className="pt-4 border-t border-[#B5A695]/30 grid grid-cols-2 gap-4 text-[11px] text-[#75695D]">
                <div className="flex items-center space-x-2">
                  <ShieldCheck className="w-4 h-4 text-[#B5A695] shrink-0" />
                  <span>10-Year Assured Warranty</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Factory className="w-4 h-4 text-[#B5A695] shrink-0" />
                  <span>Own Workshop Manufacturing</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* RELATED PIECES */}
        {relatedProducts.length > 0 && (
          <div className="mt-20">
            <div className="flex items-center justify-between pb-4 mb-8 border-b border-[#B5A695]/30">
              <h2 className="font-serif text-2xl font-bold text-[#383631]">
                Related Pieces in {product.categoryName}
              </h2>
              <Link to={`/category/${product.category}`} className="text-xs font-bold uppercase tracking-wider text-[#383631] hover:text-[#B5A695]">
                View All {product.categoryName} &rarr;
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
            <span className="font-serif text-sm font-semibold">{product.name} — High-Resolution View</span>
            <button
              onClick={() => setLightboxOpen(false)}
              className="text-white hover:text-[#B5A695] text-xs uppercase tracking-widest font-bold p-2 cursor-pointer"
            >
              Close [ESC]
            </button>
          </div>
          <div className="flex-1 flex items-center justify-center p-4">
            <img
              src={product.images[activeImageIndex]}
              alt={product.name}
              className="max-h-[82vh] max-w-full object-contain"
            />
          </div>
          <div className="flex justify-center space-x-3 pt-4">
            {product.images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImageIndex(idx)}
                className={`w-14 h-14 border cursor-pointer p-1 bg-white ${
                  activeImageIndex === idx ? "border-white ring-2 ring-white" : "border-white/30"
                }`}
              >
                <img src={img} alt="Thumb" className="w-full h-full object-contain" />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
