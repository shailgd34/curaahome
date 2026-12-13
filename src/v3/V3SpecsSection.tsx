import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/utils/cn';

interface SpecCategory {
  id: string;
  title: string;
  rows: { label: string; value: string }[];
}

const VERIFIED_SPEC_CATEGORIES: SpecCategory[] = [
  {
    id: 'general',
    title: 'General Information',
    rows: [
      { label: 'Product Name', value: 'BlendLab Pro 2.0' },
      { label: 'Brand', value: 'Cüraa (Co-created with Chef Sanjyot Keer)' },
      { label: 'Available Colours', value: 'Crimson Red, Slate Grey' },
      { label: 'Net Quantity', value: '1 Number' },
    ],
  },
  {
    id: 'performance',
    title: 'Performance',
    rows: [
      { label: 'Motor Power', value: '1200 Watts Peak Output' },
      { label: 'Motor Winding', value: '100% Pure Copper' },
      { label: 'Speed', value: '22,000 RPM (No Load)' },
      { label: 'Control Presets', value: '4 Digital Modes — ON/OFF, Smart Blend, Pulse Blend, Power Blend' },
      { label: 'Recommended Max Run Time', value: '60 seconds continuous per cycle' },
    ],
  },
  {
    id: 'jars-blades',
    title: 'Jars and Blades',
    rows: [
      { label: 'Tall Jar Capacity', value: '1000 ml (Smoothies, shakes, batters)' },
      { label: 'Short Jar Capacity', value: '700 ml (Chutneys, wet pastes, dips)' },
      { label: 'Jar Material', value: 'BPA-Free Tritan™ / Polycarbonate' },
      { label: 'Blade Assembly', value: 'SUS304 Stainless Steel 6-Leaf Blades (2×)' },
      { label: 'Included Accessories', value: '1× Power Base, 2× Jars, 2× Blade Lids, 1× Sipper Lid, 1× Storage Lid, 1× Spatula, 1× Manual & Warranty Card' },
    ],
  },
  {
    id: 'build-safety',
    title: 'Build Quality and Safety',
    rows: [
      { label: 'Body Material', value: 'Heavy-duty ABS body housing' },
      { label: 'Drive Coupler', value: 'Reinforced metal-to-metal coupler' },
      { label: 'Cooling System', value: 'Smart cooling airflow vents + spillage drainage hole' },
      { label: 'Stability Features', value: 'Vacuum suction feet & rubber mounting pads' },
      { label: 'Safety Mechanism', value: 'Jar safety interlock + thermal overload protection' },
    ],
  },
  {
    id: 'electrical-dimensions',
    title: 'Electrical & Dimensions',
    rows: [
      { label: 'Rated Voltage / Frequency', value: '220–240V AC, 50Hz' },
      { label: 'Product Dimensions (L × B × H)', value: '15.5 cm × 15.5 cm × 38.0 cm' },
      { label: 'Net Product Weight', value: '2.80 kg' },
    ],
  },
  {
    id: 'warranty-support',
    title: 'Warranty and Support',
    rows: [
      { label: 'Standard Warranty', value: '2 Years Official Manufacturer Warranty' },
      { label: 'Extended Protection Option', value: 'Optional +1 Year (₹549) or +2 Years (₹899)' },
      { label: 'Delivery Timeline', value: '10–12 Days (Free Prepaid Delivery across India)' },
      { label: 'Return Policy', value: '7 Days Returnable (Terms apply)' },
      { label: 'Customer Support', value: 'support@curaahome.com · +91 86554 78726 · Mon–Sun 10 AM – 6 PM IST' },
    ],
  },
];

/**
 * V3SpecsSection — Section 08: "Product Specifications"
 * Philips-inspired structured specification architecture on clean dividers.
 * Strictly includes confirmed Cüraa specifications only.
 */
export const V3SpecsSection: React.FC = () => {
  const [expandedAll, setExpandedAll] = useState(false);

  const visibleCategories = expandedAll
    ? VERIFIED_SPEC_CATEGORIES
    : VERIFIED_SPEC_CATEGORIES.slice(0, 4);

  return (
    <section
      id="specs"
      aria-label="Product Specifications"
      className="w-full bg-[#FAF7F4] py-14 sm:py-18 lg:py-24 font-v3-body border-b border-[#E5E5E5] scroll-mt-20"
    >
      <div className="w-full px-5 sm:px-8 lg:px-[70px]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="font-v3-display text-[32px] sm:text-[38px] lg:text-[42px] font-semibold text-[#141414] tracking-tight leading-[1.12]">
              Product Specifications
            </h2>
            <p className="mt-2.5 text-[16px] text-[#52525B] max-w-2xl leading-[1.6]">
              Verified electrical, jar capacity, safety, and physical dimensions for BlendLab Pro 2.0.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setExpandedAll((prev) => !prev)}
            className="self-start md:self-auto min-h-[44px] px-4 py-2 rounded-[4px] border border-[#E5E5E5] hover:border-[#141414] bg-white text-[14px] font-semibold text-[#141414] inline-flex items-center gap-2 transition-colors cursor-pointer"
          >
            <span>{expandedAll ? 'Show Core Categories' : 'View All Specifications'}</span>
            <ChevronDown
              className={cn(
                'h-4 w-4 transition-transform duration-200',
                expandedAll && 'rotate-180'
              )}
            />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-10">
          {visibleCategories.map((cat) => (
            <div key={cat.id} className="border-t-2 border-[#141414] pt-4">
              <h3 className="font-v3-display text-[22px] font-semibold text-[#141414] mb-3">
                {cat.title}
              </h3>

              <dl className="divide-y divide-[#E5E5E5]">
                {cat.rows.map((row) => (
                  <div
                    key={row.label}
                    className="py-3 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-6 text-[14.5px]"
                  >
                    <dt className="text-[#52525B] shrink-0 sm:w-[44%]">{row.label}</dt>
                    <dd className="font-medium text-[#141414] sm:text-right leading-[1.5]">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default V3SpecsSection;
