import React from 'react';

const BOX_ITEMS = [
  {
    num: '01',
    name: '1200W Power Base (1×)',
    meta: 'Pure Copper Winding · Digital Timer',
    purpose: 'High-torque induction base with ON/OFF, Smart Blend, Pulse Blend, and Power Blend controls.',
  },
  {
    num: '02',
    name: '1000ml Tall Jar (1×)',
    meta: 'BPA-Free Tritan™ · MAX Fill Marker',
    purpose: 'Full-size blending vessel suited for fruit smoothies, shakes, cold coffee, and soaked idli batter.',
  },
  {
    num: '03',
    name: '700ml Short Jar (1×)',
    meta: 'BPA-Free Tritan™ · MAX Fill Marker',
    purpose: 'Compact everyday jar built for fresh chutneys, hummus, wet onion-tomato pastes, and smaller portions.',
  },
  {
    num: '04',
    name: '6-Leaf Vortex Blade Lids (2×)',
    meta: 'Food-Grade SUS304 Stainless Steel',
    purpose: 'Two complete detachable blade assemblies—one dedicated for each jar size.',
  },
  {
    num: '05',
    name: 'Flip-Top Sipper Lid (1×)',
    meta: 'Travel Carry Cap',
    purpose: 'Twists onto your blended jar so you can carry and drink directly without transferring containers.',
  },
  {
    num: '06',
    name: 'Flat Storage Lid (1×)',
    meta: 'Refrigeration Seal Cap',
    purpose: 'Seals leftovers, batters, and chutneys cleanly inside the refrigerator.',
  },
  {
    num: '07',
    name: 'Silicone Spatula & Manual (1× each)',
    meta: 'Includes 2-Year Warranty Card',
    purpose: 'Long-reach flexible spatula for thick jars plus official instructions and warranty registration card.',
  },
];

/**
 * V3BoxContentsSection — Section 04: "What's Included in the Box"
 * Pairs verified complete kit photography with a clean, unboxed numbered inventory.
 */
export const V3BoxContentsSection: React.FC = () => {
  return (
    <section
      id="whats-included"
      aria-label="What is included in the box"
      className="w-full bg-[#FAF7F4] py-14 sm:py-18 lg:py-24 font-v3-body border-b border-[#E5E5E5]"
    >
      <div className="w-full px-5 sm:px-8 lg:px-[70px]">
        <div className="max-w-2xl mb-10">
          <h2 className="font-v3-display text-[32px] sm:text-[38px] lg:text-[42px] font-semibold text-[#141414] tracking-tight leading-[1.12]">
            What&apos;s Included in the Box
          </h2>
          <p className="mt-3 text-[16px] text-[#52525B] leading-[1.6]">
            Everything needed for blending smoothies, chutneys, and soaked batters arrives in one complete set—no extra jar or blade purchases needed.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Verified Full Components Studio Image */}
          <div className="lg:col-span-6 bg-[#F8F6F2] rounded-[8px] border border-[#E5E5E5] p-6 sm:p-10 flex items-center justify-center">
            <img
              src="/Images/red-black-blender-components.png"
              alt="Cüraa BlendLab Pro 2.0 complete set: 1200W power base, 1000ml tall jar, 700ml short jar, two 6-leaf blade lids, sipper cap and storage lid"
              className="w-full max-h-[420px] object-contain"
              loading="lazy"
            />
          </div>

          {/* Right: Hairline-Divided Inventory List */}
          <div className="lg:col-span-6 divide-y divide-[#E5E5E5] border-t border-b border-[#E5E5E5]">
            {BOX_ITEMS.map((item) => (
              <div key={item.num} className="py-4 flex items-start gap-4">
                <span className="font-v3-display text-[15px] font-semibold text-[#FF003C] tabular-nums shrink-0 mt-0.5">
                  {item.num}
                </span>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-v3-display text-[19px] sm:text-[20px] font-semibold text-[#141414]">
                      {item.name}
                    </h3>
                    <span className="text-[12.5px] font-medium text-[#52525B]">
                      {item.meta}
                    </span>
                  </div>
                  <p className="mt-1 text-[14px] text-[#52525B] leading-[1.55]">
                    {item.purpose}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default V3BoxContentsSection;
