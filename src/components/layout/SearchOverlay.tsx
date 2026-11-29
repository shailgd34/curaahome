import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, Copy, Check, ChevronRight, Sparkles } from 'lucide-react';
import { cn } from '@/utils/cn';
import { PRODUCTS_MEGA_MENU_CATEGORIES, NavProductItem } from '@/data/navigation';

export interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  className?: string;
}

interface SearchableItem extends NavProductItem {
  categoryName: string;
  isOffer?: boolean;
}

const ANIMATED_PLACEHOLDERS = [
  'Search products...',
  'Search via categories...',
  'Search via product name...',
  'Search "BlendLab Pro 2.0"...',
  'Search "Retro Electric Kettle"...',
  'Search "ChopLab Pro"...',
  'Search "Kitchen Weighing Scale"...',
];

export const SearchOverlay: React.FC<SearchOverlayProps> = ({
  isOpen,
  onClose,
  className,
}) => {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  // Compile all verified products across categories
  const allCatalogProducts: SearchableItem[] = PRODUCTS_MEGA_MENU_CATEGORIES.flatMap(
    (c) =>
      c.products.map((p) => ({
        ...p,
        categoryName: c.name,
      }))
  );

  // Add verified warranty items matching live curaahome.com search results
  const warrantyProducts: SearchableItem[] = [
    {
      id: 'blp2-extended-warranty',
      name: 'BlendLabPro 2.0 Extended Warranty (1 Year)',
      tagline: 'Comprehensive motor & electronics breakdown protection',
      price: '₹899',
      image: '/assets/variants/imgi_293_blp2-red-web-24324f387528b4c8.webp',
      href: '/warranty/extended',
      categoryName: 'Warranty',
    },
    {
      id: 'choplab-extended-warranty',
      name: 'Cüraa ChopLab Pro Extended Warranty',
      tagline: '1-Year extended accidental motor protection',
      price: '₹399',
      image: '/assets/products/choplab pro.webp',
      href: '/warranty/extended',
      categoryName: 'Warranty',
    },
  ];

  const fullSearchIndex = [...allCatalogProducts, ...warrantyProducts];

  const categoryFilters = [
    'All',
    'Blenders',
    'Choppers',
    'Cooktops & Kettles',
    'Weighing Scales',
    'Kitchen Essentials',
  ];

  // Rotate animated search prompts every 2.6 seconds when open and query is empty
  useEffect(() => {
    if (!isOpen || query.trim() !== '') return;

    const interval = setInterval(() => {
      setPlaceholderIndex((prev) => (prev + 1) % ANIMATED_PLACEHOLDERS.length);
    }, 2600);

    return () => clearInterval(interval);
  }, [isOpen, query]);

  const handleCopyCode = (code: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (navigator.clipboard) {
      navigator.clipboard.writeText(code).then(() => {
        setCopiedCode(code);
        setTimeout(() => setCopiedCode(null), 2200);
      });
    }
  };

  const handleQueryChange = (val: string) => {
    setQuery(val);
    if (val.trim() && selectedCategory !== 'All') {
      setSelectedCategory('All');
    }
  };

  const filteredProducts = fullSearchIndex.filter((item) => {
    const matchesQuery =
      query.trim() === '' ||
      item.name.toLowerCase().includes(query.toLowerCase()) ||
      item.tagline.toLowerCase().includes(query.toLowerCase()) ||
      item.categoryName.toLowerCase().includes(query.toLowerCase());

    const matchesCategory =
      selectedCategory === 'All' ||
      (selectedCategory === 'Blenders' && item.categoryName === 'Blend & Mix') ||
      (selectedCategory === 'Choppers' && item.categoryName === 'Chop & Dice') ||
      (selectedCategory === 'Cooktops & Kettles' && item.categoryName === 'Heat, Cook & Grill') ||
      (selectedCategory === 'Weighing Scales' && item.categoryName === 'Weigh & Measure') ||
      (selectedCategory === 'Kitchen Essentials' && item.categoryName === 'Kitchen Essentials');

    return matchesQuery && matchesCategory;
  });

  // User mandate: Show only 2-3 products in the list
  const displayedProducts = filteredProducts.slice(0, 3);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      setTimeout(() => inputRef.current?.focus(), 60);
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') onClose();
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => {
        document.body.style.overflow = 'unset';
        window.removeEventListener('keydown', handleKeyDown);
      };
    }
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className={cn('fixed inset-0 z-50 overflow-hidden', className)}>
          {/* Backdrop Overlay covering everything below */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-[2px]"
          />

          {/* Top Full-Width Search Panel Attached to Top Header */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full bg-white border-b border-neutral-200 shadow-[0_24px_64px_rgba(0,0,0,0.18)] pt-4 pb-5"
          >
            <div className="w-full px-6 md:px-10 xl:px-[70px]">
              {/* Top Row: Full-Width Search Input with Red Focus Ring & Animated Placeholders */}
              <div className="relative flex items-center gap-3 px-4 py-3 rounded-2xl border-2 border-neutral-200 focus-within:border-brand transition-colors bg-white shadow-xs">
                <Search className="h-5 w-5 text-neutral-400 stroke-[2] shrink-0" />

                {/* Input with animated dynamic placeholder */}
                <div className="relative flex-1 flex items-center min-w-0 h-6">
                  <input
                    ref={inputRef}
                    type="text"
                    value={query}
                    onChange={(e) => handleQueryChange(e.target.value)}
                    placeholder=""
                    aria-label="Search products"
                    className="w-full bg-transparent font-body text-[15.5px] sm:text-[16px] text-carbon focus:outline-none relative z-10"
                  />

                  {/* Smooth Animated Placeholder Transition */}
                  {!query && (
                    <div className="absolute inset-0 flex items-center pointer-events-none z-0 overflow-hidden">
                      <AnimatePresence mode="wait">
                        <motion.span
                          key={placeholderIndex}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          transition={{ duration: 0.22, ease: 'easeOut' }}
                          className="font-body text-[15px] sm:text-[16px] text-neutral-400 select-none truncate"
                        >
                          {ANIMATED_PLACEHOLDERS[placeholderIndex]}
                        </motion.span>
                      </AnimatePresence>
                    </div>
                  )}
                </div>

                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="Clear search input"
                    className="p-1 rounded-full text-neutral-400 hover:text-carbon hover:bg-neutral-100 transition-colors z-10"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close search"
                  className="p-1.5 rounded-full text-neutral-400 hover:text-carbon hover:bg-neutral-100 transition-colors shrink-0 z-10"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Quick Category Filter Pills */}
              <div className="flex items-center gap-2 overflow-x-auto scrollbar-none py-2 mt-2">
                {categoryFilters.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={cn(
                      'font-body text-[13px] font-medium px-3.5 py-1.5 rounded-full whitespace-nowrap transition-all duration-150',
                      selectedCategory === cat
                        ? 'bg-brand text-white shadow-xs'
                        : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200 hover:text-carbon'
                    )}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* High-Impact Active Offers & Campaigns Section */}
              <div className="mt-2 p-2.5 rounded-2xl bg-gradient-to-r from-[#F8F6F2] to-white border border-neutral-200/80 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="inline-flex items-center gap-1 bg-brand text-white text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full shrink-0">
                    <Sparkles className="h-2.5 w-2.5" />
                    OFFER
                  </span>
                  <div className="flex flex-col sm:flex-row sm:items-center sm:gap-2 min-w-0">
                    <span className="font-body text-[13px] font-semibold text-carbon truncate">
                      Flat 5% Off on Induction Cooktops & Blenders
                    </span>
                    <span className="font-body text-[12px] text-neutral-500 hidden sm:inline">
                      • Code:
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={(e) => handleCopyCode('COOKTOP5', e)}
                  className={cn(
                    'inline-flex items-center gap-1 px-2.5 py-1 rounded-lg font-mono text-[11.5px] font-bold transition-all border active:scale-95 shrink-0',
                    copiedCode === 'COOKTOP5'
                      ? 'bg-emerald-600 text-white border-emerald-600'
                      : 'bg-white text-brand border-neutral-200 hover:border-brand shadow-2xs'
                  )}
                  title="Click to copy coupon code"
                >
                  <span>COOKTOP5</span>
                  {copiedCode === 'COOKTOP5' ? (
                    <Check className="h-3 w-3 stroke-[3]" />
                  ) : (
                    <Copy className="h-3 w-3 stroke-[2] text-neutral-400" />
                  )}
                </button>
              </div>

              {/* Results Header (Showing 2-3 products) */}
              <div className="flex items-center justify-between mt-3 mb-1 px-1">
                <span className="font-body text-[12px] font-semibold uppercase tracking-wider text-neutral-400">
                  {query.trim() === '' ? 'Featured Products' : `Results (${filteredProducts.length})`}
                </span>
                <span className="font-body text-[12px] text-neutral-400">
                  {selectedCategory !== 'All' ? selectedCategory : 'All Categories'} • Showing {displayedProducts.length} of {filteredProducts.length}
                </span>
              </div>

              {/* Product List: STRICTLY 2-3 PRODUCTS */}
              <div className="divide-y divide-neutral-100 pr-1">
                {displayedProducts.length > 0 ? (
                  displayedProducts.map((p) => (
                    <a
                      key={p.id}
                      href={p.href}
                      onClick={onClose}
                      className="group flex items-center justify-between py-2.5 hover:bg-neutral-50 px-2 rounded-xl transition-colors"
                    >
                      {/* Left: Product Thumbnail & Title */}
                      <div className="flex items-center gap-3.5 min-w-0">
                        <div className="h-11 w-11 rounded-xl bg-[#F8F6F2] p-1.5 shrink-0 flex items-center justify-center border border-neutral-100 overflow-hidden">
                          <img
                            src={p.image}
                            alt={p.name}
                            className="h-full w-full object-contain rounded-lg group-hover:scale-105 transition-transform"
                            loading="lazy"
                          />
                        </div>
                        <div className="flex flex-col min-w-0">
                          <span className="font-body text-[14.5px] font-medium text-carbon group-hover:text-brand transition-colors truncate">
                            {p.name}
                          </span>
                          <span className="font-body text-[12px] text-neutral-400 truncate">
                            {p.categoryName} {p.tagline ? `• ${p.tagline}` : ''}
                          </span>
                        </div>
                      </div>

                      {/* Right: Price */}
                      <div className="pl-4 shrink-0 text-right">
                        <span className="font-body font-semibold text-[15px] text-carbon">
                          {p.price}
                        </span>
                      </div>
                    </a>
                  ))
                ) : (
                  <div className="py-6 text-center">
                    <p className="font-body text-[14.5px] text-neutral-500">
                      No products found for "{query}".
                    </p>
                    <p className="font-body text-xs text-neutral-400 mt-1">
                      Try searching for "BlendLab", "Chopper", or "Kettle".
                    </p>
                  </div>
                )}
              </div>

              {/* Bottom Row: View All Products */}
              <div className="pt-2.5 mt-1 border-t border-neutral-100 text-center flex items-center justify-between px-1">
                <span className="font-body text-[12px] text-neutral-400">
                  Showing top {displayedProducts.length} matches
                </span>
                <a
                  href="/collections/all"
                  onClick={onClose}
                  className="inline-flex items-center gap-1 font-body text-[13.5px] font-semibold text-brand hover:text-brand-hover hover:underline transition-all"
                >
                  <span>View All Products ({fullSearchIndex.length})</span>
                  <ChevronRight className="h-4 w-4 stroke-[2.2]" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default SearchOverlay;