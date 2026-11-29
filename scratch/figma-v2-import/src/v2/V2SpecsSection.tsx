import React from 'react';
import { Info } from 'lucide-react';

export const V2SpecsSection: React.FC = () => {
  const technicalSpecs = [
    { category: 'MOTOR POWER', value: '1200 Watts (100% Pure Copper Winding)' },
    { category: 'ROTATIONAL SPEED', value: '22,000 RPM Max Load Speed' },
    { category: 'BLADE GEOMETRY', value: '6-Leaf Surgical SUS304 Stainless Steel' },
    { category: 'JAR CAPACITIES', value: '1000ml Blending + 700ml Grinding' },
    { category: 'MATERIAL SCIENCE', value: 'Shatterproof Eastman Tritan™ (BPA-Free)' },
    { category: 'DRIVE MECHANISM', value: 'Zinc-Aluminum Direct-Coupling System' },
    { category: 'THERMAL REGULATION', value: 'Bottom Spillage Diverter & Dual Air Vents' },
    { category: 'DIGITAL MODES', value: 'Smart (45s) • Power (60s) • Pulse (Manual)' },
    { category: 'DIMENSIONS', value: '15.5 cm × 15.5 cm × 38.0 cm (2.80 kg)' },
    { category: 'POWER SUPPLY', value: '220–240V AC, 50/60 Hz' },
    { category: 'DOORSTEP WARRANTY', value: '2-Year Direct Replacement Warranty' },
  ];

  const boxContents = [
    { qty: '1×', title: '1200W High-Torque Power Base', desc: 'Carbon finish with LED countdown' },
    { qty: '1×', title: '1000ml Shatterproof Tall Jar', desc: 'BPA-free Eastman Tritan™' },
    { qty: '1×', title: '700ml Heavy-Duty Short Jar', desc: 'Compact grinding & storage' },
    { qty: '2×', title: '6-Leaf Surgical Steel Blade Lids', desc: 'Leakproof silicone sealing rings' },
    { qty: '1×', title: 'Air-Tight Storage Lid', desc: 'Pantry seal preservation' },
    { qty: '1×', title: 'On-the-Go Sipper Lid', desc: 'Flip-top ergonomic gym spout' },
    { qty: '1×', title: 'Culinary Cleaning Spatula', desc: 'Contoured silicone scrape blade' },
    { qty: '1×', title: 'User Manual & 2-Yr Warranty Card', desc: 'With Sanjyot Keer recipe guide' },
  ];

  return (
    <section id="specs" className="bg-[#FFFFFF] py-20 lg:py-28 border-b border-[#E5E5E5] text-[#111111]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8">
        
        {/* Section Header (Framer-inspired "the numbers." clean editorial styling) */}
        <div className="mb-14 sm:mb-18 border-b border-[#E5E5E5] pb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#FF003C] font-semibold block mb-2">
              The Specifications
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#111111] tracking-tight">
              The numbers.
            </h2>
          </div>
          <p className="font-body text-sm sm:text-base text-[#666666] max-w-md">
            Every millimeter and component engineered for maximum vortex efficiency, surgical blade velocity, and lifelong durability.
          </p>
        </div>

        {/* 2-Column Balanced Architecture */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Side: Technical Specifications Table (60%) */}
          <div className="lg:col-span-7">
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-[#888888] font-bold mb-6">
              Core Architecture & Performance
            </h3>

            <div className="divide-y divide-[#E5E5E5] border-t border-b border-[#E5E5E5]">
              {technicalSpecs.map((item) => (
                <div key={item.category} className="py-4 flex items-baseline justify-between gap-6 hover:bg-[#F9F9FB] px-2 -mx-2 transition-colors">
                  <span className="font-mono text-xs uppercase tracking-wider text-[#666666] shrink-0 font-medium">
                    {item.category}
                  </span>
                  <span className="font-body text-sm font-semibold text-[#111111] text-right">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side: What's in the Box (40%) */}
          <div className="lg:col-span-5">
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-[#888888] font-bold mb-6">
              Inside the Box
            </h3>

            {/* Complete Package Contents Image */}
            <div className="bg-[#F8F6F2] rounded-[8px] border border-[#E5E5E5] p-6 mb-6">
              <div className="relative aspect-[4/3] w-full">
                <img
                  src="/Images/herobanner01.webp"
                  alt="Complete Cüraa BlendLab Pro 2.0 set with jars, blades, lids and accessories"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>

            {/* Multiplier-Styled Box Contents List (Framer inspired 1×, 2× badges) */}
            <div className="divide-y divide-[#EFEFEF] border-t border-b border-[#E5E5E5]">
              {boxContents.map((item, index) => (
                <div key={index} className="py-3 flex items-start gap-3.5">
                  <span className="font-mono text-xs font-bold text-[#FF003C] shrink-0 mt-0.5 bg-[#FFF0F3] px-1.5 py-0.5 rounded-[4px] border border-[#FFCCD6]">
                    {item.qty}
                  </span>
                  <div>
                    <h4 className="font-body text-xs sm:text-sm font-semibold text-[#111111]">
                      {item.title}
                    </h4>
                    <p className="font-body text-[11px] text-[#71717A]">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Product Note Banner */}
        <div className="mt-14 p-5 rounded-[8px] bg-[#FAF8F5] border border-[#E8E2D5] text-[#444444] font-body text-xs sm:text-sm leading-relaxed flex items-start gap-3">
          <Info className="h-5 w-5 text-[#C4820A] shrink-0 mt-0.5" />
          <div className="space-y-1">
            <strong className="font-heading font-bold text-[#111111] block">
              Culinary Performance Advisory:
            </strong>
            <p>
              Fill containers strictly up to the MAX indication lines. BLP 2.0 is calibrated for liquid, smoothie, puree, paste, and chutney extraction. For dry pulse processing, use bursts of 15 seconds. <strong>Continuous Duty Cycle:</strong> 60 seconds maximum per blend cycle with 1-minute resting interval.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};

export default V2SpecsSection;
