import React, { useState } from 'react';
import { AnnouncementBar } from '@/components/layout/AnnouncementBar';
import { DesktopNavigation } from '@/components/layout/DesktopNavigation';
import { HeaderActions } from '@/components/layout/HeaderActions';
import { MegaMenu } from '@/components/layout/MegaMenu';
import { SearchOverlay } from '@/components/layout/SearchOverlay';
import { MobileHeader } from '@/components/layout/MobileHeader';
import { MobileNavigation } from '@/components/layout/MobileNavigation';
import { cn } from '@/utils/cn';

export interface HeaderProps {
  className?: string;
  cartCount?: number;
}

export const Header: React.FC<HeaderProps> = ({
  className,
  cartCount = 1,
}) => {
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <>
      <div className={cn('relative w-full', className)}>
        {/* Compact Promotional Announcement Bar (Black - scrolls naturally, hidden on scroll) */}
        <AnnouncementBar />

        {/* Sticky Red Header (Height: 4rem / 64px, stays fixed at top-0 on scroll) */}
        <div className="sticky top-0 z-50 w-full bg-brand shadow-sm">
          {/* Desktop Header */}
          <header className="hidden lg:block relative z-50 w-full bg-brand border-b border-white/10">
            <div className="w-full px-6 md:px-10 xl:px-[70px] flex h-16 items-center justify-between">
              {/* Left: Authentic White Cüraa Brand Logo from Image */}
              <div className="flex items-center shrink-0">
                <a
                  href="/"
                  aria-label="Cüraa — Return to homepage"
                  className="inline-flex items-center focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white rounded py-1"
                >
                  <img
                    src="/assets/brand/logo-white.png"
                    alt="Cüraa"
                    className="h-[26px] md:h-[28px] w-auto object-contain select-none"
                  />
                </a>
              </div>

              {/* Center: White Navigation Links with 16px Font Size & Subtle Underline */}
              <DesktopNavigation
                isMegaMenuOpen={isMegaMenuOpen}
                onToggleMegaMenu={() => setIsMegaMenuOpen((prev) => !prev)}
                onCloseMegaMenu={() => setIsMegaMenuOpen(false)}
              />

              {/* Right: Search, Account & Shopping Bag */}
              <HeaderActions
                onSearchClick={() => setIsSearchOpen(true)}
                onCartClick={() => alert('Shopping Bag Drawer will open here.')}
                cartCount={cartCount}
              />
            </div>

            {/* Attached White Editorial Mega Menu */}
            <MegaMenu
              isOpen={isMegaMenuOpen}
              onClose={() => setIsMegaMenuOpen(false)}
            />
          </header>

          {/* Dedicated Mobile Header (Red background with white logo & icons) */}
          <MobileHeader
            onMenuClick={() => setIsMobileMenuOpen(true)}
            onSearchClick={() => setIsSearchOpen(true)}
            onCartClick={() => alert('Shopping Bag Drawer will open here.')}
            cartCount={cartCount}
          />
        </div>
      </div>

      {/* Clean Global Search Overlay */}
      <SearchOverlay
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
      />

      {/* Dedicated Mobile Drilldown Navigation Drawer */}
      <MobileNavigation
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />
    </>
  );
};

export default Header;
