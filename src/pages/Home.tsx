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
  Armchair,
  Clock,
  Factory,
  Wrench,
  Layers,
  Compass,
  TreePine
} from "lucide-react";
import { 
  siteConfig, 
  getWhatsAppLink, 
  getDirectionsLink, 
  getServiceWhatsAppLink 
} from "../config/siteConfig";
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
      {/* ========================================================================= */}
      {/* SECTION B: MAIN HERO BANNER (Ashley Furniture Showroom Editorial)         */}
      {/* ========================================================================= */}
      <section className="relative overflow-hidden bg-[#FAF9F5] border-b border-[#B5A695]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Text Side */}
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center space-x-2 text-[10px] sm:text-xs font-bold tracking-[0.25em] uppercase text-[#75695D]">
                <span className="w-8 h-px bg-[#B5A695]"></span>
                <span>PROPRIETOR: {siteConfig.proprietor.toUpperCase()}</span>
              </div>
              <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold text-[#383631] tracking-tight leading-[1.15]">
                Timeless Living. <br />
                <span className="italic font-normal font-serif">Artisan Craft.</span>
              </h1>
              <p className="text-sm sm:text-base text-[#75695D] font-normal leading-relaxed max-w-xl">
                Bespoke Sheesham and Teak wood furniture, hand-carved living room suites, and custom architectural designs built with our own manufacturing and backed by a 10-year warranty.
              </p>
              <div className="pt-2 flex flex-col sm:flex-row gap-4">
                <Link
                  to="/shop?room=living"
                  className="inline-flex items-center justify-center px-8 py-4 bg-[#383631] text-white text-xs font-bold uppercase tracking-widest hover:bg-[#75695D] transition-all shadow-md hover:shadow-lg"
                >
                  <span>EXPLORE LIVING ROOM</span>
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
                <a
                  href={getServiceWhatsAppLink("custom")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-8 py-4 bg-[#25D366] text-white text-xs font-bold uppercase tracking-widest hover:bg-[#1EBE5D] transition-colors shadow-sm"
                >
                  <MessageCircle className="w-4 h-4 mr-2 fill-current" />
                  <span>CUSTOM FURNITURE ORDER</span>
                </a>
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
                  <span className="text-[9px] uppercase tracking-widest text-[#75695D] font-bold">Own Manufacturing</span>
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

      {/* ========================================================================= */}
      {/* SECTION 2: BRAND TRUST & CREDIBILITY (Core Strengths)                     */}
      {/* ========================================================================= */}
      <section className="py-12 bg-[#FFFFFF] border-b border-[#B5A695]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Strength 1: 10+ Years Experience */}
            <div className="p-6 bg-[#FAF9F5] border border-[#B5A695]/30 flex items-start space-x-4 shadow-2xs">
              <div className="w-12 h-12 rounded-full bg-[#FFFFFF] border border-[#B5A695]/40 flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5 text-[#B5A695]" />
              </div>
              <div>
                <span className="font-serif font-bold text-lg text-[#383631] block">10+ Years Experience</span>
                <p className="text-xs text-[#75695D] mt-1 leading-relaxed">
                  Over a decade of seasoned woodwork mastery led by proprietor Mr. Tofik Ali.
                </p>
              </div>
            </div>

            {/* Strength 2: Own Manufacturing */}
            <div className="p-6 bg-[#FAF9F5] border border-[#B5A695]/30 flex items-start space-x-4 shadow-2xs">
              <div className="w-12 h-12 rounded-full bg-[#FFFFFF] border border-[#B5A695]/40 flex items-center justify-center shrink-0">
                <Factory className="w-5 h-5 text-[#B5A695]" />
              </div>
              <div>
                <span className="font-serif font-bold text-lg text-[#383631] block">Own Manufacturing</span>
                <p className="text-xs text-[#75695D] mt-1 leading-relaxed">
                  In-house workshop ensuring strict quality control from raw timber to finished polish.
                </p>
              </div>
            </div>

            {/* Strength 3: Custom Solutions */}
            <div className="p-6 bg-[#FAF9F5] border border-[#B5A695]/30 flex items-start space-x-4 shadow-2xs">
              <div className="w-12 h-12 rounded-full bg-[#FFFFFF] border border-[#B5A695]/40 flex items-center justify-center shrink-0">
                <Wrench className="w-5 h-5 text-[#B5A695]" />
              </div>
              <div>
                <span className="font-serif font-bold text-lg text-[#383631] block">Custom Solutions</span>
                <p className="text-xs text-[#75695D] mt-1 leading-relaxed">
                  Furniture made-to-order according to individual customer specifications and room layouts.
                </p>
              </div>
            </div>

            {/* Strength 4: 10-Year Warranty */}
            <div className="p-6 bg-[#FAF9F5] border border-[#B5A695]/30 flex items-start space-x-4 shadow-2xs">
              <div className="w-12 h-12 rounded-full bg-[#FFFFFF] border border-[#B5A695]/40 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5 text-[#B5A695]" />
              </div>
              <div>
                <span className="font-serif font-bold text-lg text-[#383631] block">10-Year Warranty</span>
                <p className="text-xs text-[#75695D] mt-1 leading-relaxed">
                  Long-term structural confidence and peace of mind on all seasoned solid wood creations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION C: LIVING ROOM / LOUNGE EXPERIENCE (TOP PRIORITY SHOWCASE)       */}
      {/* ========================================================================= */}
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

          {/* Top Feature: Full-Width Asymmetrical Editorial Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16 items-center">
            <div className="lg:col-span-8 rounded-3xl overflow-hidden bg-[#221F1D] border border-[#383631]/20 p-6 sm:p-10 relative group shadow-xl">
              <div 
                className="absolute inset-0 bg-cover bg-center blur-2xl opacity-40 scale-110 pointer-events-none"
                style={{ backgroundImage: `url('/furniture/TV unit/TV unit shisham wood brass design 72x24x16.png')` }}
              />
              <div className="relative aspect-16/9 overflow-hidden mb-6 flex items-center justify-center p-2">
                <img
                  src="/furniture/TV unit/TV unit shisham wood brass design 72x24x16.png"
                  alt="72-inch Sheesham Wood TV Console with Brass Design"
                  className="w-full h-full object-contain drop-shadow-2xl group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="relative z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-white">
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-[#B5A695]">Featured Entertainment Centerpiece</span>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-white mt-1">Grand Sheesham Wood TV Console (72x24x16\")</h3>
                  <p className="text-xs text-[#EAE7E0]/85 mt-1">Solid sheesham timber paired with hand-embossed brass sheets.</p>
                </div>
                <Link
                  to="/product/tv-unit-shisham-wood-brass-design-72"
                  className="inline-flex items-center px-6 py-2.5 bg-white text-[#383631] text-xs font-bold uppercase tracking-wider hover:bg-[#FAF9F5] transition-colors shrink-0 rounded-full shadow-md"
                >
                  <span>Explore Piece</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-4 rounded-3xl overflow-hidden bg-[#221F1D] border border-[#383631]/20 p-6 sm:p-8 flex flex-col justify-between h-full shadow-xl relative group">
              <div 
                className="absolute inset-0 bg-cover bg-center blur-2xl opacity-40 scale-110 pointer-events-none"
                style={{ backgroundImage: `url('/furniture/Jhula/Maharaja jhula shisham wood full carving design brass chain Size length 94 inch depth 46 inch height 87 inch.png')` }}
              />
              <div className="relative z-10 text-white">
                <span className="text-[10px] uppercase font-bold tracking-widest text-[#B5A695]">Regal Courtyard Luxury</span>
                <h3 className="font-serif text-xl font-bold text-white mt-1">Maharaja Royal Sheesham Jhula</h3>
                <p className="text-xs text-[#EAE7E0]/85 mt-2 leading-relaxed">
                  Monumental 94-inch freestanding swing with full artisan hand-carvings and heavy solid brass link suspension chains.
                </p>
                <div className="aspect-4/3 my-4 overflow-hidden p-2 flex items-center justify-center">
                  <img
                    src="/furniture/Jhula/Maharaja jhula shisham wood full carving design brass chain Size length 94 inch depth 46 inch height 87 inch.png"
                    alt="Maharaja Royal Sheesham Jhula"
                    className="w-full h-full object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
              <Link
                to="/product/maharaja-jhula-shisham-wood-full-carving"
                className="relative z-10 block text-center py-2.5 bg-white/10 hover:bg-white text-white hover:text-[#383631] border border-white/20 text-xs font-bold uppercase tracking-wider rounded-full transition-all duration-300"
              >
                View Maharaja Jhula Details
              </Link>
            </div>
          </div>

          {/* Living Room Seating & Credenzas Multi-Grid */}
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

          {/* Living Room Call-to-Action Bar */}
          <div className="p-8 bg-[#FAF9F5] border border-[#B5A695]/40 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-1 text-center md:text-left">
              <h4 className="font-serif text-xl font-bold text-[#383631]">Need Assistance Furnishing Your Living Space?</h4>
              <p className="text-xs text-[#75695D]">Speak directly with Mr. Tofik Ali for custom dimensions, wood selections, and live videos.</p>
            </div>
            <div className="flex gap-3 shrink-0">
              <a
                href={getWhatsAppLink("Hello Mr. Tofik Ali, I would like guidance on living room furniture for my home.")}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-[#25D366] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#1EBE5D] transition-colors flex items-center"
              >
                <MessageCircle className="w-4 h-4 mr-1.5 fill-current" />
                <span>WhatsApp Mr. Tofik Ali</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 4: CRAFTSMANSHIP & WOOD SPECIALITIES (Sheesham & Teak Wood)       */}
      {/* ========================================================================= */}
      <section className="py-20 bg-[#FAF9F5] border-b border-[#B5A695]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.25em] text-[#75695D] mb-2 block">
              MATERIAL EXCELLENCE
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#383631]">
              Crafted with Character. Designed to Last.
            </h2>
            <p className="text-sm sm:text-base text-[#75695D] mt-3 leading-relaxed">
              Our workshop focuses on seasoned natural hardwoods, pairing the distinctive depth of Indian Sheesham and Teak wood with intricate hand-embossed brass and hand-carved relief art.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Speciality 1: Sheesham Wood */}
            <div className="rounded-3xl overflow-hidden bg-[#221F1D] border border-[#383631]/20 p-6 shadow-xl flex flex-col justify-between text-white relative group">
              <div 
                className="absolute inset-0 bg-cover bg-center blur-2xl opacity-40 scale-110 pointer-events-none"
                style={{ backgroundImage: `url('/furniture/Cabinet/Cabinets brass design Shisham wood Size 78 inch length 36 inch height 16 inch depth.png')` }}
              />
              <div className="relative z-10">
                <div className="aspect-4/3 mb-4 p-2 flex items-center justify-center overflow-hidden">
                  <img
                    src="/furniture/Cabinet/Cabinets brass design Shisham wood Size 78 inch length 36 inch height 16 inch depth.png"
                    alt="Sheesham Wood Cabinet"
                    className="w-full h-full object-contain drop-shadow-xl hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="flex items-center space-x-2 text-xs font-bold text-[#B5A695] uppercase tracking-wider mb-1">
                  <TreePine className="w-4 h-4" />
                  <span>Workshop Speciality</span>
                </div>
                <h3 className="font-serif font-bold text-xl text-white">Sheesham Wood</h3>
                <p className="text-xs text-[#EAE7E0]/85 mt-2 leading-relaxed">
                  Celebrated for its dramatic grain patterns, rich honey-to-chestnut tones, and high density, our seasoned Sheesham wood creations form the backbone of our living and dining ranges.
                </p>
              </div>
              <div className="relative z-10 pt-4 mt-4 border-t border-white/15">
                <Link to="/shop?search=shisham" className="text-xs font-bold uppercase tracking-wider text-[#EAE7E0] hover:text-white transition-colors">
                  View Sheesham Designs &rarr;
                </Link>
              </div>
            </div>

            {/* Speciality 2: Teak Wood */}
            <div className="rounded-3xl overflow-hidden bg-[#221F1D] border border-[#383631]/20 p-6 shadow-xl flex flex-col justify-between text-white relative group">
              <div 
                className="absolute inset-0 bg-cover bg-center blur-2xl opacity-40 scale-110 pointer-events-none"
                style={{ backgroundImage: `url('/furniture/Crockery unit/Crockery unit brass design Teak wood Size 72 inch height 36 inch length 16 inch depth.png')` }}
              />
              <div className="relative z-10">
                <div className="aspect-4/3 mb-4 p-2 flex items-center justify-center overflow-hidden">
                  <img
                    src="/furniture/Crockery unit/Crockery unit brass design Teak wood Size 72 inch height 36 inch length 16 inch depth.png"
                    alt="Teak Wood Crockery Showcase"
                    className="w-full h-full object-contain drop-shadow-xl hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="flex items-center space-x-2 text-xs font-bold text-[#B5A695] uppercase tracking-wider mb-1">
                  <TreePine className="w-4 h-4" />
                  <span>Workshop Speciality</span>
                </div>
                <h3 className="font-serif font-bold text-xl text-white">Teak Wood</h3>
                <p className="text-xs text-[#EAE7E0]/85 mt-2 leading-relaxed">
                  Known globally for its natural oils, exceptional tensile stability, and golden luster, our Teak wood furniture provides luxurious resilience for display units and heirloom showcases.
                </p>
              </div>
              <div className="relative z-10 pt-4 mt-4 border-t border-white/15">
                <Link to="/shop?search=teak" className="text-xs font-bold uppercase tracking-wider text-[#EAE7E0] hover:text-white transition-colors">
                  View Teak Designs &rarr;
                </Link>
              </div>
            </div>

            {/* Speciality 3: Handcrafted Woodwork */}
            <div className="rounded-3xl overflow-hidden bg-[#221F1D] border border-[#383631]/20 p-6 shadow-xl flex flex-col justify-between text-white relative group">
              <div 
                className="absolute inset-0 bg-cover bg-center blur-2xl opacity-40 scale-110 pointer-events-none"
                style={{ backgroundImage: `url('/furniture/Jhula/Maharaja jhula shisham wood full carving design brass chain Size length 94 inch depth 46 inch height 87 inch.png')` }}
              />
              <div className="relative z-10">
                <div className="aspect-4/3 mb-4 p-2 flex items-center justify-center overflow-hidden">
                  <img
                    src="/furniture/Jhula/Maharaja jhula shisham wood full carving design brass chain Size length 94 inch depth 46 inch height 87 inch.png"
                    alt="Hand-Carved Woodwork"
                    className="w-full h-full object-contain drop-shadow-xl hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="flex items-center space-x-2 text-xs font-bold text-[#B5A695] uppercase tracking-wider mb-1">
                  <Sparkles className="w-4 h-4" />
                  <span>Traditional Craft</span>
                </div>
                <h3 className="font-serif font-bold text-xl text-white">Handcrafted Details</h3>
                <p className="text-xs text-[#EAE7E0]/85 mt-2 leading-relaxed">
                  Every floral cresting, contoured sofa leg, and arched frame is shaped by experienced woodcarvers in our own manufacturing facility using traditional chisels and mortise joints.
                </p>
              </div>
              <div className="relative z-10 pt-4 mt-4 border-t border-white/15">
                <Link to="/shop?search=carving" className="text-xs font-bold uppercase tracking-wider text-[#EAE7E0] hover:text-white transition-colors">
                  Explore Handcrafted &rarr;
                </Link>
              </div>
            </div>

            {/* Speciality 4: Distinctive Antique-Inspired */}
            <div className="rounded-3xl overflow-hidden bg-[#221F1D] border border-[#383631]/20 p-6 shadow-xl flex flex-col justify-between text-white relative group">
              <div 
                className="absolute inset-0 bg-cover bg-center blur-2xl opacity-40 scale-110 pointer-events-none"
                style={{ backgroundImage: `url('/furniture/TV unit/Tv unit tiles brass design shisham wood Size 60 inch length 36 inch height 16 inch depth.png')` }}
              />
              <div className="relative z-10">
                <div className="aspect-4/3 mb-4 p-2 flex items-center justify-center overflow-hidden">
                  <img
                    src="/furniture/TV unit/Tv unit tiles brass design shisham wood Size 60 inch length 36 inch height 16 inch depth.png"
                    alt="Antique-Inspired Tiles & Brass"
                    className="w-full h-full object-contain drop-shadow-xl hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="flex items-center space-x-2 text-xs font-bold text-[#B5A695] uppercase tracking-wider mb-1">
                  <Factory className="w-4 h-4" />
                  <span>Unique Aesthetic</span>
                </div>
                <h3 className="font-serif font-bold text-xl text-white">Antique Designs</h3>
                <p className="text-xs text-[#EAE7E0]/85 mt-2 leading-relaxed">
                  Rare combinations of ceramic tile inlays, repoussé brass cladding, and haveli architraves that are not commonly found in mass furniture showrooms.
                </p>
              </div>
              <div className="relative z-10 pt-4 mt-4 border-t border-white/15">
                <Link to="/shop?search=tiles" className="text-xs font-bold uppercase tracking-wider text-[#EAE7E0] hover:text-white transition-colors">
                  Explore Antique Inlays &rarr;
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 5: OUR SERVICES (Custom, Modular, Interior, Made-to-Order)       */}
      {/* ========================================================================= */}
      <section className="py-20 bg-[#FFFFFF] border-b border-[#B5A695]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.25em] text-[#75695D] mb-2 block">
              BESPOKE MANUFACTURING
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#383631]">
              Our Specialized Services
            </h2>
            <p className="text-sm sm:text-base text-[#75695D] mt-3 leading-relaxed">
              We undertake furniture orders according to individual customer specifications. From single custom statement pieces to complete home interior woodwork.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Service A: Custom Furniture */}
            <div className="p-8 bg-[#FAF9F5] border border-[#B5A695]/30 flex flex-col justify-between shadow-2xs hover:shadow-md transition-all">
              <div>
                <div className="w-12 h-12 bg-white rounded-full border border-[#B5A695]/40 flex items-center justify-center mb-5 text-[#383631]">
                  <Wrench className="w-5 h-5 text-[#B5A695]" />
                </div>
                <h3 className="font-serif font-bold text-xl text-[#383631] mb-2">Custom Furniture</h3>
                <p className="text-xs text-[#75695D] leading-relaxed">
                  Furniture designed and made according to individual customer requirements, preferences, and exact space measurements.
                </p>
              </div>
              <div className="pt-6 mt-6 border-t border-[#EAE7E0]">
                <a
                  href={getServiceWhatsAppLink("custom")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-[#25D366] hover:text-[#1EBE5D]"
                >
                  <MessageCircle className="w-4 h-4 mr-1.5 fill-current" />
                  <span>Enquire on WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Service B: Modular Furniture */}
            <div className="p-8 bg-[#FAF9F5] border border-[#B5A695]/30 flex flex-col justify-between shadow-2xs hover:shadow-md transition-all">
              <div>
                <div className="w-12 h-12 bg-white rounded-full border border-[#B5A695]/40 flex items-center justify-center mb-5 text-[#383631]">
                  <Layers className="w-5 h-5 text-[#B5A695]" />
                </div>
                <h3 className="font-serif font-bold text-xl text-[#383631] mb-2">Modular Furniture</h3>
                <p className="text-xs text-[#75695D] leading-relaxed">
                  Modular furniture solutions and fitted wardrobe storage undertaken according to customer requirements and modern project needs.
                </p>
              </div>
              <div className="pt-6 mt-6 border-t border-[#EAE7E0]">
                <a
                  href={getServiceWhatsAppLink("modular")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-[#25D366] hover:text-[#1EBE5D]"
                >
                  <MessageCircle className="w-4 h-4 mr-1.5 fill-current" />
                  <span>Enquire on WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Service C: Interior Work */}
            <div className="p-8 bg-[#FAF9F5] border border-[#B5A695]/30 flex flex-col justify-between shadow-2xs hover:shadow-md transition-all">
              <div>
                <div className="w-12 h-12 bg-white rounded-full border border-[#B5A695]/40 flex items-center justify-center mb-5 text-[#383631]">
                  <Compass className="w-5 h-5 text-[#B5A695]" />
                </div>
                <h3 className="font-serif font-bold text-xl text-[#383631] mb-2">Interior Work</h3>
                <p className="text-xs text-[#75695D] leading-relaxed">
                  Comprehensive interior-related woodwork and integrated furniture solutions for complete residential and commercial spaces.
                </p>
              </div>
              <div className="pt-6 mt-6 border-t border-[#EAE7E0]">
                <a
                  href={getServiceWhatsAppLink("interior")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-[#25D366] hover:text-[#1EBE5D]"
                >
                  <MessageCircle className="w-4 h-4 mr-1.5 fill-current" />
                  <span>Enquire on WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Service D: Made-to-Order */}
            <div className="p-8 bg-[#FAF9F5] border border-[#B5A695]/30 flex flex-col justify-between shadow-2xs hover:shadow-md transition-all">
              <div>
                <div className="w-12 h-12 bg-white rounded-full border border-[#B5A695]/40 flex items-center justify-center mb-5 text-[#383631]">
                  <Sparkles className="w-5 h-5 text-[#B5A695]" />
                </div>
                <h3 className="font-serif font-bold text-xl text-[#383631] mb-2">Made-to-Order</h3>
                <p className="text-xs text-[#75695D] leading-relaxed">
                  Customers can discuss their specific requirements and request customized furniture tailored exactly to their design preferences.
                </p>
              </div>
              <div className="pt-6 mt-6 border-t border-[#EAE7E0]">
                <a
                  href={getServiceWhatsAppLink("madetoorder")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-[#25D366] hover:text-[#1EBE5D]"
                >
                  <MessageCircle className="w-4 h-4 mr-1.5 fill-current" />
                  <span>Enquire on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION D: SHOP BY CATEGORY (Ashley Style Visual Tiles)                   */}
      {/* ========================================================================= */}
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

      {/* ========================================================================= */}
      {/* SECTION E: FEATURED COLLECTIONS (Curated Luxury Showcase)                 */}
      {/* ========================================================================= */}
      <section className="py-20 lg:py-28 bg-[#FAF9F5] border-b border-[#B5A695]/30 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.28em] text-[#75695D] mb-2 block">
              FEATURED COLLECTIONS
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#383631]">
              Timeless Furniture for Modern Living
            </h2>
            <p className="text-sm sm:text-base text-[#75695D] mt-3 max-w-2xl mx-auto">
              Discover our handpicked collection of handcrafted furniture, designed to bring elegance and comfort to your home.
            </p>
          </div>

          {/* Grid matching user reference: 8 cards with rounded aesthetic & gradient typography */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.slice(0, 8).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="mt-14 text-center">
            <Link
              to="/shop"
              className="inline-flex items-center px-9 py-4 bg-[#383631] text-white text-xs font-bold uppercase tracking-widest hover:bg-[#75695D] transition-all rounded-full shadow-md hover:shadow-xl hover:scale-105 duration-300"
            >
              <span>View All Products</span>
              <ChevronRight className="w-4 h-4 ml-1.5" />
            </Link>
          </div>
        </div>

        {/* Live Auto-Scrolling Carousel Showcase (Right to Left Marquee) */}
        <div className="mt-20 pt-10 border-t border-[#B5A695]/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#25D366] animate-pulse"></span>
              <span className="text-xs uppercase font-bold tracking-widest text-[#383631]">
                Live Showroom Stream • Auto-Updating Catalogue
              </span>
            </div>
            <span className="text-xs text-[#75695D] font-medium hidden sm:inline">
              Hover over any item to pause
            </span>
          </div>

          {/* Infinite Running Furniture Track */}
          <div className="relative overflow-hidden w-full py-4">
            <div className="animate-marquee flex gap-6 items-center">
              {products.slice(0, 14).map((item, idx) => (
                <Link
                  key={`marquee-1-${idx}`}
                  to={`/product/${item.slug}`}
                  className="w-72 sm:w-80 shrink-0 group rounded-2xl overflow-hidden bg-[#2D2A26] border border-[#383631]/20 shadow-md hover:shadow-xl transition-all duration-300 relative aspect-4/3 flex flex-col justify-end"
                >
                  <img
                    src={item.images[0]}
                    alt={item.name}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-90 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1C1A18]/95 via-[#1C1A18]/45 to-transparent" />
                  <div className="relative z-10 p-5 text-white">
                    <span className="bg-white/90 text-[#383631] text-[9px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full inline-block mb-2 shadow-xs">
                      {item.categoryName}
                    </span>
                    <h4 className="font-serif font-bold text-base text-white group-hover:text-[#F5F3EE] transition-colors line-clamp-1">
                      {item.name}
                    </h4>
                    <p className="text-[11px] text-[#EAE7E0]/80 line-clamp-1 mt-0.5">
                      {item.material || "Solid Wood"}
                    </p>
                  </div>
                </Link>
              ))}
              {/* Duplicate track for seamless loop */}
              {products.slice(0, 14).map((item, idx) => (
                <Link
                  key={`marquee-2-${idx}`}
                  to={`/product/${item.slug}`}
                  className="w-72 sm:w-80 shrink-0 group rounded-2xl overflow-hidden bg-[#2D2A26] border border-[#383631]/20 shadow-md hover:shadow-xl transition-all duration-300 relative aspect-4/3 flex flex-col justify-end"
                >
                  <img
                    src={item.images[0]}
                    alt={item.name}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-90 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1C1A18]/95 via-[#1C1A18]/45 to-transparent" />
                  <div className="relative z-10 p-5 text-white">
                    <span className="bg-white/90 text-[#383631] text-[9px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full inline-block mb-2 shadow-xs">
                      {item.categoryName}
                    </span>
                    <h4 className="font-serif font-bold text-base text-white group-hover:text-[#F5F3EE] transition-colors line-clamp-1">
                      {item.name}
                    </h4>
                    <p className="text-[11px] text-[#EAE7E0]/80 line-clamp-1 mt-0.5">
                      {item.material || "Solid Wood"}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION F: BEDROOM COLLECTION                                             */}
      {/* ========================================================================= */}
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

            <div className="lg:col-span-6 rounded-3xl overflow-hidden bg-[#221F1D] border border-[#383631]/20 p-6 shadow-xl relative group">
              <div 
                className="absolute inset-0 bg-cover bg-center blur-2xl opacity-40 scale-110 pointer-events-none"
                style={{ backgroundImage: `url('/furniture/Bed/Bed king size hydraulic Size 72x78.png')` }}
              />
              <div className="relative aspect-16/10 overflow-hidden p-2 flex items-center justify-center">
                <img
                  src="/furniture/Bed/Bed king size hydraulic Size 72x78.png"
                  alt="King Size Hydraulic Storage Bed"
                  className="w-full h-full object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="relative z-10 pt-4 text-center text-white">
                <p className="font-serif font-bold text-base text-white">King Size Hydraulic Storage Bed (72x78\")</p>
                <p className="text-xs text-[#EAE7E0]/80 mt-0.5">Solid wood platform with easy-lift storage</p>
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

      {/* ========================================================================= */}
      {/* SECTION G: DINING & CROCKERY SHOWCASE                                     */}
      {/* ========================================================================= */}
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

      {/* ========================================================================= */}
      {/* SECTION H: VISUAL FURNITURE GALLERY                                       */}
      {/* ========================================================================= */}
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

      {/* ========================================================================= */}
      {/* SECTION 6: WARRANTY AND CUSTOMER CONFIDENCE (Confidence in Every Creation)*/}
      {/* ========================================================================= */}
      <section className="py-16 bg-[#FAF9F5] border-b border-[#B5A695]/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-4">
          <div className="w-14 h-14 mx-auto rounded-full bg-[#FFFFFF] border border-[#B5A695]/40 flex items-center justify-center shadow-xs">
            <ShieldCheck className="w-7 h-7 text-[#B5A695]" />
          </div>
          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#75695D] block">
            CONFIDENCE IN EVERY CREATION
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#383631]">
            Backed by a 10-Year Warranty
          </h2>
          <p className="text-xs sm:text-sm text-[#75695D] max-w-xl mx-auto leading-relaxed">
            Every furniture purchase comes with the assurance of a 10-year warranty. Because we manufacture every solid wood piece in our own workshop, we stand behind the integrity of our seasoned timbers and traditional joinery.
          </p>
          <div className="pt-2">
            <a
              href={getWhatsAppLink("Hello Mr. Tofik Ali, I would like to know more about the 10-year warranty on TOFIQ furniture.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-[#383631] hover:text-[#B5A695]"
            >
              <span>Enquire About Warranty Assurance</span>
              <ArrowRight className="w-3.5 h-3.5 ml-1" />
            </a>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION I: PROPRIETOR & SHOWROOM CONTACT                                  */}
      {/* ========================================================================= */}
      <section className="py-20 bg-[#FFFFFF] border-b border-[#B5A695]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.25em] text-[#75695D] block">
                MEET THE PROPRIETOR
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#383631]">
                Mr. Tofik Ali — 10+ Years of Craftsmanship
              </h2>
              <div className="space-y-4 text-xs sm:text-sm text-[#75695D] leading-relaxed">
                <p>
                  "We believe that furniture should not merely fill a room; it should bring warmth, character, and lifetime durability to your home. With our own workshop and master craftsmen, we ensure every Sheesham and Teak wood piece honors traditional woodwork standards."
                </p>
                <p className="font-serif font-bold text-sm text-[#383631]">
                  — Mr. Tofik Ali, Proprietor, TOFIQ Furniture
                </p>
              </div>

              <div className="pt-2 flex flex-wrap gap-4">
                <a
                  href={getWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3.5 bg-[#25D366] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#1EBE5D] transition-colors flex items-center"
                >
                  <MessageCircle className="w-4 h-4 mr-2 fill-current" />
                  <span>WhatsApp: +91 9834044163</span>
                </a>
                <Link
                  to="/about"
                  className="px-6 py-3.5 border border-[#383631] text-[#383631] text-xs font-bold uppercase tracking-wider hover:bg-[#383631] hover:text-white transition-colors"
                >
                  Our Manufacturing Story
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 bg-[#FAF9F5] border border-[#B5A695]/40 p-6 sm:p-10 text-center space-y-5">
              <div className="w-16 h-16 mx-auto rounded-full bg-[#FFFFFF] flex items-center justify-center border border-[#B5A695]/40 shadow-xs">
                <MapPin className="w-7 h-7 text-[#B5A695]" />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#75695D] block">Showroom & Workshop</span>
              <h3 className="font-serif text-2xl font-bold text-[#383631]">{siteConfig.brandName}</h3>
              <p className="text-xs text-[#75695D] max-w-sm mx-auto leading-relaxed">
                {siteConfig.shopAddress}
              </p>
              <p className="text-xs text-[#383631] font-semibold">
                Direct Contact: {siteConfig.phoneDisplay}
              </p>
              <div className="pt-2 flex justify-center gap-3">
                <a
                  href={getDirectionsLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-2.5 bg-[#383631] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#75695D] transition-colors"
                >
                  Get Directions
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION J: NEWSLETTER                                                     */}
      {/* ========================================================================= */}
      <section className="py-16 bg-[#FAF9F5]">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center space-y-4">
          <span className="text-[10px] font-bold tracking-[0.25em] uppercase text-[#75695D] block">
            EXCLUSIVE ACQUISITIONS
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#383631]">
            Stay Connected With TOFIQ Furniture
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
