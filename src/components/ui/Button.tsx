import React from 'react';
import { cn } from '@/utils/cn';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'inverse';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  leadingIcon?: React.ReactNode;
  trailingIcon?: React.ReactNode;
  fullWidth?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      isLoading = false,
      leadingIcon,
      trailingIcon,
      fullWidth = false,
      className,
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      'inline-flex items-center justify-center font-body font-semibold tracking-wide transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 select-none active:scale-[0.98]';

    const variantStyles = {
      primary:
        'bg-brand text-white hover:bg-brand-hover active:bg-brand-active shadow-sm hover:shadow',
      secondary:
        'bg-carbon text-white hover:bg-neutral-800 active:bg-black',
      outline:
        'border border-border bg-transparent text-carbon hover:bg-neutral-50 active:bg-neutral-100 hover:border-carbon/30',
      ghost:
        'bg-transparent text-carbon hover:bg-neutral-100 active:bg-neutral-200',
      inverse:
        'bg-white text-carbon hover:bg-neutral-100 active:bg-neutral-200 shadow-sm',
    };

    const sizeStyles = {
      sm: 'h-9 px-3.5 text-xs rounded-md gap-1.5',
      md: 'h-11 px-5 text-sm rounded-md gap-2',
      lg: 'h-13 px-7 text-base rounded-lg gap-2.5',
    };

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={cn(
          baseStyles,
          variantStyles[variant],
          sizeStyles[size],
          fullWidth && 'w-full',
          className
        )}
        {...props}
      >
        {isLoading ? (
          <svg
            className="animate-spin h-4 w-4 mr-2 text-current"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            ></circle>
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            ></path>
          </svg>
        ) : (
          leadingIcon && <span className="inline-flex shrink-0">{leadingIcon}</span>
        )}
        <span>{children}</span>
        {!isLoading && trailingIcon && (
          <span className="inline-flex shrink-0">{trailingIcon}</span>
        )}
      </button>
    );
  }
);

Button.displayName = 'Button';
