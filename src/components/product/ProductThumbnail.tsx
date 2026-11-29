import React from 'react';
import { cn } from '@/utils/cn';

export interface ProductThumbnailProps {
  src: string;
  alt: string;
  isSelected?: boolean;
  onClick?: () => void;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const ProductThumbnail: React.FC<ProductThumbnailProps> = ({
  src,
  alt,
  isSelected = false,
  onClick,
  size = 'md',
  className,
}) => {
  const sizeStyles = {
    sm: 'h-14 w-14',
    md: 'h-20 w-20',
    lg: 'h-24 w-24',
  };

  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'relative rounded-lg overflow-hidden border p-1 bg-white transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand',
        isSelected ? 'border-brand ring-1 ring-brand' : 'border-border hover:border-neutral-400',
        sizeStyles[size],
        className
      )}
    >
      <img
        src={src}
        alt={alt}
        className="h-full w-full object-contain object-center"
        loading="lazy"
      />
    </button>
  );
};
