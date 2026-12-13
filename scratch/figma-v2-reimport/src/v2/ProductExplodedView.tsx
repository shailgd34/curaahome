import React, { useRef } from 'react';

export interface ProductExplodedViewHandle {
  renderFrame: (progress: number, part?: unknown) => Record<string, { x: number; y: number; scale: number }> | undefined;
}

interface SpecItem {
  key: string;
  label: string;
  value: string;
}

// Exactly 6 core technical specifications
const SPECIFICATIONS: SpecItem[] = [
  { key: 'motor-power', label: 'Motor power', value: '1200W Peak' },
  { key: 'motor-speed', label: 'Motor speed', value: '22,000 RPM' },
  { key: 'motor-winding', label: 'Motor winding', value: 'Pure copper' },
  { key: 'blade-type', label: 'Blade assembly', value: '6-leaf stainless steel' },
  { key: 'jar-capacity', label: 'Jar capacity', value: '1000ml Tritan™' },
  { key: 'smart-controls', label: 'Smart controls', value: 'LED timer · 3 presets' },
];

export const ProductExplodedView: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  return (
    <section
      id="anatomy"
      className="relative w-full bg-[#E4E0D1] text-[#141414] border-b border-[#D4D0C2] pt-12 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-20 select-none scroll-mt-20"
      aria-label="Inside the BlendLab — Technical Specifications"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
        {/* ------------------------------------------------------------- */}
        {/* 01. SECTION HEADER (COMPACT & BALANCED)                       */}
        {/* ------------------------------------------------------------- */}
        <div className="mb-6 sm:mb-8 max-w-2xl">
          <h2 className="font-clash font-extrabold text-4xl sm:text-5xl lg:text-[54px] leading-[1.05] tracking-tight text-[#141414]">
            Inside the BlendLab.
          </h2>
          <p className="font-sans text-base sm:text-lg text-[#555555] mt-2 sm:mt-2.5 leading-relaxed font-normal">
            Get to know the engineering behind your everyday blend.
          </p>
        </div>

        {/* ------------------------------------------------------------- */}
        {/* 02. TWO-COLUMN LAYOUT: LEFT VIDEO (55%) / RIGHT SPECS (45%)    */}
        {/* Top-aligned items-start with zero extra gaps                  */}
        {/* ------------------------------------------------------------- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          {/* =========================================================== */}
          {/* LEFT COLUMN: NATURAL PROPORTIONS, ZERO UNNECESSARY GAPS    */}
          {/* Maximum width 680px on desktop, 100% available on mobile    */}
          {/* =========================================================== */}
          <div className="lg:col-span-7 flex items-start justify-center w-full">
            <div className="w-full max-w-[680px] aspect-[16/9] flex items-center justify-center overflow-hidden bg-[#E4E0D1]">
              <video
                ref={videoRef}
                key="exploded-product-video-v3"
                src="/Images/exlpodevideo.mp4?v=3"
                poster="/Images/exploded-blade-assembly.png"
                autoPlay
                muted
                loop
                playsInline
                controls={false}
                className="w-full h-full object-contain block bg-[#E4E0D1]"
                aria-label="3D Exploded View Animation of Cüraa BlendLab Pro 2.0"
              />
            </div>
          </div>

          {/* =========================================================== */}
          {/* RIGHT COLUMN: TECHNICAL SPECIFICATIONS                      */}
          {/* Top-aligned with video, clean minimal table                 */}
          {/* =========================================================== */}
          <div className="lg:col-span-5 flex flex-col justify-start">
            <h3 className="font-clash font-bold text-2xl sm:text-3xl text-[#141414] mb-3 sm:mb-3.5 tracking-tight">
              Technical specifications
            </h3>

            {/* Clean Specification Table (6 Core Items) */}
            <div className="flex flex-col w-full border-t border-[#D4D0C2]">
              {SPECIFICATIONS.map((item) => (
                <div
                  key={item.key}
                  className="flex items-center justify-between py-2 sm:py-2.5 border-b border-[#D4D0C2]"
                >
                  {/* Specification Label */}
                  <span className="font-sans text-[15px] sm:text-[16px] text-[#555555] font-normal">
                    {item.label}
                  </span>

                  {/* Specification Value */}
                  <span className="font-sans text-[15px] sm:text-[16px] font-bold text-right text-[#141414]">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductExplodedView;
