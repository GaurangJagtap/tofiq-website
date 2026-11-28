import React from "react";
import { Link } from "react-router-dom";
import { ArrowUp } from "lucide-react";
import { siteConfig } from "../../config/siteConfig";

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#383631] text-[#F5F3EE] pt-16 pb-12 border-t border-[#383631]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-14 border-b border-[#F5F3EE]/15">
          {/* COLUMN 1: Brand */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg tracking-[0.16em] uppercase text-[#F5F3EE]">
              {siteConfig.brandName}
            </h3>
            <p className="text-xs text-[#EAE7E0]/80 leading-relaxed font-light">
              {siteConfig.brandDescription}
            </p>
            <div className="flex items-center space-x-3 pt-2">
              {siteConfig.instagramUrl && (
                <a
                  href={siteConfig.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full border border-[#F5F3EE]/30 flex items-center justify-center text-[#F5F3EE] hover:border-[#B5A695] hover:text-[#B5A695] transition-colors"
                  aria-label="Instagram"
                >
                  <span className="text-xs font-semibold">IG</span>
                </a>
              )}
              {siteConfig.facebookUrl && (
                <a
                  href={siteConfig.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full border border-[#F5F3EE]/30 flex items-center justify-center text-[#F5F3EE] hover:border-[#B5A695] hover:text-[#B5A695] transition-colors"
                  aria-label="Facebook"
                >
                  <span className="text-xs font-semibold">FB</span>
                </a>
              )}
            </div>
          </div>

          {/* COLUMN 2: Explore */}
          <div>
            <h4 className="text-xs font-semibold tracking-widest uppercase text-[#B5A695] mb-4">
              Explore
            </h4>
            <ul className="space-y-2 text-xs text-[#EAE7E0]/85">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/shop" className="hover:text-white transition-colors">
                  All Furniture
                </Link>
              </li>
              <li>
                <Link to="/category/home-decor" className="hover:text-white transition-colors">
                  Home Decor & Objects
                </Link>
              </li>
              <li>
                <Link to="/collections" className="hover:text-white transition-colors">
                  Curated Collections
                </Link>
              </li>
              <li>
                <Link to="/wishlist" className="hover:text-white transition-colors">
                  My Wishlist
                </Link>
              </li>
            </ul>
          </div>

          {/* COLUMN 3: Information */}
          <div>
            <h4 className="text-xs font-semibold tracking-widest uppercase text-[#B5A695] mb-4">
              Information
            </h4>
            <ul className="space-y-2 text-xs text-[#EAE7E0]/85">
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About the Brand
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact & Showroom
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-white transition-colors">
                  Frequently Asked Questions
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-white transition-colors">
                  Terms & Conditions
                </Link>
              </li>
            </ul>
          </div>

          {/* COLUMN 4: Contact & Showroom */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold tracking-widest uppercase text-[#B5A695] mb-4">
              Showroom & Contact
            </h4>
            <p className="text-xs text-[#EAE7E0]/80 leading-relaxed">
              {siteConfig.shopAddress}
            </p>
            {siteConfig.phoneDisplay && (
              <p className="text-xs text-[#EAE7E0]">
                <span className="text-[#B5A695]">Phone: </span>
                <a href={`tel:${siteConfig.phoneNumber}`} className="hover:underline">
                  {siteConfig.phoneDisplay}
                </a>
              </p>
            )}
            {siteConfig.email && (
              <p className="text-xs text-[#EAE7E0]">
                <span className="text-[#B5A695]">Email: </span>
                <a href={`mailto:${siteConfig.email}`} className="hover:underline">
                  {siteConfig.email}
                </a>
              </p>
            )}
            <p className="text-[11px] text-[#EAE7E0]/60 pt-1">
              {siteConfig.businessHours}
            </p>
          </div>
        </div>

        {/* BOTTOM STRIP: Copyright & Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-[#EAE7E0]/60">
          <p>© {new Date().getFullYear()} {siteConfig.brandName}. All rights reserved.</p>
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
