import React from 'react';
import { cn } from '@/utils/cn';
import { Check } from 'lucide-react';
import type { ProductVariant } from '@/data/product';

export interface ColorSwatchProps {
  variant: ProductVariant;
  isSelected: boolean;
  onSelect: (variant: ProductVariant) => void;
  size?: 'sm' | 'md' | 'lg';
}

export const ColorSwatch: React.FC<ColorSwatchProps> = ({
  variant,
  isSelected,
  onSelect,
  size = 'md',
}) => {
  const sizeStyles = {
    sm: 'h-7 w-7',
    md: 'h-9 w-9',
    lg: 'h-11 w-11',
  };

  return (
    <button
      type="button"
      onClick={() => onSelect(variant)}
      aria-label={`Select color ${variant.colorName}`}
      className={cn(
        'relative rounded-full p-0.5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2',
        isSelected ? 'ring-2 ring-carbon' : 'hover:scale-105'
      )}
    >
      <span
        className={cn(
          'flex items-center justify-center rounded-full shadow-inner border border-black/10 transition-transform',
          sizeStyles[size]
        )}
        style={{ backgroundColor: variant.hex }}
      >
        {isSelected && (
          <Check
            className={cn(
              'h-4 w-4 stroke-[2.5]',
              variant.hex.toLowerCase() === '#ffffff' ? 'text-black' : 'text-white'
            )}
          />
        )}
      </span>
    </button>
  );
};
