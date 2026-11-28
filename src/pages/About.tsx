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
          <span className="text-[#383631] font-medium">About Us</span>
        </nav>

        {/* Section 1: Intro */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#75695D]">
            Our Foundation
          </span>
          <h1 className="text-3xl sm:text-5xl font-semibold text-[#383631] tracking-tight">
            Furniture That Transcends Generations.
          </h1>
          <p className="text-base text-[#75695D] leading-relaxed">
            We curate and preserve distinctive antique furniture, vintage woodwork, and architectural artifacts — bringing historic craftsmanship into modern luxury residences.
          </p>
        </div>

        {/* Editorial Image */}
        <div className="aspect-16/7 max-h-[460px] w-full overflow-hidden border border-[#B5A695]/30 mb-20 bg-[#EAE7E0]">
          <img
            src="https://images.unsplash.com/photo-1616046229478-9901c5536a45?auto=format&fit=crop&w=1600&q=80"
            alt="Artisan restoration workshop and curated furniture space"
            className="w-full h-full object-cover object-center"
          />
        </div>

        {/* Section 2: Our Story */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24">
          <div className="lg:col-span-5 space-y-4">
            <span className="text-xs font-semibold tracking-widest uppercase text-[#B5A695]">
              Editorial Journey
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold text-[#383631]">
              The Craft of Antique Selection
            </h2>
            <div className="space-y-4 text-sm text-[#75695D] leading-relaxed">
              <p>
                Our collection is shaped by an appreciation for natural wood aging, enduring structural joinery, and architectural elements that carry a sense of presence.
              </p>
              <p>
                Rather than treating antiques as fragile relics in a museum, we celebrate their integration into living contemporary environments — where a massive carved teak sideboard or a quiet colonial cane chair anchors modern neutral spaces with depth and soul.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#B5A695]/25 p-8 sm:p-10 space-y-6">
            <h3 className="text-base font-semibold text-[#383631] uppercase tracking-wider">
              Our Guiding Principles
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs text-[#75695D]">
              <div className="space-y-1.5">
                <h4 className="font-semibold text-sm text-[#383631]">Material Honesty</h4>
                <p>We celebrate solid teak, sheesham, and aged timber with organic beeswax finishes instead of plastic varnishes.</p>
              </div>
              <div className="space-y-1.5">
                <h4 className="font-semibold text-sm text-[#383631]">Architectural Salience</h4>
                <p>Repurposing authentic historical haveli arches, carved doors, and dowry chests into contemporary focal points.</p>
              </div>
              <div className="space-y-1.5">
                <h4 className="font-semibold text-sm text-[#383631]">Structural Integrity</h4>
                <p>Every piece is inspected for sound joinery and balanced weight to serve functional daily usage.</p>
              </div>
              <div className="space-y-1.5">
                <h4 className="font-semibold text-sm text-[#383631]">Curated Exclusivity</h4>
                <p>Because each artifact is hand-hewn or vintage, no two pieces are identical, offering singular uniqueness.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Section 3: Craftsmanship Focus */}
        <div className="bg-[#EAE7E0] p-8 sm:p-14 border border-[#B5A695]/25 mb-20">
          <div className="max-w-2xl mx-auto text-center space-y-4">
            <span className="text-xs font-semibold tracking-widest uppercase text-[#75695D]">
              Care & Craftsmanship
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold text-[#383631]">
              A Responsible Restoration Approach
            </h2>
            <p className="text-xs sm:text-sm text-[#75695D] leading-relaxed">
              We do not over-polish or strip away the historical soul of antique wood. Every crack, distressed grain, and hand-chiseled mark is thoughtfully stabilized, allowing the piece to retain its distinctive character while remaining sturdy for generations to come.
            </p>
          </div>
        </div>

        {/* Section 4: Contact CTA */}
        <div className="text-center space-y-4 max-w-xl mx-auto">
          <h3 className="text-xl font-semibold text-[#383631]">Experience the Collection in Person</h3>
          <p className="text-xs text-[#75695D]">
            Visit our physical showroom or speak with our curator for high-resolution videos and dimension consults.
          </p>
          <div className="pt-2">
            <Link
              to="/contact"
              className="inline-block px-8 py-3 bg-[#383631] text-white text-xs font-semibold uppercase tracking-widest hover:bg-[#75695D] transition-colors"
            >
              Contact Our Showroom
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
