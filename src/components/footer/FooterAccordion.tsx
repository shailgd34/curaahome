import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FOOTER_SECTIONS } from '@/data/footerData';
import { cn } from '@/utils/cn';

export const FooterAccordion: React.FC = () => {
  const [openSection, setOpenSection] = useState<string | null>(null);

  const toggleSection = (title: string) => {
    setOpenSection((prev) => (prev === title ? null : title));
  };

  return (
    <div className="flex flex-col divide-y divide-neutral-800 border-t border-b border-neutral-800 my-6 lg:hidden">
      {FOOTER_SECTIONS.map((section) => {
        const isOpen = openSection === section.title;
        return (
          <div key={section.title} className="py-1">
            <button
              type="button"
              onClick={() => toggleSection(section.title)}
              className="w-full flex items-center justify-between py-3 text-left font-display text-[15px] font-semibold text-white tracking-wide"
              aria-expanded={isOpen}
            >
              <span>{section.title}</span>
              <ChevronDown
                className={cn(
                  'h-4 w-4 text-[#71717A] transition-transform duration-200',
                  isOpen && 'rotate-180 text-white'
                )}
              />
            </button>

            {isOpen && (
              <ul className="pb-4 pt-1 flex flex-col gap-2.5 font-body text-[13px] text-[#A1A1AA]">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="hover:text-white transition-colors inline-block py-1 text-[#D4D4D8]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default FooterAccordion;
