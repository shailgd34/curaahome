import React from 'react';
import { ShieldCheck, Award, Package, RotateCcw } from 'lucide-react';

interface TrustFeature {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const TRUST_FEATURES: TrustFeature[] = [
  {
    icon: <ShieldCheck className="w-8 h-8 text-[#FF003C] stroke-[1.75]" />,
    title: '100% Authentic',
    description: 'Genuine Cüraa products',
  },
  {
    icon: <Award className="w-8 h-8 text-[#FF003C] stroke-[1.75]" />,
    title: 'Trusted by 400K+ Homes',
    description: 'Across India',
  },
  {
    icon: <Package className="w-8 h-8 text-[#FF003C] stroke-[1.75]" />,
    title: 'Delivered with Care',
    description: 'Safe packaging, on-time delivery',
  },
  {
    icon: <RotateCcw className="w-8 h-8 text-[#FF003C] stroke-[1.75]" />,
    title: 'Easy Returns',
    description: 'Hassle-free returns',
  },
];

export const V2TrustBanner: React.FC = () => {
  return (
    <section className="w-full bg-[#F8F6F2] pt-4 pb-12 sm:pt-6 sm:pb-16 border-b border-[#E5E5E5]" aria-label="Cüraa Trust Guarantees">
      <div className="max-w-[1320px] mx-auto px-6 sm:px-12">
        <div className="bg-white rounded-3xl border border-[#E5E5E5] px-6 py-8 sm:py-10 shadow-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E5E5E5]">
            {TRUST_FEATURES.map((item, index) => (
              <div
                key={index}
                className="flex flex-col items-center text-center px-4 py-6 sm:py-2 first:pt-0 last:pb-0"
              >
                <div className="mb-3 flex items-center justify-center">
                  {item.icon}
                </div>
                <h4 className="font-heading text-sm sm:text-base font-bold text-[#FF003C] tracking-tight">
                  {item.title}
                </h4>
                <p className="font-body text-xs sm:text-sm text-[#71717A] mt-1">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default V2TrustBanner;
