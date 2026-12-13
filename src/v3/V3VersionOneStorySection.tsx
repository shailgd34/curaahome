import React, { useState, useEffect, useCallback, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import {
  SLIDER_1_BANNERS,
  SLIDER_2_BANNERS,
  SLIDER_3_BANNERS,
  SLIDER_4_BANNERS,
  SLIDER_5_BANNERS,
  FeatureBanner,
} from '@/components/story/FeatureBannersCarousel';
import { ImageLightbox, LightboxImage } from '@/components/story/ImageLightbox';
import { cn } from '@/utils/cn';

const V3_SLIDER_2_BANNERS = SLIDER_2_BANNERS.filter(
  (b) => b.src !== '/assets/story/slider2-2.webp'
);

const V1_STORY_IMAGES: LightboxImage[] = [
  {
    src: '/assets/story/imageTop.webp',
    alt: 'Cüraa BlendLab Pro 2.0 — Blending. Reinvented.',
    title: 'Blending. Reinvented.',
  },
  ...SLIDER_1_BANNERS,
  ...V3_SLIDER_2_BANNERS,
  {
    src: '/assets/story/sliderThird.webp',
    alt: 'Cüraa BlendLab Pro 2.0 — Blend Faster. Blend Smarter.',
    title: 'Blend Faster. Blend Smarter.',
  },
  ...SLIDER_3_BANNERS,
  ...SLIDER_4_BANNERS,
  ...SLIDER_5_BANNERS,
  {
    src: '/assets/story/lastSlider.webp',
    alt: 'What Will You Blend Today? — Smoothies, Spice Mixes, Nut Butters, Chutneys & Sauces',
    title: 'What Will You Blend Today?',
  },
];

interface V3StoryCarouselProps {
  banners: FeatureBanner[];
  direction?: 'forward' | 'reverse';
  ariaLabel: string;
  onImageClick: (banner: FeatureBanner) => void;
}

const V3StoryCarousel: React.FC<V3StoryCarouselProps> = ({
  banners,
  direction = 'forward',
  ariaLabel,
  onImageClick,
}) => {
  const [isDesktop, setIsDesktop] = useState(true);
  const touchStartXRef = useRef<number | null>(null);

  useEffect(() => {
    const check = () => setIsDesktop(window.innerWidth >= 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const displayBanners = banners.length === 2 ? [...banners, ...banners] : banners;
  const maxIndex = isDesktop
    ? Math.max(0, displayBanners.length - 2)
    : Math.max(0, displayBanners.length - 1);
  const canSlide = maxIndex > 0;

  const [currentIndex, setCurrentIndex] = useState(() =>
    direction === 'reverse' && canSlide ? maxIndex : 0
  );
  const [isHovered, setIsHovered] = useState(false);

  const handleNext = useCallback(() => {
    if (!canSlide) return;
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  }, [canSlide, maxIndex]);

  const handlePrev = useCallback(() => {
    if (!canSlide) return;
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  }, [canSlide, maxIndex]);

  useEffect(() => {
    if (isHovered || !canSlide) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const timer = window.setInterval(() => {
      if (direction === 'reverse') handlePrev();
      else handleNext();
    }, 3600);

    return () => window.clearInterval(timer);
  }, [handleNext, handlePrev, direction, isHovered, canSlide]);

  const getTransform = () =>
    isDesktop
      ? `translateX(calc(-${currentIndex} * (50% + 8px)))`
      : `translateX(calc(-${currentIndex} * (100% + 12px)))`;

  return (
    <div
      className="relative w-full overflow-hidden select-none group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={(e) => {
        touchStartXRef.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchStartXRef.current === null) return;
        const diff = touchStartXRef.current - e.changedTouches[0].clientX;
        if (Math.abs(diff) > 50) {
          if (diff > 0) handleNext();
          else handlePrev();
        }
        touchStartXRef.current = null;
      }}
      aria-label={ariaLabel}
    >
      <div
        className="flex gap-3 md:gap-4 transition-transform duration-500 ease-out will-change-transform"
        style={{ transform: getTransform() }}
      >
        {displayBanners.map((banner, index) => (
          <div
            key={`${banner.src}-${index}`}
            role="button"
            tabIndex={0}
            aria-label={`Enlarge ${banner.title}`}
            onClick={() => onImageClick(banner)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onImageClick(banner);
              }
            }}
            className="w-full md:w-[calc((100%-16px)/2)] shrink-0 overflow-hidden bg-white border border-[#E5E5E5] rounded-[8px] cursor-zoom-in hover:opacity-95 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF003C]"
          >
            <img
              src={banner.src}
              alt={banner.alt}
              decoding="async"
              className="w-full h-auto block object-contain select-none pointer-events-none"
            />
          </div>
        ))}
      </div>

      {canSlide && (
        <>
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous slide"
            className="absolute left-3 top-1/2 -translate-y-1/2 z-10 h-10 w-10 rounded-full bg-white/45 hover:bg-white/80 backdrop-blur-md border border-white/60 text-[#141414] inline-flex items-center justify-center transition-all opacity-90 md:opacity-0 md:group-hover:opacity-100 focus:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF003C] cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next slide"
            className="absolute right-3 top-1/2 -translate-y-1/2 z-10 h-10 w-10 rounded-full bg-white/45 hover:bg-white/80 backdrop-blur-md border border-white/60 text-[#141414] inline-flex items-center justify-center transition-all opacity-90 md:opacity-0 md:group-hover:opacity-100 focus:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF003C] cursor-pointer"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </>
      )}
    </div>
  );
};

interface FullBannerTileProps {
  image: LightboxImage;
  onClick: () => void;
}

const FullBannerTile: React.FC<FullBannerTileProps> = ({ image, onClick }) => (
  <div
    role="button"
    tabIndex={0}
    aria-label={`Enlarge ${image.alt}`}
    onClick={onClick}
    onKeyDown={(e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onClick();
      }
    }}
    className={cn(
      'w-full overflow-hidden bg-white border border-[#E5E5E5] rounded-[8px] cursor-zoom-in hover:opacity-95 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF003C]'
    )}
  >
    <img
      src={image.src}
      alt={image.alt}
      decoding="async"
      className="w-full h-auto block object-contain select-none"
    />
  </div>
);

/**
 * V3VersionOneStorySection — Presents all 15 authentic Version 01 BlendLab Pro 2.0
 * product story banners & sliders inside Version 03's #FAF7F4 container with
 * frosted-glass slider navigation and full lightbox preview.
 */
export const V3VersionOneStorySection: React.FC = () => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const openLightbox = (index: number) => {
    setActiveImageIndex(index);
    setLightboxOpen(true);
  };

  const handleBannerClick = (banner: FeatureBanner) => {
    const idx = V1_STORY_IMAGES.findIndex((img) => img.src === banner.src);
    if (idx !== -1) openLightbox(idx);
  };

  return (
    <section
      id="overview"
      aria-label="BlendLab Pro 2.0 Visual Story and Features"
      className="w-full bg-white py-10 sm:py-14 lg:py-16 border-b border-[#E5E5E5] font-v3-body scroll-mt-20"
    >
      <div className="w-full px-5 sm:px-8 lg:px-[70px]">
        <div className="space-y-3 md:space-y-4">
          {/* 1. Top Position: imageTop */}
          <FullBannerTile
            image={V1_STORY_IMAGES[0]}
            onClick={() => openLightbox(0)}
          />

          {/* 2. Slider 1: slider1-1, slider1-2, slider1-3 */}
          <V3StoryCarousel
            banners={SLIDER_1_BANNERS}
            ariaLabel="Cüraa BlendLab Pro 2.0 Console, Kit and Motor"
            onImageClick={handleBannerClick}
          />

          {/* 3. Slider 2: slider2-1 & slider2-3 (Created with Chef Sanjyot Keer removed cleanly) */}
          <V3StoryCarousel
            banners={V3_SLIDER_2_BANNERS}
            ariaLabel="Cüraa BlendLab Pro 2.0 Durability and Blades"
            onImageClick={handleBannerClick}
          />

          {/* 4. Mid Feature Banner: sliderThird */}
          <FullBannerTile
            image={V1_STORY_IMAGES[6]}
            onClick={() => openLightbox(6)}
          />

          {/* 5. Slider 3: slider3-1, slider3-2 */}
          <V3StoryCarousel
            banners={SLIDER_3_BANNERS}
            direction="reverse"
            ariaLabel="Cüraa BlendLab Pro 2.0 Suction Feet, Coupler and Safety Lock"
            onImageClick={handleBannerClick}
          />

          {/* 6. Slider 4: slider4-1, slider4-2 */}
          <V3StoryCarousel
            banners={SLIDER_4_BANNERS}
            direction="reverse"
            ariaLabel="Cüraa BlendLab Pro 2.0 Spillage Hole, Cooling Vents and Airflow"
            onImageClick={handleBannerClick}
          />

          {/* 7. Slider 5: slider5-1, slider5-2 */}
          <V3StoryCarousel
            banners={SLIDER_5_BANNERS}
            ariaLabel="Cüraa BlendLab Pro 2.0 Everyday Blending Lifestyle"
            onImageClick={handleBannerClick}
          />

          {/* 8. Bottom Feature Banner: lastSlider */}
          <FullBannerTile
            image={V1_STORY_IMAGES[13]}
            onClick={() => openLightbox(13)}
          />
        </div>
      </div>

      <ImageLightbox
        isOpen={lightboxOpen}
        images={V1_STORY_IMAGES}
        currentIndex={activeImageIndex}
        onClose={() => setLightboxOpen(false)}
        onNavigate={setActiveImageIndex}
      />
    </section>
  );
};

export default V3VersionOneStorySection;
