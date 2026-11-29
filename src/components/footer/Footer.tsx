import React from 'react';
import BrandMarquee from './BrandMarquee';
import FooterNavigation from './FooterNavigation';
import FooterAccordion from './FooterAccordion';
import { FOOTER_CONTACT } from '@/data/footerData';
import { cn } from '@/utils/cn';

export interface FooterProps {
  className?: string;
}

export const Footer: React.FC<FooterProps> = ({ className }) => {
  return (
    <footer
      className={cn(
        'w-full bg-[#141414] text-white overflow-hidden relative select-none',
        className
      )}
      aria-label="Cüraa Website Footer"
    >
      {/* 1. Animated Brand Marquee at Top */}
      <BrandMarquee />

      {/* Main Container - Aligned with other sections */}
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 md:px-10 xl:px-[70px]">
        {/* 2. Desktop Navigation Grid & Mobile Accordion */}
        <div className="hidden lg:block">
          <FooterNavigation />
        </div>
        <div className="block lg:hidden">
          {/* Mobile brand info + contact */}
          <div className="pt-10 pb-4">
            <img
              src="/assets/brand/logo.webp"
              alt="Cüraa"
              className="h-8 w-auto object-contain"
            />
            <p className="mt-3 text-[13px] leading-relaxed text-[#A1A1AA] max-w-sm font-body">
              Cüraa transforms kitchens into stunning spaces, empowering home cooks with precision and innovation.
            </p>
          </div>
          <FooterAccordion />
          {/* Mobile contact info */}
          <div className="pb-8 font-body text-[13px] text-[#D4D4D8] flex flex-col gap-3">
            <span className="font-heading text-[15px] font-semibold text-white tracking-wide uppercase">
              Get in touch
            </span>
            <a href={`mailto:${FOOTER_CONTACT.email}`} className="hover:underline text-white">
              {FOOTER_CONTACT.email}
            </a>
            <div className="flex flex-col gap-1 text-[#A1A1AA]">
              {FOOTER_CONTACT.phones.map((phone) => (
                <a key={phone} href={`tel:${phone.replace(/\s+/g, '')}`}>
                  {phone}
                </a>
              ))}
            </div>
            <span className="text-[#71717A]">{FOOTER_CONTACT.hours}</span>
            <div className="text-[12px] leading-relaxed text-[#71717A] pt-1">
              <p className="font-medium text-white">{FOOTER_CONTACT.companyName}</p>
              <p>{FOOTER_CONTACT.address}</p>
            </div>
          </div>
        </div>

        {/* 3. Oversized Brand Visual Wordmark (Big Cüraa Logo with 15% opacity) */}
        <div className="py-12 sm:py-16 lg:py-20 flex justify-center items-center border-t border-neutral-850">
          <img
            src="/assets/brand/logo-white.png"
            alt="Cüraa Brand Logo"
            className="w-full max-w-[360px] sm:max-w-[540px] md:max-w-[720px] lg:max-w-[960px] h-auto object-contain opacity-15 select-none pointer-events-none brightness-0 invert"
          />
        </div>

        {/* 4. Bottom Copyright & Regional Badge Bottom Bar */}
        <div className="py-6 border-t border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-[12px] sm:text-[13px] text-[#71717A] font-body">
          <div className="flex items-center gap-1.5">
            <span>Made with</span>
            <span role="img" aria-label="love">
              ❤️
            </span>
            <span>for Indian Modern Kitchens</span>
          </div>

          <div className="text-center sm:text-right text-[#71717A]">
            <span>© 2026 Mojojojo Creators Private Limited. All rights reserved.</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;