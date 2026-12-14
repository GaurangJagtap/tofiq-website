import React from "react";
import { Link } from "react-router-dom";
import { ArrowUp } from "lucide-react";
import { siteConfig, getWhatsAppLink } from "../../config/siteConfig";

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#383631] text-[#F5F3EE] pt-16 pb-12 border-t border-[#383631]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-14 border-b border-[#F5F3EE]/15">
          {/* COLUMN 1: Brand & Proprietor */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3.5">
              <img
                src="/logo.jpeg"
                alt="HandCrafted Wood Elegance Logo"
                className="w-14 h-14 object-contain bg-white p-1 rounded-xs shrink-0 shadow-xs"
              />
              <div className="flex flex-col">
                <span className="font-serif font-bold text-xl tracking-[0.14em] uppercase text-[#F5F3EE] leading-tight">
                  {siteConfig.brandName}
                </span>
                <span className="text-[10px] tracking-[0.22em] text-[#B5A695] uppercase font-sans mt-1 font-semibold">
                  Proprietor: {siteConfig.proprietor}
                </span>
              </div>
            </div>
            <p className="text-xs text-[#EAE7E0]/80 leading-relaxed font-light">
              {siteConfig.experienceYears} of manufacturing expertise specializing in Sheesham and Teak wood furniture, custom made-to-order creations, and modular interior solutions backed by our {siteConfig.warranty}.
            </p>
            <div className="pt-2 text-xs text-[#B5A695]">
              <p>✓ Own Manufacturing Facility</p>
              <p>✓ {siteConfig.warranty} on All Solid Wood</p>
            </div>
          </div>

          {/* COLUMN 2: Explore Furniture */}
          <div>
            <h4 className="text-xs font-semibold tracking-widest uppercase text-[#B5A695] mb-4">
              Explore Collections
            </h4>
            <ul className="space-y-2 text-xs text-[#EAE7E0]/85">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home Showroom
                </Link>
              </li>
              <li>
                <Link to="/shop?room=living" className="hover:text-white transition-colors">
                  Living Room Collection
                </Link>
              </li>
              <li>
                <Link to="/category/sofas" className="hover:text-white transition-colors">
                  Sofas & Seating
                </Link>
              </li>
              <li>
                <Link to="/category/tv-units" className="hover:text-white transition-colors">
                  TV & Media Units
                </Link>
              </li>
              <li>
                <Link to="/category/beds" className="hover:text-white transition-colors">
                  King Size Beds & Suites
                </Link>
              </li>
              <li>
                <Link to="/category/jhulas" className="hover:text-white transition-colors">
                  Royal Maharaja Jhulas
                </Link>
              </li>
              <li>
                <Link to="/category/modular-furniture" className="hover:text-white transition-colors">
                  Modular Furniture
                </Link>
              </li>
              <li>
                <Link to="/shop" className="hover:text-white transition-colors">
                  Complete Catalogue
                </Link>
              </li>
            </ul>
          </div>

          {/* COLUMN 3: Services & Warranty */}
          <div>
            <h4 className="text-xs font-semibold tracking-widest uppercase text-[#B5A695] mb-4">
              Our Services
            </h4>
            <ul className="space-y-2 text-xs text-[#EAE7E0]/85">
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About {siteConfig.brandName}
                </Link>
              </li>
              <li>
                <a 
                  href={getWhatsAppLink("Hello Mr. Tofik Ali, I would like to discuss custom furniture made to my requirements.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Custom Furniture Orders
                </a>
              </li>
              <li>
                <a 
                  href={getWhatsAppLink("Hello Mr. Tofik Ali, I would like to enquire about modular furniture solutions.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Modular Furniture Solutions
                </a>
              </li>
              <li>
                <a 
                  href={getWhatsAppLink("Hello Mr. Tofik Ali, I would like to discuss my interior work requirements.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Interior Work & Fitouts
                </a>
              </li>
              <li>
                <Link to="/faq" className="hover:text-white transition-colors">
                  10-Year Warranty & FAQs
                </Link>
              </li>
            </ul>
          </div>

          {/* COLUMN 4: Contact & Proprietor */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold tracking-widest uppercase text-[#B5A695] mb-4">
              Direct Contact
            </h4>
            <div className="text-xs text-[#EAE7E0]/90 space-y-1">
              <div>
                <strong className="text-white block font-semibold">{siteConfig.proprietor}</strong>
                <span className="text-[11px] text-[#B5A695]">Proprietor</span>
              </div>
              <p>
                <span className="text-[#B5A695]">Call / WhatsApp: </span>
                <a href={`tel:${siteConfig.phoneNumber}`} className="hover:underline font-semibold">
                  {siteConfig.phoneDisplay}
                </a>
              </p>
            </div>

            <div className="text-xs text-[#EAE7E0]/90 space-y-1 pt-2 border-t border-[#F5F3EE]/10">
              <div>
                <strong className="text-white block font-semibold">{siteConfig.secondaryContactName}</strong>
                <span className="text-[11px] text-[#B5A695]">Showroom Contact</span>
              </div>
              <p>
                <span className="text-[#B5A695]">Call: </span>
                <a href={`tel:${siteConfig.secondaryPhoneNumber}`} className="hover:underline font-semibold">
                  {siteConfig.secondaryPhoneDisplay}
                </a>
              </p>
            </div>
            <p className="text-xs text-[#EAE7E0]/80 leading-relaxed pt-2 border-t border-[#F5F3EE]/10">
              {siteConfig.shopAddress}
            </p>
            <p className="text-[11px] text-[#EAE7E0]/60 pt-1">
              {siteConfig.businessHours}
            </p>
            <div className="pt-2">
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-4 py-2 bg-[#25D366] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#1EBE5D] transition-colors"
              >
                Chat with Mr. Tofik Ali
              </a>
            </div>
          </div>
        </div>

        {/* BOTTOM STRIP */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-[#EAE7E0]/60">
          <p>© {new Date().getFullYear()} {siteConfig.brandName}. Proprietor: {siteConfig.proprietor}. All rights reserved.</p>
          <div className="mt-4 sm:mt-0 flex items-center space-x-6">
            <button
              onClick={scrollToTop}
              className="flex items-center space-x-1.5 text-[#EAE7E0]/80 hover:text-white transition-colors cursor-pointer"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
