import React from 'react';
import { cn } from '@/utils/cn';

export interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  spacing?: 'none' | 'sm' | 'md' | 'lg';
  background?: 'white' | 'ivory' | 'carbon' | 'transparent';
  children: React.ReactNode;
}

export const Section: React.FC<SectionProps> = ({
  spacing = 'lg',
  background = 'transparent',
  className,
  children,
  ...props
}) => {
  const spacingMap = {
    none: 'py-0',
    sm: 'py-8 md:py-12',
    md: 'py-12 md:py-18',
    lg: 'py-16 md:py-24 lg:py-30',
  };

  const bgMap = {
    white: 'bg-surface text-carbon',
    ivory: 'bg-ivory text-carbon',
    carbon: 'bg-carbon text-white',
    transparent: 'bg-transparent',
  };

  return (
    <section
      className={cn('relative w-full overflow-hidden', spacingMap[spacing], bgMap[background], className)}
      {...props}
    >
      {children}
    </section>
  );
};
