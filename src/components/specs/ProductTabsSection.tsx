import React from 'react';

interface SpecItem {
  label: string;
  value: string;
}

const LEFT_SPECS: SpecItem[] = [
  { label: 'Model', value: 'BlendLab Pro 2.0' },
  { label: 'Motor power', value: '1200W pure copper motor' },
  { label: 'Operating speed', value: '22,000 RPM vortex velocity' },
  { label: 'Blade material', value: 'SUS304 surgical-grade stainless steel' },
  { label: 'Jars included', value: '1000ml blending jar + 500ml grinding jar' },
];

const RIGHT_SPECS: SpecItem[] = [
  { label: 'Jar material', value: 'BPA-free shatterproof Eastman Tritan™' },
  { label: 'Operating voltage', value: '220–240V AC, 50/60 Hz' },
  { label: 'Dimensions', value: '375 mm × 140 mm × 140 mm' },
  { label: 'Total weight', value: '3.4 kg' },
  { label: 'Official warranty', value: '2-year doorstep warranty' },
];

export const ProductTabsSection: React.FC = () => {
  return (
    <section
      id="specifications"
      aria-label="Technical Specifications"
      className="w-full bg-white py-14 sm:py-16 lg:py-20 border-t border-neutral-200"
    >
      <div className="w-full px-6 md:px-10 xl:px-[70px]">
        {/* Simple Left-Aligned Section Heading in Natural Sentence Case */}
        <h2 className="font-heading text-[28px] sm:text-[34px] lg:text-[38px] font-semibold text-carbon tracking-tight leading-tight mb-8 sm:mb-10">
          Technical specifications
        </h2>

        {/* Two Equal-Width Specification Groups on Desktop, Continuous Single List on Mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 lg:gap-x-16">
          {/* Left Group */}
          <dl className="flex flex-col m-0 p-0">
            {LEFT_SPECS.map((spec) => (
              <div
                key={spec.label}
                className="py-3.5 sm:py-4 border-b border-neutral-200 flex items-baseline justify-between gap-6"
              >
                <dt className="font-body text-[15px] sm:text-[16px] font-normal text-[#71717A] shrink-0">
                  {spec.label}
                </dt>
                <dd className="font-body text-[15px] sm:text-[16px] font-medium text-carbon text-right m-0">
                  {spec.value}
                </dd>
              </div>
            ))}
          </dl>

          {/* Right Group */}
          <dl className="flex flex-col m-0 p-0">
            {RIGHT_SPECS.map((spec) => (
              <div
                key={spec.label}
                className="py-3.5 sm:py-4 border-b border-neutral-200 flex items-baseline justify-between gap-6"
              >
                <dt className="font-body text-[15px] sm:text-[16px] font-normal text-[#71717A] shrink-0">
                  {spec.label}
                </dt>
                <dd className="font-body text-[15px] sm:text-[16px] font-medium text-carbon text-right m-0">
                  {spec.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Detailed Package & Usage Specifications matching Cüraa details */}
        <div className="mt-12 sm:mt-14 pt-10 border-t border-neutral-200">
          <h3 className="font-heading text-[22px] sm:text-[24px] font-semibold text-carbon tracking-tight mb-6">
            Package details &amp; contents
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 text-[14.5px] font-body text-neutral-600">
            <div className="space-y-4">
              <div>
                <span className="font-semibold text-carbon">Net Quantity: </span>
                <span>1 Number</span>
              </div>
              <div>
                <span className="font-semibold text-carbon">Package Dimensions: </span>
                <span>15.5 cm × 15.5 cm × 38.0 cm (L × B × H)</span>
              </div>
              <div>
                <span className="font-semibold text-carbon">Net Weight: </span>
                <span>2.80 Kgs</span>
              </div>
              <div>
                <span className="font-semibold text-carbon">Your order contains: </span>
                <p className="mt-1 leading-relaxed text-neutral-700">
                  1 Number 1200 W Power Base, 1 Number Tall Jar 1000ML, 2 Number Blade Lids, 1 Number Short Jar 700ML, 1 Number Storage Lid, 1 Number Sipper Lid, 1 Number Spatula, 1 Number Manual cum warranty Card.
                </p>
              </div>
            </div>

            <div className="p-4 sm:p-5 rounded-xl bg-[#F8F6F2] border border-neutral-200/80 space-y-2">
              <span className="font-semibold text-carbon block">Important Operating Note:</span>
              <p className="text-[13px] leading-relaxed text-neutral-600">
                Do not fill containers past the maximum fill lines. Avoid using BLP 2.0 for dry grinding, as it generates heat that may cause a foggy appearance in the Tritan/PC jar; this fogging is purely cosmetic and does not affect the jar's performance or durability. Blending Time: Use a maximum of 60 seconds per cycle.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductTabsSection;
