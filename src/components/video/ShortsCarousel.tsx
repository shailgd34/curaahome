import React, { useRef, useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ShortsThumbnail } from './ShortsThumbnail';
import { ProductVideo } from '@/data/productVideos';
import { cn } from '@/utils/cn';

export interface ShortsCarouselProps {
  videos: ProductVideo[];
  onSelectVideo: (index: number) => void;
  className?: string;
}

export const ShortsCarousel: React.FC<ShortsCarouselProps> = ({
  videos,
  onSelectVideo,
  className,
}) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);

  const checkScroll = useCallback(() => {
    const el = scrollContainerRef.current;
    if (!el) return;

    const atStart = el.scrollLeft <= 10;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 12;

    setCanScrollLeft(!atStart);
    setCanScrollRight(!atEnd);

    // Calculate approximate active page index
    const cardWidth = el.firstElementChild ? (el.firstElementChild as HTMLElement).offsetWidth + 20 : 240;
    const currentIdx = Math.round(el.scrollLeft / cardWidth);
    setActiveIndex(Math.min(currentIdx, videos.length - 1));
  }, [videos.length]);

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el) return;

    checkScroll();
    el.addEventListener('scroll', checkScroll, { passive: true });
    window.addEventListener('resize', checkScroll);

    return () => {
      el.removeEventListener('scroll', checkScroll);
      window.removeEventListener('resize', checkScroll);
    };
  }, [checkScroll]);

  const scroll = (direction: 'left' | 'right') => {
    const el = scrollContainerRef.current;
    if (!el) return;

    const firstCard = el.firstElementChild as HTMLElement;
    const cardWidth = firstCard ? firstCard.offsetWidth + 20 : el.clientWidth * 0.5;
    const scrollAmount = direction === 'left' ? -cardWidth * 2 : cardWidth * 2;
    el.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  };

  const scrollToIndex = (idx: number) => {
    const el = scrollContainerRef.current;
    if (!el) return;

    const card = el.children[idx] as HTMLElement;
    if (card) {
      el.scrollTo({ left: card.offsetLeft, behavior: 'smooth' });
    }
  };

  return (
    <div className={cn('relative w-full', className)}>
      {/* Top Header Row: Section Title + Carousel Nav */}
      <div className="flex items-end justify-between mb-6 sm:mb-8 pb-3 border-b border-neutral-200/80">
        <div>
          <span className="font-body text-[12px] font-semibold text-brand tracking-widest uppercase">
            Product Demonstrations
          </span>
          <h2 className="mt-1 font-display text-[28px] sm:text-[34px] lg:text-[40px] font-semibold text-carbon tracking-tight leading-none">
            See it in action
          </h2>
        </div>

        {/* Previous / Next Navigation Arrows */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => scroll('left')}
            disabled={!canScrollLeft}
            aria-label="Scroll left in video carousel"
            className={cn(
              'h-10 w-10 rounded-full border flex items-center justify-center transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand',
              canScrollLeft
                ? 'border-neutral-300 bg-white text-carbon hover:bg-neutral-50 active:scale-95 shadow-2xs cursor-pointer'
                : 'border-neutral-200 bg-neutral-100 text-neutral-300 cursor-not-allowed opacity-40'
            )}
          >
            <ChevronLeft className="h-5 w-5 stroke-[2]" />
          </button>

          <button
            type="button"
            onClick={() => scroll('right')}
            disabled={!canScrollRight}
            aria-label="Scroll right in video carousel"
            className={cn(
              'h-10 w-10 rounded-full border flex items-center justify-center transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand',
              canScrollRight
                ? 'border-neutral-300 bg-white text-carbon hover:bg-neutral-50 active:scale-95 shadow-2xs cursor-pointer'
                : 'border-neutral-200 bg-neutral-100 text-neutral-300 cursor-not-allowed opacity-40'
            )}
          >
            <ChevronRight className="h-5 w-5 stroke-[2]" />
          </button>
        </div>
      </div>

      {/* Horizontal Scroll Track: Exactly 4 full cards and 5th card half showing (4.5 ratio) */}
      <div
        ref={scrollContainerRef}
        className="flex items-center gap-4 lg:gap-5 overflow-x-auto scrollbar-none snap-x snap-mandatory py-2 select-none"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {videos.map((video, index) => (
          <div
            key={video.id}
            className="snap-start shrink-0 w-[calc((100%-16px)/1.5)] sm:w-[calc((100%-32px)/2.5)] md:w-[calc((100%-48px)/3.5)] lg:w-[calc((100%-80px)/4.5)] flex-[0_0_calc((100%-16px)/1.5)] sm:flex-[0_0_calc((100%-32px)/2.5)] md:flex-[0_0_calc((100%-48px)/3.5)] lg:flex-[0_0_calc((100%-80px)/4.5)]"
          >
            <ShortsThumbnail
              video={video}
              onClick={() => onSelectVideo(index)}
              priority={index < 5}
            />
          </div>
        ))}
      </div>

      {/* Carousel Progress Indicators / Dots */}
      <div className="flex items-center justify-center gap-2 mt-6">
        {videos.map((video, idx) => (
          <button
            key={video.id}
            type="button"
            onClick={() => scrollToIndex(idx)}
            aria-label={`Go to slide ${idx + 1}`}
            className={cn(
              'h-1.5 rounded-full transition-all duration-200',
              activeIndex === idx
                ? 'w-7 bg-brand'
                : 'w-2 bg-neutral-300 hover:bg-neutral-400'
            )}
          />
        ))}
      </div>
    </div>
  );
};

export default ShortsCarousel;
