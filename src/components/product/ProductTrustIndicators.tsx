import React from 'react';
import { Truck, ShieldCheck, RotateCcw, Headphones, Lock, Zap } from 'lucide-react';
import { cn } from '@/utils/cn';

export interface ProductTrustIndicatorsProps {
  className?: string;
}

export const ProductTrustIndicators: React.FC<ProductTrustIndicatorsProps> = ({ className }) => {
  const indicators = [
    {
      icon: Truck,
      title: 'Free Express Delivery',
    },
    {
      icon: ShieldCheck,
      title: '2-Year Official Warranty',
    },
    {
      icon: RotateCcw,
      title: '7-Day Return Policy',
    },
    {
      icon: Headphones,
      title: 'Pan India Support',
    },
    {
      icon: Lock,
      title: '100% Secure Payments',
    },
    {
      icon: Zap,
      title: '1200W Copper Motor',
    },
  ];

  return (
    <div className={cn('pt-5 border-t border-neutral-200/80', className)}>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-3.5 gap-x-4">
        {indicators.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.title} className="flex items-center gap-2.5">
              <div className="p-1.5 rounded-lg bg-[#F8F6F2] text-carbon shrink-0 flex items-center justify-center border border-neutral-200/60 shadow-2xs">
                <Icon className="h-4 w-4 stroke-[1.8]" />
              </div>
              <span className="font-body text-[13px] font-semibold text-carbon leading-snug">
                {item.title}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ProductTrustIndicators;
