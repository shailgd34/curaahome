import React from 'react';

export const V2MotorPerformance: React.FC = () => {
  return (
    <section id="technology" className="bg-[#FFFFFF] py-20 sm:py-32 border-b border-[#E5E5E5] text-[#111111] overflow-hidden">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8">
        
        {/* Section Pre-title */}
        <div className="flex items-center gap-3 mb-6">
          <span className="w-10 h-[2px] bg-[#FF003C]" />
          <span className="font-mono text-xs uppercase tracking-widest text-[#666666] font-bold">
            02 // PROPULSION ARCHITECTURE
          </span>
        </div>

        {/* Heading */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14 sm:mb-20">
          <div className="lg:col-span-8">
            <h2 className="font-anek text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-[#111111] leading-[0.92]">
              Small in size.<br />
              <span className="text-[#FF003C]">Big on power.</span>
            </h2>
          </div>
          <div className="lg:col-span-4">
            <p className="font-manrope text-sm sm:text-base text-[#666666] leading-relaxed">
              Inside the compact 155mm base sits an induction motor wound with 100% oxygen-free pure copper. It delivers sustained commercial torque without the burning insulation smell common in aluminum-wound mixers.
            </p>
          </div>
        </div>

        {/* Natural Composition: Oversized Numbers + Central Transparent Motor Render */}
        <div className="relative py-8 sm:py-12 flex flex-col items-center">
          
          {/* Central Motor Render from version02 */}
          <div className="w-full max-w-2xl relative z-10 flex items-center justify-center">
            <img
              src="/Images/version02/Transparent Blender Motor Assembly-3.png"
              alt="1200W Pure Copper High-Torque Motor Assembly"
              className="w-full h-auto object-contain max-h-[520px] select-none hover:scale-105 transition-transform duration-700"
            />
          </div>

          {/* Naturally Arranged Oversized Typography (Not inside cards) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-12 w-full mt-10 pt-10 border-t border-[#DDDDDD] text-center md:text-left">
            <div>
              <span className="font-anek text-6xl sm:text-7xl font-extrabold text-[#111111] block tracking-tighter">
                1200W
              </span>
              <span className="font-mono text-xs font-bold text-[#FF003C] uppercase tracking-wider block mt-1">
                Peak Copper Wattage
              </span>
              <p className="text-xs text-[#666666] font-manrope mt-2 leading-relaxed">
                Sustains 3.4 Nm torque through dense idli-dosa batters and rock-hard whole turmeric without RPM drops.
              </p>
            </div>

            <div>
              <span className="font-anek text-6xl sm:text-7xl font-extrabold text-[#111111] block tracking-tighter">
                22,000
              </span>
              <span className="font-mono text-xs font-bold text-[#FF003C] uppercase tracking-wider block mt-1">
                Rotations Per Minute
              </span>
              <p className="text-xs text-[#666666] font-manrope mt-2 leading-relaxed">
                Creates micro-cavitation vortex forces that pulverize berry seeds and cellular fiber at microscopic scales.
              </p>
            </div>

            <div>
              <span className="font-anek text-6xl sm:text-7xl font-extrabold text-[#111111] block tracking-tighter">
                100%
              </span>
              <span className="font-mono text-xs font-bold text-[#FF003C] uppercase tracking-wider block mt-1">
                Pure Copper Stator
              </span>
              <p className="text-xs text-[#666666] font-manrope mt-2 leading-relaxed">
                Class F thermal insulation prevents coil degradation over 10+ years of daily Indian household grinding.
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default V2MotorPerformance;
