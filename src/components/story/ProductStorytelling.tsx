import React from 'react';
import { StoryImageGrid } from '@/components/story/StoryImageGrid';
import { cn } from '@/utils/cn';

export interface ProductStorytellingProps {
  className?: string;
}

export const ProductStorytelling: React.FC<ProductStorytellingProps> = ({ className }) => {
  return (
    <section
      id="storytelling"
      aria-label="Cüraa BlendLab Pro 2.0 Product Storytelling & Engineering Catalogue"
      className={cn('w-full bg-[#F8F6F2] py-8 sm:py-10 lg:py-12 border-t border-neutral-200/80', className)}
    >
      <div className="w-full px-6 md:px-10 xl:px-[70px]">
        {/* Approved Compact Editorial Image Grid */}
        <StoryImageGrid />
      </div>
    </section>
  );
};

export default ProductStorytelling;