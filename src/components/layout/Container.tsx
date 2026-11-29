import React from 'react';
import { cn } from '@/utils/cn';

export interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  maxWidth?: 'content' | 'narrow' | 'full';
  children: React.ReactNode;
}

export const Container: React.FC<ContainerProps> = ({
  maxWidth = 'content',
  className,
  children,
  ...props
}) => {
  const maxWidthMap = {
    content: 'max-w-[1320px]',
    narrow: 'max-w-[960px]',
    full: 'max-w-full',
  };

  return (
    <div
      className={cn(
        'mx-auto w-full px-5 sm:px-6 md:px-8 lg:px-12',
        maxWidthMap[maxWidth],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};
