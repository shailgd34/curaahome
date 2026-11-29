import React from 'react';
import { cn } from '@/utils/cn';

export interface RadioProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: React.ReactNode;
}

export const Radio = React.forwardRef<HTMLInputElement, RadioProps>(
  ({ label, className, id, checked, ...props }, ref) => {
    const radioId = id || React.useId();

    return (
      <label htmlFor={radioId} className="inline-flex items-center gap-2.5 cursor-pointer select-none">
        <div className="relative flex items-center justify-center">
          <input
            ref={ref}
            type="radio"
            id={radioId}
            checked={checked}
            className={cn(
              'peer appearance-none h-5 w-5 rounded-full border border-border bg-white checked:border-brand transition-colors focus:ring-2 focus:ring-brand focus:ring-offset-1',
              className
            )}
            {...props}
          />
          <div className="absolute h-2.5 w-2.5 rounded-full bg-brand opacity-0 peer-checked:opacity-100 transition-opacity pointer-events-none" />
        </div>
        {label && <span className="font-body text-sm text-carbon">{label}</span>}
      </label>
    );
  }
);

Radio.displayName = 'Radio';
