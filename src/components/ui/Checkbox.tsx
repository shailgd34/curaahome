import React from 'react';
import { cn } from '@/utils/cn';
import { Check } from 'lucide-react';

export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: React.ReactNode;
}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, className, id, checked, ...props }, ref) => {
    const checkId = id || React.useId();

    return (
      <label htmlFor={checkId} className="inline-flex items-center gap-2.5 cursor-pointer select-none">
        <div className="relative flex items-center justify-center">
          <input
            ref={ref}
            type="checkbox"
            id={checkId}
            checked={checked}
            className={cn(
              'peer appearance-none h-5 w-5 rounded border border-border bg-white checked:bg-brand checked:border-brand transition-colors focus:ring-2 focus:ring-brand focus:ring-offset-1',
              className
            )}
            {...props}
          />
          <Check className="absolute h-3.5 w-3.5 text-white pointer-events-none opacity-0 peer-checked:opacity-100 transition-opacity stroke-[3]" />
        </div>
        {label && <span className="font-body text-sm text-carbon">{label}</span>}
      </label>
    );
  }
);

Checkbox.displayName = 'Checkbox';
