import React from 'react';

export const V2SectionBlendingReinvented: React.FC = () => {
  return (
    <section
      id="story-reinvented"
      aria-label="Blending Reinvented"
      className="relative bg-white py-16 sm:py-24 lg:py-28 border-b border-[#E5E5E5] text-[#111111] overflow-hidden select-none"
    >
      {/* Organic Brand Red Chevron Wing on Far Left (Matching Screenshot 1:1) */}
      <svg
        viewBox="0 0 100 240"
        fill="none"
        aria-hidden="true"
        className="absolute -left-1 sm:left-0 top-20 sm:top-24 lg:top-1/3 -translate-y-1/2 h-[260px] sm:h-[340px] lg:h-[400px] w-auto pointer-events-none select-none z-0"
      >
        <path d="M 0,0 C 35,45 115,85 115,120 C 115,155 35,195 0,240 Z" fill="#FF003C" />
      </svg>

      <div className="relative z-10 max-w-[1320px] mx-auto px-4 sm:px-8">
        
        {/* ========================================================= */}
        {/* 1. Hero Spread: Red Headline + Subtitle & Blenders Duo */}
        {/* ========================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Bold Red Heading & Subtitle */}
          <div className="lg:col-span-6 pl-8 sm:pl-16 lg:pl-20 xl:pl-24">
            <h2 className="font-heading font-extrabold text-5xl sm:text-6xl lg:text-7xl xl:text-[84px] text-[#FF003C] tracking-tight leading-[0.94]">
              Blending.<br />
              Reinvented.
            </h2>
            <p className="font-heading font-bold text-base sm:text-lg lg:text-xl text-[#141414] mt-5 sm:mt-6 tracking-tight max-w-md leading-snug">
              Power meets precision in the next evolution of blending.
            </p>
          </div>

          {/* Right Column: Two Blenders Cutout (Grey & Red side-by-side) */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end items-center pr-0 sm:pr-6">
            <div className="relative">
              <img
                src="/assets/banners/blenders-duo-reinvented.png"
                alt="Cüraa BlendLab Pro 2.0 Slate Grey and Crimson Red Dual Display"
                className="w-auto h-[340px] sm:h-[420px] lg:h-[480px] max-w-full object-contain mix-blend-multiply select-none"
              />
            </div>
          </div>

        </div>

        {/* ========================================================= */}
        {/* 2. Integrated Motor & Blade Engineering Matrix */}
        {/* ========================================================= */}
        <div className="mt-16 pt-12 border-t border-[#E5E5E5] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Numerical Engineering Highlights */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
            <div className="border-l-2 border-[#FF003C] pl-4">
              <span className="font-heading font-extrabold text-4xl sm:text-5xl text-[#141414] block leading-none">
                1200W
              </span>
              <span className="font-heading font-bold text-sm text-[#141414] block mt-2">
                High-Torque Induction Motor
              </span>
              <p className="font-body text-xs text-[#666666] mt-1 leading-relaxed">
                100% pure copper winding engineered for continuous torque without speed drops or thermal strain.
              </p>
            </div>

            <div className="border-l-2 border-[#141414] pl-4">
              <span className="font-heading font-extrabold text-4xl sm:text-5xl text-[#141414] block leading-none">
                22,000
              </span>
              <span className="font-heading font-bold text-sm text-[#141414] block mt-2">
                RPM Vortex Velocity
              </span>
              <p className="font-body text-xs text-[#666666] mt-1 leading-relaxed">
                High rotational speed creates a downward cyclonic vortex, pulling ingredients directly into the blades.
              </p>
            </div>

            <div className="border-l-2 border-[#141414] pl-4">
              <span className="font-heading font-extrabold text-4xl sm:text-5xl text-[#141414] block leading-none">
                SUS304
              </span>
              <span className="font-heading font-bold text-sm text-[#141414] block mt-2">
                6-Leaf Surgical Steel Blades
              </span>
              <p className="font-body text-xs text-[#666666] mt-1 leading-relaxed">
                Laser-sharpened opposing cutting wings simultaneously crush ice and liquefy fibrous roots.
              </p>
            </div>

            <div className="border-l-2 border-[#FF003C] pl-4">
              <span className="font-heading font-extrabold text-4xl sm:text-5xl text-[#141414] block leading-none">
                100%
              </span>
              <span className="font-heading font-bold text-sm text-[#141414] block mt-2">
                All-Metal Drive Coupler
              </span>
              <p className="font-body text-xs text-[#666666] mt-1 leading-relaxed">
                Zinc-aluminum alloy drive spline eliminates stripped plastic gears under heavy load.
              </p>
            </div>
          </div>

          {/* Motor Assembly Visual */}
          <div className="lg:col-span-5 bg-[#F9F8F6] border border-[#E5E5E5] rounded-[10px] p-6 flex items-center justify-center">
            <div className="relative w-full aspect-square max-w-[320px]">
              <img
                src="/Images/version02/Transparent Blender Motor Assembly-3.png"
                alt="Transparent Blender Motor Assembly showing copper stator"
                className="w-full h-full object-contain filter drop-shadow-md"
              />
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default V2SectionBlendingReinvented;
