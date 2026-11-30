import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Search, Heart, Menu, X, ChevronDown, PhoneCall } from "lucide-react";
import { siteConfig } from "../../config/siteConfig";
import { categories } from "../../data/categories";
import { collections } from "../../data/collections";
import { useWishlist } from "../../context/WishlistContext";

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [livingDropdownOpen, setLivingDropdownOpen] = useState(false);
  const [bedroomDropdownOpen, setBedroomDropdownOpen] = useState(false);
  const [collectionsDropdownOpen, setCollectionsDropdownOpen] = useState(false);

  const { count: wishlistCount } = useWishlist();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 25);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setSearchQuery("");
    }
  };

  const livingCategories = categories.filter((c) => c.room === "living");
  const bedroomCategories = categories.filter((c) => c.room === "bedroom");

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? "bg-[#F5F3EE]/95 backdrop-blur-md shadow-xs border-b border-[#383631]/10 py-3"
            : "bg-[#F5F3EE] border-b border-[#383631]/8 py-4 sm:py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-8 lg:gap-14">
            {/* BRAND LOGO with spacious margin */}
            <div className="shrink-0 flex items-center pr-4">
              <Link to="/" className="group flex flex-col">
                <span className="font-serif font-bold text-xl sm:text-2xl lg:text-[23px] tracking-[0.14em] text-[#383631] uppercase transition-colors group-hover:text-[#75695D] leading-tight">
                  HandCrafted
                </span>
                <span className="text-[9px] sm:text-[10px] tracking-[0.28em] text-[#75695D] uppercase font-sans font-semibold -mt-0.5">
                  WOOD ELEGANCE
                </span>
              </Link>
            </div>

            {/* NAVIGATION LINKS (Desktop - Spacious & Elegant) */}
            <nav className="hidden lg:flex items-center space-x-7 xl:space-x-8 text-xs font-semibold uppercase tracking-widest text-[#383631]">
              <Link
                to="/"
                className="hover:text-[#B5A695] transition-colors py-2 flex items-center"
              >
                <span>The Showroom</span>
              </Link>

              {/* LIVING ROOM DROPDOWN (Ashley Focus) */}
              <div
                className="relative"
                onMouseEnter={() => setLivingDropdownOpen(true)}
                onMouseLeave={() => setLivingDropdownOpen(false)}
              >
                <Link
                  to="/shop?room=living"
                  className="flex items-center hover:text-[#B5A695] transition-colors py-2"
                >
                  <span className="font-bold text-[#383631]">Living Room</span>
                  <ChevronDown className="w-3.5 h-3.5 ml-1 text-[#75695D]" />
                </Link>

                {livingDropdownOpen && (
                  <div className="absolute top-full -left-6 w-80 bg-[#FFFFFF] shadow-2xl border border-[#B5A695]/30 p-5 z-50 animate-fadeIn">
                    <div className="text-[10px] font-bold tracking-widest text-[#75695D] uppercase mb-3 pb-1 border-b border-[#EAE7E0]">
                      Living Room Collection
                    </div>
                    <ul className="space-y-1.5">
                      {livingCategories.map((cat) => (
                        <li key={cat.id}>
                          <Link
                            to={`/category/${cat.slug}`}
                            onClick={() => setLivingDropdownOpen(false)}
                            className="flex items-center justify-between px-2.5 py-1.5 text-xs text-[#383631] hover:bg-[#F5F3EE] transition-colors font-medium"
                          >
                            <span>{cat.name}</span>
                            <span className="text-[10px] text-[#75695D]">({cat.itemCount})</span>
                          </Link>
                        </li>
                      ))}
                      <li className="pt-2 border-t border-[#EAE7E0]">
                        <Link
                          to="/shop?room=living"
                          onClick={() => setLivingDropdownOpen(false)}
                          className="block px-2.5 py-1 text-[11px] text-[#75695D] hover:text-[#383631] font-bold uppercase tracking-wider"
                        >
                          Explore Full Living Room &rarr;
                        </Link>
                      </li>
                    </ul>
                  </div>
                )}
              </div>

              {/* BEDROOM DROPDOWN */}
              <div
                className="relative"
                onMouseEnter={() => setBedroomDropdownOpen(true)}
                onMouseLeave={() => setBedroomDropdownOpen(false)}
              >
                <Link
                  to="/shop?room=bedroom"
                  className="flex items-center hover:text-[#B5A695] transition-colors py-2"
                >
                  <span>Bedroom</span>
                  <ChevronDown className="w-3.5 h-3.5 ml-1 text-[#75695D]" />
                </Link>

                {bedroomDropdownOpen && (
                  <div className="absolute top-full -left-6 w-72 bg-[#FFFFFF] shadow-2xl border border-[#B5A695]/30 p-5 z-50 animate-fadeIn">
                    <div className="text-[10px] font-bold tracking-widest text-[#75695D] uppercase mb-3 pb-1 border-b border-[#EAE7E0]">
                      Bedroom Suites
                    </div>
                    <ul className="space-y-1.5">
                      {bedroomCategories.map((cat) => (
                        <li key={cat.id}>
                          <Link
                            to={`/category/${cat.slug}`}
                            onClick={() => setBedroomDropdownOpen(false)}
                            className="flex items-center justify-between px-2.5 py-1.5 text-xs text-[#383631] hover:bg-[#F5F3EE] transition-colors font-medium"
                          >
                            <span>{cat.name}</span>
                            <span className="text-[10px] text-[#75695D]">({cat.itemCount})</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* DINING & CROCKERY */}
              <Link
                to="/category/crockery-units"
                className="hover:text-[#B5A695] transition-colors py-2"
              >
                Dining
              </Link>

              {/* COLLECTIONS DROPDOWN */}
              <div
                className="relative"
                onMouseEnter={() => setCollectionsDropdownOpen(true)}
                onMouseLeave={() => setCollectionsDropdownOpen(false)}
              >
                <Link
                  to="/collections"
                  className="flex items-center hover:text-[#B5A695] transition-colors py-2"
                >
                  <span>Collections</span>
                  <ChevronDown className="w-3.5 h-3.5 ml-1 text-[#75695D]" />
                </Link>

                {collectionsDropdownOpen && (
                  <div className="absolute top-full -left-6 w-72 bg-[#FFFFFF] shadow-2xl border border-[#B5A695]/30 p-5 z-50 animate-fadeIn">
                    <div className="text-[10px] font-bold tracking-widest text-[#75695D] uppercase mb-3 pb-1 border-b border-[#EAE7E0]">
                      Curated Series
                    </div>
                    <ul className="space-y-1.5">
                      {collections.map((col) => (
                        <li key={col.id}>
                          <Link
                            to={`/collections#${col.slug}`}
                            onClick={() => setCollectionsDropdownOpen(false)}
                            className="block px-2.5 py-1.5 text-xs text-[#383631] hover:bg-[#F5F3EE] transition-colors font-medium"
                          >
                            {col.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* ALL FURNITURE */}
              <Link
                to="/shop"
                className="hover:text-[#B5A695] transition-colors py-2"
              >
                All Furniture
              </Link>

              {/* ABOUT US */}
              <Link
                to="/about"
                className="hover:text-[#B5A695] transition-colors py-2"
              >
                About
              </Link>

              {/* CONTACT */}
              <Link
                to="/contact"
                className="hover:text-[#B5A695] transition-colors py-2"
              >
                Contact
              </Link>
            </nav>

            {/* ACTION ICONS (Search, Wishlist, Concierge Call, Mobile Menu) */}
            <div className="flex-1 flex items-center justify-end space-x-4 sm:space-x-5">
              <button
                type="button"
                onClick={() => setSearchOpen(!searchOpen)}
                className="p-1.5 text-[#383631] hover:text-[#B5A695] transition-colors cursor-pointer"
                title="Search furniture"
                aria-label="Search furniture"
              >
                <Search className="w-5 h-5" />
              </button>

              <Link
                to="/wishlist"
                className="relative p-1.5 text-[#383631] hover:text-[#B5A695] transition-colors"
                title="Wishlist"
                aria-label="Wishlist"
              >
                <Heart className="w-5 h-5" />
                {wishlistCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-[#383631] text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-medium font-sans">
                    {wishlistCount}
                  </span>
                )}
              </Link>

              {siteConfig.phoneNumber && (
                <a
                  href={`tel:${siteConfig.phoneNumber}`}
                  className="hidden md:inline-flex items-center space-x-1.5 px-3 py-1.5 border border-[#B5A695]/40 text-xs font-semibold text-[#383631] hover:bg-[#EAE7E0] transition-colors"
                >
                  <PhoneCall className="w-3.5 h-3.5 text-[#75695D]" />
                  <span>Showroom</span>
                </a>
              )}

              {/* Mobile Menu Hamburger */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="lg:hidden p-1.5 text-[#383631] hover:text-[#B5A695] transition-colors cursor-pointer"
                aria-label="Open mobile menu"
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>

        {/* SEARCH BAR DRAWER */}
        {searchOpen && (
          <div className="border-t border-[#383631]/10 bg-[#FFFFFF] px-4 py-4 animate-fadeIn">
            <div className="max-w-3xl mx-auto">
              <form onSubmit={handleSearchSubmit} className="relative flex items-center">
                <Search className="absolute left-3.5 w-5 h-5 text-[#75695D]" />
                <input
                  type="text"
                  placeholder="Search living room, sofas, TV units, king size beds, wardrobes, jhulas..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  autoFocus
                  className="w-full bg-[#F5F3EE] border border-[#B5A695]/40 py-2.5 pl-11 pr-10 text-xs sm:text-sm text-[#383631] placeholder-[#75695D]/70 focus:outline-none focus:border-[#383631]"
                />
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  className="absolute right-3 text-[#75695D] hover:text-[#383631]"
                  aria-label="Close search"
                >
                  <X className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
        )}
      </header>

      {/* MOBILE DRAWER NAVIGATION */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-[#383631]/60 backdrop-blur-xs transition-opacity"
            onClick={() => setMobileMenuOpen(false)}
          />

          <div className="relative ml-auto w-full max-w-xs bg-[#F5F3EE] h-full shadow-2xl p-6 flex flex-col justify-between overflow-y-auto">
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-[#383631]/10">
                <div className="flex flex-col">
                  <span className="font-serif font-bold text-lg tracking-widest text-[#383631] uppercase leading-tight">
                    HandCrafted
                  </span>
                  <span className="text-[9px] tracking-[0.25em] text-[#75695D] uppercase font-sans font-semibold">
                    WOOD ELEGANCE
                  </span>
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1 text-[#383631] hover:text-[#75695D]"
                  aria-label="Close menu"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="mt-6 space-y-4 text-xs font-semibold uppercase tracking-wider text-[#383631]">
                <Link
                  to="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-2 border-b border-[#EAE7E0]"
                >
                  The Showroom
                </Link>

                {/* Living Room */}
                <div className="py-2 border-b border-[#EAE7E0]">
                  <Link
                    to="/shop?room=living"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block font-bold text-[#383631] mb-2"
                  >
                    Living Room Collection &rarr;
                  </Link>
                  <div className="pl-3 space-y-1.5 font-normal text-[#75695D]">
                    {livingCategories.map((c) => (
                      <Link
                        key={c.id}
                        to={`/category/${c.slug}`}
                        onClick={() => setMobileMenuOpen(false)}
                        className="block py-1 hover:text-[#383631]"
                      >
                        {c.name}
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Bedroom */}
                <div className="py-2 border-b border-[#EAE7E0]">
                  <Link
                    to="/shop?room=bedroom"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block font-bold text-[#383631] mb-2"
                  >
                    Bedroom Suites &rarr;
                  </Link>
                  <div className="pl-3 space-y-1.5 font-normal text-[#75695D]">
                    {bedroomCategories.map((c) => (
                      <Link
                        key={c.id}
                        to={`/category/${c.slug}`}
                        onClick={() => setMobileMenuOpen(false)}
                        className="block py-1 hover:text-[#383631]"
                      >
                        {c.name}
                      </Link>
                    ))}
                  </div>
                </div>

                <Link
                  to="/category/crockery-units"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-2 border-b border-[#EAE7E0]"
                >
                  Dining & Crockery
                </Link>

                <Link
                  to="/shop"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-2 border-b border-[#EAE7E0]"
                >
                  All Furniture
                </Link>

                <Link
                  to="/collections"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-2 border-b border-[#EAE7E0]"
                >
                  Collections
                </Link>

                <Link
                  to="/about"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-2 border-b border-[#EAE7E0]"
                >
                  About Us
                </Link>

                <Link
                  to="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-2 border-b border-[#EAE7E0]"
                >
                  Contact & Showroom
                </Link>

                <Link
                  to="/wishlist"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center py-2 text-[#383631]"
                >
                  <Heart className="w-4 h-4 mr-2" />
                  <span>Wishlist ({wishlistCount})</span>
                </Link>
              </div>
            </div>

            <div className="pt-6 border-t border-[#383631]/10 text-xs text-[#75695D]">
              <p className="font-semibold text-[#383631] mb-1">{siteConfig.brandName}</p>
              <p className="text-[11px] mb-1">{siteConfig.shopAddress}</p>
              <p className="text-[11px]">{siteConfig.businessHours}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
