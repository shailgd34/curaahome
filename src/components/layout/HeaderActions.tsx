import React from 'react';
import { Search, User, ShoppingBag } from 'lucide-react';
import { cn } from '@/utils/cn';

export interface HeaderActionsProps {
  onSearchClick: () => void;
  onCartClick: () => void;
  cartCount?: number;
  className?: string;
}

export const HeaderActions: React.FC<HeaderActionsProps> = ({
  onSearchClick,
  onCartClick,
  cartCount = 1,
  className,
}) => {
  return (
    <div className={cn('flex items-center gap-1 sm:gap-2', className)}>
      {/* Search */}
      <button
        type="button"
        onClick={onSearchClick}
        aria-label="Search catalog"
        className="flex items-center justify-center h-10 w-10 text-white hover:text-white/80 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white rounded-lg"
      >
        <Search className="h-[20px] w-[20px] stroke-[2]" />
      </button>

      {/* Account */}
      <a
        href="/account"
        aria-label="Account"
        className="hidden sm:flex items-center justify-center h-10 w-10 text-white hover:text-white/80 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white rounded-lg"
      >
        <User className="h-[20px] w-[20px] stroke-[2]" />
      </a>

      {/* Cart / Shopping Bag with High-Contrast White Pill Badge */}
      <button
        type="button"
        onClick={onCartClick}
        aria-label={`Shopping cart with ${cartCount} item`}
        className="relative flex items-center justify-center h-10 w-10 text-white hover:text-white/80 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white rounded-lg"
      >
        <ShoppingBag className="h-[20px] w-[20px] stroke-[2]" />
        {cartCount > 0 && (
          <span className="absolute top-1.5 right-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-white px-1 text-[10px] font-bold font-body text-brand shadow-xs">
            {cartCount}
          </span>
        )}
      </button>
    </div>
  );
};

export default HeaderActions;