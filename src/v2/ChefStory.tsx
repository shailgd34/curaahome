import React from 'react';

const BIOGRAPHY_TEXT =
  'Chef Sanjyot Keer, founder of Your Food Lab and co-founder of Cüraa, is redefining Indian cooking through innovation, storytelling, and chef-first design. Reaching millions worldwide, he inspires confident home cooking while championing Indian cuisine globally, bringing thoughtfully crafted kitchen essentials to over three lakh households across India.';

export const ChefStory: React.FC = () => {
  return (
    <section
      id="chef"
      className="relative w-full bg-[#F8F6F2] pt-24 pb-28 sm:pt-32 sm:pb-36 lg:pt-36 lg:pb-40 text-[#141414] border-b border-[#E5E5E5] overflow-hidden"
      aria-label="Cüraa BlendLab Pro 2.0 Co-Creation with Chef Sanjyot Keer"
    >
      <div className="max-w-[1360px] mx-auto px-6 sm:px-12 lg:px-16 relative z-10">
        {/* ------------------------------------------------------------- */}
        {/* 01. EDITORIAL HEADLINE                                         */}
        {/* ------------------------------------------------------------- */}
        <div className="mb-12 sm:mb-16 lg:mb-20 max-w-3xl">
          <span className="font-serif italic text-2xl sm:text-3xl lg:text-4xl text-[#71717A] block mb-2 font-normal">
            from a chef&apos;s kitchen,
          </span>
          <h2 className="font-heading font-extrabold text-5xl sm:text-7xl lg:text-8xl xl:text-9xl text-[#141414] tracking-tight leading-[0.92]">
            To yours.
          </h2>
        </div>

        {/* ------------------------------------------------------------- */}
        {/* 02. TWO-COLUMN EDITORIAL SPREAD                                */}
        {/* ------------------------------------------------------------- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left Column: Authentic High-Res Transparent Chef Portrait (No Cards, Increased Size) */}
          <div className="lg:col-span-6 flex items-end justify-center lg:justify-start">
            <img
              src="/Images/sanjayimage.png"
              alt="Chef Sanjyot Keer with Cüraa BlendLab Pro 2.0"
              className="w-full h-auto object-contain max-h-[580px] sm:max-h-[640px] lg:max-h-[700px] select-none filter drop-shadow-[0_20px_45px_rgba(20,20,20,0.12)]"
            />
          </div>

          {/* Right Column: Biography & Human Story */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            {/* Pull Quote */}
            <blockquote className="font-serif italic text-xl sm:text-2xl text-[#141414] leading-snug mb-6 border-l-2 border-[#FF003C] pl-5">
              &ldquo;We set out to build a commercial-grade blender tailored specifically for the rigours of everyday Indian cooking.&rdquo;
            </blockquote>

            {/* Name & Title */}
            <div className="mb-4">
              <h3 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#141414] tracking-tight leading-tight">
                Sanjyot Keer
              </h3>
              <p className="font-heading text-sm sm:text-base text-[#71717A] mt-1 font-semibold">
                Founder, Your Food Lab &nbsp;·&nbsp; Co-founder, Cüraa
              </p>
            </div>

            {/* Biography */}
            <p className="font-body text-base sm:text-lg text-[#52525B] leading-relaxed mb-8">
              {BIOGRAPHY_TEXT}
            </p>

            {/* Hairline Divider */}
            <div className="w-full h-[1px] bg-[#E5E5E5] mb-6" />

            {/* Verified Highlights */}
            <div className="grid grid-cols-2 gap-6 mb-6">
              <div>
                <span className="font-heading font-extrabold text-4xl sm:text-5xl text-[#FF003C] tracking-tight leading-none block mb-1">
                  3 Lakh+
                </span>
                <span className="font-body text-xs sm:text-sm text-[#71717A]">
                  Households across India.
                </span>
              </div>
              <div>
                <span className="font-heading font-extrabold text-4xl sm:text-5xl text-[#141414] tracking-tight leading-none block mb-1">
                  100%
                </span>
                <span className="font-body text-xs sm:text-sm text-[#71717A]">
                  Chef-first engineering.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ------------------------------------------------------------- */}
      {/* 03. BIG BOLD "MADE WITH PURPOSE." (SINGLE LINE, BOTTOM IN SECTION, ABSOLUTE POSITION) */}
      {/* ------------------------------------------------------------- */}
      <div className="absolute bottom-3 sm:bottom-5 lg:bottom-6 left-1/2 -translate-x-1/2 w-full text-center pointer-events-none select-none z-0">
        <span className="font-clash font-extrabold text-5xl sm:text-7xl md:text-8xl lg:text-9xl xl:text-[130px] 2xl:text-[150px] text-[#141414]/[0.05] tracking-tighter leading-none uppercase whitespace-nowrap block">
          Made with purpose.
        </span>
      </div>
    </section>
  );
};

export default ChefStory;
