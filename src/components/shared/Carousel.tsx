import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/utils/cn';

export interface CarouselProps {
  children: React.ReactNode;
  showControls?: boolean;
  className?: string;
}

export const Carousel: React.FC<CarouselProps> = ({
  children,
  showControls = true,
  className,
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = direction === 'left' ? -350 : 350;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <div className={cn('relative w-full group', className)}>
      <div
        ref={scrollRef}
        className="flex gap-5 overflow-x-auto scroll-smooth py-2 px-1 no-scrollbar snap-x snap-mandatory"
      >
        {children}
      </div>
      {showControls && (
        <>
          <button
            type="button"
            onClick={() => scroll('left')}
            aria-label="Scroll left"
            className="absolute left-2 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 backdrop-blur border border-border text-carbon shadow-md transition-all hover:bg-white active:scale-95 z-10"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => scroll('right')}
            aria-label="Scroll right"
            className="absolute right-2 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 backdrop-blur border border-border text-carbon shadow-md transition-all hover:bg-white active:scale-95 z-10"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </>
      )}
    </div>
  );
};
