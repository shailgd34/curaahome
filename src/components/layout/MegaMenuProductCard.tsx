import React from 'react';
import { cn } from '@/utils/cn';
import { NavProductItem } from '@/data/navigation';

export interface MegaMenuProductCardProps {
  product: NavProductItem;
  className?: string;
}

export const MegaMenuProductCard: React.FC<MegaMenuProductCardProps> = ({
  product,
  className,
}) => {
  return (
    <a
      href={product.href}
      className={cn(
        'group flex flex-col items-center focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand rounded-2xl p-1',
        className
      )}
    >
      {/* Square Rounded Image Surface matching live site */}
      <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-[#F8F6F2] p-3 flex items-center justify-center transition-colors">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-contain rounded-xl transition-transform duration-300 ease-out group-hover:scale-105"
          loading="lazy"
        />
      </div>

      {/* Centered Product Title */}
      <h4 className="mt-3 text-center font-body font-medium text-[14px] md:text-[14.5px] text-carbon group-hover:text-brand transition-colors line-clamp-1">
        {product.name}
      </h4>
    </a>
  );
};

export default MegaMenuProductCard;