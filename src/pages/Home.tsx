import React, { useState } from "react";
import { Link } from "react-router-dom";
import { 
  ArrowRight, 
  MessageCircle, 
  MapPin, 
  Sparkles, 
  Clock, 
  CheckCircle2, 
  ChevronRight,
  ShieldCheck,
  Compass,
  HeartHandshake
} from "lucide-react";
import { siteConfig, getWhatsAppLink, getDirectionsLink } from "../config/siteConfig";
import { categories } from "../data/categories";
import { getFeaturedProducts } from "../data/products";
import { ProductCard } from "../components/product/ProductCard";
import { CategoryCard } from "../components/category/CategoryCard";

export const Home: React.FC = () => {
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
      {/* SECTION 1: HERO SECTION */}
      <section className="relative overflow-hidden bg-[#F5F3EE] border-b border-[#B5A695]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Text Column */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center space-x-2 text-xs font-semibold tracking-widest uppercase text-[#75695D]">
                <span className="w-6 h-px bg-[#B5A695]"></span>
                <span>CURATED FURNITURE · TIMELESS DESIGN</span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#383631] tracking-tight leading-tight">
                Bring Character to Your Space.
              </h1>
              <p className="text-base sm:text-lg text-[#75695D] font-normal leading-relaxed max-w-xl">
                Discover distinctive furniture pieces that combine timeless craftsmanship with contemporary living. Each piece holds history, organic warmth, and architectural presence.
              </p>
              <div className="pt-2 flex flex-col sm:flex-row gap-4">
                <Link
                  to="/shop"
                  className="inline-flex items-center justify-center px-8 py-3.5 bg-[#383631] text-white text-xs font-semibold uppercase tracking-widest hover:bg-[#75695D] transition-colors shadow-xs"
                >
                  <span>EXPLORE COLLECTION</span>
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
                <Link
                  to="/about"
                  className="inline-flex items-center justify-center px-8 py-3.5 bg-transparent border border-[#B5A695] text-[#383631] text-xs font-semibold uppercase tracking-widest hover:bg-[#EAE7E0] transition-colors"
                >
                  <span>DISCOVER MORE</span>
                </Link>
              </div>
            </div>

            {/* Visual Hero Image Column */}
            <div className="lg:col-span-6">
              <div className="relative aspect-4/3 sm:aspect-16/11 overflow-hidden shadow-xs border border-[#B5A695]/30 bg-[#EAE7E0]">
                <img
                  src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1400&q=85"
                  alt="Contemporary luxury living room with curated antique wooden furniture"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 bg-[#FFFFFF]/90 backdrop-blur-xs p-4 border border-[#B5A695]/20 max-w-xs">
                  <p className="text-[10px] uppercase tracking-wider text-[#75695D] font-semibold">Featured Acquisition</p>
                  <p className="text-xs font-medium text-[#383631] mt-0.5">Grand Architectural Haveli Cabinet</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: FEATURED CATEGORIES */}
      <section className="py-20 bg-[#EAE7E0]/60 border-b border-[#B5A695]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#75695D] mb-1">
                Curated Categories
              </p>
              <h2 className="text-2xl sm:text-3xl font-semibold text-[#383631]">
                Explore Our Collections
              </h2>
            </div>
            <p className="text-sm text-[#75695D] mt-2 md:mt-0 max-w-md">
              Find distinctive pieces for every corner of your home, from stately wooden cabinets to architectural wall elements.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((cat) => (
              <CategoryCard key={cat.id} category={cat} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: FEATURED PRODUCTS */}
      <section className="py-20 bg-[#F5F3EE] border-b border-[#B5A695]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#75695D] mb-1">
              Hand-Selected Treasures
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold text-[#383631]">
              Pieces Worth Discovering.
            </h2>
            <p className="text-sm text-[#75695D] mt-2">
              A curated selection of distinctive furniture and timeless pieces designed to anchor the modern home.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/shop"
              className="inline-flex items-center px-8 py-3 bg-[#383631] text-white text-xs font-semibold uppercase tracking-widest hover:bg-[#75695D] transition-colors"
            >
              <span>View Full Catalogue</span>
              <ChevronRight className="w-4 h-4 ml-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 4: BRAND / COLLECTION HIGHLIGHT */}
      <section className="py-20 bg-[#EAE7E0] border-b border-[#B5A695]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 overflow-hidden shadow-xs border border-[#B5A695]/30 bg-[#FFFFFF]">
              <img
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80"
                alt="Editorial antique wooden console table in contemporary interior"
                className="w-full h-[400px] sm:h-[480px] object-cover"
              />
            </div>
            <div className="lg:col-span-5 space-y-5">
              <span className="text-xs font-semibold tracking-widest uppercase text-[#75695D]">
                Curated Editorial
              </span>
              <h2 className="text-2xl sm:text-3xl font-semibold text-[#383631] leading-tight">
                Distinctive Pieces. Timeless Appeal.
              </h2>
              <p className="text-sm text-[#75695D] leading-relaxed">
                Explore furniture and decorative pieces selected for their character, craftsmanship, and ability to transform a space. We celebrate genuine aged patinas, honest mortise joinery, and the enduring luxury of natural solid woods.
              </p>
              <div className="pt-2">
                <Link
                  to="/collections"
                  className="inline-flex items-center px-7 py-3 bg-[#383631] text-white text-xs font-semibold uppercase tracking-widest hover:bg-[#75695D] transition-colors"
                >
                  <span>VIEW COLLECTION</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: WHY CHOOSE US */}
      <section className="py-20 bg-[#F5F3EE] border-b border-[#B5A695]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-14">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#75695D] mb-1">
              Our Commitment
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold text-[#383631]">
              Why Choose Our Collection
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-[#FFFFFF] p-6 border border-[#B5A695]/20 text-center space-y-3">
              <div className="w-12 h-12 mx-auto rounded-full bg-[#F5F3EE] flex items-center justify-center text-[#383631]">
                <Sparkles className="w-5 h-5 text-[#B5A695]" />
              </div>
              <h3 className="font-semibold text-sm uppercase tracking-wider text-[#383631]">
                Carefully Curated Pieces
              </h3>
              <p className="text-xs text-[#75695D] leading-relaxed">
                Hand-picked objects and furnishings selected for distinctive design integrity and character.
              </p>
            </div>

            <div className="bg-[#FFFFFF] p-6 border border-[#B5A695]/20 text-center space-y-3">
              <div className="w-12 h-12 mx-auto rounded-full bg-[#F5F3EE] flex items-center justify-center text-[#383631]">
                <Compass className="w-5 h-5 text-[#B5A695]" />
              </div>
              <h3 className="font-semibold text-sm uppercase tracking-wider text-[#383631]">
                Distinctive Designs
              </h3>
              <p className="text-xs text-[#75695D] leading-relaxed">
                One-of-a-kind vintage furnishings that cannot be duplicated by mass production lines.
              </p>
            </div>

            <div className="bg-[#FFFFFF] p-6 border border-[#B5A695]/20 text-center space-y-3">
              <div className="w-12 h-12 mx-auto rounded-full bg-[#F5F3EE] flex items-center justify-center text-[#383631]">
                <ShieldCheck className="w-5 h-5 text-[#B5A695]" />
              </div>
              <h3 className="font-semibold text-sm uppercase tracking-wider text-[#383631]">
                Quality and Craftsmanship
              </h3>
              <p className="text-xs text-[#75695D] leading-relaxed">
                Built from seasoned solid woods like teak, sheesham, and sal wood with traditional joinery.
              </p>
            </div>

            <div className="bg-[#FFFFFF] p-6 border border-[#B5A695]/20 text-center space-y-3">
              <div className="w-12 h-12 mx-auto rounded-full bg-[#F5F3EE] flex items-center justify-center text-[#383631]">
                <HeartHandshake className="w-5 h-5 text-[#B5A695]" />
              </div>
              <h3 className="font-semibold text-sm uppercase tracking-wider text-[#383631]">
                Personalised Assistance
              </h3>
              <p className="text-xs text-[#75695D] leading-relaxed">
                Direct concierge advice on measurements, interior placement, and seamless delivery.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: ABOUT THE BRAND PREVIEW */}
      <section className="py-20 bg-[#EAE7E0]/60 border-b border-[#B5A695]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="text-xs font-semibold tracking-widest uppercase text-[#75695D]">
                The Heritage
              </span>
              <h2 className="text-2xl sm:text-3xl font-semibold text-[#383631]">
                Furniture That Tells a Story.
              </h2>
              <p className="text-sm text-[#75695D] leading-relaxed">
                Discover a collection inspired by traditional craftsmanship and the beauty of distinctive furniture. Our pieces celebrate honest handwork, architectural salvages, and natural finishes that age with grace over decades.
              </p>
              <div className="pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center px-7 py-3 bg-transparent border border-[#383631] text-[#383631] text-xs font-semibold uppercase tracking-widest hover:bg-[#383631] hover:text-white transition-colors"
                >
                  <span>OUR STORY</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 overflow-hidden border border-[#B5A695]/30 bg-[#FFFFFF]">
              <img
                src="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80"
                alt="Woodcraft and vintage restoration details"
                className="w-full h-[360px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: CUSTOMER ENQUIRY CTA */}
      <section className="py-16 bg-[#F5F3EE] border-b border-[#B5A695]/20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center space-y-5">
          <span className="text-xs font-semibold tracking-widest uppercase text-[#75695D]">
            Personalised Consultation
          </span>
          <h2 className="text-2xl sm:text-3xl font-semibold text-[#383631]">
            Looking for Something Special?
          </h2>
          <p className="text-sm text-[#75695D] max-w-xl mx-auto leading-relaxed">
            Have a question about a piece or looking for something specific for your architectural space? Our team would be happy to assist with detailed photos, videos, and specifications.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row justify-center gap-4">
            {siteConfig.whatsappNumber && (
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-7 py-3.5 bg-[#25D366] text-white text-xs font-semibold uppercase tracking-widest hover:bg-[#1EBE5D] transition-colors"
              >
                <MessageCircle className="w-4 h-4 mr-2" />
                <span>ENQUIRE ON WHATSAPP</span>
              </a>
            )}
            <Link
              to="/contact"
              className="inline-flex items-center justify-center px-7 py-3.5 bg-[#383631] text-white text-xs font-semibold uppercase tracking-widest hover:bg-[#75695D] transition-colors"
            >
              <span>CONTACT US</span>
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 8: LOCATION PREVIEW */}
      <section className="py-20 bg-[#EAE7E0]/50 border-b border-[#B5A695]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-5">
              <span className="text-xs font-semibold tracking-widest uppercase text-[#75695D]">
                Physical Experience
              </span>
              <h2 className="text-2xl sm:text-3xl font-semibold text-[#383631]">
                Visit Our Store
              </h2>
              <p className="text-sm text-[#75695D] leading-relaxed">
                Explore our collection in person. Experience the tactile weight of solid teakwood, the fine joinery, and the authentic patinas first-hand. We would love to welcome you.
              </p>

              <div className="space-y-3 pt-2 text-xs text-[#383631]">
                <div className="flex items-start space-x-3">
                  <MapPin className="w-4 h-4 text-[#B5A695] mt-0.5 shrink-0" />
                  <span>{siteConfig.shopAddress}</span>
                </div>
                <div className="flex items-start space-x-3">
                  <Clock className="w-4 h-4 text-[#B5A695] mt-0.5 shrink-0" />
                  <span>{siteConfig.businessHours}</span>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href={getDirectionsLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-6 py-3 bg-[#383631] text-white text-xs font-semibold uppercase tracking-widest hover:bg-[#75695D] transition-colors"
                >
                  <MapPin className="w-3.5 h-3.5 mr-2" />
                  <span>Get Directions</span>
                </a>
              </div>
            </div>

            {/* Embedded map or elegant fallback */}
            <div className="lg:col-span-7">
              <div className="relative aspect-16/10 bg-[#FFFFFF] border border-[#B5A695]/30 overflow-hidden shadow-xs flex items-center justify-center">
                {siteConfig.googleMapsEmbedUrl ? (
                  <iframe
                    src={siteConfig.googleMapsEmbedUrl}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen={false}
                    loading="lazy"
                    title="Store Location Map"
                  />
                ) : (
                  <div className="text-center p-8 space-y-3 max-w-sm">
                    <div className="w-12 h-12 mx-auto rounded-full bg-[#F5F3EE] flex items-center justify-center text-[#75695D]">
                      <MapPin className="w-6 h-6 text-[#B5A695]" />
                    </div>
                    <p className="text-xs uppercase tracking-wider font-semibold text-[#383631]">
                      Store Showroom Map
                    </p>
                    <p className="text-xs text-[#75695D]">
                      Google Maps integration active. Add client embed URL to <code className="bg-[#EAE7E0] px-1 py-0.5 rounded">siteConfig.ts</code> to display the live interactive map.
                    </p>
                    <a
                      href={getDirectionsLink()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block text-xs font-medium text-[#383631] underline hover:text-[#B5A695]"
                    >
                      Open Google Maps in new tab &rarr;
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 9: NEWSLETTER */}
      <section className="py-16 bg-[#F5F3EE]">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center space-y-4">
          <span className="text-xs font-semibold tracking-widest uppercase text-[#75695D]">
            Quarterly Dispatches
          </span>
          <h2 className="text-2xl font-semibold text-[#383631]">
            Stay Inspired.
          </h2>
          <p className="text-xs sm:text-sm text-[#75695D]">
            Receive curated updates about newly restored acquisitions, architectural doors, and one-of-a-kind antique pieces.
          </p>

          {newsletterSubmitted ? (
            <div className="p-4 bg-[#EAE7E0] border border-[#B5A695]/40 text-xs text-[#383631] flex items-center justify-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-[#383631]" />
              <span>Demonstration: Thank you! Newsletter subscription input captured. (Backend integration pending client service).</span>
            </div>
          ) : (
            <form onSubmit={handleNewsletter} className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto pt-2">
              <input
                type="email"
                required
                placeholder="Enter your email address"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                className="flex-1 bg-[#FFFFFF] border border-[#B5A695]/40 px-4 py-2.5 text-xs text-[#383631] placeholder-[#75695D]/60 focus:outline-none focus:border-[#383631]"
              />
              <button
                type="submit"
                className="px-6 py-2.5 bg-[#383631] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#75695D] transition-colors"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
};
