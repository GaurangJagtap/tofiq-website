import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { 
  ArrowRight, 
  MessageCircle, 
  ChevronRight, 
  ShieldCheck, 
  Clock, 
  Factory, 
  Wrench, 
  Sparkles,
  Compass,
  Layers,
  ChevronLeft
} from "lucide-react";
import { 
  siteConfig, 
  getWhatsAppLink, 
  getServiceWhatsAppLink 
} from "../config/siteConfig";
import { 
  products, 
  getFeaturedProducts, 
  getLivingRoomProducts,
  getModularProducts
} from "../data/products";
import { ProductCard } from "../components/product/ProductCard";
import { useSeo } from "../hooks/useSeo";

export const Home: React.FC = () => {
  useSeo({
    title: "Handcrafted Wood Elegance — Sheesham & Shisham Wood Antique Furniture | Creaticity Mall, Pune",
    description:
      "Visit Handcrafted Wood Elegance (Hand Crafted Wood Elegance) at Creaticity Mall, Yerawada, Pune. Heirloom Sheesham (Shisham) & Teak wood antique furniture, hand-carved sofas, brass-inlaid TV units, Maharaja jhulas & custom furniture with a 10-year warranty.",
    canonicalPath: "/",
    keywords:
      "Handcrafted Wood Elegance, HandCrafted Wood Elegance, Hand Crafted Wood Elegance, Sheesham wood furniture Pune, Shisham wood furniture, antique furniture Pune, Creaticity Mall Yerawada furniture",
  });

  const livingRoomProducts = getLivingRoomProducts();
  const featuredProducts = getFeaturedProducts();
  const modularProducts = getModularProducts();
  const navigate = useNavigate();

  // Screen size check for mobile vs desktop carousel presentation
  const [isMobile, setIsMobile] = useState<boolean>(() => 
    typeof window !== "undefined" ? window.innerWidth < 1024 : false
  );

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Carousel 1 Slide Index
  const [carouselIndex, setCarouselIndex] = useState(0);
  const maxSlide1 = isMobile 
    ? Math.max(0, featuredProducts.length - 1) 
    : Math.max(0, featuredProducts.length - 3);

  // Carousel 2 Slide Index (Living Room)
  const [livingIndex, setLivingIndex] = useState(0);
  const maxSlide2 = isMobile 
    ? Math.max(0, livingRoomProducts.length - 1) 
    : Math.max(0, livingRoomProducts.length - 3);

  // Auto-Slide Continuous Timer for Carousel 1 (Moves right-to-left)
  useEffect(() => {
    const timer = setInterval(() => {
      setCarouselIndex((prev) => (prev >= maxSlide1 ? 0 : prev + 1));
    }, 4500);
    return () => clearInterval(timer);
  }, [maxSlide1]);

  // Auto-Slide Continuous Timer for Carousel 2 (Moves right-to-left)
  useEffect(() => {
    const timer = setInterval(() => {
      setLivingIndex((prev) => (prev >= maxSlide2 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, [maxSlide2]);

  // Touch Swipe Handlers for Carousel 1
  const [touchStart1, setTouchStart1] = useState<number | null>(null);
  const handleTouchStart1 = (e: React.TouchEvent) => {
    setTouchStart1(e.targetTouches[0].clientX);
  };
  const handleTouchEnd1 = (e: React.TouchEvent) => {
    if (touchStart1 === null) return;
    const touchEnd = e.changedTouches[0].clientX;
    const diff = touchStart1 - touchEnd;
    if (diff > 40) {
      // Swiped Left -> Next item
      setCarouselIndex((prev) => (prev < maxSlide1 ? prev + 1 : 0));
    } else if (diff < -40) {
      // Swiped Right -> Prev item
      setCarouselIndex((prev) => (prev > 0 ? prev - 1 : maxSlide1));
    }
    setTouchStart1(null);
  };

  // Touch Swipe Handlers for Carousel 2
  const [touchStart2, setTouchStart2] = useState<number | null>(null);
  const handleTouchStart2 = (e: React.TouchEvent) => {
    setTouchStart2(e.targetTouches[0].clientX);
  };
  const handleTouchEnd2 = (e: React.TouchEvent) => {
    if (touchStart2 === null) return;
    const touchEnd = e.changedTouches[0].clientX;
    const diff = touchStart2 - touchEnd;
    if (diff > 40) {
      // Swiped Left -> Next item
      setLivingIndex((prev) => (prev < maxSlide2 ? prev + 1 : 0));
    } else if (diff < -40) {
      // Swiped Right -> Prev item
      setLivingIndex((prev) => (prev > 0 ? prev - 1 : maxSlide2));
    }
    setTouchStart2(null);
  };

  return (
    <div className="bg-[#FAF8F5] min-h-screen text-[#383631]">

      {/* ========================================================================= */}
      {/* 1. HERO SHOWROOM BANNER WITH BESPOKE BACKGROUND IMAGE                     */}
      {/* ========================================================================= */}
      <section className="relative overflow-hidden min-h-[620px] lg:min-h-[720px] flex items-center justify-center">
        {/* Bespoke Luxury Showroom Background Image with Soft Vignette */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url('/showroom-bg.jpg')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#FAF8F5]/95 via-[#FAF8F5]/80 to-[#FAF8F5]/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#FAF8F5] via-transparent to-transparent opacity-80" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 w-full">
          <div className="max-w-2xl space-y-6">
            <div className="inline-flex items-center space-x-2 text-[11px] font-bold tracking-[0.28em] uppercase text-[#75695D]">
              <span className="w-8 h-px bg-[#B5A695]"></span>
              <span>HANDCRAFTED WOOD ELEGANCE • CREATICITY MALL, PUNE</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold text-[#383631] tracking-tight leading-[1.1]">
              Crafted with Character. <br />
              <span className="italic font-normal font-serif text-[#75695D]">Designed to Last.</span>
            </h1>

            <p className="text-sm sm:text-base text-[#5C534A] leading-relaxed max-w-xl font-normal">
              Welcome to <strong>HandCrafted Wood Elegance</strong> at Lower Ground Floor, Creaticity Mall, Ishanya Mall Rd, Yerawada, Pune. Explore solid Sheesham (Shisham) and Teak wood antique furniture, brass-inlaid TV consoles, haveli armoires, and royal swings built in our own workshop with a 10-year warranty.
            </p>

            <div className="pt-4 flex flex-wrap gap-4 items-center">
              <Link
                to="/shop"
                className="inline-flex items-center justify-center px-8 py-4 bg-[#383631] text-white text-xs font-bold uppercase tracking-widest hover:bg-[#75695D] transition-all shadow-md hover:shadow-xl hover:-translate-y-0.5 duration-300"
              >
                <span>Explore All Creations</span>
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>

              <a
                href={getWhatsAppLink("Hello Mr. Tofik Ali, I visited your HandCrafted Wood Elegance showroom website and would like to enquire about your furniture collection.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-7 py-4 bg-[#25D366] text-white text-xs font-bold uppercase tracking-widest hover:bg-[#1EBE5D] transition-colors shadow-sm"
              >
                <MessageCircle className="w-4 h-4 mr-2 fill-current" />
                <span>WhatsApp Concierge</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. THREE MAJOR PIECES — GRAND ZIG-ZAG HERO SHOWCASE (Zero Boxy Borders)   */}
      {/* ========================================================================= */}
      <section className="py-16 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24 lg:space-y-32">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.28em] text-[#75695D] block mb-2">
            SIGNATURE SHOWROOM HIGHLIGHTS
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#383631]">
            Masterpieces of the Collection
          </h2>
          <div className="w-16 h-0.5 bg-[#B5A695] mx-auto mt-4" />
        </div>

        {/* PIECE 1: Towards the Right (Living Room Carved Sheesham Sofa Suite) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <div className="lg:col-span-5 space-y-5">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#B5A695] block">
              PIECE I • LIVING ROOM CENTERPIECE
            </span>
            <h3 className="font-serif text-3xl sm:text-4xl font-bold text-[#383631] leading-tight">
              Artisan Hand-Carved Sheesham Wood Sofa Suite
            </h3>
            <p className="text-sm text-[#75695D] leading-relaxed">
              Deep, relief-carved floral crestings contoured in solid Indian rosewood timber. Every joint is shaped by master craftsmen in our manufacturing facility, providing monumental poise and heirloom durability.
            </p>
            <div className="pt-2 flex items-center space-x-6">
              <Link
                to="/product/sheesham-wood-carved-sofa"
                className="inline-flex items-center text-xs font-bold uppercase tracking-widest text-[#383631] hover:text-[#B5A695] transition-colors"
              >
                <span>View Piece Details</span>
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </div>
          </div>

          <div 
            onClick={() => navigate('/product/sheesham-wood-carved-sofa')}
            className="lg:col-span-7 group cursor-pointer overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-500"
          >
            <div className="relative aspect-16/10 overflow-hidden bg-transparent">
              <img
                src="/furniture/Sofa/gemini-2.5-flash-image_Create_a_premium_photorealistic_interior_lifestyle_photograph_featuring_this_tra-0.jpg.jpeg"
                alt="Artisan Hand-Carved Sheesham Wood Sofa"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
              />
            </div>
          </div>
        </div>

        {/* PIECE 2: Towards the Left (Grand 72-Inch Brass TV Media Console) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <div 
            onClick={() => navigate('/product/tv-unit-shisham-wood-brass-design-72')}
            className="lg:col-span-7 lg:order-1 group cursor-pointer overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-500"
          >
            <div className="relative aspect-16/10 overflow-hidden bg-transparent">
              <img
                src="/furniture/TV unit/TV unit shisham wood brass design 72x24x16.png"
                alt="Grand Sheesham Wood TV Console with Hand-Embossed Brass"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
              />
            </div>
          </div>

          <div className="lg:col-span-5 lg:order-2 space-y-5">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#B5A695] block">
              PIECE II • ARCHITECTURAL MEDIA UNIT
            </span>
            <h3 className="font-serif text-3xl sm:text-4xl font-bold text-[#383631] leading-tight">
              Grand Sheesham Wood TV Console (72x24x16")
            </h3>
            <p className="text-sm text-[#75695D] leading-relaxed">
              Spanning 6 feet in seasoned Sheesham hardwood, this entertainment console is adorned with hand-hammered brass repoussé panels, arched haveli openings, and concealed wire pass-throughs.
            </p>
            <div className="pt-2 flex items-center space-x-6">
              <Link
                to="/product/tv-unit-shisham-wood-brass-design-72"
                className="inline-flex items-center text-xs font-bold uppercase tracking-widest text-[#383631] hover:text-[#B5A695] transition-colors"
              >
                <span>View Piece Details</span>
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </div>
          </div>
        </div>

        {/* PIECE 3: Towards the Right Again (Maharaja Royal Sheesham Jhula) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <div className="lg:col-span-5 space-y-5">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#B5A695] block">
              PIECE III • REGAL HAVELI COURTYARD
            </span>
            <h3 className="font-serif text-3xl sm:text-4xl font-bold text-[#383631] leading-tight">
              Maharaja Royal Sheesham Jhula (94x46x87")
            </h3>
            <p className="text-sm text-[#75695D] leading-relaxed">
              A majestic freestanding indoor swing crafted with full floral architrave carvings and suspended by heavy, solid cast-brass chains. Built to be an heirloom focal point for generations.
            </p>
            <div className="pt-2 flex items-center space-x-6">
              <Link
                to="/product/maharaja-jhula-shisham-wood-full-carving"
                className="inline-flex items-center text-xs font-bold uppercase tracking-widest text-[#383631] hover:text-[#B5A695] transition-colors"
              >
                <span>View Piece Details</span>
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </div>
          </div>

          <div 
            onClick={() => navigate('/product/maharaja-jhula-shisham-wood-full-carving')}
            className="lg:col-span-7 group cursor-pointer overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-500"
          >
            <div className="relative aspect-16/10 overflow-hidden bg-transparent">
              <img
                src="/furniture/Jhula/Maharaja jhula shisham wood full carving design brass chain Size length 94 inch depth 46 inch height 87 inch.png"
                alt="Maharaja Royal Sheesham Jhula"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. LIVE AUTO-SLIDING CAROUSEL #1: FEATURED CREATIONS (Right to Left)       */}
      {/* ========================================================================= */}
      <section className="py-20 bg-white border-y border-[#B5A695]/20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#75695D] block mb-1">
                CURATED SHOWROOM HIGHLIGHTS
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#383631]">
                Featured Showroom Pieces
              </h2>
            </div>

            {/* Slider Controls */}
            <div className="flex items-center space-x-3">
              <button
                type="button"
                onClick={() => setCarouselIndex((prev) => (prev > 0 ? prev - 1 : maxSlide1))}
                className="p-3 border border-[#383631] text-[#383631] hover:bg-[#383631] hover:text-white transition-colors cursor-pointer"
                aria-label="Previous pieces"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => setCarouselIndex((prev) => (prev < maxSlide1 ? prev + 1 : 0))}
                className="p-3 border border-[#383631] text-[#383631] hover:bg-[#383631] hover:text-white transition-colors cursor-pointer"
                aria-label="Next pieces"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Smooth Sliding Viewport */}
          <div 
            className="overflow-hidden touch-pan-y"
            onTouchStart={handleTouchStart1}
            onTouchEnd={handleTouchEnd1}
          >
            <div 
              className="flex transition-transform duration-700 ease-in-out lg:gap-6"
              style={{ 
                transform: isMobile 
                  ? `translateX(-${carouselIndex * 100}%)` 
                  : `translateX(-${carouselIndex * (100 / 3 + 0.8)}%)` 
              }}
            >
              {featuredProducts.map((product) => (
                <div key={product.id} className="w-full lg:w-[calc(33.333%-16px)] shrink-0 px-2 lg:px-0">
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. BRAND TRUST & CRAFTSMANSHIP INFORMATION SECTION                        */}
      {/* ========================================================================= */}
      <section className="py-20 lg:py-24 bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="space-y-3">
              <div className="w-12 h-12 bg-[#383631] text-white flex items-center justify-center">
                <Clock className="w-6 h-6 text-[#B5A695]" />
              </div>
              <h3 className="font-serif font-bold text-xl text-[#383631]">10+ Years Experience</h3>
              <p className="text-xs text-[#75695D] leading-relaxed">
                Over a decade of dedicated craftsmanship led by proprietor Mr. Tofik Ali, creating timeless furniture for distinguished homes.
              </p>
            </div>

            <div className="space-y-3">
              <div className="w-12 h-12 bg-[#383631] text-white flex items-center justify-center">
                <Factory className="w-6 h-6 text-[#B5A695]" />
              </div>
              <h3 className="font-serif font-bold text-xl text-[#383631]">Own Manufacturing</h3>
              <p className="text-xs text-[#75695D] leading-relaxed">
                In-house production facility ensuring meticulous timber seasoning, hand-carving precision, and premium durable finishes.
              </p>
            </div>

            <div className="space-y-3">
              <div className="w-12 h-12 bg-[#383631] text-white flex items-center justify-center">
                <Wrench className="w-6 h-6 text-[#B5A695]" />
              </div>
              <h3 className="font-serif font-bold text-xl text-[#383631]">Custom Solutions</h3>
              <p className="text-xs text-[#75695D] leading-relaxed">
                Every piece can be customized according to your space measurements, room layout, and individual wood preferences.
              </p>
            </div>

            <div className="space-y-3">
              <div className="w-12 h-12 bg-[#383631] text-white flex items-center justify-center">
                <ShieldCheck className="w-6 h-6 text-[#B5A695]" />
              </div>
              <h3 className="font-serif font-bold text-xl text-[#383631]">10-Year Warranty</h3>
              <p className="text-xs text-[#75695D] leading-relaxed">
                We stand behind our solid timber joinery with an assured 10-year structural warranty on all Sheesham and Teak wood creations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 5. LIVE AUTO-SLIDING CAROUSEL #2: LIVING ROOM (Right to Left)             */}
      {/* ========================================================================= */}
      <section className="py-20 bg-white border-y border-[#B5A695]/20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#75695D] block mb-1">
                LIVING ROOM LOUNGE
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#383631]">
                Living Room & Credenza Suites
              </h2>
            </div>

            {/* Slider Controls */}
            <div className="flex items-center space-x-3">
              <button
                type="button"
                onClick={() => setLivingIndex((prev) => (prev > 0 ? prev - 1 : maxSlide2))}
                className="p-3 border border-[#383631] text-[#383631] hover:bg-[#383631] hover:text-white transition-colors cursor-pointer"
                aria-label="Previous living room pieces"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => setLivingIndex((prev) => (prev < maxSlide2 ? prev + 1 : 0))}
                className="p-3 border border-[#383631] text-[#383631] hover:bg-[#383631] hover:text-white transition-colors cursor-pointer"
                aria-label="Next living room pieces"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Smooth Sliding Viewport */}
          <div 
            className="overflow-hidden touch-pan-y"
            onTouchStart={handleTouchStart2}
            onTouchEnd={handleTouchEnd2}
          >
            <div 
              className="flex transition-transform duration-700 ease-in-out lg:gap-6"
              style={{ 
                transform: isMobile 
                  ? `translateX(-${livingIndex * 100}%)` 
                  : `translateX(-${livingIndex * (100 / 3 + 0.8)}%)` 
              }}
            >
              {livingRoomProducts.map((product) => (
                <div key={product.id} className="w-full lg:w-[calc(33.333%-16px)] shrink-0 px-2 lg:px-0">
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 6. CONTINUOUS AUTO-MARQUEE STREAM (Light Luxury Background & Large Cards)  */}
      {/* ========================================================================= */}
      <section className="py-12 bg-[#F5F2EC] border-b border-[#B5A695]/30 overflow-hidden">
        <div className="relative overflow-hidden w-full">
          <div className="animate-marquee flex gap-8 items-center">
            {products.slice(0, 16).map((item, idx) => (
              <Link
                key={`stream-1-${idx}`}
                to={`/product/${item.slug}`}
                className="w-80 sm:w-96 shrink-0 group overflow-hidden bg-white border border-[#B5A695]/30 shadow-sm hover:shadow-xl transition-all duration-300 relative aspect-16/11 flex flex-col justify-end"
              >
                <img
                  src={item.images[0]}
                  alt={item.name}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-106 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                <div className="relative z-10 p-5 text-white">
                  <span className="bg-white/95 text-[#383631] text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 inline-block mb-1.5 shadow-xs">
                    {item.categoryName}
                  </span>
                  <h4 className="font-serif font-bold text-base text-white group-hover:text-[#B5A695] transition-colors line-clamp-1">
                    {item.name}
                  </h4>
                  <p className="text-[11px] text-[#EAE7E0]/90 line-clamp-1 mt-0.5">
                    {item.material || "Solid Wood"}
                  </p>
                </div>
              </Link>
            ))}
            {/* Duplicated for seamless infinite loop */}
            {products.slice(0, 16).map((item, idx) => (
              <Link
                key={`stream-2-${idx}`}
                to={`/product/${item.slug}`}
                className="w-80 sm:w-96 shrink-0 group overflow-hidden bg-white border border-[#B5A695]/30 shadow-sm hover:shadow-xl transition-all duration-300 relative aspect-16/11 flex flex-col justify-end"
              >
                <img
                  src={item.images[0]}
                  alt={item.name}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-106 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                <div className="relative z-10 p-5 text-white">
                  <span className="bg-white/95 text-[#383631] text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 inline-block mb-1.5 shadow-xs">
                    {item.categoryName}
                  </span>
                  <h4 className="font-serif font-bold text-base text-white group-hover:text-[#B5A695] transition-colors line-clamp-1">
                    {item.name}
                  </h4>
                  <p className="text-[11px] text-[#EAE7E0]/90 line-clamp-1 mt-0.5">
                    {item.material || "Solid Wood"}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 6B. MODULAR FURNITURE SHOWCASE (Kitchens, Wardrobes & Dressing Units)     */}
      {/* ========================================================================= */}
      <section className="py-20 bg-white border-b border-[#B5A695]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#75695D] block mb-1">
                TAILORED CONTEMPORARY SPACES
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#383631]">
                Modular Furniture
              </h2>
              <p className="text-xs sm:text-sm text-[#75695D] mt-2 max-w-xl">
                Custom-engineered modular kitchens, floor-to-ceiling wardrobes, and backlit vanity dressing units designed for modern everyday living.
              </p>
            </div>

            <Link
              to="/category/modular-furniture"
              className="inline-flex items-center text-xs font-bold uppercase tracking-widest text-[#383631] hover:text-[#B5A695] transition-colors shrink-0"
            >
              <span>View Modular Collection</span>
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            {modularProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 7. BESPOKE SERVICES (Custom, Modular, Interior, Made-to-Order)            */}
      {/* ========================================================================= */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.28em] text-[#75695D] block mb-2">
            SPECIALIZED SERVICES
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#383631]">
            Custom Woodwork & Interiors
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="p-8 bg-white border border-[#B5A695]/30 flex flex-col justify-between shadow-xs">
            <div>
              <Wrench className="w-6 h-6 text-[#B5A695] mb-4" />
              <h3 className="font-serif font-bold text-xl text-[#383631] mb-2">Custom Furniture</h3>
              <p className="text-xs text-[#75695D] leading-relaxed">
                Furniture designed and made according to individual customer specifications and room layouts.
              </p>
            </div>
            <div className="pt-6 mt-6 border-t border-[#EAE7E0]">
              <a
                href={getServiceWhatsAppLink("custom")}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-bold uppercase tracking-wider text-[#25D366] hover:underline"
              >
                Enquire on WhatsApp &rarr;
              </a>
            </div>
          </div>

          <div className="p-8 bg-white border border-[#B5A695]/30 flex flex-col justify-between shadow-xs">
            <div>
              <Layers className="w-6 h-6 text-[#B5A695] mb-4" />
              <h3 className="font-serif font-bold text-xl text-[#383631] mb-2">Modular Furniture</h3>
              <p className="text-xs text-[#75695D] leading-relaxed">
                Fitted storage and modular solutions undertaken for modern residential and office spaces.
              </p>
            </div>
            <div className="pt-6 mt-6 border-t border-[#EAE7E0] flex flex-col space-y-2.5">
              <Link
                to="/category/modular-furniture"
                className="text-xs font-bold uppercase tracking-wider text-[#383631] hover:text-[#B5A695] transition-colors"
              >
                Explore Modular Designs &rarr;
              </Link>
              <a
                href={getServiceWhatsAppLink("modular")}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-bold uppercase tracking-wider text-[#25D366] hover:underline"
              >
                Enquire on WhatsApp &rarr;
              </a>
            </div>
          </div>

          <div className="p-8 bg-white border border-[#B5A695]/30 flex flex-col justify-between shadow-xs">
            <div>
              <Compass className="w-6 h-6 text-[#B5A695] mb-4" />
              <h3 className="font-serif font-bold text-xl text-[#383631] mb-2">Interior Work</h3>
              <p className="text-xs text-[#75695D] leading-relaxed">
                Complete interior-related woodwork, panelling, and integrated solutions for turnkey projects.
              </p>
            </div>
            <div className="pt-6 mt-6 border-t border-[#EAE7E0]">
              <a
                href={getServiceWhatsAppLink("interior")}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-bold uppercase tracking-wider text-[#25D366] hover:underline"
              >
                Enquire on WhatsApp &rarr;
              </a>
            </div>
          </div>

          <div className="p-8 bg-white border border-[#B5A695]/30 flex flex-col justify-between shadow-xs">
            <div>
              <Sparkles className="w-6 h-6 text-[#B5A695] mb-4" />
              <h3 className="font-serif font-bold text-xl text-[#383631] mb-2">Made-to-Order</h3>
              <p className="text-xs text-[#75695D] leading-relaxed">
                Discuss exact dimensions and finish tones directly with Mr. Tofik Ali for personalized craftsmanship.
              </p>
            </div>
            <div className="pt-6 mt-6 border-t border-[#EAE7E0]">
              <a
                href={getServiceWhatsAppLink("madetoorder")}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-bold uppercase tracking-wider text-[#25D366] hover:underline"
              >
                Enquire on WhatsApp &rarr;
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 8. DIRECT SHOWROOM CALL-TO-ACTION                                         */}
      {/* ========================================================================= */}
      <section className="py-20 bg-[#383631] text-white">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-6">
          <span className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.3em] text-[#B5A695]">
            VISIT OR CONNECT
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold">
            Experience Handcrafted Timber in Person
          </h2>
          <p className="text-sm text-[#EAE7E0]/80 leading-relaxed max-w-xl mx-auto">
            Visit us at Lower Ground Floor, Creaticity Mall, Ishanya Mall Rd, Yerawada, Pune or connect directly with proprietor Mr. Tofik Ali or showroom representative Hasib Ali for real-time video tours, wood polish samples, and tailored quotes.
          </p>
          <div className="pt-4 flex flex-wrap justify-center gap-4">
            <a
              href={`tel:${siteConfig.phoneNumber}`}
              className="px-8 py-4 bg-white text-[#383631] text-xs font-bold uppercase tracking-widest hover:bg-[#FAF8F5] transition-colors"
            >
              Call Mr. Tofik Ali ({siteConfig.phoneDisplay})
            </a>
            <a
              href={`tel:${siteConfig.secondaryPhoneNumber}`}
              className="px-8 py-4 bg-transparent border border-white text-white text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-[#383631] transition-colors"
            >
              Call Hasib Ali ({siteConfig.secondaryPhoneDisplay})
            </a>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 9. OWNER & PROPRIETOR TRUST SECTION — MR. TOFIK ALI                       */}
      {/* ========================================================================= */}
      <section className="py-20 lg:py-24 bg-[#FAF8F5] border-t border-[#B5A695]/25">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            {/* Proprietor Portrait */}
            <div className="lg:col-span-5">
              <div className="relative max-w-sm lg:max-w-full mx-auto overflow-hidden shadow-xl border border-[#B5A695]/30 bg-white p-3">
                <div className="aspect-[1792/1924] overflow-hidden bg-[#F5F3EE]">
                  <img
                    src="/founder-tofiq-ali.png"
                    alt="Mr. Tofik Ali — Founder & Proprietor, HandCrafted Wood Elegance"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="pt-4 pb-1 px-2 flex items-center justify-between border-t border-[#EAE7E0] mt-3">
                  <div>
                    <p className="font-serif font-bold text-lg text-[#383631]">Mr. Tofik Ali</p>
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#75695D]">
                      Founder &amp; Master Proprietor
                    </p>
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-widest px-3 py-1 bg-[#383631] text-white">
                    10+ Yrs Exp
                  </span>
                </div>
              </div>
            </div>

            {/* Founder Promise & Trust Narrative */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <span className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.28em] text-[#B5A695] block">
                  DIRECT FROM OUR WORKSHOP TO YOUR HOME
                </span>
                <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#383631] leading-tight">
                  Craftsmanship Backed by Personal Accountability
                </h2>
              </div>

              <div className="space-y-4 text-sm text-[#5C534A] leading-relaxed">
                <p>
                  With over <strong>10 years of dedicated manufacturing expertise</strong>, proprietor <strong>Mr. Tofik Ali</strong> personally oversees timber selection, seasoning, hand-carving, and final polishing across our entire showroom collection.
                </p>
                <p>
                  Because every Sheesham and Teak creation is crafted in our <strong>own in-house workshop</strong> without middlemen, you work directly with the maker—ensuring genuine solid wood integrity, honest pricing, and full customization tailored to your home’s exact measurements.
                </p>
              </div>

              {/* Three Founder Guarantees */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-[#B5A695]/25">
                <div className="pt-2">
                  <p className="font-serif font-bold text-base text-[#383631]">100% Solid Timber</p>
                  <p className="text-xs text-[#75695D] mt-0.5">Seasoned Indian Sheesham &amp; Teak wood only</p>
                </div>
                <div className="pt-2">
                  <p className="font-serif font-bold text-base text-[#383631]">Own Manufacturing</p>
                  <p className="text-xs text-[#75695D] mt-0.5">Crafted in-house with direct artisan oversight</p>
                </div>
                <div className="pt-2">
                  <p className="font-serif font-bold text-base text-[#383631]">10-Year Warranty</p>
                  <p className="text-xs text-[#75695D] mt-0.5">Written assurance on structural durability</p>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-4 items-center">
                <a
                  href={getWhatsAppLink("Hello Mr. Tofik Ali, I would like to discuss custom furniture or enquire about a showroom piece.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-7 py-3.5 bg-[#25D366] text-white text-xs font-bold uppercase tracking-widest hover:bg-[#1EBE5D] transition-colors shadow-sm"
                >
                  <MessageCircle className="w-4 h-4 mr-2 fill-current" />
                  <span>Message Mr. Tofik Ali</span>
                </a>
                <Link
                  to="/about"
                  className="inline-flex items-center px-6 py-3.5 border border-[#383631] text-[#383631] text-xs font-bold uppercase tracking-widest hover:bg-[#383631] hover:text-white transition-colors"
                >
                  <span>Read Our Workshop Story</span>
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};
