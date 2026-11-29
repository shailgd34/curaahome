import React from 'react';
import { cn } from '@/utils/cn';

export interface StoryImageProps {
  src: string;
  alt: string;
  className?: string;
  onClick?: () => void;
  priority?: boolean;
}

export const StoryImage: React.FC<StoryImageProps> = ({
  src,
  alt,
  className,
  onClick,
  priority = false,
}) => {
  return (
    <div
      onClick={onClick}
      className={cn(
        'relative w-full overflow-hidden bg-white rounded-[2px] transition-opacity duration-150',
        onClick && 'cursor-zoom-in hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand',
        className
      )}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onClick();
              }
            }
          : undefined
      }
      aria-label={onClick ? `Enlarge ${alt}` : undefined}
    >
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        className="w-full h-auto block object-contain select-none"
      />
    </div>
  );
};

export default StoryImage;
