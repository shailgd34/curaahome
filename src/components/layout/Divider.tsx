import React from 'react';
import { cn } from '@/utils/cn';

export interface DividerProps extends React.HTMLAttributes<HTMLHRElement> {
  orientation?: 'horizontal' | 'vertical';
  variant?: 'subtle' | 'default' | 'strong';
}

export const Divider: React.FC<DividerProps> = ({
  orientation = 'horizontal',
  variant = 'default',
  className,
  ...props
}) => {
  const variantMap = {
    subtle: 'border-border-subtle',
    default: 'border-border',
    strong: 'border-border-strong',
  };

  if (orientation === 'vertical') {
    return (
      <div
        className={cn('inline-block h-full min-h-[1em] w-[1px] border-r', variantMap[variant], className)}
        {...props}
      />
    );
  }

  return (
    <hr
      className={cn('w-full border-t', variantMap[variant], className)}
      {...props}
    />
  );
};
