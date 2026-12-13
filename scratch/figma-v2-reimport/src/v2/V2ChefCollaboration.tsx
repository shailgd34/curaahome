import React, { useState } from 'react';
import { ChefHat, Play, X } from 'lucide-react';

export const V2ChefCollaboration: React.FC = () => {
  const [videoModalOpen, setVideoModalOpen] = useState(false);

  return (
    <section id="chef" className="bg-[#FF003C] text-white py-20 sm:py-28 relative overflow-visible">
      {/* Background Watermark */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 font-anek text-[16vw] font-black text-white/5 select-none pointer-events-none leading-none tracking-tighter whitespace-nowrap">
        SANJYOT KEER
      </div>

      <div className="max-w-[1320px] mx-auto px-4 sm:px-8 relative z-10">
        
        {/* Editorial Heading */}
        <div className="mb-4">
          <span className="font-heading font-bold text-xs uppercase tracking-widest text-white/90 block mb-2">
            Chef Co-Creation
          </span>
        </div>

        {/* 2-Column Split: Left Editorial Text, Right Overlapping Chef Photo */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          
          {/* Left Text Block */}
          <div className="lg:col-span-7 space-y-6">
            <h2 className="font-anek text-5xl sm:text-7xl lg:text-8xl font-black tracking-tight text-white leading-[0.92]">
              Cüraa ×<br />
              Sanjyot Keer.
            </h2>

            <p className="font-manrope text-xl sm:text-2xl text-white/95 font-semibold leading-relaxed max-w-xl">
              Inspired by professional kitchens. Made for everyday cooking.
            </p>

            <p className="font-manrope text-sm sm:text-base text-white/85 max-w-lg leading-relaxed">
              Chef Sanjyot Keer, founder of Your Food Lab and co-founder of Cüraa, spent 18 months in the test kitchen perfecting blade vortex angles, copper motor torque, and thermal airflow for Indian cooking habits.
            </p>

            {/* Chef Credentials Bar */}
            <div className="pt-4 border-t border-white/20 grid grid-cols-3 gap-6 text-white font-mono">
              <div>
                <span className="text-2xl sm:text-3xl font-anek font-black block">18 Mos</span>
                <span className="text-[11px] text-white/70 uppercase">Kitchen R&D</span>
              </div>
              <div>
                <span className="text-2xl sm:text-3xl font-anek font-black block">100%</span>
                <span className="text-[11px] text-white/70 uppercase">Chef Tested</span>
              </div>
              <div>
                <span className="text-2xl sm:text-3xl font-anek font-black block">400K+</span>
                <span className="text-[11px] text-white/70 uppercase">Homes Trusted</span>
              </div>
            </div>

            {/* Watch Full Story CTA Button */}
            <div className="pt-2">
              <button
                onClick={() => setVideoModalOpen(true)}
                className="px-6 py-3.5 rounded-full bg-white text-[#FF003C] hover:bg-[#F7F3ED] font-anek text-sm font-bold uppercase tracking-wider transition-all flex items-center gap-2.5 shadow-lg group"
              >
                <div className="w-6 h-6 rounded-full bg-[#FF003C] text-white flex items-center justify-center">
                  <Play className="w-3 h-3 fill-current ml-0.5" />
                </div>
                <span>Watch the Full Story</span>
              </button>
            </div>
          </div>

          {/* Right: Overlapping Chef Cutout Image extending beyond boundary */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end relative">
            <div className="relative w-full max-w-md lg:-mt-16 lg:-mb-16 z-20 flex items-end justify-center">
              <img
                src="/Images/cheimage.png"
                alt="Chef Sanjyot Keer with Cüraa BlendLab Pro 2.0"
                className="w-full h-auto object-contain max-h-[580px] drop-shadow-2xl hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>

        </div>

      </div>

      {/* Accessible Video Modal */}
      {videoModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 animate-in fade-in duration-200">
          <div className="bg-[#111111] border border-white/20 rounded-2xl max-w-3xl w-full overflow-hidden shadow-2xl">
            <div className="flex items-center justify-between p-4 border-b border-white/10 text-white">
              <div className="flex items-center gap-2">
                <ChefHat className="w-5 h-5 text-[#FF003C]" />
                <span className="font-anek text-base font-bold">
                  Chef Sanjyot Keer × Cüraa Co-Creation Documentary
                </span>
              </div>
              <button
                onClick={() => setVideoModalOpen(false)}
                className="p-1.5 rounded-lg hover:bg-white/10 text-neutral-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="aspect-16/9 bg-black flex items-center justify-center p-6 text-center text-white relative">
              <img
                src="/Images/slider4-2.webp"
                alt="Chef Keer Video Thumbnail"
                className="absolute inset-0 w-full h-full object-cover opacity-60"
              />
              <div className="relative z-10 space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#FF003C] text-white flex items-center justify-center mx-auto shadow-xl">
                  <Play className="w-7 h-7 fill-current ml-1" />
                </div>
                <p className="font-anek text-xl font-bold max-w-md mx-auto">
                  "How we engineered the appliance I always wished I had in professional kitchens."
                </p>
                <span className="text-xs font-mono text-white/80">
                  Your Food Lab Studios, Mumbai
                </span>
              </div>
            </div>

            <div className="p-4 bg-[#141414] border-t border-white/10 flex items-center justify-between text-xs font-mono text-neutral-400">
              <span>DOCUMENTARY // 4K CULINARY PROOF</span>
              <button
                onClick={() => setVideoModalOpen(false)}
                className="text-white hover:text-[#FF003C] font-bold"
              >
                CLOSE [ESC]
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default V2ChefCollaboration;
