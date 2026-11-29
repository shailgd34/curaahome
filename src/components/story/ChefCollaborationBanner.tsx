import React, { useState } from 'react';
import { Play } from 'lucide-react';
import { VideoPlayerModal } from '@/components/video/VideoPlayerModal';
import { PRODUCT_VIDEOS } from '@/data/productVideos';

export const ChefCollaborationBanner: React.FC = () => {
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  return (
    <>
      <section
        id="chef-story"
        aria-label="Chef Sanjyot Keer Collaboration"
        className="w-full bg-gradient-to-r from-[#D90033] via-[#FF003C] to-[#E60036] text-white my-16 sm:my-20 lg:my-24 relative select-none overflow-visible"
      >
        <div className="w-full px-6 md:px-12 xl:px-[90px] max-w-[1400px] mx-auto relative min-h-[260px] sm:min-h-[290px] lg:min-h-[310px] flex items-center">
          {/* Left: Clean, Minimal Editorial Typography */}
          <div className="max-w-xl py-10 sm:py-12 z-10">
            <span className="font-heading text-xs sm:text-[13px] font-bold uppercase tracking-widest text-white/90 bg-black/15 px-3.5 py-1 rounded-full border border-white/20 inline-block mb-3">
              CHEF COLLABORATION
            </span>

            <h2 className="font-heading text-[34px] sm:text-[42px] lg:text-[48px] font-bold text-white tracking-tight leading-tight">
              Cüraa × Sanjyot Keer
            </h2>

            <p className="mt-3 font-body text-[15px] sm:text-[16px] text-white/95 leading-relaxed max-w-md">
              Created with Chef Sanjyot Keer. Trusted by home cooks for powerful, reliable and versatile blending.
            </p>

            <div className="mt-6">
              <button
                type="button"
                onClick={() => setIsVideoModalOpen(true)}
                className="inline-flex items-center gap-2.5 bg-white hover:bg-neutral-100 text-carbon font-body text-[14px] font-bold px-7 py-3 rounded-full transition-all shadow-md active:scale-95 cursor-pointer"
              >
                <span>Watch the full story</span>
                <Play className="h-3.5 w-3.5 fill-carbon text-carbon" />
              </button>
            </div>
          </div>

          {/* Right: Absolute Positioned Chef Image Overflowing Gracefully Over the Top Edge */}
          <div className="hidden md:block absolute right-2 lg:right-10 xl:right-16 bottom-0 pointer-events-none z-20">
            <img
              src="/assets/chef/cheimage.png?v=2"
              alt="Chef Sanjyot Keer with BlendLab Pro 2.0"
              className="h-[340px] sm:h-[390px] lg:h-[440px] w-auto object-contain filter drop-shadow-2xl"
            />
          </div>
        </div>

        {/* Mobile View Image */}
        <div className="block md:hidden w-full flex justify-center pb-6 px-6 relative z-10">
          <img
            src="/assets/chef/cheimage.png?v=2"
            alt="Chef Sanjyot Keer with BlendLab Pro 2.0"
            className="h-[230px] w-auto object-contain filter drop-shadow-xl"
          />
        </div>
      </section>

      {/* Video Modal on Click */}
      <VideoPlayerModal
        isOpen={isVideoModalOpen}
        onClose={() => setIsVideoModalOpen(false)}
        videos={PRODUCT_VIDEOS}
        currentIndex={currentIndex}
        onNavigate={setCurrentIndex}
      />
    </>
  );
};

export default ChefCollaborationBanner;
