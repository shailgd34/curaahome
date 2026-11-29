import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronUp, ChevronDown, ChevronLeft, ChevronRight, ZoomIn, X, Maximize2 } from 'lucide-react';
import { cn } from '@/utils/cn';

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  label: string;
}

// Authentic sequential product hero banners 01 through 10
export const HERO_BANNERS: GalleryImage[] = [
  {
    id: 'herobanner01',
    src: '/assets/banners/herobanner01.webp',
    alt: 'Cüraa BlendLab Pro 2.0 with dual Tritan jars, 6-leaf blades and 2-Year Warranty',
    label: 'BlendLab Pro 2.0 Set',
  },
  {
    id: 'herobanner02',
    src: '/assets/banners/herobanner02.webp',
    alt: 'By Celebrity Chef Sanjyot Keer — Co-created for authentic Indian cooking',
    label: 'Chef Sanjyot Keer',
  },
  {
    id: 'herobanner03',
    src: '/assets/banners/herobanner03.webp',
    alt: 'Performance That Shows — High velocity commercial motor',
    label: 'Performance That Shows',
  },
  {
    id: 'herobanner04',
    src: '/assets/banners/herobanner04.webp',
    alt: 'Engineered Stainless Steel Blades with hands-free operation and digital preset timer',
    label: 'Engineered Vortex Blades',
  },
  {
    id: 'herobanner05',
    src: '/assets/banners/herobanner05.webp',
    alt: 'Powerful Blender with 1200 Watt Pure Copper High-Torque Motor',
    label: '1200W Copper Motor',
  },
  {
    id: 'herobanner06',
    src: '/assets/banners/herobanner06.webp',
    alt: 'Blend Faster. Blend Smarter. — Smoothies and chutney grinding',
    label: 'Blend Faster & Smarter',
  },
  {
    id: 'herobanner07',
    src: '/assets/banners/herobanner07.webp',
    alt: 'How to Care? — Cleaning guidelines and care instructions',
    label: 'How to Care',
  },
  {
    id: 'herobanner08',
    src: '/assets/banners/herobanner08.webp',
    alt: 'Take Your Nutrition Anywhere — Shatterproof Tritan travel jars with sip lids',
    label: 'Tritan Travel Jars',
  },
  {
    id: 'herobanner09',
    src: '/assets/banners/herobanner09.webp',
    alt: 'What Will You Blend Today? — Versatile multi-texture culinary blending',
    label: 'What Will You Blend',
  },
  {
    id: 'herobanner10',
    src: '/assets/banners/herobanner10.webp',
    alt: 'Complete Product Support & Guidance across India with doorstep service',
    label: 'Pan-India Support',
  },
];

const VISIBLE_COUNT = 7;

export interface ProductGalleryProps {
  selectedVariantId?: string;
  onVariantChange?: (variantId: string) => void;
  className?: string;
}

export const ProductGallery: React.FC<ProductGalleryProps> = ({
  selectedVariantId = 'crimson-red',
  className,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [startIndex, setStartIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 50, y: 50 });
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Update active image if variant selection changes externally
  useEffect(() => {
    if (selectedVariantId === 'crimson-red') {
      setActiveIndex(0);
    } else if (selectedVariantId === 'slate-grey') {
      // Show slate grey product view if available, or first frame
      setActiveIndex(0);
    }
  }, [selectedVariantId]);

  // Keep active thumbnail within visible window
  useEffect(() => {
    if (activeIndex < startIndex) {
      setStartIndex(activeIndex);
    } else if (activeIndex >= startIndex + VISIBLE_COUNT) {
      setStartIndex(activeIndex - VISIBLE_COUNT + 1);
    }
  }, [activeIndex, startIndex]);

  // Close fullscreen on Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsFullscreen(false);
    };
    if (isFullscreen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isFullscreen]);

  const currentImage = HERO_BANNERS[activeIndex];

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_BANNERS.length);
  };

  const handlePrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + HERO_BANNERS.length) % HERO_BANNERS.length
    );
  };

  const handleScrollUp = () => {
    setStartIndex((prev) => Math.max(0, prev - 1));
  };

  const handleScrollDown = () => {
    setStartIndex((prev) =>
      Math.min(HERO_BANNERS.length - VISIBLE_COUNT, prev + 1)
    );
  };

  const canScrollUp = startIndex > 0;
  const canScrollDown = startIndex < HERO_BANNERS.length - VISIBLE_COUNT;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomPos({ x, y });
  };

  const handleWheel = (e: React.WheelEvent) => {
    if (e.deltaY > 0) {
      handleScrollDown();
    } else if (e.deltaY < 0) {
      handleScrollUp();
    }
  };

  const visibleThumbnails = HERO_BANNERS.slice(
    startIndex,
    startIndex + VISIBLE_COUNT
  );

  return (
    <div
      className={cn(
        'flex flex-col-reverse lg:flex-row gap-3 xl:gap-4 select-none items-stretch w-full',
        className
      )}
    >
      {/* Vertical Side Thumbnail Carousel: Exact Equal Height with Main Image Stage */}
      <div
        onWheel={handleWheel}
        className="hidden lg:flex flex-col items-center shrink-0 w-[68px] xl:w-[74px] self-stretch justify-between"
      >
        {/* Scroll Up Arrow Button */}
        <button
          type="button"
          onClick={handleScrollUp}
          disabled={!canScrollUp}
          aria-label="Previous thumbnails"
          className={cn(
            'h-6 w-full flex items-center justify-center rounded-[6px] border bg-white transition-all shrink-0 cursor-pointer',
            canScrollUp
              ? 'border-[#E0DDD8] text-[#141414] hover:bg-[#F7F5F1] hover:border-[#141414] active:scale-95'
              : 'border-[#E0DDD8]/60 text-neutral-300 cursor-not-allowed opacity-40'
          )}
        >
          <ChevronUp className="h-4 w-4 stroke-[2]" />
        </button>

        {/* 7 Visible Thumbnails with tight consistent spacing filling equal height */}
        <div className="flex flex-col gap-1.5 w-full my-1.5 flex-1 justify-between min-h-0">
          {visibleThumbnails.map((img, idx) => {
            const actualIndex = startIndex + idx;
            const isActive = activeIndex === actualIndex;

            return (
              <button
                key={img.id}
                type="button"
                onClick={() => setActiveIndex(actualIndex)}
                aria-label={`View ${img.label || img.alt}`}
                className={cn(
                  'w-full flex-1 min-h-0 aspect-square rounded-[6px] overflow-hidden transition-all p-[2px] bg-white border flex items-center justify-center shrink-0 cursor-pointer',
                  isActive
                    ? 'border-2 border-[#FF003C] shadow-xs'
                    : 'border-[#E0DDD8] hover:border-neutral-400'
                )}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="h-full w-full object-cover rounded-[4px] block"
                  loading="lazy"
                />
              </button>
            );
          })}
        </div>

        {/* Scroll Down Arrow Button */}
        <button
          type="button"
          onClick={handleScrollDown}
          disabled={!canScrollDown}
          aria-label="Next thumbnails"
          className={cn(
            'h-6 w-full flex items-center justify-center rounded-[6px] border bg-white transition-all shrink-0 cursor-pointer',
            canScrollDown
              ? 'border-[#E0DDD8] text-[#141414] hover:bg-[#F7F5F1] hover:border-[#141414] active:scale-95'
              : 'border-[#E0DDD8]/60 text-neutral-300 cursor-not-allowed opacity-40'
          )}
        >
          <ChevronDown className="h-4 w-4 stroke-[2]" />
        </button>
      </div>

      {/* Main Image Stage (1:1 Ratio, High Craftsmanship) */}
      <div className="relative flex-1 w-full aspect-square">
        <div
          className="relative h-full w-full rounded-[8px] overflow-hidden bg-white flex items-center justify-center border border-[#E0DDD8] cursor-crosshair group"
          onMouseEnter={() => setIsZoomed(true)}
          onMouseLeave={() => setIsZoomed(false)}
          onMouseMove={handleMouseMove}
          onClick={() => setIsFullscreen(true)}
        >
          {/* Main Product Image */}
          <AnimatePresence mode="wait">
            <motion.img
              key={currentImage.src}
              src={currentImage.src}
              alt={currentImage.alt}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              className={cn(
                'w-full h-full object-cover transition-transform duration-200 select-none block',
                isZoomed ? 'scale-150 origin-center pointer-events-none' : 'scale-100'
              )}
              style={
                isZoomed
                  ? {
                      transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`,
                    }
                  : undefined
              }
            />
          </AnimatePresence>

          {/* Desktop Zoom Indicator Pill */}
          <div className="absolute bottom-4 right-4 hidden md:flex items-center gap-1.5 bg-white/95 px-3 py-1.5 rounded-[6px] border border-[#E0DDD8] shadow-xs text-[12px] font-medium text-[#141414] pointer-events-none">
            <ZoomIn className="h-3.5 w-3.5 text-[#FF003C]" />
            <span>Hover to zoom • Click for fullscreen</span>
          </div>

          {/* Image Position Counter Pill */}
          <div className="absolute top-4 left-4 bg-[#141414]/80 text-white px-2.5 py-1 rounded-[6px] text-[11.5px] font-medium select-none">
            {activeIndex + 1} / {HERO_BANNERS.length}
          </div>

          {/* Fullscreen Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setIsFullscreen(true);
            }}
            aria-label="View Fullscreen"
            className="absolute top-4 right-4 h-9 w-9 rounded-[6px] bg-white/90 hover:bg-white text-[#141414] border border-[#E0DDD8] flex items-center justify-center transition-colors shadow-xs z-10 cursor-pointer"
          >
            <Maximize2 className="h-4 w-4" />
          </button>

          {/* Previous / Next Controls on Image */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handlePrev();
            }}
            aria-label="Previous product image"
            className="absolute left-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-[6px] bg-white/90 hover:bg-white text-[#141414] border border-[#E0DDD8] flex items-center justify-center transition-all hover:scale-105 active:scale-95 z-10 shadow-xs cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleNext();
            }}
            aria-label="Next product image"
            className="absolute right-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-[6px] bg-white/90 hover:bg-white text-[#141414] border border-[#E0DDD8] flex items-center justify-center transition-all hover:scale-105 active:scale-95 z-10 shadow-xs cursor-pointer"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        {/* Mobile Horizontal Thumbnail Rail */}
        <div className="flex lg:hidden items-center gap-2 overflow-x-auto scrollbar-none py-3 mt-1">
          {HERO_BANNERS.map((img, index) => {
            const isActive = activeIndex === index;
            return (
              <button
                key={img.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`View ${img.label || img.alt}`}
                className={cn(
                  'relative h-[64px] w-[64px] rounded-[6px] overflow-hidden shrink-0 transition-all p-0.5 bg-white border cursor-pointer',
                  isActive
                    ? 'border-2 border-[#FF003C] shadow-xs'
                    : 'border-[#E0DDD8]'
                )}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="h-full w-full object-cover rounded-[4px]"
                  loading="lazy"
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {isFullscreen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 md:p-8">
            <button
              type="button"
              onClick={() => setIsFullscreen(false)}
              aria-label="Close fullscreen view"
              className="absolute top-4 right-4 h-11 w-11 rounded-full bg-white/20 hover:bg-white text-white hover:text-black flex items-center justify-center transition-colors z-50 cursor-pointer"
            >
              <X className="h-6 w-6" />
            </button>

            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous"
              className="absolute left-4 top-1/2 -translate-y-1/2 h-12 w-12 rounded-full bg-white/20 hover:bg-white text-white hover:text-black flex items-center justify-center transition-colors z-50 cursor-pointer"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next"
              className="absolute right-4 top-1/2 -translate-y-1/2 h-12 w-12 rounded-full bg-white/20 hover:bg-white text-white hover:text-black flex items-center justify-center transition-colors z-50 cursor-pointer"
            >
              <ChevronRight className="h-6 w-6" />
            </button>

            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="max-w-5xl max-h-[85vh] w-full flex items-center justify-center overflow-hidden"
            >
              <img
                src={currentImage.src}
                alt={currentImage.alt}
                className="max-h-[85vh] max-w-full object-contain rounded-[8px]"
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProductGallery;
