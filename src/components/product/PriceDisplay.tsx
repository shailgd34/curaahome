import React from 'react';
import { cn } from '@/utils/cn';

export interface PriceDisplayProps {
  price: number;
  originalPrice?: number;
  currency?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showSavings?: boolean;
  className?: string;
}

export const PriceDisplay: React.FC<PriceDisplayProps> = ({
  price,
  originalPrice,
  currency = '₹',
  size = 'md',
  showSavings = true,
  className,
}) => {
  const currentSizes = {
    sm: 'text-base font-semibold',
    md: 'text-xl font-bold',
    lg: 'text-3xl font-bold tracking-tight',
    xl: 'text-4xl lg:text-5xl font-bold tracking-tight',
  };

  const originalSizes = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base',
    xl: 'text-lg',
  };

  const discountPercent =
    originalPrice && originalPrice > price
      ? Math.round(((originalPrice - price) / originalPrice) * 100)
      : 0;

  return (
    <div className={cn('inline-flex items-baseline gap-2.5 flex-wrap', className)}>
      <span className={cn('font-body text-carbon', currentSizes[size])}>
        {currency}
        {price.toLocaleString('en-IN')}
      </span>
      {originalPrice && originalPrice > price && (
        <span
          className={cn(
            'font-body text-neutral-400 line-through',
            originalSizes[size]
          )}
        >
          MRP {currency}
          {originalPrice.toLocaleString('en-IN')}
        </span>
      )}
      {showSavings && discountPercent > 0 && (
        <span className="inline-flex items-center rounded bg-brand/10 px-2 py-0.5 text-xs font-semibold text-brand font-body">
          {discountPercent}% OFF
        </span>
      )}
    </div>
  );
};
