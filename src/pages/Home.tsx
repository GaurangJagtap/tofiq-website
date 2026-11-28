import React, { useState } from "react";
import { Link } from "react-router-dom";
import { 
  ArrowRight, 
  MessageCircle, 
  MapPin, 
  Sparkles, 
  CheckCircle2, 
  ChevronRight,
  ShieldCheck,
  Armchair
} from "lucide-react";
import { siteConfig, getWhatsAppLink, getDirectionsLink } from "../config/siteConfig";
import { categories } from "../data/categories";
import { 
  products, 
  getFeaturedProducts, 
  getLivingRoomProducts, 
  getBedroomProducts, 
  getDiningProducts 
} from "../data/products";
import { ProductCard } from "../components/product/ProductCard";
import { CategoryCard } from "../components/category/CategoryCard";

export const Home: React.FC = () => {
  const livingRoomProducts = getLivingRoomProducts();
  const bedroomProducts = getBedroomProducts();
  const diningProducts = getDiningProducts();
  const featuredProducts = getFeaturedProducts();

  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail.trim()) {
      setNewsletterSubmitted(true);
      setNewsletterEmail("");
    }
  };

  return (
    <div className="natural-subtle-texture">
      {/* SECTION B: MAIN HERO BANNER */}
      <section className="relative overflow-hidden bg-[#FAF9F5] border-b border-[#B5A695]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Text Side */}
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center space-x-2 text-[10px] sm:text-xs font-bold tracking-[0.25em] uppercase text-[#75695D]">
                <span className="w-8 h-px bg-[#B5A695]"></span>
                <span>BESPOKE SOLID WOOD FURNISHINGS</span>
              </div>
              <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold text-[#383631] tracking-tight leading-[1.15]">
                Timeless Living. <br />
                <span className="italic font-normal font-serif">Artisan Craft.</span>
              </h1>
              <p className="text-sm sm:text-base text-[#75695D] font-normal leading-relaxed max-w-xl">
                Discover bespoke solid sheesham sofas, brass-inlaid entertainment consoles, and royal architectural pieces curated to bring warmth and distinction to modern Indian interiors.
              </p>
              <div className="pt-2 flex flex-col sm:flex-row gap-4">
                <Link
                  to="/shop?room=living"
                  className="inline-flex items-center justify-center px-8 py-4 bg-[#383631] text-white text-xs font-bold uppercase tracking-widest hover:bg-[#75695D] transition-all shadow-md hover:shadow-lg"
                >
                  <span>EXPLORE LIVING ROOM</span>
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
                <Link
                  to="/shop"
                  className="inline-flex items-center justify-center px-8 py-4 bg-transparent border border-[#B5A695] text-[#383631] text-xs font-bold uppercase tracking-widest hover:bg-[#EAE7E0] transition-colors"
                >
                  <span>VIEW ALL FURNITURE</span>
                </Link>
              </div>
            </div>

            {/* Visual Hero Image */}
            <div className="lg:col-span-7">
              <div className="relative aspect-16/10 overflow-hidden shadow-xl border border-[#B5A695]/40 bg-[#FFFFFF] p-2">
                <img
                  src="/furniture/Sofa/gemini-2.5-flash-image_Create_a_premium_photorealistic_interior_lifestyle_photograph_featuring_this_tra-0.jpg.jpeg"
                  alt="TOFIQ Luxury Living Room Suite with hand-carved sheesham wood sofa"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 bg-[#FFFFFF]/95 backdrop-blur-xs p-4 sm:p-5 border border-[#B5A695]/30 max-w-xs shadow-md">
                  <span className="text-[9px] uppercase tracking-widest text-[#75695D] font-bold">Featured Living Suite</span>
                  <h2 className="font-serif text-sm sm:text-base font-semibold text-[#383631] mt-0.5">Artisan Carved Sheesham Sofa</h2>
                  <Link to="/product/sheesham-wood-carved-sofa" className="inline-flex items-center text-[10px] font-bold uppercase tracking-wider text-[#383631] hover:text-[#B5A695] mt-2">
                    <span>View Specifications &rarr;</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION C: LIVING ROOM EXPERIENCE */}
      <section className="py-20 lg:py-28 bg-[#FFFFFF] border-b border-[#B5A695]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.25em] text-[#75695D] mb-2 block">
              THE CENTERPIECE OF HOME
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#383631]">
              The Living Room Experience
            </h2>
            <p className="text-sm sm:text-base text-[#75695D] mt-3 leading-relaxed">
              Where comfort meets architectural poise. Explore hand-carved sheesham sofas, 72-inch brass media units, royal swings, and entryway consoles designed to live together in effortless harmony.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16 items-center">
            <div className="lg:col-span-8 bg-[#FAF9F5] border border-[#B5A695]/30 p-6 sm:p-10 relative overflow-hidden group shadow-xs">
              <div className="aspect-16/9 overflow-hidden mb-6 flex items-center justify-center bg-[#FFFFFF] p-4">
                <img
                  src="/furniture/TV unit/TV unit shisham wood brass design 72x24x16.png"
                  alt="72-inch Sheesham Wood TV Console with Brass Design"
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-[#75695D]">Featured Entertainment Centerpiece</span>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#383631] mt-1">Grand Sheesham Wood TV Console (72x24x16\")</h3>
                  <p className="text-xs text-[#75695D] mt-1">Solid sheesham timber paired with hand-embossed brass sheets.</p>
                </div>
                <Link
                  to="/product/tv-unit-shisham-wood-brass-design-72"
                  className="inline-flex items-center px-6 py-2.5 bg-[#383631] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#75695D] transition-colors shrink-0"
                >
                  <span>Explore Piece</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-4 bg-[#FAF9F5] border border-[#B5A695]/30 p-6 sm:p-8 flex flex-col justify-between h-full shadow-xs">
              <div>
                <span className="text-[10px] uppercase font-bold tracking-widest text-[#B5A695]">Regal Courtyard Luxury</span>
                <h3 className="font-serif text-xl font-bold text-[#383631] mt-1">Maharaja Royal Sheesham Jhula</h3>
                <p className="text-xs text-[#75695D] mt-2 leading-relaxed">
                  Monumental 94-inch freestanding swing with full artisan hand-carvings and heavy solid brass link suspension chains.
                </p>
                <div className="aspect-4/3 my-4 overflow-hidden bg-[#FFFFFF] p-2 flex items-center justify-center">
                  <img
                    src="/furniture/Jhula/Maharaja jhula shisham wood full carving design brass chain Size length 94 inch depth 46 inch height 87 inch.png"
                    alt="Maharaja Royal Sheesham Jhula"
                    className="w-full h-full object-contain hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
              <Link
                to="/product/maharaja-jhula-shisham-wood-full-carving"
                className="block text-center py-2.5 border border-[#383631] text-[#383631] text-xs font-bold uppercase tracking-wider hover:bg-[#383631] hover:text-white transition-colors"
              >
                View Maharaja Jhula Details
              </Link>
            </div>
          </div>

          <div className="mb-12">
            <div className="flex items-center justify-between pb-4 mb-8 border-b border-[#B5A695]/30">
              <h3 className="font-serif text-2xl font-bold text-[#383631] flex items-center">
                <Armchair className="w-5 h-5 mr-2 text-[#B5A695]" />
                Living Room Seating & Consoles
              </h3>
              <Link
                to="/shop?room=living"
                className="text-xs font-bold uppercase tracking-widest text-[#383631] hover:text-[#B5A695] transition-colors"
              >
                Explore All Living Room ({livingRoomProducts.length}) &rarr;
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {livingRoomProducts.slice(0, 8).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>

          <div className="p-8 bg-[#FAF9F5] border border-[#B5A695]/40 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-1 text-center md:text-left">
              <h4 className="font-serif text-xl font-bold text-[#383631]">Need Assistance Furnishing Your Living Space?</h4>
              <p className="text-xs text-[#75695D]">Our showroom team will share high-resolution videos and dimension consults for your room layout.</p>
            </div>
            <div className="flex gap-3 shrink-0">
              {siteConfig.whatsappNumber && (
                <a
                  href={getWhatsAppLink("Hello TOFIQ Furniture! I would like recommendations for my living room layout.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 bg-[#25D366] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#1EBE5D] transition-colors flex items-center"
                >
                  <MessageCircle className="w-4 h-4 mr-1.5 fill-current" />
                  <span>Living Room Concierge</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION D: SHOP BY CATEGORY */}
      <section className="py-20 bg-[#FAF9F5] border-b border-[#B5A695]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <span className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.25em] text-[#75695D] mb-1 block">
                CURATED CATEGORIES
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#383631]">
                Shop By Category
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#75695D] mt-2 md:mt-0 max-w-md">
              Each category presents genuine artisan woodcraft: solid sheesham, seasoned teak, ceramic tile inlays, and cast brass adornments.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
            {categories.map((cat) => (
              <CategoryCard key={cat.id} category={cat} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION E: FEATURED COLLECTIONS */}
      <section className="py-20 bg-[#FFFFFF] border-b border-[#B5A695]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.25em] text-[#75695D] mb-1 block">
              HAND-SELECTED WORKS
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#383631]">
              Featured Curations
            </h2>
            <p className="text-xs sm:text-sm text-[#75695D] mt-2">
              Distinctive furniture centerpieces selected for singular character and enduring structural joinery.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {featuredProducts.slice(0, 8).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/shop"
              className="inline-flex items-center px-8 py-3.5 bg-[#383631] text-white text-xs font-bold uppercase tracking-widest hover:bg-[#75695D] transition-colors shadow-xs"
            >
              <span>Explore Complete Catalogue</span>
              <ChevronRight className="w-4 h-4 ml-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION F: BEDROOM COLLECTION */}
      <section className="py-20 bg-[#FAF9F5] border-b border-[#B5A695]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-14">
            <div className="lg:col-span-6 space-y-5">
              <span className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.25em] text-[#75695D] block">
                SANCTUARY OF CALM
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#383631] leading-tight">
                The Bedroom Suite
              </h2>
              <p className="text-sm text-[#75695D] leading-relaxed">
                Elevate your private sanctuary with substantial 72x78 king-size solid wood beds featuring effortless hydraulic storage, complemented by stately 72-inch tall solid wood wardrobes.
              </p>
              <div className="pt-2">
                <Link
                  to="/shop?room=bedroom"
                  className="inline-flex items-center px-7 py-3.5 bg-[#383631] text-white text-xs font-bold uppercase tracking-widest hover:bg-[#75695D] transition-colors"
                >
                  <span>EXPLORE BEDROOM COLLECTION</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 bg-[#FFFFFF] border border-[#B5A695]/30 p-4 shadow-sm">
              <div className="aspect-16/10 overflow-hidden bg-[#FAF9F5] p-4 flex items-center justify-center">
                <img
                  src="/furniture/Bed/Bed king size hydraulic Size 72x78.png"
                  alt="King Size Hydraulic Storage Bed"
                  className="w-full h-full object-contain hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="pt-3 text-center">
                <p className="font-serif font-bold text-sm text-[#383631]">King Size Hydraulic Storage Bed (72x78\")</p>
                <p className="text-[11px] text-[#75695D]">Solid wood platform with easy-lift storage</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bedroomProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION G: DINING & CROCKERY SHOWCASE */}
      <section className="py-20 bg-[#FFFFFF] border-b border-[#B5A695]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <span className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.25em] text-[#75695D] mb-1 block">
                HEIRLOOM HOSPITALITY
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#383631]">
                Dining & Crockery Displays
              </h2>
            </div>
            <Link
              to="/category/crockery-units"
              className="text-xs font-bold uppercase tracking-widest text-[#383631] hover:text-[#B5A695]"
            >
              View All Crockery Units ({diningProducts.length}) &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {diningProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION H: VISUAL FURNITURE GALLERY */}
      <section className="py-20 bg-[#FAF9F5] border-b border-[#B5A695]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.25em] text-[#75695D] mb-1 block">
              EDITORIAL CURATION
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#383631]">
              Furniture Inspiration Gallery
            </h2>
            <p className="text-xs sm:text-sm text-[#75695D] mt-2">
              Every photograph is an actual handcrafted TOFIQ furniture piece. Tap any image to inspect specifications.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {products.slice(0, 12).map((prod) => (
              <Link
                key={prod.id}
                to={`/product/${prod.slug}`}
                className="group relative aspect-square overflow-hidden bg-[#FFFFFF] border border-[#B5A695]/30 p-2 shadow-2xs hover:shadow-md transition-all"
              >
                <img
                  src={prod.images[0]}
                  alt={prod.name}
                  loading="lazy"
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-[#383631]/80 opacity-0 group-hover:opacity-100 transition-opacity p-3 flex flex-col justify-end text-white text-[10px]">
                  <p className="font-serif font-bold text-xs text-white line-clamp-1">{prod.name}</p>
                  <p className="text-[#B5A695] uppercase font-semibold tracking-wider text-[9px] mt-0.5">{prod.categoryName}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION I: BRAND STORY & CRAFTSMANSHIP */}
      <section className="py-20 bg-[#FFFFFF] border-b border-[#B5A695]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.25em] text-[#75695D] block">
                THE TOFIQ PROMISE
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#383631]">
                Master Woodcraft, Built to Endure.
              </h2>
              <div className="space-y-4 text-xs sm:text-sm text-[#75695D] leading-relaxed">
                <p>
                  At TOFIQ Furniture, we believe true luxury lies in authentic materials and timeless craftsmanship. Our collections are shaped by seasoned solid sheesham and teak timbers, traditional mortise joinery, hand-embossed brass sheets, and colorful ceramic tile inlays.
                </p>
                <p>
                  We design furniture that anchors everyday life with presence and character — pieces that become cherished family heirlooms rather than temporary seasonal decor.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="p-4 bg-[#FAF9F5] border border-[#B5A695]/30">
                  <ShieldCheck className="w-5 h-5 text-[#B5A695] mb-2" />
                  <h4 className="font-serif font-bold text-sm text-[#383631]">100% Solid Timber</h4>
                  <p className="text-[11px] text-[#75695D] mt-1">Seasoned sheesham & teakwoods, zero synthetic particle board.</p>
                </div>
                <div className="p-4 bg-[#FAF9F5] border border-[#B5A695]/30">
                  <Sparkles className="w-5 h-5 text-[#B5A695] mb-2" />
                  <h4 className="font-serif font-bold text-sm text-[#383631]">Artisan Inlays</h4>
                  <p className="text-[11px] text-[#75695D] mt-1">Hand-beaten brass, ceramic tiles, and hand-chiseled relief work.</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 bg-[#FAF9F5] border border-[#B5A695]/40 p-6 sm:p-10 text-center space-y-6">
              <div className="w-16 h-16 mx-auto rounded-full bg-[#FFFFFF] flex items-center justify-center border border-[#B5A695]/40 shadow-xs">
                <MapPin className="w-7 h-7 text-[#B5A695]" />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#75695D] block">Visit Our Showroom</span>
              <h3 className="font-serif text-2xl font-bold text-[#383631]">{siteConfig.brandName}</h3>
              <p className="text-xs text-[#75695D] max-w-sm mx-auto leading-relaxed">
                {siteConfig.shopAddress}
              </p>
              <p className="text-xs text-[#383631] font-semibold">{siteConfig.businessHours}</p>
              <div className="pt-2 flex justify-center gap-3">
                <a
                  href={getDirectionsLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-2.5 bg-[#383631] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#75695D] transition-colors"
                >
                  Get Driving Directions
                </a>
                {siteConfig.whatsappNumber && (
                  <a
                    href={getWhatsAppLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-2.5 bg-[#25D366] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#1EBE5D] transition-colors flex items-center"
                  >
                    <MessageCircle className="w-3.5 h-3.5 mr-1 fill-current" />
                    <span>WhatsApp</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION J: NEWSLETTER */}
      <section className="py-16 bg-[#FAF9F5]">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center space-y-4">
          <span className="text-[10px] font-bold tracking-[0.25em] uppercase text-[#75695D] block">
            EXCLUSIVE ACQUISITIONS
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#383631]">
            Stay Connected With TOFIQ
          </h2>
          <p className="text-xs sm:text-sm text-[#75695D]">
            Receive private showroom previews of newly crafted living room suites, maharaja jhulas, and bespoke architectural carvings.
          </p>

          {newsletterSubmitted ? (
            <div className="p-4 bg-[#EAE7E0] border border-[#B5A695]/40 text-xs text-[#383631] flex items-center justify-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-[#383631]" />
              <span>Thank you! Your email is registered for TOFIQ Showroom updates.</span>
            </div>
          ) : (
            <form onSubmit={handleNewsletter} className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto pt-2">
              <input
                type="email"
                required
                placeholder="Enter your email address"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                className="flex-1 bg-[#FFFFFF] border border-[#B5A695]/40 px-4 py-3 text-xs text-[#383631] placeholder-[#75695D]/60 focus:outline-none focus:border-[#383631]"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-[#383631] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#75695D] transition-colors"
              >
                Join Guestlist
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
};
