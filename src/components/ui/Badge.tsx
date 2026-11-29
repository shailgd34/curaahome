import React from 'react';
import { cn } from '@/utils/cn';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'brand' | 'neutral' | 'success' | 'warning' | 'outline';
  size?: 'sm' | 'md';
  icon?: React.ReactNode;
}

export const Badge: React.FC<BadgeProps> = ({
  variant = 'brand',
  size = 'md',
  icon,
  className,
  children,
  ...props
}) => {
  const variantStyles = {
    brand: 'bg-[#FFF1F3] text-brand border border-[#FFE1E6]',
    neutral: 'bg-neutral-100 text-carbon border border-neutral-200',
    success: 'bg-[#ECFDF3] text-[#16834B] border border-[#D1FADF]',
    warning: 'bg-[#FFFBEB] text-[#B45309] border border-[#FEF08A]',
    outline: 'bg-transparent text-carbon border border-border',
  };

  const sizeStyles = {
    sm: 'text-[11px] font-medium px-2 py-0.5 rounded gap-1',
    md: 'text-xs font-semibold px-2.5 py-1 rounded-md gap-1.5',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center font-body uppercase tracking-wider',
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
      {...props}
    >
      {icon && <span className="inline-flex shrink-0">{icon}</span>}
      {children}
    </span>
  );
};
