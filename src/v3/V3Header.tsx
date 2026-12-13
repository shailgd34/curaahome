import React, { useState, useEffect, useRef } from 'react';
import {
  ChevronDown,
  Search,
  User,
  ShoppingBag,
  Menu,
} from 'lucide-react';
import { cn } from '@/utils/cn';
import {
  WARRANTY_DROPDOWN_LINKS,
  SPARE_PARTS_DROPDOWN_LINKS,
  SUGGESTIONS_DROPDOWN_LINKS,
} from '@/data/navigation';
import { MegaMenu } from '@/components/layout/MegaMenu';
import { NavigationDropdown } from '@/components/layout/NavigationDropdown';
import { SearchOverlay } from '@/components/layout/SearchOverlay';
import { LoginModal } from '@/components/layout/LoginModal';
import { CartDrawer } from '@/components/layout/CartDrawer';
import { MobileNavigation } from '@/components/layout/MobileNavigation';

export interface V3HeaderProps {
  cartCount?: number;
  onOpenCart?: () => void;
  className?: string;
}

/**
 * V3Header — Version 01 signature Cüraa Crimson (#FF003C) sticky navigation
 * with >=44px mobile & desktop touch targets, keyboard Escape support,
 * unified max-w-[1320px] grid rail, and live Search / Account / Cart drawers.
 */
export const V3Header: React.FC<V3HeaderProps> = ({
  cartCount = 1,
  onOpenCart,
  className,
}) => {
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isInternalCartOpen, setIsInternalCartOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const dropdownTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Close open dropdowns / mega menu on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsMegaMenuOpen(false);
        setActiveDropdown(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleMenuEnter = (name: string) => {
    if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
    if (name === 'products') {
      setActiveDropdown(null);
      setIsMegaMenuOpen(true);
    } else {
      setIsMegaMenuOpen(false);
      setActiveDropdown(name);
    }
  };

  const handleMenuLeave = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 180);
  };

  const handleOpenCart = () => {
    setIsMegaMenuOpen(false);
    setActiveDropdown(null);
    if (onOpenCart) {
      onOpenCart();
    } else {
      setIsInternalCartOpen(true);
    }
  };

  return (
    <>
      {/* Sticky Signature V1 Cüraa Red Header (#FF003C) */}
      <div className={cn('sticky top-0 z-50 w-full bg-[#FF003C] border-b border-black/10', className)}>
        {/* Desktop Header (lg+) */}
        <header className="hidden lg:block relative z-50 w-full">
          <div className="w-full px-5 sm:px-8 lg:px-[70px] h-16 flex items-center justify-between gap-6">
            {/* Left: Authentic White Cüraa Brand Logo */}
            <a
              href="/"
              aria-label="Cüraa — Home"
              className="inline-flex items-center shrink-0 py-1.5 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <img
                src="/assets/brand/logo-white.png"
                alt="Cüraa"
                className="h-[26px] xl:h-[28px] w-auto object-contain select-none"
              />
            </a>

            {/* Center: Crisp Navigation Links in General Sans */}
            <nav
              aria-label="Primary navigation"
              className="flex items-center gap-6 xl:gap-7 h-16 font-v3-body"
            >
              {/* Products Mega Menu Trigger */}
              <div
                className="relative h-16 flex items-center"
                onMouseEnter={() => handleMenuEnter('products')}
              >
                <button
                  type="button"
                  onClick={() => {
                    setActiveDropdown(null);
                    setIsMegaMenuOpen((prev) => !prev);
                  }}
                  aria-expanded={isMegaMenuOpen}
                  aria-haspopup="true"
                  className="group/nav inline-flex items-center gap-1.5 h-11 px-1.5 text-[15px] font-medium tracking-tight text-white hover:text-white/90 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded cursor-pointer"
                >
                  <span className="relative">
                    Products
                    <span
                      className={cn(
                        'absolute -bottom-0.5 left-0 right-0 h-[1.5px] bg-white transition-transform duration-200 origin-left',
                        isMegaMenuOpen ? 'scale-x-100' : 'scale-x-0 group-hover/nav:scale-x-100'
                      )}
                    />
                  </span>
                  <ChevronDown
                    className={cn(
                      'h-4 w-4 stroke-[2] transition-transform duration-200 text-white/85',
                      isMegaMenuOpen && 'rotate-180'
                    )}
                  />
                </button>
              </div>

              {/* Quick Product Page Jump: Benefits / Engineering */}
              <a
                href="#specs"
                onClick={() => {
                  setIsMegaMenuOpen(false);
                  setActiveDropdown(null);
                }}
                className="group/nav inline-flex items-center h-11 px-1.5 text-[15px] font-medium tracking-tight text-white hover:text-white/90 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded"
              >
                <span className="relative">
                  Specs
                  <span className="absolute -bottom-0.5 left-0 right-0 h-[1.5px] bg-white transition-transform duration-200 origin-left scale-x-0 group-hover/nav:scale-x-100" />
                </span>
              </a>

              {/* Warranty Dropdown */}
              <div
                className="relative h-16 flex items-center"
                onMouseEnter={() => handleMenuEnter('warranty')}
                onMouseLeave={handleMenuLeave}
              >
                <button
                  type="button"
                  onClick={() => {
                    setIsMegaMenuOpen(false);
                    setActiveDropdown(activeDropdown === 'warranty' ? null : 'warranty');
                  }}
                  aria-expanded={activeDropdown === 'warranty'}
                  aria-haspopup="true"
                  className="group/nav inline-flex items-center gap-1.5 h-11 px-1.5 text-[15px] font-medium tracking-tight text-white hover:text-white/90 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded cursor-pointer"
                >
                  <span className="relative">
                    Warranty
                    <span
                      className={cn(
                        'absolute -bottom-0.5 left-0 right-0 h-[1.5px] bg-white transition-transform duration-200 origin-left',
                        activeDropdown === 'warranty' ? 'scale-x-100' : 'scale-x-0 group-hover/nav:scale-x-100'
                      )}
                    />
                  </span>
                  <ChevronDown
                    className={cn(
                      'h-4 w-4 stroke-[2] transition-transform duration-200 text-white/85',
                      activeDropdown === 'warranty' && 'rotate-180'
                    )}
                  />
                </button>
                <NavigationDropdown
                  isOpen={activeDropdown === 'warranty'}
                  links={WARRANTY_DROPDOWN_LINKS}
                  className="mt-1 -left-4"
                />
              </div>

              {/* Spare Parts Dropdown */}
              <div
                className="relative h-16 flex items-center"
                onMouseEnter={() => handleMenuEnter('spare-parts')}
                onMouseLeave={handleMenuLeave}
              >
                <button
                  type="button"
                  onClick={() => {
                    setIsMegaMenuOpen(false);
                    setActiveDropdown(activeDropdown === 'spare-parts' ? null : 'spare-parts');
                  }}
                  aria-expanded={activeDropdown === 'spare-parts'}
                  aria-haspopup="true"
                  className="group/nav inline-flex items-center gap-1.5 h-11 px-1.5 text-[15px] font-medium tracking-tight text-white hover:text-white/90 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded cursor-pointer"
                >
                  <span className="relative">
                    Spare Parts
                    <span
                      className={cn(
                        'absolute -bottom-0.5 left-0 right-0 h-[1.5px] bg-white transition-transform duration-200 origin-left',
                        activeDropdown === 'spare-parts' ? 'scale-x-100' : 'scale-x-0 group-hover/nav:scale-x-100'
                      )}
                    />
                  </span>
                  <ChevronDown
                    className={cn(
                      'h-4 w-4 stroke-[2] transition-transform duration-200 text-white/85',
                      activeDropdown === 'spare-parts' && 'rotate-180'
                    )}
                  />
                </button>
                <NavigationDropdown
                  isOpen={activeDropdown === 'spare-parts'}
                  links={SPARE_PARTS_DROPDOWN_LINKS}
                  className="mt-1 -left-8"
                />
              </div>

              {/* Suggestions / Care Dropdown */}
              <div
                className="relative h-16 flex items-center"
                onMouseEnter={() => handleMenuEnter('suggestions')}
                onMouseLeave={handleMenuLeave}
              >
                <button
                  type="button"
                  onClick={() => {
                    setIsMegaMenuOpen(false);
                    setActiveDropdown(activeDropdown === 'suggestions' ? null : 'suggestions');
                  }}
                  aria-expanded={activeDropdown === 'suggestions'}
                  aria-haspopup="true"
                  className="group/nav inline-flex items-center gap-1.5 h-11 px-1.5 text-[15px] font-medium tracking-tight text-white hover:text-white/90 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded cursor-pointer"
                >
                  <span className="relative">
                    Suggestions
                    <span
                      className={cn(
                        'absolute -bottom-0.5 left-0 right-0 h-[1.5px] bg-white transition-transform duration-200 origin-left',
                        activeDropdown === 'suggestions' ? 'scale-x-100' : 'scale-x-0 group-hover/nav:scale-x-100'
                      )}
                    />
                  </span>
                  <ChevronDown
                    className={cn(
                      'h-4 w-4 stroke-[2] transition-transform duration-200 text-white/85',
                      activeDropdown === 'suggestions' && 'rotate-180'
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

            {/* Right: Accessible 44x44px Search, Account & Cart Controls */}
            <div className="flex items-center gap-1 font-v3-body shrink-0">
              <button
                type="button"
                onClick={() => setIsSearchOpen(true)}
                aria-label="Search Cüraa catalog"
                className="inline-flex h-11 w-11 items-center justify-center rounded-md text-white hover:bg-white/15 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
              >
                <Search className="h-[20px] w-[20px] stroke-[1.9]" />
              </button>

              <button
                type="button"
                onClick={() => setIsLoginOpen(true)}
                aria-label="Sign in to account"
                className="inline-flex h-11 w-11 items-center justify-center rounded-md text-white hover:bg-white/15 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
              >
                <User className="h-[20px] w-[20px] stroke-[1.9]" />
              </button>

              <button
                type="button"
                onClick={handleOpenCart}
                aria-label={`Shopping bag (${cartCount} items)`}
                className="relative inline-flex h-11 w-11 items-center justify-center rounded-md text-white hover:bg-white/15 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
              >
                <ShoppingBag className="h-[20px] w-[20px] stroke-[1.9]" />
                {cartCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-white px-1 text-[10px] font-bold text-[#141414]">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Attached Mega Menu */}
          <MegaMenu
            isOpen={isMegaMenuOpen}
            onClose={() => setIsMegaMenuOpen(false)}
          />
        </header>

        {/* Mobile Header (< lg, >=44px touch targets) */}
        <header className="flex lg:hidden h-16 w-full items-center justify-between px-4 sm:px-6 text-white">
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(true)}
            aria-label="Open navigation menu"
            className="flex h-11 w-11 -ml-1.5 items-center justify-center rounded-md text-white hover:bg-white/15 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
          >
            <Menu className="h-[22px] w-[22px] stroke-[2]" />
          </button>

          <a
            href="/"
            aria-label="Cüraa — Home"
            className="inline-flex h-11 items-center justify-center px-2 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <img
              src="/assets/brand/logo-white.png"
              alt="Cüraa"
              className="h-[25px] w-auto object-contain select-none"
            />
          </a>

          <div className="flex items-center gap-0.5 -mr-1.5">
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              aria-label="Search Cüraa catalog"
              className="flex h-11 w-11 items-center justify-center rounded-md text-white hover:bg-white/15 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
            >
              <Search className="h-[20px] w-[20px] stroke-[2]" />
            </button>

            <button
              type="button"
              onClick={handleOpenCart}
              aria-label={`Shopping bag (${cartCount} items)`}
              className="relative flex h-11 w-11 items-center justify-center rounded-md text-white hover:bg-white/15 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
            >
              <ShoppingBag className="h-[20px] w-[20px] stroke-[2]" />
              {cartCount > 0 && (
                <span className="absolute top-1.5 right-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-white px-1 text-[10px] font-bold text-[#141414]">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </header>
      </div>

      {/* Overlays & Drawers (Reusable Existing Infrastructure) */}
      <SearchOverlay isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
      <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
      {!onOpenCart && (
        <CartDrawer isOpen={isInternalCartOpen} onClose={() => setIsInternalCartOpen(false)} />
      )}
      <MobileNavigation isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />
    </>
  );
};

export default V3Header;
