import React, { useState } from 'react';
import { Facebook, Instagram, Youtube } from 'lucide-react';
import { FOOTER_CONTACT, FOOTER_SECTIONS, FOUNDER_INFO } from '@/data/footerData';
import { cn } from '@/utils/cn';

const V3_MARQUEE_PHRASES = [
  'Upgrade Your Everyday Cooking',
  "Tools You'll Love Using",
  'Real Cooking. Real Tools.',
];

/**
 * V3Footer — Matches the official curaahome.com footer architecture,
 * two-tone charcoal palette (#212121 body + #3B3B3B bottom copyright strip),
 * left-column Red Cüraa logo, circular social links, clean Get in Touch contact
 * stack + Sanjyot Keer founder bio, and 16px white navigation links across
 * Quick Links, Policies, and Other.
 */
export const V3Footer: React.FC = () => {
  const [marqueePaused, setMarqueePaused] = useState(false);
  const repeatedPhrases = [
    ...V3_MARQUEE_PHRASES,
    ...V3_MARQUEE_PHRASES,
    ...V3_MARQUEE_PHRASES,
    ...V3_MARQUEE_PHRASES,
  ];

  return (
    <footer
      aria-label="Cüraa Footer"
      className="w-full bg-[#212121] text-white font-v3-body overflow-hidden"
    >
      {/* Top Scrolling Ticker Bar (Primary Brand Crimson #FF003C, 18–21px White Type) */}
      <div
        className="relative w-full bg-[#FF003C] text-white overflow-hidden select-none py-3.5 sm:py-4"
        onMouseEnter={() => setMarqueePaused(true)}
        onMouseLeave={() => setMarqueePaused(false)}
      >
        <div className="flex items-center">
          <div
            className={cn(
              'flex shrink-0 items-center gap-8 sm:gap-12 whitespace-nowrap will-change-transform animate-marquee motion-reduce:animate-none',
              marqueePaused && 'pause-animation'
            )}
          >
            {repeatedPhrases.map((phrase, idx) => (
              <div key={`t1-${idx}`} className="flex items-center gap-8 sm:gap-12">
                <span className="font-v3-display text-[18px] sm:text-[21px] font-semibold tracking-tight text-white">
                  {phrase}
                </span>
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  className="h-4 w-4 text-white/85 fill-current shrink-0"
                >
                  <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" />
                </svg>
              </div>
            ))}
          </div>

          <div
            aria-hidden="true"
            className={cn(
              'flex shrink-0 items-center gap-8 sm:gap-12 whitespace-nowrap will-change-transform animate-marquee motion-reduce:animate-none pl-8 sm:pl-12',
              marqueePaused && 'pause-animation'
            )}
          >
            {repeatedPhrases.map((phrase, idx) => (
              <div key={`t2-${idx}`} className="flex items-center gap-8 sm:gap-12">
                <span className="font-v3-display text-[18px] sm:text-[21px] font-semibold tracking-tight text-white">
                  {phrase}
                </span>
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  className="h-4 w-4 text-white/85 fill-current shrink-0"
                >
                  <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" />
                </svg>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="w-full px-5 sm:px-8 lg:px-[70px] pt-14 pb-12 sm:pt-16 sm:pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10">
          {/* Left Column: Brand, Circular Socials, Get in Touch & Sanjyot Keer Bio */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <img
                src="/assets/brand/logo.webp"
                alt="Cüraa"
                className="h-9 sm:h-10 w-auto object-contain"
              />
              <p className="text-[14.5px] text-white/75 leading-[1.65] max-w-[36ch]">
                Cüraa transforms kitchens into stunning spaces, empowering home cooks with precision and innovation.
              </p>

              {/* Circular Social Links */}
              <div className="pt-1 flex items-center gap-3">
                <a
                  href={FOOTER_CONTACT.socials[0].href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Cüraa Facebook"
                  className="h-10 w-10 rounded-full border border-white/25 hover:border-white text-white inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF003C]"
                >
                  <Facebook className="h-4 w-4" />
                </a>
                <a
                  href={FOOTER_CONTACT.socials[1].href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Cüraa Instagram"
                  className="h-10 w-10 rounded-full border border-white/25 hover:border-white text-white inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF003C]"
                >
                  <Instagram className="h-4 w-4" />
                </a>
                <a
                  href={FOOTER_CONTACT.socials[2].href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Cüraa YouTube"
                  className="h-10 w-10 rounded-full border border-white/25 hover:border-white text-white inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF003C]"
                >
                  <Youtube className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Get in Touch */}
            <div className="space-y-2.5 text-[14.5px] text-white/70 leading-[1.6]">
              <h3 className="font-v3-display text-[16px] font-semibold text-white">
                Get in touch
              </h3>
              <div>
                <a
                  href={`mailto:${FOOTER_CONTACT.email}`}
                  className="hover:text-white transition-colors"
                >
                  {FOOTER_CONTACT.email}
                </a>
              </div>
              {FOOTER_CONTACT.phones.map((phone) => (
                <div key={phone}>
                  <a
                    href={`tel:${phone.replace(/\s+/g, '')}`}
                    className="hover:text-white transition-colors"
                  >
                    {phone}
                  </a>
                </div>
              ))}
              <div>{FOOTER_CONTACT.hours}</div>
              <div>{FOOTER_CONTACT.companyName}</div>
              <div className="max-w-[40ch]">{FOOTER_CONTACT.address}</div>
            </div>

            {/* Sanjyot Keer Co-Founder Block (Exact Match to Original Footer Left Column) */}
            <div className="pt-1 space-y-2">
              <div className="font-v3-display text-[26px] sm:text-[30px] font-semibold text-white tracking-tight leading-tight">
                {FOUNDER_INFO.name}
              </div>
              <div className="text-[14px] font-medium text-[#FF003C]">
                {FOUNDER_INFO.title}
              </div>
              <p className="text-[14.5px] text-white/75 leading-[1.68] max-w-[42ch] pt-1">
                {FOUNDER_INFO.bio}
              </p>
            </div>
          </div>

          {/* Right Columns: Quick Links, Policies, Other (Full 16px Crisp White Links) */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 sm:gap-8">
              {FOOTER_SECTIONS.map((sec) => (
                <div key={sec.title}>
                  <h3 className="font-v3-display text-[17px] font-semibold text-white mb-5">
                    {sec.title}
                  </h3>
                  <ul className="space-y-3.5 text-[16px] font-normal text-white/90">
                    {sec.links.map((link) => (
                      <li key={link.label}>
                        <a
                          href={link.href}
                          className="inline-block hover:text-white hover:underline underline-offset-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF003C] rounded"
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Strip (#3B3B3B Matching Official Footer Bar) */}
      <div className="w-full bg-[#3B3B3B] py-4">
        <div className="w-full px-5 sm:px-8 lg:px-[70px] flex flex-col sm:flex-row items-center justify-between gap-3 text-[14px] text-white/85">
          <span>Made with ❤️ for Indian Modern Kitchens</span>
          <span>© 2026 Mojojojo Creators Private Limited. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
};

export default V3Footer;
