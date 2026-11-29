import React from 'react';
import { Play } from 'lucide-react';
import { ProductVideo } from '@/data/productVideos';
import { cn } from '@/utils/cn';

export interface ShortsThumbnailProps {
  video: ProductVideo;
  onClick: () => void;
  className?: string;
  priority?: boolean;
}

export const ShortsThumbnail: React.FC<ShortsThumbnailProps> = ({
  video,
  onClick,
  className,
  priority = false,
}) => {
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onClick}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick();
        }
      }}
      aria-label={`Play ${video.title}`}
      className={cn(
        'group relative shrink-0 aspect-[9/16] rounded-[6px] overflow-hidden bg-neutral-900 cursor-pointer select-none transition-all duration-200 border border-neutral-200/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand',
        className
      )}
    >
      {/* Original Portrait Video Thumbnail */}
      <img
        src={video.thumbnail}
        alt={video.description}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        onError={(e) => {
          // Graceful fallback to YouTube CDN
          const target = e.currentTarget;
          if (target.src !== video.fallbackThumbnail) {
            target.src = video.fallbackThumbnail;
          }
        }}
        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-102 block"
      />

      {/* Minimal Centered Translucent Play Control */}
      <div className="absolute inset-0 flex items-center justify-center bg-black/15 group-hover:bg-black/25 transition-colors">
        <div className="h-11 w-11 sm:h-12 sm:w-12 rounded-full bg-black/45 backdrop-blur-xs flex items-center justify-center text-white border border-white/30 transition-transform duration-200 group-hover:scale-110 shadow-xs">
          <Play className="h-5 w-5 fill-white translate-x-0.5" />
        </div>
      </div>
    </div>
  );
};

export default ShortsThumbnail;
