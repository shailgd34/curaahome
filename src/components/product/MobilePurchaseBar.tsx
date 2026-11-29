import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/utils/cn';

export interface MobilePurchaseBarProps {
  price: number;
  originalPrice: number;
  onBuyNow: () => void;
  className?: string;
}

export const MobilePurchaseBar: React.FC<MobilePurchaseBarProps> = ({
  price,
  originalPrice,
  onBuyNow,
  className,
}) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show sticky bar once user scrolls past 450px
      if (window.scrollY > 450) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className={cn(
            'fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-neutral-200/90 px-4 py-2.5 flex items-center justify-between lg:hidden shadow-[0_-8px_24px_rgba(0,0,0,0.12)]',
            className
          )}
        >
          {/* Price & Savings */}
          <div className="flex flex-col">
            <div className="flex items-baseline gap-1.5">
              <span className="font-body text-lg font-bold text-carbon">
                ₹{price.toLocaleString('en-IN')}
              </span>
              <span className="font-body text-xs text-neutral-400 line-through">
                ₹{originalPrice.toLocaleString('en-IN')}
              </span>
            </div>
            <span className="font-body text-[11px] font-semibold text-emerald-600">
              Save ₹{(originalPrice - price).toLocaleString('en-IN')} (37% OFF)
            </span>
          </div>

          {/* Action CTA */}
          <button
            type="button"
            onClick={onBuyNow}
            className="h-11 px-6 rounded-xl bg-brand hover:bg-brand-hover active:scale-95 text-white font-body text-sm font-semibold shadow-xs transition-all flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
          >
            Buy Now
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default MobilePurchaseBar;