import React, { useState, useRef } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/utils/cn';
import { NavigationDropdown } from '@/components/layout/NavigationDropdown';
import {
  WARRANTY_DROPDOWN_LINKS,
  SPARE_PARTS_DROPDOWN_LINKS,
  SUGGESTIONS_DROPDOWN_LINKS,
} from '@/data/navigation';

export interface DesktopNavigationProps {
  isMegaMenuOpen: boolean;
  onToggleMegaMenu: () => void;
  onCloseMegaMenu: () => void;
  className?: string;
}

export const DesktopNavigation: React.FC<DesktopNavigationProps> = ({
  isMegaMenuOpen,
  onToggleMegaMenu,
  onCloseMegaMenu,
  className,
}) => {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const dropdownTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleMouseEnter = (name: string) => {
    if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
    if (name === 'products') {
      onToggleMegaMenu();
      setActiveDropdown(null);
    } else {
      onCloseMegaMenu();
      setActiveDropdown(name);
    }
  };

  const handleMouseLeave = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 180);
  };

  return (
    <nav
      aria-label="Primary navigation"
      className={cn('hidden lg:flex items-center gap-6 xl:gap-8 h-16', className)}
    >
      {/* 1. Products Trigger */}
      <div className="relative h-16 flex items-center">
        <button
          type="button"
          onClick={onToggleMegaMenu}
          onMouseEnter={() => handleMouseEnter('products')}
          aria-expanded={isMegaMenuOpen}
          className="group/nav inline-flex items-center gap-1.5 py-1.5 font-body text-[16px] md:text-[16.5px] font-medium tracking-tight text-white hover:text-white/95 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white rounded"
        >
          <span className="relative">
            Products
            <span
              className={cn(
                'absolute -bottom-0.5 left-0 right-0 h-[2px] bg-white transition-transform duration-200 origin-left',
                isMegaMenuOpen ? 'scale-x-100' : 'scale-x-0 group-hover/nav:scale-x-100'
              )}
            />
          </span>
          <ChevronDown
            className={cn(
              'h-4 w-4 stroke-[2.2] transition-transform duration-200 text-white/80 group-hover/nav:text-white',
              isMegaMenuOpen && 'rotate-180 text-white'
            )}
          />
        </button>
      </div>

      {/* 2. Black Friday Bash with High-Contrast White "Live" Badge */}
      <div className="relative h-16 flex items-center">
        <a
          href="#black-friday"
          onClick={onCloseMegaMenu}
          className="group/nav inline-flex items-center gap-1.5 py-1.5 font-body text-[16px] md:text-[16.5px] font-medium tracking-tight text-white hover:text-white/95 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white rounded"
        >
          <span className="relative">
            Black Friday Bash
            <span className="absolute -bottom-0.5 left-0 right-0 h-[2px] bg-white transition-transform duration-200 origin-left scale-x-0 group-hover/nav:scale-x-100" />
          </span>
          <span className="rounded bg-white px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-brand font-body shadow-xs">
            Live
          </span>
        </a>
      </div>

      {/* 3. Gift Cards */}
      <div className="relative h-16 flex items-center">
        <a
          href="#gift-cards"
          onClick={onCloseMegaMenu}
          className="group/nav inline-flex items-center py-1.5 font-body text-[16px] md:text-[16.5px] font-medium tracking-tight text-white hover:text-white/95 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white rounded"
        >
          <span className="relative">
            Gift Cards
            <span className="absolute -bottom-0.5 left-0 right-0 h-[2px] bg-white transition-transform duration-200 origin-left scale-x-0 group-hover/nav:scale-x-100" />
          </span>
        </a>
      </div>

      {/* 4. Warranty Dropdown */}
      <div
        className="relative h-16 flex items-center"
        onMouseEnter={() => handleMouseEnter('warranty')}
        onMouseLeave={handleMouseLeave}
      >
        <button
          type="button"
          onClick={() => setActiveDropdown(activeDropdown === 'warranty' ? null : 'warranty')}
          aria-expanded={activeDropdown === 'warranty'}
          className="group/nav inline-flex items-center gap-1.5 py-1.5 font-body text-[16px] md:text-[16.5px] font-medium tracking-tight text-white hover:text-white/95 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white rounded"
        >
          <span className="relative">
            Warranty
            <span
              className={cn(
                'absolute -bottom-0.5 left-0 right-0 h-[2px] bg-white transition-transform duration-200 origin-left',
                activeDropdown === 'warranty' ? 'scale-x-100' : 'scale-x-0 group-hover/nav:scale-x-100'
              )}
            />
          </span>
          <ChevronDown
            className={cn(
              'h-4 w-4 stroke-[2.2] transition-transform duration-200 text-white/80 group-hover/nav:text-white',
              activeDropdown === 'warranty' && 'rotate-180 text-white'
            )}
          />
        </button>
        <NavigationDropdown
          isOpen={activeDropdown === 'warranty'}
          links={WARRANTY_DROPDOWN_LINKS}
          className="mt-1 -left-4"
        />
      </div>

      {/* 5. Spare Parts Dropdown */}
      <div
        className="relative h-16 flex items-center"
        onMouseEnter={() => handleMouseEnter('spare-parts')}
        onMouseLeave={handleMouseLeave}
      >
        <button
          type="button"
          onClick={() => setActiveDropdown(activeDropdown === 'spare-parts' ? null : 'spare-parts')}
          aria-expanded={activeDropdown === 'spare-parts'}
          className="group/nav inline-flex items-center gap-1.5 py-1.5 font-body text-[16px] md:text-[16.5px] font-medium tracking-tight text-white hover:text-white/95 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white rounded"
        >
          <span className="relative">
            Spare Parts
            <span
              className={cn(
                'absolute -bottom-0.5 left-0 right-0 h-[2px] bg-white transition-transform duration-200 origin-left',
                activeDropdown === 'spare-parts' ? 'scale-x-100' : 'scale-x-0 group-hover/nav:scale-x-100'
              )}
            />
          </span>
          <ChevronDown
            className={cn(
              'h-4 w-4 stroke-[2.2] transition-transform duration-200 text-white/80 group-hover/nav:text-white',
              activeDropdown === 'spare-parts' && 'rotate-180 text-white'
            )}
          />
        </button>
        <NavigationDropdown
          isOpen={activeDropdown === 'spare-parts'}
          links={SPARE_PARTS_DROPDOWN_LINKS}
          className="mt-1 -left-8"
        />
      </div>

      {/* 6. Suggestions Dropdown */}
      <div
        className="relative h-16 flex items-center"
        onMouseEnter={() => handleMouseEnter('suggestions')}
        onMouseLeave={handleMouseLeave}
      >
        <button
          type="button"
          onClick={() => setActiveDropdown(activeDropdown === 'suggestions' ? null : 'suggestions')}
          aria-expanded={activeDropdown === 'suggestions'}
          className="group/nav inline-flex items-center gap-1.5 py-1.5 font-body text-[16px] md:text-[16.5px] font-medium tracking-tight text-white hover:text-white/95 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white rounded"
        >
          <span className="relative">
            Suggestions
            <span
              className={cn(
                'absolute -bottom-0.5 left-0 right-0 h-[2px] bg-white transition-transform duration-200 origin-left',
                activeDropdown === 'suggestions' ? 'scale-x-100' : 'scale-x-0 group-hover/nav:scale-x-100'
              )}
            />
          </span>
          <ChevronDown
            className={cn(
              'h-4 w-4 stroke-[2.2] transition-transform duration-200 text-white/80 group-hover/nav:text-white',
              activeDropdown === 'suggestions' && 'rotate-180 text-white'
            )}
          />
        </button>
        <NavigationDropdown
          isOpen={activeDropdown === 'suggestions'}
          links={SUGGESTIONS_DROPDOWN_LINKS}
          className="mt-1 -left-6"
        />
      </div>
    </nav>
  );
};

export default DesktopNavigation;