import React from 'react';
import { FOUNDER_INFO } from '@/data/footerData';

/**
 * V3IntroSection — Section 03: "Made for Everyday Blending"
 * Open editorial layout combining authentic kitchen photography with
 * verified co-creation context and core performance specs (zero card clutter).
 */
export const V3IntroSection: React.FC = () => {
  return (
    <section
      id="overview"
      aria-label="Product Introduction"
      className="w-full bg-[#F8F6F2] py-14 sm:py-18 lg:py-24 font-v3-body border-b border-[#E5E5E5]"
    >
      <div className="w-full px-5 sm:px-8 lg:px-[70px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          {/* Left: Authentic Kitchen Photography */}
          <div className="lg:col-span-6">
            <img
              src="/Images/herobanner02.webp"
              alt="Chef Sanjyot Keer with BlendLab Pro 2.0 in Crimson Red and Slate Grey"
              className="w-full aspect-square object-cover rounded-[8px] border border-[#E5E5E5]"
              loading="lazy"
            />
          </div>

          {/* Right: Editorial Narrative & Hairline Metrics */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <h2 className="font-v3-display text-[32px] sm:text-[38px] lg:text-[42px] font-semibold text-[#141414] tracking-tight leading-[1.12]">
              Made for Everyday Blending
            </h2>

            <p className="mt-4 text-[16px] text-[#52525B] leading-[1.6] max-w-[54ch]">
              Co-created with {FOUNDER_INFO.name} ({FOUNDER_INFO.title}), BlendLab Pro 2.0 brings high-torque wet blending and hands-free digital controls to Indian home kitchens—built to process fruits, soaked dals, coconuts, and leafy greens in seconds.
            </p>

            <blockquote className="mt-6 pl-4 border-l-2 border-[#FF003C] text-[15px] text-[#141414] leading-[1.6] max-w-[52ch]">
              &ldquo;We engineered the BlendLab Pro 2.0 to give professional kitchen power to every home cook without compromise.&rdquo;
              <footer className="mt-2 text-[13px] font-medium text-[#52525B]">
                — {FOUNDER_INFO.name}, Co-founder, Cüraa
              </footer>
            </blockquote>

            {/* Clean Architectural Specs Row */}
            <div className="mt-8 pt-6 border-t border-[#E5E5E5] grid grid-cols-3 gap-6">
              <div>
                <div className="font-v3-display text-[24px] sm:text-[28px] font-semibold text-[#141414] leading-none">
                  1200W
                </div>
                <div className="mt-1.5 text-[13px] text-[#52525B]">
                  Pure copper motor
                </div>
              </div>
              <div>
                <div className="font-v3-display text-[24px] sm:text-[28px] font-semibold text-[#141414] leading-none">
                  22,000
                </div>
                <div className="mt-1.5 text-[13px] text-[#52525B]">
                  RPM speed
                </div>
              </div>
              <div>
                <div className="font-v3-display text-[24px] sm:text-[28px] font-semibold text-[#141414] leading-none">
                  1000+700ml
                </div>
                <div className="mt-1.5 text-[13px] text-[#52525B]">
                  Dual Tritan jars
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default V3IntroSection;
