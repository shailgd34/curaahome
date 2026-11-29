import React, { useState } from 'react';
import { StoryImage } from '@/components/story/StoryImage';
import {
  FeatureBannersCarousel,
  SLIDER_1_BANNERS,
  SLIDER_2_BANNERS,
  SLIDER_3_BANNERS,
  SLIDER_4_BANNERS,
  SLIDER_5_BANNERS,
} from '@/components/story/FeatureBannersCarousel';
import { ImageLightbox, LightboxImage } from '@/components/story/ImageLightbox';
import { cn } from '@/utils/cn';

export interface StoryImageGridProps {
  className?: string;
}

// Complete catalogue of all original Cüraa storytelling artwork
const CATALOGUE_IMAGES: LightboxImage[] = [
  // 1. Top Position: imageTop
  {
    src: '/assets/story/imageTop.webp',
    alt: 'Cüraa BlendLab Pro 2.0 — Smoothies & Shakes, Nut Butters, Everyday Fixes',
    title: 'Cüraa Culinary Modes & Brand Introduction',
  },
  // 2. Slider 1 (3 images: slider1-1, slider1-2, slider1-3)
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
  // 3. Slider 2 (3 images: slider2-1, slider2-2, slider2-3)
  {
    src: '/assets/story/slider2-1.webp',
    alt: 'Heavy-Duty Metal Coupler Assembly engineered for long operating life',
    title: 'Heavy-Duty Metal Coupler',
  },
  {
    src: '/assets/story/slider2-2.webp',
    alt: 'Dual-Stage Safety Lock microswitch mechanism',
    title: 'Safety Lock Mechanism',
  },
  {
    src: '/assets/story/slider2-3.webp',
    alt: 'Smart Cooling Vents for continuous heat dissipation',
    title: 'Smart Cooling Vents',
  },
  // 4. Single Image: sliderThird
  {
    src: '/assets/story/sliderThird.webp',
    alt: 'Cüraa BlendLab Pro 2.0 — Blending. Reinvented.',
    title: 'Blending. Reinvented. — Master Product Introduction',
  },
  // 5. Slider 3 (slider3-1, slider3-2)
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
  // 6. Slider 4 (slider4-1, slider4-2)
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
  // 7. Slider 5 (slider5-1, slider5-2)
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
  // 8. Last Single Image: lastSlider
  {
    src: '/assets/story/lastSlider.webp',
    alt: 'Complete Product Support & Guidance across India with doorstep service',
    title: 'Complete Product Support & Doorstep Warranty',
  },
];

export const StoryImageGrid: React.FC<StoryImageGridProps> = ({ className }) => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const openLightbox = (index: number) => {
    setActiveImageIndex(index);
    setLightboxOpen(true);
  };

  const handleBannerClick = (banner: { src: string }) => {
    const idx = CATALOGUE_IMAGES.findIndex((img) => img.src === banner.src);
    if (idx !== -1) {
      openLightbox(idx);
    }
  };

  return (
    <div className={cn('w-full', className)}>
      {/* 12-Column Editorial CSS Grid */}
      <div className="grid grid-cols-12 gap-2 sm:gap-3 md:gap-3.5 lg:gap-4 items-start">
        
        {/* 1. FIRST IMAGE: imageTop (Full 12 Columns) */}
        <div id="overview" className="col-span-12 scroll-mt-20">
          <StoryImage
            src={CATALOGUE_IMAGES[0].src}
            alt={CATALOGUE_IMAGES[0].alt}
            onClick={() => openLightbox(0)}
            priority
          />
        </div>

        {/* 2. SLIDER 1: 3 images (slider1-1, slider1-2, slider1-3) */}
        <div id="slider-1" className="col-span-12 scroll-mt-20">
          <FeatureBannersCarousel
            banners={SLIDER_1_BANNERS}
            ariaLabel="Cüraa BlendLab Pro 2.0 Slider 1"
            onImageClick={handleBannerClick}
          />
        </div>

        {/* 3. SLIDER 2: 3 images (slider2-1, slider2-2, slider2-3) */}
        <div id="features" className="col-span-12 scroll-mt-20">
          <FeatureBannersCarousel
            banners={SLIDER_2_BANNERS}
            ariaLabel="Cüraa BlendLab Pro 2.0 Slider 2"
            onImageClick={handleBannerClick}
          />
        </div>

        {/* 4. SINGLE IMAGE: sliderThird (Full 12 Columns) */}
        <div id="slider-third" className="col-span-12 scroll-mt-20">
          <StoryImage
            src={CATALOGUE_IMAGES[7].src}
            alt={CATALOGUE_IMAGES[7].alt}
            onClick={() => openLightbox(7)}
          />
        </div>

        {/* 5. SLIDER 3: 2 images (slider3-1, slider3-2) in opposite direction */}
        <div id="performance" className="col-span-12 scroll-mt-20">
          <FeatureBannersCarousel
            banners={SLIDER_3_BANNERS}
            direction="reverse"
            ariaLabel="Cüraa BlendLab Pro 2.0 Slider 3"
            onImageClick={handleBannerClick}
          />
        </div>

        {/* 6. SLIDER 4: 2 images (slider4-1, slider4-2) in opposite direction */}
        <div id="collaboration" className="col-span-12 scroll-mt-20">
          <FeatureBannersCarousel
            banners={SLIDER_4_BANNERS}
            direction="reverse"
            ariaLabel="Cüraa BlendLab Pro 2.0 Slider 4"
            onImageClick={handleBannerClick}
          />
        </div>

        {/* 7. SLIDER 5: 2 images (slider5-1, slider5-2) */}
        <div id="uses" className="col-span-12 scroll-mt-20">
          <FeatureBannersCarousel
            banners={SLIDER_5_BANNERS}
            ariaLabel="Cüraa BlendLab Pro 2.0 Slider 5"
            onImageClick={handleBannerClick}
          />
        </div>

        {/* 8. LAST IMAGE: lastSlider (Full 12 Columns) */}
        <div id="support-care" className="col-span-12 scroll-mt-20">
          <StoryImage
            src={CATALOGUE_IMAGES[14].src}
            alt={CATALOGUE_IMAGES[14].alt}
            onClick={() => openLightbox(14)}
          />
        </div>

      </div>

      {/* Accessible Image Lightbox Modal */}
      <ImageLightbox
        isOpen={lightboxOpen}
        images={CATALOGUE_IMAGES}
        currentIndex={activeImageIndex}
        onClose={() => setLightboxOpen(false)}
        onNavigate={setActiveImageIndex}
      />
    </div>
  );
};

export default StoryImageGrid;
