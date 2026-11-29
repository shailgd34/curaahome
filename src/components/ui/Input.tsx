import React from 'react';
import { cn } from '@/utils/cn';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, helperText, className, id, ...props }, ref) => {
    const inputId = id || React.useId();

    return (
      <div className="w-full flex flex-col gap-1.5 text-left">
        {label && (
          <label
            htmlFor={inputId}
            className="font-body text-xs font-medium uppercase tracking-wider text-neutral-600"
          >
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          className={cn(
            'w-full h-11 px-3.5 rounded-md border bg-white font-body text-sm text-carbon transition-colors duration-150',
            'placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-brand focus:border-brand',
            error ? 'border-red-500 focus:ring-red-500' : 'border-border',
            className
          )}
          {...props}
        />
        {error && <span className="font-body text-xs text-red-500">{error}</span>}
        {helperText && !error && (
          <span className="font-body text-xs text-neutral-500">{helperText}</span>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
