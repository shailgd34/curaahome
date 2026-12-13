import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';
import { cn } from '@/utils/cn';

/**
 * V3BackToTop — Clean floating Back-to-Top button that lifts smoothly above the
 * V3StickyPurchaseBar mid-page and rests near bottom-right when the sticky bar
 * auto-hides at #faq and V3Footer.
 */
export const V3BackToTop: React.FC = () => {
  const [visible, setVisible] = useState(false);
  const [stickyBarActive, setStickyBarActive] = useState(false);

  useEffect(() => {
    const updatePosition = () => {
      const scrolled = window.scrollY > 520;
      setVisible(scrolled);

      const heroPurchase = document.getElementById('purchase');
      const faqEl = document.getElementById('faq');
      const footerEl = document.querySelector('footer[aria-label="Cüraa Footer"]');

      const pastHero = heroPurchase
        ? heroPurchase.getBoundingClientRect().bottom < window.innerHeight * 0.6
        : window.scrollY > 700;

      const atBottomZone = Boolean(
        (faqEl && faqEl.getBoundingClientRect().top <= window.innerHeight * 0.85) ||
          (footerEl && footerEl.getBoundingClientRect().top <= window.innerHeight)
      );

      setStickyBarActive(pastHero && !atBottomZone);
    };

    updatePosition();
    window.addEventListener('scroll', updatePosition, { passive: true });
    window.addEventListener('resize', updatePosition);
    return () => {
      window.removeEventListener('scroll', updatePosition);
      window.removeEventListener('resize', updatePosition);
    };
  }, []);

  const handleBackToTop = () => {
    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <button
      type="button"
      onClick={handleBackToTop}
      aria-label="Back to top"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      className={cn(
        'fixed right-5 sm:right-8 lg:right-[70px] z-30 h-11 w-11 rounded-full bg-white/95 hover:bg-[#141414] text-[#141414] hover:text-white border border-[#E5E5E5] shadow-[0_4px_16px_rgba(0,0,0,0.08)] inline-flex items-center justify-center transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF003C]',
        stickyBarActive ? 'bottom-[88px] md:bottom-[108px]' : 'bottom-6',
        visible ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-3 pointer-events-none'
      )}
    >
      <ArrowUp className="h-4 w-4 stroke-[2]" aria-hidden="true" />
    </button>
  );
};

export default V3BackToTop;
