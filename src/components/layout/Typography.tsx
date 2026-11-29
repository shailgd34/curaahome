import React from 'react';
import { cn } from '@/utils/cn';

export type TypographyVariant =
  | 'displayXL'
  | 'display'
  | 'h1'
  | 'h2'
  | 'h3'
  | 'h4'
  | 'h5'
  | 'bodyLarge'
  | 'body'
  | 'small'
  | 'button'
  | 'navigation'
  | 'label'
  | 'caption';

export interface TypographyProps extends React.HTMLAttributes<HTMLElement> {
  variant?: TypographyVariant;
  as?: React.ElementType;
  color?: 'primary' | 'secondary' | 'brand' | 'inverse' | 'muted';
  children: React.ReactNode;
}

export const Typography: React.FC<TypographyProps> = ({
  variant = 'body',
  as,
  color = 'primary',
  className,
  children,
  ...props
}) => {
  const variantStyles: Record<TypographyVariant, string> = {
    displayXL: 'font-heading font-semibold text-5xl md:text-7xl lg:text-8xl tracking-tight leading-[1.05]',
    display: 'font-heading font-semibold text-4xl md:text-6xl lg:text-7xl tracking-tight leading-[1.05]',
    h1: 'font-heading font-semibold text-3xl md:text-5xl lg:text-6xl tracking-tight leading-[1.1]',
    h2: 'font-heading font-semibold text-2xl md:text-4xl lg:text-5xl tracking-tight leading-[1.15]',
    h3: 'font-heading font-medium text-xl md:text-2xl lg:text-3xl leading-[1.2]',
    h4: 'font-heading font-medium text-lg md:text-xl lg:text-2xl leading-[1.3]',
    h5: 'font-heading font-medium text-base md:text-lg lg:text-xl leading-[1.4]',
    bodyLarge: 'font-body font-normal text-lg leading-[1.6]',
    body: 'font-body font-normal text-base leading-[1.6]',
    small: 'font-body font-normal text-sm leading-[1.5]',
    button: 'font-body font-semibold text-base leading-[1.4]',
    navigation: 'font-body font-medium text-sm tracking-wide leading-[1.4]',
    label: 'font-body font-medium text-xs md:text-sm uppercase tracking-wider leading-[1.4]',
    caption: 'font-body font-normal text-xs leading-[1.5]',
  };

  const colorStyles = {
    primary: 'text-carbon',
    secondary: 'text-[#71717A]',
    brand: 'text-brand',
    inverse: 'text-white',
    muted: 'text-neutral-400',
  };

  const defaultTagMap: Record<TypographyVariant, React.ElementType> = {
    displayXL: 'h1',
    display: 'h1',
    h1: 'h1',
    h2: 'h2',
    h3: 'h3',
    h4: 'h4',
    h5: 'h5',
    bodyLarge: 'p',
    body: 'p',
    small: 'p',
    button: 'span',
    navigation: 'span',
    label: 'span',
    caption: 'span',
  };

  const Component = as || defaultTagMap[variant];

  return (
    <Component
      className={cn(variantStyles[variant], colorStyles[color], className)}
      {...props}
    >
      {children}
    </Component>
  );
};
