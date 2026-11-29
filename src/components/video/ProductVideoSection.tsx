import React, { useState } from 'react';
import { ShortsCarousel } from '@/components/video/ShortsCarousel';
import { VideoPlayerModal } from '@/components/video/VideoPlayerModal';
import { PRODUCT_VIDEOS } from '@/data/productVideos';
import { cn } from '@/utils/cn';

export interface ProductVideoSectionProps {
  className?: string;
}

export const ProductVideoSection: React.FC<ProductVideoSectionProps> = ({ className }) => {
  const [activeModalIndex, setActiveModalIndex] = useState<number | null>(null);

  const handleOpenModal = (index: number) => {
    setActiveModalIndex(index);
  };

  const handleCloseModal = () => {
    setActiveModalIndex(null);
  };

  return (
    <section
      id="videos"
      aria-label="See it in action — BlendLab Pro 2.0 Video Demonstrations"
      className={cn(
        'w-full bg-[#F8F6F2] py-12 sm:py-16 border-t border-neutral-200/80',
        className
      )}
    >
      <div className="w-full px-6 md:px-10 xl:px-[70px]">
        <ShortsCarousel
          videos={PRODUCT_VIDEOS}
          onSelectVideo={handleOpenModal}
        />
      </div>

      {/* Focused Video Player Modal */}
      <VideoPlayerModal
        isOpen={activeModalIndex !== null}
        videos={PRODUCT_VIDEOS}
        currentIndex={activeModalIndex ?? 0}
        onClose={handleCloseModal}
        onNavigate={setActiveModalIndex}
      />
    </section>
  );
};

export default ProductVideoSection;