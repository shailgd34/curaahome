import React from 'react';

export const V2LifestyleStory: React.FC = () => {
  return (
    <section id="lifestyle" className="bg-[#FFFFFF] py-20 sm:py-32 border-b border-[#E5E5E5] text-[#111111] overflow-hidden">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8">
        
        {/* Section Pre-title */}
        <div className="flex items-center gap-3 mb-6">
          <span className="w-10 h-[2px] bg-[#FF003C]" />
          <span className="font-mono text-xs uppercase tracking-widest text-[#666666] font-bold">
            07 // IN EVERYDAY KITCHENS
          </span>
        </div>

        {/* Heading */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16 sm:mb-24">
          <div className="lg:col-span-8">
            <h2 className="font-anek text-5xl sm:text-7xl lg:text-8xl font-extrabold tracking-tight text-[#111111] leading-[0.9]">
              Made for<br />
              <span className="text-[#FF003C]">real life.</span>
            </h2>
          </div>
          <div className="lg:col-span-4">
            <p className="font-manrope text-base sm:text-lg text-[#666666] leading-relaxed">
              Kitchens aren’t pristine museum exhibits. They are filled with boiling curries, fresh ginger peels, hurry-up school lunches, and family breakfasts. BlendLab Pro 2.0 is built to live on your counter and work with zero fuss.
            </p>
          </div>
        </div>

        {/* Overlapping Editorial Lifestyle Photographic Spread */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Main Large Visual: Strawberry Smoothie Pour from version02 */}
          <div className="lg:col-span-7 relative group">
            <div className="aspect-4/3 rounded-2xl overflow-hidden bg-[#F7F3ED] border border-[#E5E5E5] p-2 shadow-xl">
              <img
                src="/Images/version02/Strawberry Smoothie Pour-4.png"
                alt="Fresh Strawberry Smoothie Pour with Real Kitchen Hands"
                className="w-full h-full object-cover rounded-xl group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            {/* Editorial Caption Badge */}
            <div className="absolute bottom-6 left-6 bg-[#111111]/90 text-white backdrop-blur-xs px-3.5 py-2 rounded-lg text-xs font-mono font-bold border border-white/20">
              SMOOTHIE POUR // 22,000 RPM CELLULAR EXTRACTION
            </div>
          </div>

          {/* Right Supporting Visuals & Natural Editorial Copy */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Secondary Active Blender GIF from version02 */}
            <div className="aspect-16/10 rounded-2xl overflow-hidden bg-[#F7F3ED] border border-[#E5E5E5] p-2 relative shadow-md group">
              <img
                src="/Images/version02/Animated Blender Smoothie Sequence.gif"
                alt="Blender Smoothie Vortex Active Motion"
                className="w-full h-full object-cover rounded-xl group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-4 right-4 bg-white/95 px-2.5 py-1 rounded text-[10px] font-mono font-bold text-[#FF003C] border border-[#E5E5E5]">
                ● REAL MOTION
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-[#F7F3ED] border border-[#E5E5E5] space-y-3">
              <span className="font-anek text-xl font-bold text-[#111111] block">
                "Your kitchen, your way."
              </span>
              <p className="text-xs sm:text-sm text-[#666666] font-manrope leading-relaxed">
                Whether it is fresh coriander mint chutney at 7 PM or an ice-cold banana berry shake after your morning workout, the single-twist Tritan™ jar and 45-second self-cleaning mean zero dishwashing dread.
              </p>
              <div className="pt-2 text-xs font-mono text-[#111111] font-semibold">
                NO SPLATTERS • NO SCRAPED KNUCKLES • 100% DISHWASHER SAFE
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default V2LifestyleStory;
