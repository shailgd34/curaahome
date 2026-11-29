import React from 'react';
import { cn } from '@/utils/cn';
import { Button } from '@/components/ui/Button';
import { PriceDisplay } from '@/components/product/PriceDisplay';
import { Rating } from '@/components/product/Rating';

export interface ProductCardProps {
  id: string;
  title: string;
  subtitle?: string;
  price: number;
  originalPrice?: number;
  rating?: number;
  reviewCount?: number;
  imageSrc: string;
  badge?: string;
  onAddToCart?: () => void;
  className?: string;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  title,
  subtitle,
  price,
  originalPrice,
  rating = 4.9,
  reviewCount = 120,
  imageSrc,
  badge,
  onAddToCart,
  className,
}) => {
  return (
    <div
      className={cn(
        'group relative flex flex-col rounded-xl border border-border bg-white p-5 transition-all duration-300 hover:shadow-card hover:border-neutral-300',
        className
      )}
    >
      {badge && (
        <span className="absolute left-4 top-4 z-10 rounded bg-carbon px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-white font-body">
          {badge}
        </span>
      )}
      <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-ivory/50 p-4 mb-4">
        <img
          src={imageSrc}
          alt={title}
          className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
      </div>

      <div className="flex flex-col flex-1">
        <Rating rating={rating} reviewCount={reviewCount} size="sm" className="mb-2" />
        <h3 className="font-heading font-semibold text-lg text-carbon line-clamp-1 mb-1">
          {title}
        </h3>
        {subtitle && (
          <p className="font-body text-xs text-neutral-500 line-clamp-1 mb-3">
            {subtitle}
          </p>
        )}
        <div className="mt-auto pt-3 border-t border-border flex items-center justify-between gap-2">
          <PriceDisplay price={price} originalPrice={originalPrice} size="sm" />
          <Button size="sm" onClick={onAddToCart}>
            Add to Cart
          </Button>
        </div>
      </div>
    </div>
  );
};
