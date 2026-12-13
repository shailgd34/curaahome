import React from 'react';

export const V2FeaturesAsymmetric: React.FC = () => {
  return (
    <section id="features" className="bg-[#FFFFFF] py-20 sm:py-32 border-b border-[#E5E5E5] text-[#111111]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        
        {/* Section Pre-title */}
        <div className="flex items-center gap-3 mb-6">
          <span className="w-10 h-[2px] bg-[#FF003C]" />
          <span className="font-mono text-xs uppercase tracking-widest text-[#71717A] font-bold">
            03 // ASYMMETRIC EDITORIAL FEATURES
          </span>
        </div>

        {/* Section Headline */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16 sm:mb-24">
          <h2 className="font-clash text-4xl sm:text-6xl font-bold tracking-tight text-[#111111] leading-none">
            Built for heavy cooking.<br />
            <span className="text-[#FF003C]">Sized for real kitchens.</span>
          </h2>
          <p className="font-body text-base text-[#71717A] max-w-md">
            Every millimeter is measured against authentic Indian culinary habits—from the clearance under standard overhead cabinets to washing turmeric without stains.
          </p>
        </div>

        {/* Feature Spread 01: Split 7 / 5 Editorial Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-16 sm:mb-24 pb-16 sm:pb-24 border-b border-[#E5E5E5]">
          {/* Left Large Imagery */}
          <div className="lg:col-span-7 bg-[#F4F0E8] rounded-2xl border border-[#E5E5E5] p-6 sm:p-12 overflow-hidden flex items-center justify-center relative group">
            <span className="absolute top-4 left-4 text-xs font-mono font-bold text-[#111111] bg-white px-3 py-1 rounded border border-[#E5E5E5]">
              OVERHEAD CLEARANCE: 385MM
            </span>
            <div className="aspect-16/10 w-full overflow-hidden rounded-xl bg-white border border-[#E5E5E5] flex items-center justify-center p-4">
              <img
                src="/Images/herobanner06.webp"
                alt="Compact Countertop Profile"
                className="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>

          {/* Right Text */}
          <div className="lg:col-span-5 space-y-6">
            <span className="text-xs font-mono font-bold text-[#FF003C] tracking-wider uppercase">
              FEATURE 01 // ERGONOMICS
            </span>
            <h3 className="font-clash text-3xl sm:text-4xl font-bold text-[#111111] leading-tight">
              Fits beneath your overhead cabinets.
            </h3>
            <p className="text-sm sm:text-base text-[#71717A] leading-relaxed">
              Bulky mixer grinders end up stuffed inside deep lower cabinets where they gather dust. At only 385mm in total height with the 1000ml jar docked, BlendLab Pro 2.0 slides under standard 18-inch kitchen cabinetry, ready for breakfast smoothies or dinner tadka.
            </p>
            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3 text-xs font-mono font-semibold text-[#111111]">
                <span className="w-5 h-5 rounded-full bg-[#111111] text-white flex items-center justify-center text-[10px]">✓</span>
                <span>Zero countertop clutter footprint (155mm base diameter)</span>
              </div>
              <div className="flex items-center gap-3 text-xs font-mono font-semibold text-[#111111]">
                <span className="w-5 h-5 rounded-full bg-[#111111] text-white flex items-center justify-center text-[10px]">✓</span>
                <span>Integrated cord wrap groove beneath base</span>
              </div>
            </div>
          </div>
        </div>

        {/* Feature Spread 02: Reverse 5 / 7 Editorial Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-16 sm:mb-24 pb-16 sm:pb-24 border-b border-[#E5E5E5]">
          {/* Left Text */}
          <div className="lg:col-span-5 space-y-6 order-2 lg:order-1">
            <span className="text-xs font-mono font-bold text-[#FF003C] tracking-wider uppercase">
              FEATURE 02 // EFFORTLESS CLEANING
            </span>
            <h3 className="font-clash text-3xl sm:text-4xl font-bold text-[#111111] leading-tight">
              Self-cleaning in 45 seconds flat.
            </h3>
            <p className="text-sm sm:text-base text-[#71717A] leading-relaxed">
              No scrub brushes, no scraped knuckles around sharp blades, and no disassembling rubber gaskets. Add warm water, a single drop of liquid soap, and pulse for 45 seconds. The 22,000 RPM vortex creates automated centrifugal scouring.
            </p>
            <div className="p-4 rounded-xl bg-[#F4F0E8] border border-[#E5E5E5] space-y-2">
              <span className="font-clash font-bold text-sm text-[#111111] block">
                How to clean after turmeric or sticky batter:
              </span>
              <p className="text-xs text-[#71717A] font-body leading-normal">
                1. Fill jar halfway with warm tap water.<br />
                2. Add 1 drop of gentle dish liquid.<br />
                3. Lock lid and run on pulse for 30–45s. Rinse clean.
              </p>
            </div>
          </div>

          {/* Right Imagery */}
          <div className="lg:col-span-7 bg-[#F4F0E8] rounded-2xl border border-[#E5E5E5] p-6 sm:p-12 overflow-hidden flex items-center justify-center relative group order-1 lg:order-2">
            <span className="absolute top-4 right-4 text-xs font-mono font-bold text-[#FF003C] bg-[#FFF1F3] border border-[#FFE1E6] px-3 py-1 rounded">
              AUTO VORTEX CLEAN
            </span>
            <div className="aspect-16/10 w-full overflow-hidden rounded-xl bg-white border border-[#E5E5E5] flex items-center justify-center p-4">
              <img
                src="/Images/herobanner07.webp"
                alt="45-Second Self Cleaning Mechanism"
                className="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </div>

        {/* Feature Spread 03: Full-Bleed Swiss Highlight Banner */}
        <div className="bg-[#111111] text-white rounded-2xl p-8 sm:p-14 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="text-xs font-mono font-bold text-[#FF003C] tracking-widest uppercase">
                FEATURE 03 // ON-THE-GO LIFESTYLE
              </span>
              <h3 className="font-clash text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight">
                Blend directly in the cup.<br />
                Twist the lid. Go.
              </h3>
              <p className="text-sm sm:text-base text-neutral-300 max-w-xl leading-relaxed">
                Both the 1000ml and 700ml Tritan™ jars double as travel tumblers. Our precision leak-proof Sip & Seal lid lets you take your fresh morning shake straight to your desk or car cup holder without pouring between glasses.
              </p>
              <div className="pt-2 flex flex-wrap gap-4 text-xs font-mono text-neutral-400">
                <span>• 100% SPILL-PROOF SILICONE SEAL</span>
                <span>• CAR CUP HOLDER COMPATIBLE</span>
              </div>
            </div>

            <div className="lg:col-span-5 flex items-center justify-center">
              <div className="w-56 sm:w-72 aspect-square rounded-2xl bg-white/5 border border-white/10 p-6 flex items-center justify-center overflow-hidden">
                <img
                  src="/Images/tall-jar-70b555ef2a95c527.webp"
                  alt="Tritan Travel Jar with Sip Lid"
                  className="w-full h-full object-contain hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default V2FeaturesAsymmetric;
