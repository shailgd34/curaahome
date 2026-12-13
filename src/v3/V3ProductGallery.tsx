import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, ZoomIn, X, Maximize2, Pause, Play } from 'lucide-react';
import { cn } from '@/utils/cn';

export interface GallerySlide {
  id: string;
  src: string;
  alt: string;
  label: string;
}

const HERO_BANNER_BASE: GallerySlide[] = [
  {
    id: 'hb-01',
    src: '/Images/herobanner01.webp',
    alt: 'BlendLab Pro 2.0 Crimson Red complete set with 1000ml and 700ml Tritan jars, blades, spatula and 2-Year Warranty',
    label: 'BlendLab Pro 2.0',
  },
  {
    id: 'hb-02',
    src: '/Images/herobanner02.webp',
    alt: 'By Celebrity Chef Sanjyot Keer — BlendLab Pro 2.0 in Crimson Red and Slate Grey',
    label: 'Chef Sanjyot Keer',
  },
  {
    id: 'hb-03',
    src: '/Images/herobanner03.webp',
    alt: '1200W Pure Copper Motor with ON/OFF, Smart Blend, Pulse Blend and Power Blend modes',
    label: '1200W Copper Motor',
  },
  {
    id: 'hb-04',
    src: '/Images/herobanner04.webp',
    alt: 'Precision Engineered Stainless Steel Blades — Chef Sanjyot Keer blending in kitchen',
    label: 'Stainless Blades',
  },
  {
    id: 'hb-05',
    src: '/Images/herobanner05.webp',
    alt: 'Why choose Cüraa — 1200W copper motor, 4 preset modes, 700ml & 1000ml jars, safety interlock and 2-Year Warranty',
    label: 'Why Choose Cüraa',
  },
  {
    id: 'hb-06',
    src: '/Images/herobanner06.webp',
    alt: 'Box Contains — Power Base, 1000mL Tall Jar, 700mL Short Jar, 2 Blending Blades, Storage & Sipper Lid, Spatula and Warranty Card',
    label: 'Box Contents',
  },
  {
    id: 'hb-07',
    src: '/Images/herobanner07.webp',
    alt: 'Digital Timer, Hands-free Operation and Preset Mode Panel',
    label: 'Digital Timer',
  },
  {
    id: 'hb-08',
    src: '/Images/herobanner08.webp',
    alt: 'How to Care — 60-second max cycle, MAX fill line and manual cleaning guidelines',
    label: 'Usage & Care',
  },
  {
    id: 'hb-09',
    src: '/Images/herobanner09.webp',
    alt: 'Blade lid storage, dry-grinding notice and MAX fill line guide',
    label: 'Handling Tips',
  },
  {
    id: 'hb-10',
    src: '/Images/herobanner10.webp',
    alt: 'Complete Product Support & Guidance across India with doorstep service channels',
    label: 'Pan-India Support',
  },
];

const GREY_MAIN_SLIDE: GallerySlide = {
  id: 'hb-11',
  src: '/Images/herobanner11.webp',
  alt: 'BlendLab Pro 2.0 Slate Grey complete set with 1000ml and 700ml Tritan jars, blades, spatula and 2-Year Warranty',
  label: 'BlendLab Pro 2.0 (Slate Grey)',
};

// Crimson Red leads with herobanner01; Slate Grey leads with herobanner11 followed by shared studio/lifestyle slides
const RED_GALLERY: GallerySlide[] = HERO_BANNER_BASE;

const GREY_GALLERY: GallerySlide[] = [
  GREY_MAIN_SLIDE, // herobanner11 (Slate Grey complete set)
  HERO_BANNER_BASE[1], // herobanner02 (Slate Grey & Red with Chef Sanjyot Keer)
  HERO_BANNER_BASE[4], // herobanner05 (Why choose Cüraa with Slate Grey unit)
  HERO_BANNER_BASE[5], // herobanner06 (Box contents)
  HERO_BANNER_BASE[2],
  HERO_BANNER_BASE[3],
  HERO_BANNER_BASE[6],
  HERO_BANNER_BASE[7],
  HERO_BANNER_BASE[8],
  HERO_BANNER_BASE[9],
];

export interface V3ProductGalleryProps {
  variantId: 'crimson-red' | 'slate-grey';
  className?: string;
}

export const V3ProductGallery: React.FC<V3ProductGalleryProps> = ({
  variantId,
  className,
}) => {
  const slides = variantId === 'crimson-red' ? RED_GALLERY : GREY_GALLERY;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isZooming, setIsZooming] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isAutoPlaying, setIsAutoPlaying] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return true;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50 });
  const [isFullscreenOpen, setIsFullscreenOpen] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const thumbStripRef = useRef<HTMLDivElement | null>(null);

  // Reset active image when colour variant changes
  useEffect(() => {
    setActiveIndex(0);
    setIsZooming(false);
  }, [variantId]);

  // Smooth auto-scroll across hero gallery images (pauses on hover, fullscreen, or user toggle)
  useEffect(() => {
    if (!isAutoPlaying || isHovered || isFullscreenOpen || slides.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 3800);
    return () => window.clearInterval(timer);
  }, [isAutoPlaying, isHovered, isFullscreenOpen, slides.length]);

  // Keep active thumbnail smoothly centered horizontally without scrolling the vertical page
  useEffect(() => {
    const strip = thumbStripRef.current;
    if (!strip) return;
    const activeThumb = strip.children[activeIndex] as HTMLElement | undefined;
    if (!activeThumb) return;
    const targetLeft =
      activeThumb.offsetLeft - strip.clientWidth / 2 + activeThumb.clientWidth / 2;
    strip.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: 'smooth',
    });
  }, [activeIndex]);

  // Keyboard navigation & Escape close in fullscreen preview
  useEffect(() => {
    if (!isFullscreenOpen) return;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsFullscreenOpen(false);
      if (e.key === 'ArrowRight') setActiveIndex((prev) => (prev + 1) % slides.length);
      if (e.key === 'ArrowLeft') setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isFullscreenOpen, slides.length]);

  const current = slides[activeIndex] || slides[0];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % slides.length);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
    setZoomOrigin({ x, y });
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) handleNext();
      else handlePrev();
    }
    touchStartX.current = null;
  };

  return (
    <div
      className={cn('w-full select-none', className)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Main 1:1 Studio Product Stage */}
      <div
        className="relative w-full aspect-square rounded-[8px] border border-[#E5E5E5] bg-[#F6F5F2] overflow-hidden group cursor-zoom-in"
        onMouseEnter={() => setIsZooming(true)}
        onMouseLeave={() => setIsZooming(false)}
        onMouseMove={handleMouseMove}
        onClick={() => setIsFullscreenOpen(true)}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        role="region"
        aria-label="Product image stage"
      >
        <img
          src={current.src}
          alt={current.alt}
          style={{
            transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
          }}
          className={cn(
            'h-full w-full object-cover transition-transform duration-300 ease-out will-change-transform',
            isZooming && 'lg:scale-[1.45]'
          )}
        />

        {/* Top-Right Auto-Scroll Play/Pause & Fullscreen Controls */}
        <div className="absolute top-3 right-3 flex items-center gap-2">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setIsAutoPlaying((prev) => !prev);
            }}
            aria-label={isAutoPlaying ? 'Pause gallery auto-scroll' : 'Play gallery auto-scroll'}
            aria-pressed={isAutoPlaying}
            className="h-11 w-11 rounded-[6px] bg-white/95 border border-[#E5E5E5] text-[#141414] hover:border-[#141414] inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF003C] cursor-pointer"
          >
            {isAutoPlaying ? (
              <Pause className="h-4 w-4 stroke-[1.8]" />
            ) : (
              <Play className="h-4 w-4 stroke-[1.8]" />
            )}
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setIsFullscreenOpen(true);
            }}
            aria-label="Open full-screen image preview"
            className="h-11 w-11 rounded-[6px] bg-white/95 border border-[#E5E5E5] text-[#141414] hover:border-[#141414] inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF003C] cursor-pointer"
          >
            <Maximize2 className="h-4 w-4 stroke-[1.8]" />
          </button>
        </div>

        {/* Subtle Hover Zoom Indicator (Desktop) */}
        <span className="hidden lg:inline-flex items-center gap-1.5 absolute bottom-3 left-3 px-2.5 py-1 rounded-[4px] bg-white/90 border border-[#E5E5E5] text-[11px] font-medium text-[#52525B] pointer-events-none opacity-80 group-hover:opacity-100 transition-opacity">
          <ZoomIn className="h-3.5 w-3.5" />
          Hover to zoom · Click to expand
        </span>

        {/* Slide Counter Badge (Mobile & Tablet) */}
        <span className="lg:hidden absolute bottom-3 right-3 px-2.5 py-1 rounded-[4px] bg-white/90 border border-[#E5E5E5] text-[12px] font-medium text-[#141414] pointer-events-none">
          {activeIndex + 1} / {slides.length}
        </span>

        {/* Previous / Next Stage Arrows (44x44px hit targets) */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handlePrev();
          }}
          aria-label="Previous product image"
          className="absolute left-3 top-1/2 -translate-y-1/2 h-11 w-11 rounded-full bg-white/45 hover:bg-white/75 backdrop-blur-md border border-white/60 text-[#141414] inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF003C] cursor-pointer"
        >
          <ChevronLeft className="h-5 w-5 stroke-[1.8]" />
        </button>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handleNext();
          }}
          aria-label="Next product image"
          className="absolute right-3 top-1/2 -translate-y-1/2 h-11 w-11 rounded-full bg-white/45 hover:bg-white/75 backdrop-blur-md border border-white/60 text-[#141414] inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF003C] cursor-pointer"
        >
          <ChevronRight className="h-5 w-5 stroke-[1.8]" />
        </button>
      </div>

      {/* Horizontal Thumbnail Strip Below Main Image (All Viewports) */}
      <div
        ref={thumbStripRef}
        role="listbox"
        aria-label="Product gallery thumbnails"
        className="mt-3 flex items-center gap-2.5 overflow-x-auto pb-1 no-scrollbar"
      >
        {slides.map((slide, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={slide.id}
              type="button"
              role="option"
              aria-selected={isActive}
              aria-label={`View ${slide.label}`}
              onClick={() => setActiveIndex(idx)}
              className={cn(
                'relative h-[68px] w-[68px] sm:h-[76px] sm:w-[76px] shrink-0 rounded-[6px] bg-[#F6F5F2] overflow-hidden p-1 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF003C]',
                isActive
                  ? 'border-2 border-[#141414] ring-1 ring-[#141414]/15'
                  : 'border border-[#E5E5E5] hover:border-[#71717A]'
              )}
            >
              <img
                src={slide.src}
                alt={slide.label}
                className="h-full w-full object-cover rounded-[4px]"
                loading="lazy"
              />
            </button>
          );
        })}
      </div>

      {/* Full-Screen Preview Modal */}
      {isFullscreenOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${current.label} enlarged preview`}
          className="fixed inset-0 z-50 bg-black/85 flex flex-col items-center justify-center p-4 sm:p-8"
          onClick={() => setIsFullscreenOpen(false)}
        >
          <div
            className="relative w-full max-w-4xl bg-white rounded-[8px] border border-[#E5E5E5] overflow-hidden p-4 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-[#E5E5E5]">
              <span className="font-v3-body text-sm font-medium text-[#141414]">
                {current.label} ({activeIndex + 1} / {slides.length})
              </span>
              <button
                type="button"
                onClick={() => setIsFullscreenOpen(false)}
                aria-label="Close full-screen preview"
                className="h-11 w-11 -mr-2 rounded-[6px] inline-flex items-center justify-center text-[#141414] hover:bg-[#F6F5F2] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF003C]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative h-[60vh] max-h-[620px] flex items-center justify-center bg-[#F6F5F2] rounded-[6px] mt-4">
              <img
                src={current.src}
                alt={current.alt}
                className="max-h-full max-w-full object-contain p-4"
              />

              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous preview image"
                className="absolute left-3 top-1/2 -translate-y-1/2 h-11 w-11 rounded-full bg-white border border-[#E5E5E5] text-[#141414] hover:border-[#141414] inline-flex items-center justify-center cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next preview image"
                className="absolute right-3 top-1/2 -translate-y-1/2 h-11 w-11 rounded-full bg-white border border-[#E5E5E5] text-[#141414] hover:border-[#141414] inline-flex items-center justify-center cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default V3ProductGallery;
