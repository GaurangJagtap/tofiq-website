import React from "react";
import { Link } from "react-router-dom";

export const About: React.FC = () => {
  return (
    <div className="bg-[#F5F3EE] min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="text-xs text-[#75695D] mb-8 flex items-center space-x-2">
          <Link to="/" className="hover:text-[#383631]">Home</Link>
          <span>/</span>
          <span className="text-[#383631] font-bold">About TOFIQ Furniture</span>
        </nav>

        {/* Section 1: Intro */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
          <span className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.25em] text-[#75695D]">
            THE ART OF ENDURING FURNISHINGS
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#383631] tracking-tight">
            Designed for Presence. Crafted for Life.
          </h1>
          <p className="text-sm sm:text-base text-[#75695D] leading-relaxed">
            TOFIQ Furniture curates bespoke solid sheesham and teak furniture collections, celebrating authentic timber grains, hand-embossed brass sheets, and timeless architectural aesthetics.
          </p>
        </div>

        {/* Editorial Feature Image */}
        <div className="aspect-16/7 max-h-[460px] w-full overflow-hidden border border-[#B5A695]/30 mb-20 bg-[#FAF9F5] p-4 flex items-center justify-center shadow-sm">
          <img
            src="/furniture/Sofa/gemini-2.5-flash-image_Create_a_premium_photorealistic_interior_lifestyle_photograph_featuring_this_tra-0.jpg.jpeg"
            alt="TOFIQ Showroom Living Room Suite"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Section 2: Craftsmanship Narrative */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24">
          <div className="lg:col-span-5 space-y-4">
            <span className="text-[10px] font-bold tracking-widest uppercase text-[#B5A695]">
              OUR PHILOSOPHY
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#383631]">
              The Integrity of Solid Wood
            </h2>
            <div className="space-y-4 text-xs sm:text-sm text-[#75695D] leading-relaxed">
              <p>
                In a world of mass-produced composite boards and temporary trends, TOFIQ Furniture champions the unmatched weight, warmth, and resilience of natural solid timbers.
              </p>
              <p>
                Every dining cabinet, royal swing, and living room console is constructed using seasoned solid wood, traditional joinery, and artisanal brass inlays that deepen in beauty over decades.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#B5A695]/30 p-8 sm:p-10 space-y-6 shadow-xs">
            <h3 className="font-serif text-base font-bold text-[#383631] uppercase tracking-wider">
              Showroom Pillars
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs text-[#75695D]">
              <div className="space-y-1.5">
                <h4 className="font-serif font-bold text-sm text-[#383631]">100% Solid Seasoned Timber</h4>
                <p>We work exclusively with dense sheesham and teakwood, guaranteeing lifelong structural balance.</p>
              </div>
              <div className="space-y-1.5">
                <h4 className="font-serif font-bold text-sm text-[#383631]">Authentic Brass & Ceramic Inlays</h4>
                <p>Traditional floral metalwork and glazed tile inserts hand-fitted by master craftsmen.</p>
              </div>
              <div className="space-y-1.5">
                <h4 className="font-serif font-bold text-sm text-[#383631]">Complete Living Experiences</h4>
                <p>Curated so that sofas, media units, console tables, and swings create effortless room harmony.</p>
              </div>
              <div className="space-y-1.5">
                <h4 className="font-serif font-bold text-sm text-[#383631]">White-Glove Showroom Service</h4>
                <p>Direct concierge guidance on dimensions, video walkthroughs, and specialized regional delivery.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Section 3: Visit CTA */}
        <div className="text-center space-y-4 max-w-xl mx-auto p-8 bg-[#FAF9F5] border border-[#B5A695]/30">
          <h3 className="font-serif text-2xl font-bold text-[#383631]">Experience Our Furniture in Person</h3>
          <p className="text-xs text-[#75695D]">
            Visit our physical showroom to touch the natural wood grains and test the seating comfort first-hand.
          </p>
          <div className="pt-2">
            <Link
              to="/contact"
              className="inline-block px-8 py-3 bg-[#383631] text-white text-xs font-bold uppercase tracking-widest hover:bg-[#75695D] transition-colors"
            >
              Contact Showroom Concierge
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
