import React, { useState, useEffect } from 'react';
import { ShoppingBag, Search, User, Menu, X, ChevronDown, ChevronRight, ChevronLeft } from 'lucide-react';
import {
  PRODUCTS_MEGA_MENU_CATEGORIES,
  WARRANTY_DROPDOWN_LINKS,
  SPARE_PARTS_DROPDOWN_LINKS,
  SUGGESTIONS_DROPDOWN_LINKS,
  NavCategoryItem,
} from '@/data/navigation';

interface V2HeaderProps {
  cartCount?: number;
  onOpenCart?: () => void;
}

export const V2Header: React.FC<V2HeaderProps> = ({ cartCount = 0, onOpenCart }) => {
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [announcementIndex, setAnnouncementIndex] = useState(0);
  const [activeCategory, setActiveCategory] = useState<NavCategoryItem>(
    PRODUCTS_MEGA_MENU_CATEGORIES[0]
  );

  const announcements = [
    'Cüraa Black Friday Bash is Live | Limited-Time Offers',
    'Enjoy 10% Off Across All Products | Save up to ₹500',
    'Exclusive Flat 5% Off on Cooktops',
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setAnnouncementIndex((prev) => (prev + 1) % announcements.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [announcements.length]);

  return (
    <>
      {/* 1. Authentic 32px Announcement Bar */}
      <aside
        aria-label="Promotions and Announcements"
        className="w-full bg-[#111111] text-white h-8 flex items-center justify-between px-4 sm:px-8 border-b border-[#222222] select-none text-[12px] font-medium"
      >
        <button
          type="button"
          onClick={() => setAnnouncementIndex((prev) => (prev - 1 + announcements.length) % announcements.length)}
          aria-label="Previous announcement"
          className="text-white/60 hover:text-white transition-colors cursor-pointer"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
        </button>

        <div className="flex-1 text-center truncate px-2 text-white/95">
          {announcements[announcementIndex]}
        </div>

        <button
          type="button"
          onClick={() => setAnnouncementIndex((prev) => (prev + 1) % announcements.length)}
          aria-label="Next announcement"
          className="text-white/60 hover:text-white transition-colors cursor-pointer"
        >
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
      </aside>

      {/* 2. Main Minimal White Header (64px) */}
      <header className="sticky top-0 z-40 bg-white border-b border-[#E5E5E5] transition-all">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between">
          
          {/* Left: Original Red Cüraa Logo */}
          <div className="flex items-center shrink-0">
            <a href="/" aria-label="Cüraa — Return to homepage" className="inline-flex items-center py-1">
              <img
                src="/assets/brand/logo.webp"
                alt="Cüraa"
                className="h-[28px] md:h-[30px] w-auto object-contain select-none"
              />
            </a>
          </div>

          {/* Center: Authentic Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7 text-[15px] font-body font-medium text-[#111111]">
            {/* Products (Mega Menu Trigger) */}
            <div
              className="relative py-2"
              onMouseEnter={() => { setMegaMenuOpen(true); setActiveDropdown(null); }}
            >
              <button
                type="button"
                onClick={() => setMegaMenuOpen(!megaMenuOpen)}
                className="inline-flex items-center gap-1.5 hover:text-[#FF003C] transition-colors cursor-pointer"
              >
                <span>Products</span>
                <ChevronDown className={`h-4 w-4 transition-transform ${megaMenuOpen ? 'rotate-180 text-[#FF003C]' : 'text-neutral-400'}`} />
              </button>
            </div>

            {/* Black Friday Bash */}
            <a href="#black-friday" className="hover:text-[#FF003C] transition-colors py-2">
              Black Friday Bash
            </a>

            {/* Gift Cards */}
            <a href="#gift-cards" className="hover:text-[#FF003C] transition-colors py-2">
              Gift Cards
            </a>

            {/* Warranty */}
            <div
              className="relative py-2"
              onMouseEnter={() => { setActiveDropdown('warranty'); setMegaMenuOpen(false); }}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                type="button"
                onClick={() => setActiveDropdown(activeDropdown === 'warranty' ? null : 'warranty')}
                className="inline-flex items-center gap-1.5 hover:text-[#FF003C] transition-colors cursor-pointer"
              >
                <span>Warranty</span>
                <ChevronDown className={`h-4 w-4 transition-transform ${activeDropdown === 'warranty' ? 'rotate-180 text-[#FF003C]' : 'text-neutral-400'}`} />
              </button>
              {activeDropdown === 'warranty' && (
                <div className="absolute top-full -left-2 z-50 w-64 bg-white rounded-[8px] p-2 shadow-xl border border-[#E5E5E5] space-y-1">
                  {WARRANTY_DROPDOWN_LINKS.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      className="block p-2.5 rounded-[4px] hover:bg-[#F7F3ED] text-xs font-semibold text-[#111111] hover:text-[#FF003C] transition-colors"
                    >
                      {link.title}
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* Spare Parts */}
            <div
              className="relative py-2"
              onMouseEnter={() => { setActiveDropdown('spare-parts'); setMegaMenuOpen(false); }}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                type="button"
                onClick={() => setActiveDropdown(activeDropdown === 'spare-parts' ? null : 'spare-parts')}
                className="inline-flex items-center gap-1.5 hover:text-[#FF003C] transition-colors cursor-pointer"
              >
                <span>Spare Parts</span>
                <ChevronDown className={`h-4 w-4 transition-transform ${activeDropdown === 'spare-parts' ? 'rotate-180 text-[#FF003C]' : 'text-neutral-400'}`} />
              </button>
              {activeDropdown === 'spare-parts' && (
                <div className="absolute top-full -left-20 z-50 w-72 bg-white rounded-[8px] p-2 shadow-xl border border-[#E5E5E5] space-y-1 max-h-80 overflow-y-auto">
                  {SPARE_PARTS_DROPDOWN_LINKS.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      className="block p-2.5 rounded-[4px] hover:bg-[#F7F3ED] text-xs font-semibold text-[#111111] hover:text-[#FF003C] transition-colors"
                    >
                      {link.title}
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* Suggestions */}
            <div
              className="relative py-2"
              onMouseEnter={() => { setActiveDropdown('suggestions'); setMegaMenuOpen(false); }}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                type="button"
                onClick={() => setActiveDropdown(activeDropdown === 'suggestions' ? null : 'suggestions')}
                className="inline-flex items-center gap-1.5 hover:text-[#FF003C] transition-colors cursor-pointer"
              >
                <span>Suggestions</span>
                <ChevronDown className={`h-4 w-4 transition-transform ${activeDropdown === 'suggestions' ? 'rotate-180 text-[#FF003C]' : 'text-neutral-400'}`} />
              </button>
              {activeDropdown === 'suggestions' && (
                <div className="absolute top-full -left-2 z-50 w-64 bg-white rounded-[8px] p-2 shadow-xl border border-[#E5E5E5] space-y-1">
                  {SUGGESTIONS_DROPDOWN_LINKS.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      className="block p-2.5 rounded-[4px] hover:bg-[#F7F3ED] text-xs font-semibold text-[#111111] hover:text-[#FF003C] transition-colors"
                    >
                      {link.title}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </nav>

          {/* Right: Search, Account & Shopping Bag Actions */}
          <div className="flex items-center gap-1 sm:gap-2">
            <button
              type="button"
              aria-label="Search"
              className="h-10 w-10 flex items-center justify-center text-[#111111] hover:text-[#FF003C] transition-colors cursor-pointer"
            >
              <Search className="h-5 w-5 stroke-[2]" />
            </button>

            <a
              href="/account"
              aria-label="Account"
              className="h-10 w-10 flex items-center justify-center text-[#111111] hover:text-[#FF003C] transition-colors cursor-pointer"
            >
              <User className="h-5 w-5 stroke-[2]" />
            </a>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Shopping bag with ${cartCount} items`}
              className="relative h-10 w-10 flex items-center justify-center text-[#111111] hover:text-[#FF003C] transition-colors cursor-pointer"
            >
              <ShoppingBag className="h-5 w-5 stroke-[2]" />
              {cartCount > 0 && (
                <span className="absolute top-1 right-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#FF003C] text-white text-[10px] font-bold px-1">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden h-10 w-10 flex items-center justify-center text-[#111111] hover:text-[#FF003C] cursor-pointer"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

        </div>

        {/* Clean Interactive Mega Menu Attached Below Header */}
        {megaMenuOpen && (
          <div
            className="absolute top-full left-0 w-full bg-white border-b border-[#E5E5E5] shadow-xl z-50 animate-in fade-in duration-200"
            onMouseLeave={() => setMegaMenuOpen(false)}
          >
            <div className="max-w-[1320px] mx-auto p-6 sm:p-8">
              <div className="grid grid-cols-12 gap-8">
                {/* Categories Sidebar */}
                <div className="col-span-12 sm:col-span-3 border-r border-[#E5E5E5] pr-6 space-y-1">
                  {PRODUCTS_MEGA_MENU_CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setActiveCategory(cat)}
                      className={`w-full text-left p-3 rounded-[6px] text-sm font-semibold transition-colors flex items-center justify-between cursor-pointer ${
                        activeCategory.id === cat.id
                          ? 'bg-[#F7F3ED] text-[#FF003C]'
                          : 'text-[#111111] hover:bg-neutral-50'
                      }`}
                    >
                      <span>{cat.name}</span>
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  ))}
                </div>

                {/* Product Grid */}
                <div className="col-span-12 sm:col-span-9 pl-2">
                  <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#E5E5E5]">
                    <span className="font-heading font-bold text-lg text-[#111111]">
                      {activeCategory.name}
                    </span>
                    <a href={activeCategory.viewAllHref} className="text-xs font-semibold text-[#FF003C] hover:underline">
                      View all in {activeCategory.name} →
                    </a>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    {activeCategory.products.map((prod) => (
                      <a
                        key={prod.id}
                        href={prod.href}
                        onClick={() => setMegaMenuOpen(false)}
                        className="group block p-3 rounded-[6px] border border-[#E5E5E5] hover:border-[#111111] transition-all bg-white"
                      >
                        <div className="aspect-square bg-[#F7F3ED] rounded-[4px] p-2 mb-2 flex items-center justify-center overflow-hidden">
                          <img
                            src={prod.image}
                            alt={prod.name}
                            className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                        <h4 className="font-heading font-bold text-sm text-[#111111] group-hover:text-[#FF003C] transition-colors">
                          {prod.name}
                        </h4>
                        <span className="font-heading font-bold text-xs text-[#FF003C] block mt-1">
                          {prod.price}
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden fixed inset-0 top-24 z-50 bg-white p-6 overflow-y-auto space-y-6">
            <nav className="flex flex-col space-y-4 text-base font-body font-semibold text-[#111111]">
              <a href="#hero" onClick={() => setMobileMenuOpen(false)}>BlendLab Pro 2.0</a>
              <a href="#features" onClick={() => setMobileMenuOpen(false)}>Features</a>
              <a href="#specs" onClick={() => setMobileMenuOpen(false)}>Specifications</a>
              <a href="#reviews" onClick={() => setMobileMenuOpen(false)}>Reviews</a>
              <a href="#faq" onClick={() => setMobileMenuOpen(false)}>FAQ</a>
              <a href="#black-friday" onClick={() => setMobileMenuOpen(false)}>Black Friday Bash</a>
              <a href="#gift-cards" onClick={() => setMobileMenuOpen(false)}>Gift Cards</a>
            </nav>
          </div>
        )}
      </header>
    </>
  );
};

export default V2Header;
