import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronRight, ChevronLeft } from 'lucide-react';
import { cn } from '@/utils/cn';
import {
  PRODUCTS_MEGA_MENU_CATEGORIES,
  NavCategoryItem,
  WARRANTY_DROPDOWN_LINKS,
  SPARE_PARTS_DROPDOWN_LINKS,
  SUGGESTIONS_DROPDOWN_LINKS,
} from '@/data/navigation';

export interface MobileNavigationProps {
  isOpen: boolean;
  onClose: () => void;
  className?: string;
}

type DrillDownView = 'root' | 'categories' | 'products' | 'warranty' | 'spare-parts' | 'suggestions';

export const MobileNavigation: React.FC<MobileNavigationProps> = ({
  isOpen,
  onClose,
  className,
}) => {
  const [view, setView] = useState<DrillDownView>('root');
  const [selectedCategory, setSelectedCategory] = useState<NavCategoryItem | null>(null);

  useEffect(() => {
    if (!isOpen) {
      const timer = setTimeout(() => {
        setView('root');
        setSelectedCategory(null);
      }, 250);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen]);

  const handleCategorySelect = (cat: NavCategoryItem) => {
    setSelectedCategory(cat);
    setView('products');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className={cn('fixed inset-0 z-50 overflow-hidden lg:hidden', className)}>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-[2px]"
          />

          {/* Drawer Sheet */}
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ duration: 0.24, ease: [0.2, 0.0, 0.2, 1] }}
            className="fixed inset-y-0 left-0 z-10 w-full max-w-[340px] bg-white shadow-xl flex flex-col justify-between"
          >
            {/* Header */}
            <div className="flex h-16 items-center justify-between px-6 border-b border-border">
              {view !== 'root' ? (
                <button
                  type="button"
                  onClick={() => {
                    if (view === 'products') setView('categories');
                    else setView('root');
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-body font-medium text-neutral-500 hover:text-carbon"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span>Back</span>
                </button>
              ) : (
                <a href="/" onClick={onClose} className="inline-flex items-center py-1">
                  <img
                    src="/assets/brand/logo.webp"
                    alt="Cüraa"
                    className="h-[22px] w-auto object-contain select-none"
                  />
                </a>
              )}

              <button
                type="button"
                onClick={onClose}
                aria-label="Close menu"
                className="p-1.5 text-neutral-400 hover:text-carbon transition-colors rounded"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Scrollable Navigation Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6">
              <AnimatePresence mode="wait">
                {/* 1. Main Navigation Level */}
                {view === 'root' && (
                  <motion.div
                    key="root"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.15 }}
                    className="flex flex-col divide-y divide-border/50"
                  >
                    {/* Products */}
                    <button
                      type="button"
                      onClick={() => setView('categories')}
                      className="flex w-full items-center justify-between py-4 text-left font-body font-medium text-[17px] text-carbon hover:text-brand transition-colors"
                    >
                      <span>Products</span>
                      <ChevronRight className="h-4 w-4 text-neutral-400" />
                    </button>

                    {/* Black Friday Bash */}
                    <a
                      href="#black-friday"
                      onClick={onClose}
                      className="flex items-center justify-between py-4 font-body font-medium text-[17px] text-brand hover:text-brand-hover transition-colors"
                    >
                      <span>Black Friday Bash</span>
                      <span className="rounded bg-brand px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white font-body">
                        Live
                      </span>
                    </a>

                    {/* Gift Cards */}
                    <a
                      href="#gift-cards"
                      onClick={onClose}
                      className="py-4 font-body font-medium text-[17px] text-carbon hover:text-brand transition-colors"
                    >
                      Gift Cards
                    </a>

                    {/* Warranty */}
                    <button
                      type="button"
                      onClick={() => setView('warranty')}
                      className="flex w-full items-center justify-between py-4 text-left font-body font-medium text-[17px] text-carbon hover:text-brand transition-colors"
                    >
                      <span>Warranty</span>
                      <ChevronRight className="h-4 w-4 text-neutral-400" />
                    </button>

                    {/* Spare Parts */}
                    <button
                      type="button"
                      onClick={() => setView('spare-parts')}
                      className="flex w-full items-center justify-between py-4 text-left font-body font-medium text-[17px] text-carbon hover:text-brand transition-colors"
                    >
                      <span>Spare Parts</span>
                      <ChevronRight className="h-4 w-4 text-neutral-400" />
                    </button>

                    {/* Suggestions */}
                    <button
                      type="button"
                      onClick={() => setView('suggestions')}
                      className="flex w-full items-center justify-between py-4 text-left font-body font-medium text-[17px] text-carbon hover:text-brand transition-colors"
                    >
                      <span>Suggestions</span>
                      <ChevronRight className="h-4 w-4 text-neutral-400" />
                    </button>
                  </motion.div>
                )}

                {/* 2. Product Categories Level */}
                {view === 'categories' && (
                  <motion.div
                    key="categories"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.15 }}
                    className="flex flex-col divide-y divide-border/50"
                  >
                    <div className="pb-3 text-xs font-body font-medium uppercase tracking-wider text-neutral-400">
                      Categories
                    </div>
                    {PRODUCTS_MEGA_MENU_CATEGORIES.map((cat) => (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => handleCategorySelect(cat)}
                        className="flex w-full items-center justify-between py-4 text-left font-body font-medium text-[16px] text-carbon hover:text-brand transition-colors"
                      >
                        <span>{cat.name}</span>
                        <ChevronRight className="h-4 w-4 text-neutral-400" />
                      </button>
                    ))}
                  </motion.div>
                )}

                {/* 3. Product Collection Level */}
                {view === 'products' && selectedCategory && (
                  <motion.div
                    key="products"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.15 }}
                    className="space-y-4"
                  >
                    <div className="flex items-baseline justify-between pb-3 border-b border-border">
                      <span className="font-heading font-medium text-lg text-carbon">
                        {selectedCategory.name}
                      </span>
                      <a
                        href={selectedCategory.viewAllHref}
                        onClick={onClose}
                        className="text-xs font-body text-neutral-500 hover:text-brand"
                      >
                        View All
                      </a>
                    </div>

                    <div className="space-y-3 pt-1">
                      {selectedCategory.products.map((p) => (
                        <a
                          key={p.id}
                          href={p.href}
                          onClick={onClose}
                          className="flex items-center gap-3.5 py-2.5 hover:bg-neutral-50 rounded transition-colors"
                        >
                          <div className="h-12 w-12 rounded bg-[#F8F6F2] p-1.5 shrink-0 flex items-center justify-center">
                            <img
                              src={p.image}
                              alt={p.name}
                              className="max-h-full max-w-full object-contain"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="font-body font-medium text-[14px] text-carbon truncate">
                              {p.name}
                            </div>
                            <div className="font-body text-xs text-neutral-500 mt-0.5">
                              {p.price}
                            </div>
                          </div>
                        </a>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* 4. Warranty Links */}
                {view === 'warranty' && (
                  <motion.div
                    key="warranty"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col divide-y divide-border/50"
                  >
                    <div className="pb-3 text-xs font-body font-medium uppercase tracking-wider text-neutral-400">
                      Warranty
                    </div>
                    {WARRANTY_DROPDOWN_LINKS.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        onClick={onClose}
                        className="py-3 flex flex-col group"
                      >
                        <span className="font-body font-medium text-[15px] text-carbon group-hover:text-brand transition-colors">
                          {link.title}
                        </span>
                        {link.description && (
                          <span className="font-body text-[12px] text-neutral-500 mt-0.5">
                            {link.description}
                          </span>
                        )}
                      </a>
                    ))}
                  </motion.div>
                )}

                {/* 5. Spare Parts Links */}
                {view === 'spare-parts' && (
                  <motion.div
                    key="spare-parts"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col divide-y divide-border/50"
                  >
                    <div className="pb-3 text-xs font-body font-medium uppercase tracking-wider text-neutral-400">
                      Spare Parts
                    </div>
                    {SPARE_PARTS_DROPDOWN_LINKS.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        onClick={onClose}
                        className="py-3 flex flex-col group"
                      >
                        <span className="font-body font-medium text-[15px] text-carbon group-hover:text-brand transition-colors">
                          {link.title}
                        </span>
                        {link.description && (
                          <span className="font-body text-[12px] text-neutral-500 mt-0.5">
                            {link.description}
                          </span>
                        )}
                      </a>
                    ))}
                  </motion.div>
                )}

                {/* 6. Suggestions Links */}
                {view === 'suggestions' && (
                  <motion.div
                    key="suggestions"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col divide-y divide-border/50"
                  >
                    <div className="pb-3 text-xs font-body font-medium uppercase tracking-wider text-neutral-400">
                      Suggestions
                    </div>
                    {SUGGESTIONS_DROPDOWN_LINKS.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        onClick={onClose}
                        className="py-3 flex flex-col group"
                      >
                        <span className="font-body font-medium text-[15px] text-carbon group-hover:text-brand transition-colors">
                          {link.title}
                        </span>
                        {link.description && (
                          <span className="font-body text-[12px] text-neutral-500 mt-0.5">
                            {link.description}
                          </span>
                        )}
                      </a>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Bottom Account Row */}
            <div className="p-6 border-t border-border">
              <a
                href="/account"
                onClick={onClose}
                className="font-body font-medium text-sm text-carbon hover:text-brand transition-colors"
              >
                Sign In / Account
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default MobileNavigation;
