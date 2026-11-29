import React, { useState, useEffect } from 'react';
import { cn } from '@/utils/cn';

export interface NavSection {
  id: string;
  label: string;
  isAvailable: boolean;
}

const STORY_SECTIONS: NavSection[] = [
  { id: 'overview', label: 'Overview', isAvailable: true },
  { id: 'videos', label: 'See It in Action', isAvailable: true },
  { id: 'specifications', label: 'Specifications', isAvailable: true },
  { id: 'reviews', label: 'Reviews', isAvailable: true },
  { id: 'faqs', label: 'FAQs', isAvailable: true },
];

export const ProductSectionNavigation: React.FC = () => {
  const [activeSection, setActiveSection] = useState('overview');

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 160;

      for (const section of STORY_SECTIONS) {
        if (!section.isAvailable) continue;
        const el = document.getElementById(section.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollTo = (id: string, isAvailable: boolean) => {
    if (!isAvailable) return;
    const target = document.getElementById(id);
    if (target) {
      const headerOffset = 110;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
      setActiveSection(id);
    }
  };

  return (
    <nav
      aria-label="Product Sections Navigation"
      className="sticky top-16 z-40 w-full bg-white/95 backdrop-blur-md border-y border-neutral-200 select-none"
    >
      <div className="w-full px-6 md:px-10 xl:px-[70px]">
        <div className="flex items-center gap-6 sm:gap-8 md:gap-10 overflow-x-auto scrollbar-none h-12">
          {STORY_SECTIONS.map((section) => {
            const isActive = activeSection === section.id;
            return (
              <button
                key={section.id}
                type="button"
                onClick={() => handleScrollTo(section.id, section.isAvailable)}
                disabled={!section.isAvailable}
                className={cn(
                  'h-full flex items-center font-body text-[14px] sm:text-[15px] transition-colors whitespace-nowrap cursor-pointer border-b-2 -mb-[1px]',
                  isActive
                    ? 'font-semibold text-brand border-brand'
                    : section.isAvailable
                    ? 'font-medium text-neutral-600 hover:text-carbon border-transparent'
                    : 'font-normal text-neutral-300 cursor-not-allowed border-transparent'
                )}
              >
                <span>{section.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
};

export default ProductSectionNavigation;
