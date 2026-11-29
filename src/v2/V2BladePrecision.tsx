import React from 'react';

export const V2BladePrecision: React.FC = () => {
  return (
    <section id="blades" className="bg-[#111111] text-white py-20 sm:py-32 border-b border-[#222222] overflow-hidden">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8">
        
        {/* Section Pre-title */}
        <div className="flex items-center gap-3 mb-6">
          <span className="w-10 h-[2px] bg-[#FF003C]" />
          <span className="font-mono text-xs uppercase tracking-widest text-[#A1A1AA] font-bold">
            03 // VORTEX GEOMETRY
          </span>
        </div>

        {/* 2-Column Asymmetric Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Left Text Block */}
          <div className="lg:col-span-6 space-y-6">
            <h2 className="font-anek text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[0.94]">
              Precision in<br />
              <span className="text-[#FF003C]">every spin.</span>
            </h2>

            <p className="font-manrope text-base sm:text-lg text-neutral-300 leading-relaxed max-w-xl">
              Standard mixer blades push ingredients outward against the glass where they get stuck. BlendLab Pro 2.0 uses a 6-leaf surgical stainless steel assembly engineered at three opposing angles to pull ingredients straight down into the vortex eye.
            </p>

            <div className="pt-4 space-y-4 font-manrope text-xs sm:text-sm text-neutral-400">
              <div className="flex items-start gap-3">
                <span className="font-mono text-xs font-bold text-[#FF003C] mt-0.5">01</span>
                <div>
                  <strong className="text-white block font-anek text-base">Two Upper Serrated Crushers</strong>
                  <span>Crush solid ice cubes, frozen berries, and whole dried turmeric roots on first contact.</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="font-mono text-xs font-bold text-[#FF003C] mt-0.5">02</span>
                <div>
                  <strong className="text-white block font-anek text-base">Two Horizontal Surgical Cutters</strong>
                  <span>Micro-beveled edges slice leafy herbs, ginger fiber, and coconut meat into microscopic ribbons.</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="font-mono text-xs font-bold text-[#FF003C] mt-0.5">03</span>
                <div>
                  <strong className="text-white block font-anek text-base">Two Downforce Vortex Fins</strong>
                  <span>Creates continuous downward hydraulic suction, eliminating unblended pockets at the jar bottom.</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 flex items-center gap-6 text-xs font-mono text-neutral-400">
              <span>SUS304 SURGICAL STEEL</span>
              <span>•</span>
              <span>ROCKWELL C58 TEMPER</span>
            </div>
          </div>

          {/* Right Macro Blade Animation / Photography */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="relative w-full max-w-lg aspect-square rounded-2xl overflow-hidden bg-black/60 border border-white/10 p-6 sm:p-10 flex items-center justify-center shadow-2xl">
              {/* Active Blade Motion GIF from version02 */}
              <img
                src="/Images/version02/Blender Blade Assembly in Motion.gif"
                alt="SUS304 Six-Leaf Stainless Steel Blade Assembly in Motion"
                className="w-full h-full object-contain hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute bottom-4 left-4 bg-black/80 backdrop-blur-xs px-3 py-1.5 rounded-md text-[11px] font-mono text-white/90 border border-white/15">
                ● 22,000 RPM CAVITATION TEST
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default V2BladePrecision;
