import React, { useState } from 'react';
import { Pause, Play, Sparkle } from 'lucide-react';
import { MARQUEE_PHRASES } from '@/data/footerData';
import { cn } from '@/utils/cn';

export interface BrandMarqueeProps {
  className?: string;
}

export const BrandMarquee: React.FC<BrandMarqueeProps> = ({ className }) => {
  const [isPaused, setIsPaused] = useState(false);

  // Triple repeat for seamless looping
  const repeatedItems = [
    ...MARQUEE_PHRASES,
    ...MARQUEE_PHRASES,
    ...MARQUEE_PHRASES,
    ...MARQUEE_PHRASES,
  ];

  return (
    <div
      className={cn(
        'relative w-full bg-brand text-white overflow-hidden border-b border-brand/20 select-none py-4 sm:py-5 lg:py-6',
        className
      )}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="flex items-center">
        {/* Animated Marquee Strip */}
        <div
          className={cn(
            'flex shrink-0 items-center gap-8 sm:gap-12 lg:gap-16 whitespace-nowrap will-change-transform animate-marquee',
            isPaused && 'pause-animation'
          )}
        >
          {repeatedItems.map((phrase, idx) => (
            <div key={`${phrase}-${idx}`} className="flex items-center gap-8 sm:gap-12 lg:gap-16">
              <span className="font-heading text-[22px] sm:text-[28px] lg:text-[34px] font-semibold tracking-tight text-white uppercase leading-normal">
                {phrase}
              </span>
              <Sparkle className="h-4 w-4 sm:h-5 sm:w-5 lg:h-6 lg:w-6 fill-white text-white shrink-0 opacity-90" />
            </div>
          ))}
        </div>

        {/* Second identical track for seamless infinite flow */}
        <div
          aria-hidden="true"
          className={cn(
            'flex shrink-0 items-center gap-8 sm:gap-12 lg:gap-16 whitespace-nowrap will-change-transform animate-marquee',
            isPaused && 'pause-animation'
          )}
        >
          {repeatedItems.map((phrase, idx) => (
            <div key={`dup-${phrase}-${idx}`} className="flex items-center gap-8 sm:gap-12 lg:gap-16">
              <span className="font-heading text-[22px] sm:text-[28px] lg:text-[34px] font-semibold tracking-tight text-white uppercase leading-normal">
                {phrase}
              </span>
              <Sparkle className="h-4 w-4 sm:h-5 sm:w-5 lg:h-6 lg:w-6 fill-white text-white shrink-0 opacity-90" />
            </div>
          ))}
        </div>
      </div>

      {/* Accessible Pause / Resume Toggle Button */}
      <button
        type="button"
        onClick={() => setIsPaused((prev) => !prev)}
        aria-label={isPaused ? 'Resume brand marquee' : 'Pause brand marquee'}
        className="absolute right-4 top-1/2 -translate-y-1/2 h-7 w-7 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-opacity opacity-0 hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white z-10 cursor-pointer"
      >
        {isPaused ? <Play className="h-3 w-3 fill-white" /> : <Pause className="h-3 w-3 fill-white" />}
      </button>
    </div>
  );
};

export default BrandMarquee;
