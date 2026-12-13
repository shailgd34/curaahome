import React from 'react';
import { FOUNDER_INFO } from '@/data/footerData';

/**
 * V3ChefStory — Compact editorial founder section refined for Version 03.
 * Aligns cleanly to hero page gutters (px-[70px]), uses Anek Latin (600) + Inter (16px/1.6),
 * retains only verified curaahome.com founder details, and avoids decorative clutter.
 */
export const V3ChefStory: React.FC = () => {
  return (
    <section
      id="chef"
      aria-label="Chef Sanjyot Keer Founder Story"
      className="w-full bg-white py-14 sm:py-16 lg:py-20 font-v3-body border-b border-[#E5E5E5] scroll-mt-20"
    >
      <div className="w-full px-5 sm:px-8 lg:px-[70px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-6 lg:gap-x-14 lg:gap-y-6 items-center">
          {/* Heading: First on mobile (36–40px), top-right on desktop (56–62px) */}
          <div className="lg:col-span-7 lg:col-start-6 lg:row-start-1 lg:self-end">
            <h2 className="font-v3-display text-[36px] sm:text-[44px] lg:text-[58px] font-semibold text-[#141414] tracking-tight leading-[1.06] max-w-[16ch]">
              From a chef&apos;s kitchen, to yours.
            </h2>
          </div>

          {/* Left Column Desktop / Middle on Mobile: Original Chef Photograph */}
          <div className="lg:col-span-5 lg:col-start-1 lg:row-start-1 lg:row-span-2 flex justify-center lg:justify-start">
            <img
              src="/Images/sanjayimage.png"
              alt="Chef Sanjyot Keer with BlendLab Pro 2.0"
              className="w-full max-w-[440px] lg:max-w-[480px] h-auto object-contain select-none"
            />
          </div>

          {/* Founder Bio & Verified Household Reach: Third on mobile, bottom-right on desktop */}
          <div className="lg:col-span-7 lg:col-start-6 lg:row-start-2 lg:self-start space-y-5">
            <div>
              <h3 className="font-v3-display text-[22px] sm:text-[26px] font-semibold text-[#141414] tracking-tight leading-snug">
                {FOUNDER_INFO.name}
              </h3>
              <p className="text-[14px] font-medium text-[#52525B] mt-0.5">
                {FOUNDER_INFO.title} · Co-founder, Cüraa
              </p>
            </div>

            <p className="text-[16px] text-[#3F3F46] leading-[1.6] max-w-[58ch]">
              {FOUNDER_INFO.bio}
            </p>

            <div className="pt-5 border-t border-[#E5E5E5] flex items-baseline gap-3">
              <span className="font-v3-display text-[30px] sm:text-[34px] font-semibold text-[#FF003C] tracking-tight leading-none">
                3 Lakh+
              </span>
              <span className="text-[14px] font-medium text-[#52525B]">
                Households across India
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default V3ChefStory;
