import React, { useState, useEffect } from 'react';
import { ShoppingBag } from 'lucide-react';

interface V2StickyNavProps {
  onQuickBuy?: () => void;
}

export const V2StickyNav: React.FC<V2StickyNavProps> = ({ onQuickBuy }) => {
  const [activeSection, setActiveSection] = useState('features');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Appear only after scrolling past the main hero (~650px)
      const pastHero = window.scrollY > 650;
      setIsVisible(pastHero);

      const sections = ['features', 'specs', 'reviews', 'faq'];
      const scrollPos = window.scrollY + 160;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'features', label: 'Features' },
    { id: 'specs', label: 'Specifications' },
    { id: 'reviews', label: 'Reviews' },
    { id: 'faq', label: 'FAQ' },
  ];

  if (!isVisible) return null;

  return (
    <>
      {/* Desktop Sticky Navigation Bar */}
      <div className="hidden md:block sticky top-0 z-40 w-full bg-white border-b border-[#E5E5E5] shadow-xs transition-all duration-200">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-4">
          
          {/* Left: Product Thumbnail, Name & Price */}
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-[4px] border border-[#E5E5E5] bg-white p-1 overflow-hidden shrink-0 flex items-center justify-center">
              <img
                src="/Images/herobanner01.webp"
                alt="BlendLab Pro 2.0"
                className="h-full w-full object-contain"
              />
            </div>
            <div>
              <span className="font-heading font-bold text-sm text-[#111111] block leading-none">
                BlendLab Pro 2.0
              </span>
              <span className="font-heading font-bold text-xs text-[#FF003C] mt-1 block">
                ₹5,699
              </span>
            </div>
          </div>

          {/* Center: Exactly 4 Core Section Navigation Links */}
          <nav className="flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`relative py-1 font-body text-sm font-medium transition-colors ${
                  activeSection === link.id
                    ? 'text-[#FF003C]'
                    : 'text-[#666666] hover:text-[#111111]'
                }`}
              >
                {link.label}
                {activeSection === link.id && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#FF003C]" />
                )}
              </a>
            ))}
          </nav>

          {/* Right: Primary Red Purchase CTA Button */}
          <div>
            <button
              type="button"
              onClick={onQuickBuy}
              className="inline-flex items-center gap-2 bg-[#FF003C] hover:bg-[#D90033] active:scale-95 text-white font-body text-sm font-semibold px-5 py-2.5 rounded-[6px] transition-all cursor-pointer shadow-xs"
            >
              <ShoppingBag className="w-4 h-4 stroke-[2]" />
              <span>Add to Cart</span>
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Compact Bottom Purchase Bar */}
      <div className="block md:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-[#E5E5E5] p-3 shadow-lg">
        <div className="flex items-center justify-between gap-4">
          <div>
            <span className="font-heading text-xs text-[#666666] block leading-none">
              BlendLab Pro 2.0
            </span>
            <span className="font-heading font-bold text-base text-[#111111] block mt-0.5">
              ₹5,699
            </span>
          </div>
          <button
            type="button"
            onClick={onQuickBuy}
            className="flex-1 max-w-[200px] h-11 bg-[#FF003C] active:scale-95 text-white font-body text-sm font-semibold rounded-[6px] flex items-center justify-center gap-2 cursor-pointer shadow-xs"
          >
            <ShoppingBag className="w-4 h-4 stroke-[2]" />
            <span>Add to Cart</span>
          </button>
        </div>
      </div>
    </>
  );
};

export default V2StickyNav;
