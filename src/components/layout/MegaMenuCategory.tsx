import React from 'react';
import { ChevronRight } from 'lucide-react';
import { cn } from '@/utils/cn';
import { NavCategoryItem } from '@/data/navigation';

export interface MegaMenuCategoryProps {
  category: NavCategoryItem;
  isActive: boolean;
  onSelect: (category: NavCategoryItem) => void;
}

export const MegaMenuCategory: React.FC<MegaMenuCategoryProps> = ({
  category,
  isActive,
  onSelect,
}) => {
  return (
    <button
      type="button"
      onClick={() => onSelect(category)}
      onMouseEnter={() => onSelect(category)}
      className={cn(
        'group flex w-full items-center justify-between px-4 py-3 rounded-xl text-left transition-all duration-150 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand',
        isActive
          ? 'bg-[#F4F4F5] text-carbon font-semibold shadow-xs'
          : 'text-neutral-600 hover:text-carbon hover:bg-neutral-50 font-medium'
      )}
    >
      <span className="font-body text-[14.5px]">
        {category.name}
      </span>
      <ChevronRight
        className={cn(
          'h-4 w-4 stroke-[1.8] transition-transform duration-150',
          isActive ? 'text-carbon translate-x-0.5' : 'text-neutral-400 group-hover:text-neutral-600'
        )}
      />
    </button>
  );
};

export default MegaMenuCategory;