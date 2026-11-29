import React from 'react';

export const V2CinematicIntro: React.FC = () => {
  return (
    <section id="intro" className="bg-[#F7F3ED] py-20 sm:py-32 border-b border-[#E5E5E5] text-[#111111] overflow-hidden relative">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8">
        
        {/* Editorial Sub-label */}
        <div className="flex items-center gap-3 mb-6">
          <span className="w-10 h-[2px] bg-[#FF003C]" />
          <span className="font-mono text-xs uppercase tracking-widest text-[#666666] font-bold">
            CAMPAIGN // SERIE 02
          </span>
        </div>

        {/* Oversized Headline with Overlap */}
        <div className="relative z-10 max-w-4xl">
          <h2 className="font-anek text-5xl sm:text-7xl lg:text-9xl font-extrabold tracking-tight text-[#111111] leading-[0.88]">
            Blending.<br />
            <span className="text-[#FF003C]">Reinvented.</span>
          </h2>
        </div>

        {/* Creative Overlapping Product Composition */}
        <div className="relative -mt-10 sm:-mt-20 z-20 flex flex-col items-center">
          <div className="w-full max-w-4xl relative">
            {/* The Red and Black Blender Set Cutout from version02 */}
            <img
              src="/Images/version02/Red-and-Black Blender Set Cutout-2.png"
              alt="Cüraa BlendLab Pro 2.0 Red and Black Cutout Models"
              className="w-full h-auto object-contain drop-shadow-2xl select-none"
            />
          </div>

          {/* Editorial Caption and Explanatory Notes */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 w-full mt-10 sm:mt-16 pt-8 border-t border-[#DDDDDD] text-xs font-manrope text-[#666666]">
            <div>
              <span className="font-anek text-sm font-bold text-[#111111] block mb-1">
                From morning smoothies to evening chutneys.
              </span>
              <p className="leading-relaxed">
                Most kitchen appliances force you to choose between countertop beauty and industrial torque. We built BlendLab Pro 2.0 to master both.
              </p>
            </div>
            <div>
              <span className="font-anek text-sm font-bold text-[#111111] block mb-1">
                A little more power. A lot less effort.
              </span>
              <p className="leading-relaxed">
                1200W copper-wound motor delivers 22,000 RPM peak velocity, pulverizing tough fibrous roots, dry masalas, and ice in seconds flat.
              </p>
            </div>
            <div>
              <span className="font-anek text-sm font-bold text-[#111111] block mb-1">
                Built to keep up with you.
              </span>
              <p className="leading-relaxed">
                All-metal direct drive coupling, laser-tempered SUS304 blades, and shatterproof Tritan™ jars engineered for 10+ years of everyday cooking.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default V2CinematicIntro;
