import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Search, Heart, Menu, X, ChevronDown } from "lucide-react";
import { siteConfig } from "../../config/siteConfig";
import { categories } from "../../data/categories";
import { collections } from "../../data/collections";
import { useWishlist } from "../../context/WishlistContext";

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [furnitureDropdownOpen, setFurnitureDropdownOpen] = useState(false);
  const [collectionsDropdownOpen, setCollectionsDropdownOpen] = useState(false);

  const { count: wishlistCount } = useWishlist();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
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

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? "bg-[#F5F3EE]/95 backdrop-blur-md shadow-xs border-b border-[#383631]/10 py-3.5"
            : "bg-[#F5F3EE] border-b border-[#383631]/8 py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* LEFT: Text Brand Logo Placeholder */}
            <div className="flex-1 flex items-center">
              <Link to="/" className="group flex flex-col">
                <span className="font-semibold text-xl tracking-[0.18em] text-[#383631] uppercase transition-colors group-hover:text-[#75695D]">
                  {siteConfig.brandName}
                </span>
                <span className="text-[10px] tracking-[0.25em] text-[#75695D] uppercase mt-0.5 font-normal">
                  ANTIQUE & HERITAGE
                </span>
              </Link>
            </div>

            {/* CENTER: Navigation Links (Desktop) */}
            <nav className="hidden lg:flex items-center space-x-8">
              <Link
                to="/"
                className="text-sm font-medium tracking-wide text-[#383631] hover:text-[#B5A695] transition-colors"
              >
                Home
              </Link>

              {/* Furniture Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setFurnitureDropdownOpen(true)}
                onMouseLeave={() => setFurnitureDropdownOpen(false)}
              >
                <Link
                  to="/shop"
                  className="flex items-center text-sm font-medium tracking-wide text-[#383631] hover:text-[#B5A695] transition-colors py-2"
                >
                  <span>Furniture</span>
                  <ChevronDown className="w-3.5 h-3.5 ml-1 text-[#75695D]" />
                </Link>

                {furnitureDropdownOpen && (
                  <div className="absolute top-full -left-4 w-72 bg-[#FFFFFF] shadow-xl border border-[#B5A695]/30 rounded-none p-4 py-3 z-50 animate-fadeIn">
                    <div className="text-[11px] font-semibold tracking-widest text-[#75695D] uppercase mb-2 px-2 pb-1 border-b border-[#EAE7E0]">
                      Furniture Categories
                    </div>
                    <ul className="space-y-1">
                      {categories.map((cat) => (
                        <li key={cat.id}>
                          <Link
                            to={`/category/${cat.slug}`}
                            onClick={() => setFurnitureDropdownOpen(false)}
                            className="block px-2.5 py-1.5 text-xs text-[#383631] hover:bg-[#F5F3EE] hover:text-[#383631] font-medium transition-colors"
                          >
                            {cat.name}
                          </Link>
                        </li>
                      ))}
                      <li className="pt-2 border-t border-[#EAE7E0]">
                        <Link
                          to="/shop"
                          onClick={() => setFurnitureDropdownOpen(false)}
                          className="block px-2.5 py-1 text-xs text-[#75695D] hover:text-[#383631] font-semibold uppercase tracking-wider"
                        >
                          View All Furniture &rarr;
                        </Link>
                      </li>
                    </ul>
                  </div>
                )}
              </div>

              {/* Home Decor Link */}
              <Link
                to="/category/home-decor"
                className="text-sm font-medium tracking-wide text-[#383631] hover:text-[#B5A695] transition-colors"
              >
                Home Decor
              </Link>

              {/* Collections Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setCollectionsDropdownOpen(true)}
                onMouseLeave={() => setCollectionsDropdownOpen(false)}
              >
                <Link
                  to="/collections"
                  className="flex items-center text-sm font-medium tracking-wide text-[#383631] hover:text-[#B5A695] transition-colors py-2"
                >
                  <span>Collections</span>
                  <ChevronDown className="w-3.5 h-3.5 ml-1 text-[#75695D]" />
                </Link>

                {collectionsDropdownOpen && (
                  <div className="absolute top-full -left-4 w-64 bg-[#FFFFFF] shadow-xl border border-[#B5A695]/30 rounded-none p-4 py-3 z-50 animate-fadeIn">
                    <div className="text-[11px] font-semibold tracking-widest text-[#75695D] uppercase mb-2 px-2 pb-1 border-b border-[#EAE7E0]">
                      Curated Series
                    </div>
                    <ul className="space-y-1">
                      {collections.map((col) => (
                        <li key={col.id}>
                          <Link
                            to={`/collections#${col.slug}`}
                            onClick={() => setCollectionsDropdownOpen(false)}
                            className="block px-2.5 py-1.5 text-xs text-[#383631] hover:bg-[#F5F3EE] hover:text-[#383631] font-medium transition-colors"
                          >
                            {col.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <Link
                to="/about"
                className="text-sm font-medium tracking-wide text-[#383631] hover:text-[#B5A695] transition-colors"
              >
                About Us
              </Link>

              <Link
                to="/contact"
                className="text-sm font-medium tracking-wide text-[#383631] hover:text-[#B5A695] transition-colors"
              >
                Contact
              </Link>
            </nav>

            {/* RIGHT: Actions (Search, Wishlist, Mobile menu trigger) */}
            <div className="flex-1 flex items-center justify-end space-x-5">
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
                  <span className="absolute -top-1 -right-1 bg-[#383631] text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-medium">
                    {wishlistCount}
                  </span>
                )}
              </Link>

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

        {/* Search Bar Drawer */}
        {searchOpen && (
          <div className="border-t border-[#383631]/10 bg-[#FFFFFF] px-4 py-4 animate-fadeIn">
            <div className="max-w-3xl mx-auto">
              <form onSubmit={handleSearchSubmit} className="relative flex items-center">
                <Search className="absolute left-3.5 w-5 h-5 text-[#75695D]" />
                <input
                  type="text"
                  placeholder="Search by antique piece, category, material (teak, brass, cane)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  autoFocus
                  className="w-full bg-[#F5F3EE] border border-[#B5A695]/40 py-2.5 pl-11 pr-10 text-sm text-[#383631] placeholder-[#75695D]/70 focus:outline-none focus:border-[#383631]"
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

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-[#383631]/60 backdrop-blur-xs transition-opacity"
            onClick={() => setMobileMenuOpen(false)}
          />

          {/* Drawer content */}
          <div className="relative ml-auto w-full max-w-xs bg-[#F5F3EE] h-full shadow-2xl p-6 flex flex-col justify-between overflow-y-auto">
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-[#383631]/10">
                <span className="font-semibold text-lg tracking-[0.16em] text-[#383631] uppercase">
                  {siteConfig.brandName}
                </span>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1 text-[#383631] hover:text-[#75695D]"
                  aria-label="Close menu"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="mt-6 space-y-4">
                <Link
                  to="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-base font-medium text-[#383631] py-2 border-b border-[#EAE7E0]"
                >
                  Home
                </Link>

                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#75695D] mb-2">
                    Furniture
                  </div>
                  <div className="pl-3 space-y-2">
                    <Link
                      to="/shop"
                      onClick={() => setMobileMenuOpen(false)}
                      className="block text-sm text-[#383631] font-medium"
                    >
                      All Furniture
                    </Link>
                    {categories.map((c) => (
                      <Link
                        key={c.id}
                        to={`/category/${c.slug}`}
                        onClick={() => setMobileMenuOpen(false)}
                        className="block text-sm text-[#75695D] hover:text-[#383631]"
                      >
                        {c.name}
                      </Link>
                    ))}
                  </div>
                </div>

                <Link
                  to="/collections"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-base font-medium text-[#383631] py-2 border-b border-[#EAE7E0]"
                >
                  Collections
                </Link>

                <Link
                  to="/about"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-base font-medium text-[#383631] py-2 border-b border-[#EAE7E0]"
                >
                  About Us
                </Link>

                <Link
                  to="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-base font-medium text-[#383631] py-2 border-b border-[#EAE7E0]"
                >
                  Contact
                </Link>

                <Link
                  to="/wishlist"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center text-base font-medium text-[#383631] py-2"
                >
                  <Heart className="w-4 h-4 mr-2" />
                  <span>Wishlist ({wishlistCount})</span>
                </Link>
              </div>
            </div>

            <div className="pt-6 border-t border-[#383631]/10 text-xs text-[#75695D]">
              <p className="mb-1">{siteConfig.businessHours}</p>
              <p>{siteConfig.shopAddress}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
