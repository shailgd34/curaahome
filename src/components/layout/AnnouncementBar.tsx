import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Copy, Check, ArrowRight } from 'lucide-react';
import { cn } from '@/utils/cn';
import { ANNOUNCEMENT_ITEMS, AnnouncementItem } from '@/data/navigation';

export interface AnnouncementBarProps {
  items?: AnnouncementItem[];
  autoRotateInterval?: number;
  className?: string;
}

export const AnnouncementBar: React.FC<AnnouncementBarProps> = ({
  items = ANNOUNCEMENT_ITEMS,
  autoRotateInterval = 6000,
  className,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % items.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const handleCopyCode = (code: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (navigator.clipboard) {
      navigator.clipboard.writeText(code).then(() => {
        setCopiedCode(code);
        setTimeout(() => setCopiedCode(null), 2400);
      });
    }
  };

  useEffect(() => {
    if (!isPaused && items.length > 1) {
      timerRef.current = setInterval(next, autoRotateInterval);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPaused, items.length, autoRotateInterval]);

  const currentItem = items[currentIndex];

  return (
    <aside
      aria-label="Promotions and Announcements"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className={cn(
        'relative z-50 w-full bg-carbon text-white h-10 md:h-11 flex items-center justify-between px-3 md:px-6 lg:px-8 border-b border-white/10 select-none transition-colors shadow-sm',
        className
      )}
    >
      {/* Left: Previous Button & Indicators */}
      <div className="flex items-center gap-1.5 shrink-0 z-10">
        <button
          type="button"
          onClick={prev}
          aria-label="Previous announcement"
          className="p-1.5 rounded-full hover:bg-white/10 text-white/70 hover:text-white transition-all focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand"
        >
          <ChevronLeft className="h-4 w-4 stroke-[2]" />
        </button>

        {/* Interactive Indicator Pills */}
        <div className="hidden sm:flex items-center gap-1.5 ml-1">
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setCurrentIndex(idx)}
              aria-label={`Go to announcement ${idx + 1}`}
              className={cn(
                'h-1.5 rounded-full transition-all duration-300',
                idx === currentIndex
                  ? 'w-5 bg-brand'
                  : 'w-1.5 bg-white/30 hover:bg-white/60'
              )}
            />
          ))}
        </div>
      </div>

      {/* Center: Main High-Contrast Text with Interactive Elements */}
      <div className="flex-1 flex items-center justify-center overflow-hidden px-2 md:px-4 text-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentItem.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center justify-center flex-wrap gap-x-2 gap-y-1 font-body text-[13px] md:text-[14px] font-medium tracking-tight text-white/95"
          >
            {/* Optional Red Eye-Catching Badge */}
            {currentItem.badge && (
              <span className="inline-flex items-center gap-1 bg-brand text-white text-[10px] md:text-[10.5px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full shadow-[0_0_10px_rgba(255,0,60,0.4)]">
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                {currentItem.badge}
              </span>
            )}

            {/* Main Message Text */}
            <span className="leading-snug">{currentItem.text}</span>

            {/* Click-to-Copy Interactive Coupon Code */}
            {currentItem.code && (
              <button
                type="button"
                onClick={(e) => handleCopyCode(currentItem.code!, e)}
                className={cn(
                  'group/copy inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md font-mono text-[12px] font-bold transition-all border active:scale-95',
                  copiedCode === currentItem.code
                    ? 'bg-emerald-600/90 text-white border-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]'
                    : 'bg-white/10 hover:bg-white/20 text-brand border-white/20 hover:border-brand/50'
                )}
                title="Click to copy coupon code"
              >
                <span>{currentItem.code}</span>
                {copiedCode === currentItem.code ? (
                  <span className="inline-flex items-center gap-1 text-[11px] text-white">
                    <Check className="h-3 w-3 stroke-[3]" />
                    <span>Copied!</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-[11px] text-white/70 group-hover/copy:text-white">
                    <Copy className="h-3 w-3 stroke-[2]" />
                    <span>Copy</span>
                  </span>
                )}
              </button>
            )}

            {/* Interactive Call to Action Link */}
            {currentItem.ctaText && (
              <a
                href={currentItem.ctaLink || '#'}
                className="group/cta inline-flex items-center gap-1 text-white font-semibold underline underline-offset-4 decoration-brand/60 hover:decoration-brand hover:text-brand transition-colors ml-1"
              >
                <span>{currentItem.ctaText}</span>
                <ArrowRight className="h-3.5 w-3.5 group-hover/cta:translate-x-0.5 transition-transform" />
              </a>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Right: Next Control */}
      <div className="flex items-center gap-1.5 shrink-0 z-10">
        <button
          type="button"
          onClick={next}
          aria-label="Next announcement"
          className="p-1.5 rounded-full hover:bg-white/10 text-white/70 hover:text-white transition-all focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand"
        >
          <ChevronRight className="h-4 w-4 stroke-[2]" />
        </button>
      </div>
    </aside>
  );
};

export default AnnouncementBar;