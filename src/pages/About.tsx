import React from "react";
import { Link } from "react-router-dom";
import { 
  ShieldCheck, 
  Factory, 
  Wrench, 
  Sparkles, 
  Layers, 
  TreePine, 
  MessageCircle,
  Clock,
  Compass,
  ArrowRight
} from "lucide-react";
import { siteConfig, getServiceWhatsAppLink, getWhatsAppLink } from "../config/siteConfig";
import { useSeo } from "../hooks/useSeo";

export const About: React.FC = () => {
  useSeo({
    title: "About HandCrafted Wood Elegance — Mr. Tofik Ali | Creaticity Mall, Yerawada, Pune",
    description:
      "Led by proprietor Mr. Tofik Ali with 10+ years of in-house manufacturing experience at Creaticity Mall, Yerawada, Pune. Solid Sheesham (Shisham) & Teak antique furniture with a 10-year warranty.",
    canonicalPath: "/about",
  });

  return (
    <div className="bg-[#F5F3EE] min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="text-xs text-[#75695D] mb-8 flex items-center space-x-2">
          <Link to="/" className="hover:text-[#383631]">Home</Link>
          <span>/</span>
          <span className="text-[#383631] font-bold">About {siteConfig.brandName}</span>
        </nav>

        {/* Hero Introduction */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
          <span className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.25em] text-[#75695D]">
            PROPRIETOR: {siteConfig.proprietor.toUpperCase()}
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#383631] tracking-tight">
            Crafting Furniture with Experience, Passion and Tradition.
          </h1>
          <p className="text-sm sm:text-base text-[#75695D] leading-relaxed">
            {siteConfig.brandName}, led by proprietor Mr. Tofik Ali, brings over a decade of manufacturing experience in creating distinctive solid wood furniture and bespoke interior solutions.
          </p>
        </div>

        {/* Proprietor & Workshop Spotlight */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-20 bg-white border border-[#B5A695]/30 p-5 sm:p-8 shadow-sm">
          <div className="lg:col-span-5">
            <div className="max-w-sm lg:max-w-full mx-auto aspect-[1792/1924] w-full overflow-hidden bg-[#FAF9F5] border border-[#B5A695]/20">
              <img
                src="/founder-tofiq-ali.png"
                alt="Mr. Tofik Ali — Proprietor of HandCrafted Wood Elegance"
                className="w-full h-full object-contain"
              />
            </div>
          </div>
          <div className="lg:col-span-7 space-y-4 sm:px-4">
            <span className="text-[10px] font-bold tracking-[0.25em] uppercase text-[#B5A695] block">
              MEET THE FOUNDER &amp; PROPRIETOR
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#383631]">
              Mr. Tofik Ali
            </h2>
            <p className="text-xs sm:text-sm text-[#75695D] leading-relaxed">
              With over a decade of hands-on furniture manufacturing experience, Mr. Tofik Ali founded HandCrafted Wood Elegance on a simple promise: every family deserves solid seasoned timber furniture crafted with heirloom joinery rather than short-lived factory particle board.
            </p>
            <p className="text-xs sm:text-sm text-[#75695D] leading-relaxed">
              From hand-picking aged Sheesham and Teak wood planks to personally inspecting intricate brass inlays and final hand-rubbed finishes, Mr. Tofik Ali remains directly involved with every custom order and showroom creation—standing behind our work with a written <strong>10-Year Warranty</strong>.
            </p>
          </div>
        </div>

        {/* Brand Narrative & Trust Pillars */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24">
          <div className="lg:col-span-6 space-y-5">
            <span className="text-[10px] font-bold tracking-widest uppercase text-[#B5A695]">
              OUR STORY & PHILOSOPHY
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#383631]">
              A Decade of Direct Manufacturing & Woodcraft Integrity
            </h2>
            <div className="space-y-4 text-xs sm:text-sm text-[#75695D] leading-relaxed">
              <p>
                {siteConfig.brandName}, led by proprietor <strong>Mr. Tofik Ali</strong>, brings over a decade of experience in creating distinctive furniture for beautiful living spaces. With our own manufacturing capabilities, we focus on handcrafted furniture, distinctive antique-inspired designs, and quality woodwork that stands apart from mass-produced retail alternatives.
              </p>
              <p>
                Our specialities include <strong>Sheesham wood and Teak wood furniture</strong>, combining timeless design with the rich organic character of natural wood grain. From individual heirloom pieces to complete customised specifications, we work towards creating furniture that reflects each customer’s exact preferences and functional needs.
              </p>
              <p>
                With more than 10 years of experience, a steadfast commitment to craftsmanship, and an assured <strong>10-year warranty</strong>, we aim to make every furniture purchase a lasting investment in your home.
              </p>
            </div>
            <div className="pt-2">
              <a
                href={getWhatsAppLink("Hello Mr. Tofik Ali, I read about HandCrafted Wood Elegance and would like to discuss a custom order.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-6 py-3.5 bg-[#383631] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#75695D] transition-colors"
              >
                <span>Connect with Mr. Tofik Ali</span>
                <ArrowRight className="w-3.5 h-3.5 ml-2" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 bg-[#FFFFFF] border border-[#B5A695]/30 p-8 sm:p-10 space-y-6 shadow-xs">
            <h3 className="font-serif text-lg font-bold text-[#383631] uppercase tracking-wider pb-2 border-b border-[#EAE7E0]">
              {siteConfig.brandName} Trust Pillars
            </h3>
            <div className="space-y-5 text-xs text-[#75695D]">
              <div className="flex items-start space-x-3.5">
                <Clock className="w-5 h-5 text-[#B5A695] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-serif font-bold text-sm text-[#383631]">10+ Years of Manufacturing Experience</h4>
                  <p className="mt-0.5">Over a decade of seasoned woodwork, structural mortise joinery, and direct client fulfillment.</p>
                </div>
              </div>

              <div className="flex items-start space-x-3.5">
                <Factory className="w-5 h-5 text-[#B5A695] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-serif font-bold text-sm text-[#383631]">Own In-House Manufacturing</h4>
                  <p className="mt-0.5">Complete control over timber seasoning, hand-carving, metal inlay, finishing, and quality assurance.</p>
                </div>
              </div>

              <div className="flex items-start space-x-3.5">
                <TreePine className="w-5 h-5 text-[#B5A695] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-serif font-bold text-sm text-[#383631]">Sheesham & Teak Wood Specialities</h4>
                  <p className="mt-0.5">Dense, seasoned hardwood timber selected for lifetime durability, organic grain, and resistance to wear.</p>
                </div>
              </div>

              <div className="flex items-start space-x-3.5">
                <ShieldCheck className="w-5 h-5 text-[#B5A695] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-serif font-bold text-sm text-[#383631]">Assured 10-Year Warranty</h4>
                  <p className="mt-0.5">Every solid wood creation is backed by our dedicated 10-year warranty for complete peace of mind.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* SERVICES SECTION */}
        <section className="mb-24">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-[10px] font-bold tracking-[0.25em] uppercase text-[#75695D] block">
              COMPREHENSIVE CAPABILITIES
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#383631] mt-1">
              Our Services
            </h2>
            <p className="text-xs sm:text-sm text-[#75695D] mt-2">
              Beyond our showroom catalog, we manufacture custom and modular solutions tailored to your space.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Service 1: Custom Furniture */}
            <div className="bg-[#FFFFFF] border border-[#B5A695]/30 p-6 flex flex-col justify-between shadow-2xs hover:shadow-md transition-all">
              <div>
                <div className="w-12 h-12 bg-[#FAF9F5] border border-[#B5A695]/40 rounded-full flex items-center justify-center mb-4 text-[#383631]">
                  <Wrench className="w-5 h-5 text-[#B5A695]" />
                </div>
                <h3 className="font-serif font-bold text-lg text-[#383631] mb-2">Custom Furniture</h3>
                <p className="text-xs text-[#75695D] leading-relaxed">
                  Furniture designed and made according to your individual requirements, space dimensions, wood preferences, and finish specifications.
                </p>
              </div>
              <div className="pt-5 mt-4 border-t border-[#EAE7E0]">
                <a
                  href={getServiceWhatsAppLink("custom")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-[#383631] hover:text-[#B5A695]"
                >
                  <MessageCircle className="w-3.5 h-3.5 mr-1 text-[#25D366] fill-current" />
                  <span>Enquire Now</span>
                </a>
              </div>
            </div>

            {/* Service 2: Modular Furniture */}
            <div className="bg-[#FFFFFF] border border-[#B5A695]/30 p-6 flex flex-col justify-between shadow-2xs hover:shadow-md transition-all">
              <div>
                <div className="w-12 h-12 bg-[#FAF9F5] border border-[#B5A695]/40 rounded-full flex items-center justify-center mb-4 text-[#383631]">
                  <Layers className="w-5 h-5 text-[#B5A695]" />
                </div>
                <h3 className="font-serif font-bold text-lg text-[#383631] mb-2">Modular Furniture</h3>
                <p className="text-xs text-[#75695D] leading-relaxed">
                  Modular wardrobe systems, contemporary media walls, and modular storage solutions engineered precisely for modern apartments and villas.
                </p>
              </div>
              <div className="pt-5 mt-4 border-t border-[#EAE7E0]">
                <a
                  href={getServiceWhatsAppLink("modular")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-[#383631] hover:text-[#B5A695]"
                >
                  <MessageCircle className="w-3.5 h-3.5 mr-1 text-[#25D366] fill-current" />
                  <span>Enquire Now</span>
                </a>
              </div>
            </div>

            {/* Service 3: Interior Work */}
            <div className="bg-[#FFFFFF] border border-[#B5A695]/30 p-6 flex flex-col justify-between shadow-2xs hover:shadow-md transition-all">
              <div>
                <div className="w-12 h-12 bg-[#FAF9F5] border border-[#B5A695]/40 rounded-full flex items-center justify-center mb-4 text-[#383631]">
                  <Compass className="w-5 h-5 text-[#B5A695]" />
                </div>
                <h3 className="font-serif font-bold text-lg text-[#383631] mb-2">Interior Work</h3>
                <p className="text-xs text-[#75695D] leading-relaxed">
                  Comprehensive wooden interior solutions, wall panelling, prayer alcoves, and bespoke architectural woodwork for residential and commercial spaces.
                </p>
              </div>
              <div className="pt-5 mt-4 border-t border-[#EAE7E0]">
                <a
                  href={getServiceWhatsAppLink("interior")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-[#383631] hover:text-[#B5A695]"
                >
                  <MessageCircle className="w-3.5 h-3.5 mr-1 text-[#25D366] fill-current" />
                  <span>Enquire Now</span>
                </a>
              </div>
            </div>

            {/* Service 4: Made-to-Order */}
            <div className="bg-[#FFFFFF] border border-[#B5A695]/30 p-6 flex flex-col justify-between shadow-2xs hover:shadow-md transition-all">
              <div>
                <div className="w-12 h-12 bg-[#FAF9F5] border border-[#B5A695]/40 rounded-full flex items-center justify-center mb-4 text-[#383631]">
                  <Sparkles className="w-5 h-5 text-[#B5A695]" />
                </div>
                <h3 className="font-serif font-bold text-lg text-[#383631] mb-2">Made-to-Order Furniture</h3>
                <p className="text-xs text-[#75695D] leading-relaxed">
                  Discuss reference designs, antique photographs, or custom proportions directly with our workshop team for tailored execution.
                </p>
              </div>
              <div className="pt-5 mt-4 border-t border-[#EAE7E0]">
                <a
                  href={getServiceWhatsAppLink("madetoorder")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-[#383631] hover:text-[#B5A695]"
                >
                  <MessageCircle className="w-3.5 h-3.5 mr-1 text-[#25D366] fill-current" />
                  <span>Enquire Now</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* WARRANTY SECTION */}
        <div className="bg-[#FAF9F5] border border-[#B5A695]/40 p-8 sm:p-12 mb-16 text-center space-y-4">
          <div className="w-14 h-14 mx-auto rounded-full bg-[#FFFFFF] border border-[#B5A695]/40 flex items-center justify-center shadow-xs">
            <ShieldCheck className="w-7 h-7 text-[#B5A695]" />
          </div>
          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#75695D] block">
            ASSURANCE & DURABILITY
          </span>
          <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#383631]">
            Confidence in Every Creation — 10-Year Warranty
          </h3>
          <p className="text-xs sm:text-sm text-[#75695D] max-w-xl mx-auto leading-relaxed">
            Every furniture purchase comes with the assurance of a 10-year warranty, reflecting our confidence in our seasoned timbers, traditional mortise joinery, and own manufacturing standards.
          </p>
        </div>

        {/* Direct WhatsApp Callout */}
        <div className="p-8 sm:p-12 bg-[#383631] text-white text-center space-y-5">
          <span className="text-[10px] font-bold tracking-[0.25em] uppercase text-[#B5A695]">
            DIRECT CONSULTATION WITH PROPRIETOR
          </span>
          <h3 className="font-serif text-2xl sm:text-4xl font-bold text-white">
            Speak Directly with Mr. Tofik Ali
          </h3>
          <p className="text-xs sm:text-sm text-[#EAE7E0]/90 max-w-lg mx-auto leading-relaxed">
            Have a custom furniture idea, dimension inquiry, or interior project in mind? Reach out on WhatsApp or phone for immediate assistance.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row justify-center gap-4">
            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3.5 bg-[#25D366] text-white text-xs font-bold uppercase tracking-widest hover:bg-[#1EBE5D] transition-colors flex items-center justify-center"
            >
              <MessageCircle className="w-4 h-4 mr-2 fill-current" />
              <span>WhatsApp: +91 9834044163</span>
            </a>
            <a
              href={`tel:${siteConfig.phoneNumber}`}
              className="px-8 py-3.5 bg-transparent border border-white text-white text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-[#383631] transition-colors"
            >
              Call Showroom
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
