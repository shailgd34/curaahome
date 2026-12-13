import React from 'react';

export const V2Storytelling: React.FC = () => {
  return (
    <section id="story" className="bg-[#F4F0E8] py-20 sm:py-32 border-b border-[#E5E5E5] text-[#111111]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        
        {/* Section Pre-title */}
        <div className="flex items-center gap-3 mb-6">
          <span className="w-10 h-[2px] bg-[#FF003C]" />
          <span className="font-mono text-xs uppercase tracking-widest text-[#71717A] font-bold">
            01 // DESIGN PHILOSOPHY
          </span>
        </div>

        {/* Oversized Headline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16 sm:mb-24">
          <div className="lg:col-span-8">
            <h2 className="font-clash text-4xl sm:text-6xl xl:text-7xl font-bold tracking-tight text-[#111111] leading-[0.92]">
              Small appliance.<br />
              <span className="text-[#FF003C]">Big energy.</span>
            </h2>
          </div>
          <div className="lg:col-span-4">
            <p className="font-body text-base sm:text-lg text-[#71717A] leading-relaxed">
              Traditional Indian mixer grinders are loud, clumsy, and ugly. Typical modern smoothie blenders burn out on dry masalas. BlendLab Pro 2.0 eliminates the compromise with pure copper torque and surgical engineering.
            </p>
          </div>
        </div>

        {/* Swiss Asymmetric 3-Column Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
          
          {/* Card 1: 1200W Copper Motor with Image */}
          <div className="lg:col-span-5 bg-white rounded-2xl border border-[#E5E5E5] p-8 sm:p-10 flex flex-col justify-between overflow-hidden relative group">
            <div className="relative z-10">
              <span className="text-xs font-mono font-bold text-[#FF003C] tracking-wider uppercase bg-[#FFF1F3] px-2.5 py-1 rounded border border-[#FFE1E6] inline-block mb-4">
                CORE PROPULSION
              </span>
              <h3 className="font-clash text-2xl sm:text-3xl font-bold text-[#111111]">
                1200W Copper Induction
              </h3>
              <p className="mt-3 text-sm text-[#71717A] leading-relaxed">
                Wound with 100% oxygen-free pure copper wire. Provides 22,000 RPM continuous velocity without the burning insulation smell common in aluminum-wound motors.
              </p>
            </div>

            <div className="my-8 aspect-4/3 rounded-xl overflow-hidden bg-[#F4F0E8] border border-[#E5E5E5] flex items-center justify-center p-6">
              <img
                src="/Images/herobanner02.webp"
                alt="1200W Pure Copper Motor Engineering"
                className="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-500"
              />
            </div>

            <div className="pt-4 border-t border-[#E5E5E5] flex items-center justify-between text-xs font-mono text-[#71717A]">
              <span>PEAK TORQUE: 3.4 Nm</span>
              <span className="text-[#111111] font-bold">22,000 RPM</span>
            </div>
          </div>

          {/* Card 2: Metal-to-Metal Drive (Middle Tall Card) */}
          <div className="lg:col-span-7 bg-[#111111] text-white rounded-2xl p-8 sm:p-12 flex flex-col justify-between overflow-hidden relative group">
            {/* Background subtle watermark text */}
            <div className="absolute right-[-20px] bottom-[-30px] font-clash text-[120px] font-bold text-white/5 select-none pointer-events-none leading-none">
              TORQUE
            </div>

            <div className="relative z-10">
              <div className="flex items-center justify-between gap-4 mb-4">
                <span className="text-xs font-mono font-bold text-[#FF003C] tracking-wider uppercase bg-[#FF003C]/10 px-2.5 py-1 rounded border border-[#FF003C]/30">
                  ZERO STRIPPED TEETH
                </span>
                <span className="text-xs font-mono text-neutral-400">PATENTED DRIVE</span>
              </div>

              <h3 className="font-clash text-3xl sm:text-4xl font-bold text-white leading-tight">
                All-Metal Coupling Mechanism.
              </h3>
              <p className="mt-4 text-sm sm:text-base text-neutral-300 max-w-xl leading-relaxed">
                Most blenders use cheap plastic-to-rubber couplers that melt or shear off the moment you grind tough whole turmeric root. BlendLab Pro 2.0 utilizes precision zinc-aluminum alloy drive splines for lifelong zero-slip power transmission.
              </p>
            </div>

            <div className="my-8 grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
              <div className="aspect-square rounded-xl bg-white/5 border border-white/10 p-4 flex items-center justify-center overflow-hidden">
                <img
                  src="/Images/herobanner03.webp"
                  alt="Metal Coupler Drive Gear"
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                  <span className="text-xs font-mono text-[#FF003C] font-bold block mb-1">9-TOOTH SPLINE</span>
                  <p className="text-xs text-neutral-300">
                    Precision CNC machined teeth lock into the jar base with zero play.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                  <span className="text-xs font-mono text-[#FF003C] font-bold block mb-1">FOOD-GRADE SILICONE</span>
                  <p className="text-xs text-neutral-300">
                    Dual lip seal stops liquids from leaking into motor bearings forever.
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-neutral-400">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                <span>CERTIFIED TO 15,000+ CYCLES</span>
              </div>
              <span className="text-white font-bold">100% RECYCLABLE ALLOY</span>
            </div>
          </div>
        </div>

        {/* Bottom Swiss Metrics Bar */}
        <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
          <div className="p-6 rounded-xl bg-white border border-[#E5E5E5]">
            <span className="font-clash text-3xl sm:text-4xl font-bold text-[#111111] block">
              1200W
            </span>
            <span className="text-xs font-mono text-[#71717A] uppercase mt-1 block">
              Pure Copper Motor
            </span>
          </div>

          <div className="p-6 rounded-xl bg-white border border-[#E5E5E5]">
            <span className="font-clash text-3xl sm:text-4xl font-bold text-[#FF003C] block">
              22,000
            </span>
            <span className="text-xs font-mono text-[#71717A] uppercase mt-1 block">
              Rotations Per Minute
            </span>
          </div>

          <div className="p-6 rounded-xl bg-white border border-[#E5E5E5]">
            <span className="font-clash text-3xl sm:text-4xl font-bold text-[#111111] block">
              45s
            </span>
            <span className="text-xs font-mono text-[#71717A] uppercase mt-1 block">
              Self-Cleaning Cycle
            </span>
          </div>

          <div className="p-6 rounded-xl bg-white border border-[#E5E5E5]">
            <span className="font-clash text-3xl sm:text-4xl font-bold text-[#111111] block">
              0%
            </span>
            <span className="text-xs font-mono text-[#71717A] uppercase mt-1 block">
              Plastic Gears
            </span>
          </div>
        </div>

      </div>
    </section>
  );
};

export default V2Storytelling;
