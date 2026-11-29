import React, { useState, useEffect, useCallback, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/utils/cn';

export interface FeatureBanner {
  src: string;
  alt: string;
  title: string;
}

// Slider 1 images (slider1-1, slider1-2, slider1-3)
export const SLIDER_1_BANNERS: FeatureBanner[] = [
  {
    src: '/assets/story/slider1-1.webp',
    alt: 'One-touch Precision digital console with 4 intelligent blending modes',
    title: 'One-Touch Precision Console',
  },
  {
    src: '/assets/story/slider1-2.webp',
    alt: 'BlendLab Pro 2.0 Engineering Details and Motor Base',
    title: 'High-Torque Engineering Details',
  },
  {
    src: '/assets/story/slider1-3.webp',
    alt: 'High-Efficiency Bottom Vent and anti-slip suction feet',
    title: 'Bottom Vent & Suction Stability',
  },
];

// Slider 2 images (slider2-1, slider2-2, slider2-3)
export const SLIDER_2_BANNERS: FeatureBanner[] = [
  {
    src: '/assets/story/slider2-1.webp',
    alt: 'Engineered for durability — Heavy-Duty Metal Coupler Assembly',
    title: 'Engineered for Durability',
  },
  {
    src: '/assets/story/slider2-2.webp',
    alt: 'Dual-Stage Safety Lock — Microswitch safety mechanism',
    title: 'Safety Lock Mechanism',
  },
  {
    src: '/assets/story/slider2-3.webp',
    alt: 'Smart Cooling Vents — Continuous heat dissipation airflow',
    title: 'Smart Cooling Vents',
  },
];

// Slider 3 images (slider3-1, slider3-2)
export const SLIDER_3_BANNERS: FeatureBanner[] = [
  {
    src: '/assets/story/slider3-1.webp',
    alt: '1200W Beast Motor with pure copper winding and high-velocity torque',
    title: '1200W Beast Motor',
  },
  {
    src: '/assets/story/slider3-2.webp',
    alt: '6-Leaf Laser-Hardened SUS304 Food-Grade Stainless Steel Blades',
    title: '6-Leaf Stainless Steel Blades',
  },
];

// Slider 4 images (slider4-1, slider4-2)
export const SLIDER_4_BANNERS: FeatureBanner[] = [
  {
    src: '/assets/story/slider4-1.webp',
    alt: 'Blend Faster. Blend Smarter. — Versatile daily culinary blending',
    title: 'Blend Faster. Blend Smarter.',
  },
  {
    src: '/assets/story/slider4-2.webp',
    alt: 'Co-Created with Celebrity Chef Sanjyot Keer for authentic Indian cooking',
    title: 'Created with Chef Sanjyot Keer',
  },
];

// Slider 5 images (slider5-1, slider5-2)
export const SLIDER_5_BANNERS: FeatureBanner[] = [
  {
    src: '/assets/story/slider5-1.webp',
    alt: 'What Will You Blend Today? — Smoothies, spice mixes, nut butters, and chutneys',
    title: 'What Will You Blend Today?',
  },
  {
    src: '/assets/story/slider5-2.webp',
    alt: 'Versatile Culinary Blending Modes & Daily Recipe Guide',
    title: 'Culinary Recipes & Daily Modes',
  },
];

export const FEATURE_BANNERS = SLIDER_2_BANNERS;

export interface FeatureBannersCarouselProps {
  banners?: FeatureBanner[];
  direction?: 'forward' | 'reverse';
  onImageClick?: (banner: FeatureBanner, index: number) => void;
  className?: string;
  autoPlayInterval?: number;
  ariaLabel?: string;
}

export const FeatureBannersCarousel: React.FC<FeatureBannersCarouselProps> = ({
  banners = SLIDER_2_BANNERS,
  direction = 'forward',
  onImageClick,
  className,
  autoPlayInterval = 3500,
  ariaLabel = 'Cüraa BlendLab Pro 2.0 Feature Slider',
}) => {
  const [isDesktop, setIsDesktop] = useState(true);
  const touchStartXRef = useRef<number | null>(null);

  // Responsive breakpoint listener
  useEffect(() => {
    const checkViewport = () => {
      setIsDesktop(window.innerWidth >= 768);
    };
    checkViewport();
    window.addEventListener('resize', checkViewport);
    return () => window.removeEventListener('resize', checkViewport);
  }, []);

  // When a slider has 2 images, repeat them so desktop (which displays 2 at a time) can slide continuously
  const displayBanners = banners.length === 2 ? [...banners, ...banners] : banners;

  // On desktop, 2 images show at once -> max index is displayBanners.length - 2
  // On mobile, 1 image shows at once -> max index is displayBanners.length - 1
  const maxIndex = isDesktop
    ? Math.max(0, displayBanners.length - 2)
    : Math.max(0, displayBanners.length - 1);

  const canSlide = maxIndex > 0;

  // Reverse direction starts at maxIndex so initial motion translates backwards towards 0
  const [currentIndex, setCurrentIndex] = useState(() => (direction === 'reverse' && canSlide ? maxIndex : 0));
  const [isHovered, setIsHovered] = useState(false);

  const handleNext = useCallback(() => {
    if (!canSlide) return;
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  }, [canSlide, maxIndex]);

  const handlePrev = useCallback(() => {
    if (!canSlide) return;
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  }, [canSlide, maxIndex]);

  // Autoplay timer with direction control
  useEffect(() => {
    if (isHovered || !canSlide) return;

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) return;

    const timer = setInterval(() => {
      if (direction === 'reverse') {
        handlePrev();
      } else {
        handleNext();
      }
    }, autoPlayInterval);

    return () => clearInterval(timer);
  }, [handleNext, handlePrev, direction, autoPlayInterval, isHovered, canSlide]);

  // Touch swipe support
  const handleTouchStart = (e: React.TouchEvent) => {
    if (!canSlide) return;
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!canSlide || touchStartXRef.current === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartXRef.current - touchEndX;

    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
    touchStartXRef.current = null;
  };

  // Calculate translateX percentage:
  // On desktop (2 per view with 16px gap): each item takes (100% - 16px) / 2
  // Step per slide = 50% + 8px
  // On mobile (1 per view): step = 100% + 12px
  const getTransform = () => {
    if (isDesktop) {
      return `translateX(calc(-${currentIndex} * (50% + 8px)))`;
    }
    return `translateX(calc(-${currentIndex} * (100% + 12px)))`;
  };

  return (
    <div
      className={cn('relative w-full overflow-hidden select-none group', className)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      aria-label={ariaLabel}
    >
      {/* Sliding Track - zero scrollbars, pure hardware-accelerated transform */}
      <div
        className="flex gap-3 md:gap-4 transition-transform duration-500 ease-out will-change-transform"
        style={{ transform: getTransform() }}
      >
        {displayBanners.map((banner, index) => (
          <div
            key={`${banner.src}-${index}`}
            className={cn(
              // Desktop: exactly 2 images visible at a time
              'w-full md:w-[calc((100%-16px)/2)] shrink-0',
              'group/card relative overflow-hidden bg-white rounded-[2px] transition-opacity duration-150',
              'cursor-zoom-in hover:opacity-95'
            )}
            onClick={() => onImageClick?.(banner, index)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onImageClick?.(banner, index);
              }
            }}
            aria-label={`Enlarge ${banner.title}`}
          >
            <img
              src={banner.src}
              alt={banner.alt}
              loading="lazy"
              decoding="async"
              className="w-full h-auto block object-contain select-none pointer-events-none"
            />
          </div>
        ))}
      </div>

      {/* Clean Previous Chevron */}
      {canSlide && (
        <button
          onClick={handlePrev}
          aria-label="Previous slide"
          className={cn(
            'absolute left-3 top-1/2 -translate-y-1/2 z-10',
            'w-10 h-10 rounded-full bg-white/90 border border-neutral-300 shadow-md',
            'flex items-center justify-center text-[#141414] hover:bg-white hover:border-neutral-500 hover:scale-105 active:scale-95',
            'transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand',
            'opacity-0 group-hover:opacity-100 focus:opacity-100 md:transition-opacity'
          )}
        >
          <ChevronLeft className="w-5 h-5 text-neutral-800" />
        </button>
      )}

      {/* Clean Next Chevron */}
      {canSlide && (
        <button
          onClick={handleNext}
          aria-label="Next slide"
          className={cn(
            'absolute right-3 top-1/2 -translate-y-1/2 z-10',
            'w-10 h-10 rounded-full bg-white/90 border border-neutral-300 shadow-md',
            'flex items-center justify-center text-[#141414] hover:bg-white hover:border-neutral-500 hover:scale-105 active:scale-95',
            'transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand',
            'opacity-0 group-hover:opacity-100 focus:opacity-100 md:transition-opacity'
          )}
        >
          <ChevronRight className="w-5 h-5 text-neutral-800" />
        </button>
      )}
    </div>
  );
};

export default FeatureBannersCarousel;
