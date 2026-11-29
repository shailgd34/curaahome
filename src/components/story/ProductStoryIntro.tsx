import React from 'react';
import { cn } from '@/utils/cn';

export interface ProductStoryIntroProps {
  className?: string;
}

export const ProductStoryIntro: React.FC<ProductStoryIntroProps> = ({ className }) => {
  const architecturalSpecs = [
    {
      value: '1200W',
      label: 'PURE COPPER MOTOR',
      sub: 'Commercial torque curve',
    },
    {
      value: '22,000',
      unit: 'RPM',
      label: 'VORTEX VELOCITY',
      sub: 'Zero-residue pulverization',
    },
    {
      value: 'SUS304',
      label: 'SURGICAL STEEL',
      sub: '6-Leaf laser-hardened',
    },
    {
      value: '2-YEAR',
      label: 'DOORSTEP WARRANTY',
      sub: 'Pan-India technician service',
    },
  ];

  return (
    <section
      id="overview"
      aria-label="Section 01: Blending. Reinvented."
      className={cn(
        'w-full bg-[#F8F6F2] py-16 lg:py-24 border-b border-neutral-200/90 text-carbon select-none',
        className
      )}
    >
      <div className="w-full px-6 md:px-10 xl:px-[70px]">
        {/* Editorial Split Spread: Left Narrative + Right Art-Directed Photography */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 xl:gap-20 items-center">
          
          {/* Left Column: Typographic Narrative Spread */}
          <div className="lg:col-span-6 xl:col-span-5 flex flex-col justify-center">
            {/* Architectural Chapter Eyebrow */}
            <div className="flex items-center gap-3 mb-6">
              <span className="h-px w-8 bg-brand" />
              <span className="font-body text-[11px] font-bold uppercase tracking-[0.22em] text-neutral-500">
                01 / CULINARY EXTRACTION
              </span>
            </div>

            {/* Display Headline in Clash Display */}
            <h2 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-semibold text-carbon tracking-tight leading-[1.04]">
              Blending.
              <br />
              <span className="text-brand">Reinvented.</span>
            </h2>

            {/* Editorial Narrative in General Sans */}
            <div className="mt-6 space-y-4 max-w-lg">
              <p className="font-body text-[16px] sm:text-[17px] text-neutral-700 leading-relaxed font-normal">
                BlendLab Pro 2.0 rethinks home blending from first principles. Co-engineered with Chef Sanjyot Keer, it merges commercial high-torque extraction with hands-free kitchen precision.
              </p>
              <p className="font-body text-[14.5px] text-neutral-600 leading-relaxed font-normal">
                Where standard domestic blenders hesitate against raw turmeric, frozen purees, or stubborn dry spice blends, the 1200-watt pure copper core maintains constant angular velocity—pulverizing fiber and cellular walls without aeration or heat degradation.
              </p>
            </div>

            {/* Authentic Chef Craft Statement */}
            <div className="mt-8 pt-6 border-t border-neutral-300/80">
              <blockquote className="font-body text-[14px] italic text-neutral-700 leading-relaxed border-l-2 border-brand pl-4">
                &ldquo;Indian cooking demands brutal torque—from stone-hard Salem turmeric to velvet coconut chutneys. We designed BlendLab Pro to handle every texture without stalling.&rdquo;
              </blockquote>
              <div className="mt-3 flex items-center justify-between text-[12px] font-body text-neutral-500 pl-4">
                <span className="font-semibold text-carbon uppercase tracking-wider">
                  Chef Sanjyot Keer
                </span>
                <span className="text-neutral-400">Culinary Co-Creator &middot; YFL</span>
              </div>
            </div>

            {/* Architectural Technical Spec Row (No cartoon cards/icons) */}
            <div className="mt-10 pt-8 border-t border-neutral-300/80 grid grid-cols-2 sm:grid-cols-4 gap-6">
              {architecturalSpecs.map((spec) => (
                <div key={spec.label} className="flex flex-col">
                  <div className="flex items-baseline gap-1">
                    <span className="font-display text-2xl sm:text-[26px] font-bold text-carbon tracking-tight">
                      {spec.value}
                    </span>
                    {spec.unit && (
                      <span className="font-body text-[11px] font-semibold text-brand tracking-wider">
                        {spec.unit}
                      </span>
                    )}
                  </div>
                  <span className="font-body text-[10.5px] font-bold uppercase tracking-wider text-carbon mt-1 leading-tight">
                    {spec.label}
                  </span>
                  <span className="font-body text-[11px] text-neutral-500 mt-0.5 leading-tight">
                    {spec.sub}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Architectural Product Photography */}
          <div className="lg:col-span-6 xl:col-span-7">
            <div className="relative rounded-[16px] overflow-hidden bg-white border border-neutral-200 shadow-sm">
              {/* Product Master Photography Container */}
              <div className="relative aspect-[4/3] sm:aspect-[16/11] w-full bg-[#FAF9F5] flex items-center justify-center p-4 sm:p-8">
                <img
                  src="/assets/banners/herobanner01.webp"
                  alt="Cüraa BlendLab Pro 2.0 culinary blender system with dual Tritan jars and 6-leaf SUS304 blade assembly"
                  className="w-full h-full object-contain select-none"
                  loading="lazy"
                />
              </div>

              {/* Architectural Technical Metadata Caption Bar */}
              <div className="px-5 py-3.5 bg-white border-t border-neutral-200/80 flex flex-wrap items-center justify-between gap-3 text-[11px] font-body text-neutral-500">
                <div className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                  <span className="font-semibold text-carbon tracking-wide uppercase">
                    FIG. 1.0 &mdash; DUAL-VESSEL ARCHITECTURE
                  </span>
                </div>
                <div className="flex items-center gap-4 text-neutral-400">
                  <span>1000ML + 700ML TRITAN&trade;</span>
                  <span className="hidden sm:inline">&middot;</span>
                  <span className="hidden sm:inline">220-240V ~ 50Hz</span>
                  <span>&middot;</span>
                  <span className="text-carbon font-semibold">FOOD-GRADE SUS304</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ProductStoryIntro;
