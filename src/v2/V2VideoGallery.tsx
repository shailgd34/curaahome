import React, { useState, useRef } from 'react';
import { Play, X, ChevronLeft, ChevronRight, VolumeX } from 'lucide-react';
import { PRODUCT_VIDEOS, ProductVideo } from '@/data/productVideos';

export const V2VideoGallery: React.FC = () => {
  const [activeModalVideo, setActiveModalVideo] = useState<ProductVideo | null>(null);
  const [hoveredVideoId, setHoveredVideoId] = useState<string | null>(null);
  const hoverTimerRef = useRef<NodeJS.Timeout | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const videos = PRODUCT_VIDEOS.slice(0, 5);

  const handleMouseEnter = (id: string) => {
    if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
    hoverTimerRef.current = setTimeout(() => {
      setHoveredVideoId(id);
    }, 120);
  };

  const handleMouseLeave = () => {
    if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
    setHoveredVideoId(null);
  };

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 260;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section id="inaction" className="bg-[#FFFFFF] py-14 sm:py-20 border-b border-[#E5E5E5] text-[#111111]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8">
        
        {/* Section Header with Left Heading and Right Arrow Navigation - Perfectly Aligned */}
        <div className="flex items-end justify-between gap-6 mb-8">
          <div>
            <h2 className="font-clash text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#111111] tracking-tight leading-[1.02]">
              Less talk. <span className="text-[#FF003C]">More blending.</span>
            </h2>
            <p className="font-sans text-sm sm:text-base text-[#666666] mt-2.5">
              See BlendLab Pro 2.0 in action across real Indian kitchens
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scroll('left')}
              aria-label="Previous video"
              className="h-9 w-9 rounded-[6px] border border-[#E5E5E5] hover:border-[#111111] hover:bg-[#111111] hover:text-white flex items-center justify-center text-[#111111] transition-colors cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scroll('right')}
              aria-label="Next video"
              className="h-9 w-9 rounded-[6px] border border-[#E5E5E5] hover:border-[#111111] hover:bg-[#111111] hover:text-white flex items-center justify-center text-[#111111] transition-colors cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* 9:16 Vertical Video Gallery Row: Clean Horizontal Grid, Middle Card Scaled 5% Only, Plays Muted on Hover */}
        <div
          ref={scrollRef}
          className="flex items-center gap-4 overflow-x-auto scrollbar-none py-4"
        >
          {videos.map((video, idx) => {
            const isMiddle = idx === 2; // Middle card (3rd of 5)
            const isHovered = hoveredVideoId === video.id;
            const isScaled = isHovered || (!hoveredVideoId && isMiddle);

            return (
              <div
                key={video.id}
                onClick={() => setActiveModalVideo(video)}
                onMouseEnter={() => handleMouseEnter(video.id)}
                onMouseLeave={handleMouseLeave}
                className={`group relative shrink-0 w-[200px] sm:w-[220px] lg:w-[236px] aspect-[9/16] rounded-[6px] overflow-hidden bg-[#111111] cursor-pointer transition-all duration-300 ${
                  isScaled
                    ? 'scale-[1.05] z-10 shadow-xl'
                    : 'scale-100 shadow-sm'
                }`}
              >
                {/* Background Thumbnail */}
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  onError={(e) => {
                    const target = e.currentTarget;
                    if (target.src !== video.fallbackThumbnail) {
                      target.src = video.fallbackThumbnail;
                    }
                  }}
                  className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                    isHovered ? 'opacity-0' : 'opacity-100'
                  }`}
                  loading="lazy"
                />

                {/* Inline Muted Autoplay Video on Hover */}
                {isHovered && (
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&mute=1&controls=0&loop=1&playlist=${video.id}&playsinline=1&modestbranding=1`}
                    title={video.title}
                    className="absolute inset-0 w-full h-full object-cover pointer-events-none scale-[1.35] z-0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  />
                )}

                {/* Clean Dark Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/20 pointer-events-none z-10 transition-colors" />

                {/* Frosted Translucent Center Play Button with Muted Accent - Fades out on hover when playing */}
                <div
                  className={`absolute inset-0 flex items-center justify-center pointer-events-none z-20 transition-opacity duration-200 ${
                    isHovered ? 'opacity-0' : 'opacity-100'
                  }`}
                >
                  <div className="h-11 w-11 rounded-full bg-white/20 backdrop-blur-md text-white flex items-center justify-center transition-all duration-300 shadow-md group-hover:bg-white/35 group-hover:scale-110">
                    <Play className="h-4 w-4 fill-white text-white ml-0.5 opacity-90" />
                  </div>
                </div>

                {/* Top Corner Muted Audio Indicator */}
                {(isMiddle || isHovered) && (
                  <div className="absolute top-3 right-3 h-6 px-2 rounded-[4px] bg-black/60 backdrop-blur-xs flex items-center gap-1 text-white/90 pointer-events-none z-20">
                    <VolumeX className="h-3 w-3" />
                    <span className="text-[10px] font-mono uppercase tracking-wider font-semibold">
                      Muted
                    </span>
                  </div>
                )}

                {/* Bottom Caption Info (Clean title only) */}
                <div className="absolute bottom-3.5 left-3.5 right-3.5 text-white pointer-events-none z-20">
                  <p className="font-heading font-bold text-xs sm:text-[13px] leading-snug line-clamp-2 drop-shadow-xs">
                    {video.title}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Embedded Video Modal Player */}
      {activeModalVideo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-xs p-4 sm:p-6">
          <button
            type="button"
            onClick={() => setActiveModalVideo(null)}
            aria-label="Close video"
            className="absolute top-4 right-4 sm:top-6 sm:right-6 h-10 w-10 rounded-full bg-white/20 hover:bg-white text-white hover:text-black flex items-center justify-center transition-colors cursor-pointer z-10"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="relative w-full max-w-[380px] sm:max-w-[420px] aspect-[9/16] rounded-[6px] overflow-hidden bg-black shadow-2xl border border-white/10">
            <iframe
              src={`https://www.youtube.com/embed/${activeModalVideo.id}?autoplay=1&rel=0&modestbranding=1`}
              title={activeModalVideo.title}
              className="w-full h-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      )}

    </section>
  );
};

export default V2VideoGallery;
