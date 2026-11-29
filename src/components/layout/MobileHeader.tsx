import React from 'react';
import { Menu, Search, ShoppingBag } from 'lucide-react';
import { cn } from '@/utils/cn';

export interface MobileHeaderProps {
  onMenuClick: () => void;
  onSearchClick: () => void;
  onCartClick: () => void;
  cartCount?: number;
  className?: string;
}

export const MobileHeader: React.FC<MobileHeaderProps> = ({
  onMenuClick,
  onSearchClick,
  onCartClick,
  cartCount = 1,
  className,
}) => {
  return (
    <div
      className={cn(
        'flex lg:hidden h-16 w-full items-center justify-between px-4 sm:px-6 bg-brand text-white border-b border-white/10 shadow-sm',
        className
      )}
    >
      {/* Left: Hamburger Menu (44px touch target) */}
      <button
        type="button"
        onClick={onMenuClick}
        aria-label="Open navigation"
        className="flex h-11 w-11 items-center justify-center text-white hover:text-white/80 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white -ml-2 rounded-lg"
      >
        <Menu className="h-[22px] w-[22px] stroke-[2]" />
      </button>

      {/* Center: Authentic White Cüraa Brand Logo */}
      <a href="/" className="inline-flex items-center justify-center py-1">
        <img
          src="/assets/brand/logo-white.png"
          alt="Cüraa"
          className="h-[26px] w-auto object-contain select-none"
        />
      </a>

      {/* Right: Search & Shopping Bag */}
      <div className="flex items-center gap-1 -mr-2">
        <button
          type="button"
          onClick={onSearchClick}
          aria-label="Search"
          className="flex h-11 w-11 items-center justify-center text-white hover:text-white/80 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white rounded-lg"
        >
          <Search className="h-[20px] w-[20px] stroke-[2]" />
        </button>

        <button
          type="button"
          onClick={onCartClick}
          aria-label={`Cart with ${cartCount} items`}
          className="relative flex h-11 w-11 items-center justify-center text-white hover:text-white/80 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white rounded-lg"
        >
          <ShoppingBag className="h-[20px] w-[20px] stroke-[2]" />
          {cartCount > 0 && (
            <span className="absolute top-2 right-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-white px-1 text-[10px] font-bold font-body text-brand shadow-xs">
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </div>
  );
};

export default MobileHeader;