import React, { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Play } from 'lucide-react';
import { PRODUCT_VIDEOS, ProductVideo } from '@/data/productVideos';
import { VideoPlayerModal } from '@/components/video/VideoPlayerModal';

/**
 * V3VideoSection — "See it in action"
 * Matches the main Cüraa website horizontal 9:16 YouTube Shorts showcase:
 * left-aligned heading, vertical Shorts cards with channel header + centered
 * play control + Shorts indicator, and on-demand video playback modal.
 */
export const V3VideoSection: React.FC = () => {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const scrollTrack = (dir: 'left' | 'right') => {
    if (!scrollerRef.current) return;
    scrollerRef.current.scrollBy({
      left: dir === 'right' ? 320 : -320,
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="videos"
      aria-label="See it in action"
      className="w-full bg-white py-12 sm:py-16 font-v3-body border-b border-[#E5E5E5] scroll-mt-20"
    >
      <div className="w-full px-5 sm:px-8 lg:px-[70px]">
        {/* Header Row Matching Main Website */}
        <div className="flex items-center justify-between gap-4 mb-5">
          <h2 className="font-v3-display text-[26px] sm:text-[32px] font-semibold text-[#141414] tracking-tight leading-tight">
            See it in action
          </h2>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => scrollTrack('left')}
              aria-label="Previous videos"
              className="h-10 w-10 rounded-[8px] border border-[#E5E5E5] bg-white text-[#141414] hover:border-[#141414] inline-flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF003C]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollTrack('right')}
              aria-label="Next videos"
              className="h-10 w-10 rounded-[8px] border border-[#E5E5E5] bg-white text-[#141414] hover:border-[#141414] inline-flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF003C]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Horizontal Row of Clean 9:16 YouTube Shorts Cards */}
        <div
          ref={scrollerRef}
          className="flex gap-3.5 sm:gap-4 overflow-x-auto pb-2 scroll-smooth"
        >
          {PRODUCT_VIDEOS.map((video: ProductVideo, idx: number) => (
            <button
              key={video.id}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              aria-label={`Play ${video.title}`}
              className="group relative shrink-0 w-[210px] sm:w-[235px] lg:w-[248px] aspect-[9/16] rounded-[12px] overflow-hidden border border-[#E5E5E5] bg-[#141414] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF003C]"
            >
              {/* Eagerly Loaded Shorts Frame */}
              <img
                src={video.thumbnail}
                onError={(e) => {
                  e.currentTarget.src = video.fallbackThumbnail;
                }}
                alt={video.title}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />

              {/* Subtle Top Chrome (Channel Header like Main Website Embed) */}
              <div className="absolute inset-x-0 top-0 p-3 bg-gradient-to-b from-black/75 via-black/35 to-transparent flex items-center gap-2.5">
                <span className="h-8 w-8 rounded-full bg-[#FF003C] text-white text-[9px] font-bold tracking-tight flex items-center justify-center shrink-0 border border-white/25">
                  cūraa
                </span>
                <div className="min-w-0">
                  <div className="text-[12px] font-semibold text-white truncate">
                    BlendLab Pro 2.0 | Cüraa
                  </div>
                  <div className="text-[10.5px] text-white/80 truncate">
                    CÜRAA by YFLhome
                  </div>
                </div>
              </div>

              {/* Centered Play Button */}
              <div className="absolute inset-0 flex items-center justify-center bg-black/10 group-hover:bg-black/20 transition-colors">
                <span className="h-12 w-12 rounded-full bg-black/55 backdrop-blur-sm border border-white/30 text-white inline-flex items-center justify-center transition-transform duration-200 group-hover:scale-110">
                  <Play className="h-5 w-5 fill-white ml-0.5" />
                </span>
              </div>

              {/* Bottom-Right Shorts Attribution */}
              <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/65 via-black/20 to-transparent flex items-end justify-between gap-2">
                <span className="text-[11px] font-medium text-white/95 line-clamp-1">
                  {video.title.replace('BlendLab Pro 2.0 ', '')}
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-white shrink-0">
                  <span className="h-3.5 w-3.5 rounded-[3px] bg-[#FF003C] inline-flex items-center justify-center">
                    <Play className="h-2 w-2 fill-white" />
                  </span>
                  <span>Shorts</span>
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Accessible On-Demand Player Modal */}
      <VideoPlayerModal
        isOpen={selectedIndex !== null}
        videos={PRODUCT_VIDEOS}
        currentIndex={selectedIndex ?? 0}
        onClose={() => setSelectedIndex(null)}
        onNavigate={(index) => setSelectedIndex(index)}
      />
    </section>
  );
};

export default V3VideoSection;
