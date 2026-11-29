import React from 'react';
import { cn } from '@/utils/cn';
import { ShieldCheck, Zap, Award, Sparkles } from 'lucide-react';

export type ProductBadgeType = 'warranty' | 'power' | 'chef' | 'bestseller';

export interface ProductBadgeProps {
  type: ProductBadgeType;
  customText?: string;
  className?: string;
}

export const ProductBadge: React.FC<ProductBadgeProps> = ({
  type,
  customText,
  className,
}) => {
  const badgeConfig = {
    warranty: {
      icon: ShieldCheck,
      text: customText || '1-Year Doorstep Warranty',
      styles: 'bg-emerald-50 text-emerald-800 border-emerald-200/60',
    },
    power: {
      icon: Zap,
      text: customText || '1200W Copper Motor',
      styles: 'bg-amber-50 text-amber-900 border-amber-200/60',
    },
    chef: {
      icon: Award,
      text: customText || 'Chef Sanjyot Keer Signature',
      styles: 'bg-neutral-100 text-carbon border-neutral-300/80',
    },
    bestseller: {
      icon: Sparkles,
      text: customText || 'Cüraa Flagship 2.0',
      styles: 'bg-[#FFF1F3] text-brand border-[#FFE1E6]',
    },
  };

  const config = badgeConfig[type];
  const Icon = config.icon;

  return (
    <div
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-body font-medium select-none',
        config.styles,
        className
      )}
    >
      <Icon className="h-3.5 w-3.5 shrink-0 stroke-[2]" />
      <span>{config.text}</span>
    </div>
  );
};
