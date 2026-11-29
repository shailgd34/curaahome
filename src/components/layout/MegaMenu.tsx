import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { cn } from '@/utils/cn';
import { MegaMenuCategory } from '@/components/layout/MegaMenuCategory';
import { MegaMenuProductCard } from '@/components/layout/MegaMenuProductCard';
import { PRODUCTS_MEGA_MENU_CATEGORIES, NavCategoryItem } from '@/data/navigation';

export interface MegaMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
  className?: string;
}

export const MegaMenu: React.FC<MegaMenuProps> = ({
  isOpen,
  onClose,
  onMouseEnter,
  onMouseLeave,
  className,
}) => {
  const [activeCategory, setActiveCategory] = useState<NavCategoryItem>(
    PRODUCTS_MEGA_MENU_CATEGORIES[0]
  );

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const productCount = activeCategory.products.length;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop Overlay attached immediately below 64px header */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="fixed inset-0 top-16 z-30 bg-black/35 backdrop-blur-[2px]"
          />

          {/* Floating Rounded Mega Menu Card Attached Below Header with hover bridge */}
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.995 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.995 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onMouseEnter={onMouseEnter}
            onMouseLeave={onMouseLeave}
            className={cn(
              'absolute top-full left-0 right-0 z-40 pt-2 pointer-events-none',
              className
            )}
          >
            <div className="w-full px-6 md:px-10 xl:px-[70px] pointer-events-auto">
              <div className="rounded-[24px] bg-white border border-neutral-100 shadow-[0_24px_64px_rgba(0,0,0,0.18)] p-6 lg:p-8">
                <div className="grid grid-cols-12 gap-8 lg:gap-10 items-start">
                  {/* Left: Category Navigation (~3 columns / 240px) */}
                  <div className="col-span-12 md:col-span-4 lg:col-span-3 border-r border-neutral-100 pr-4 lg:pr-6">
                    <nav aria-label="Product categories" className="flex flex-col space-y-1.5">
                      {PRODUCTS_MEGA_MENU_CATEGORIES.map((cat) => (
                        <MegaMenuCategory
                          key={cat.id}
                          category={cat}
                          isActive={activeCategory.id === cat.id}
                          onSelect={setActiveCategory}
                        />
                      ))}
                    </nav>
                  </div>

                  {/* Right: Product Photography & Details (~9 columns) */}
                  <div className="col-span-12 md:col-span-8 lg:col-span-9 pl-0 lg:pl-2">
                    {/* Category Title & View All */}
                    <div className="flex items-center justify-between mb-6 pb-3 border-b border-neutral-100">
                      <h3 className="font-heading font-semibold text-xl lg:text-[24px] text-carbon">
                        {activeCategory.name}
                      </h3>

                      <a
                        href={activeCategory.viewAllHref}
                        className="inline-flex items-center gap-1 font-body text-[13.5px] font-semibold text-brand hover:text-brand-hover transition-colors"
                      >
                        <span>View All</span>
                        <ChevronRight className="h-4 w-4 stroke-[2.2]" />
                      </a>
                    </div>

                    {/* Dynamic Responsive Product Grid */}
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeCategory.id}
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.18 }}
                        className={cn(
                          'grid gap-5',
                          productCount === 4 && 'grid-cols-2 sm:grid-cols-4',
                          productCount === 3 && 'grid-cols-3 max-w-3xl',
                          productCount === 2 && 'grid-cols-2 max-w-lg',
                          productCount === 1 && 'grid-cols-1 max-w-xs'
                        )}
                      >
                        {activeCategory.products.map((product) => (
                          <MegaMenuProductCard key={product.id} product={product} />
                        ))}
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default MegaMenu;