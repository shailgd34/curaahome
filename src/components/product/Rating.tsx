import React from 'react';
import { Star } from 'lucide-react';
import { cn } from '@/utils/cn';

export interface RatingProps {
  rating: number;
  reviewCount?: number;
  showCount?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const Rating: React.FC<RatingProps> = ({
  rating,
  reviewCount,
  showCount = true,
  size = 'md',
  className,
}) => {
  const starSizes = {
    sm: 'h-3.5 w-3.5',
    md: 'h-4 w-4',
    lg: 'h-5 w-5',
  };

  const textSizes = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base font-semibold',
  };

  return (
    <div className={cn('inline-flex items-center gap-1.5', className)}>
      <div className="flex items-center gap-0.5 text-[#FF003C]">
        {[1, 2, 3, 4, 5].map((starIndex) => {
          const isFilled = rating >= starIndex;
          const isHalf = !isFilled && rating >= starIndex - 0.5;
          return (
            <Star
              key={starIndex}
              className={cn(
                starSizes[size],
                isFilled
                  ? 'fill-current text-[#FF003C]'
                  : isHalf
                  ? 'fill-[#FF003C]/50 text-[#FF003C]'
                  : 'text-neutral-300'
              )}
            />
          );
        })}
      </div>
      <span className={cn('font-body font-semibold text-carbon', textSizes[size])}>
        {rating.toFixed(1)}
      </span>
      {showCount && reviewCount && (
        <span className="font-body text-xs text-neutral-500">
          ({reviewCount.toLocaleString()} reviews)
        </span>
      )}
    </div>
  );
};
