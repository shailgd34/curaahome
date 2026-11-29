import React from 'react';
import { FOOTER_CONTACT, FOOTER_SECTIONS } from '@/data/footerData';
import { Facebook, Instagram, Youtube, Mail, Phone, Clock, MapPin } from 'lucide-react';

export const FooterNavigation: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pt-12 pb-14 text-white">
      {/* Brand & Contact Column (Desktop: 5 cols) */}
      <div className="lg:col-span-5 flex flex-col gap-6">
        <div>
          <img
            src="/assets/brand/logo.webp"
            alt="Cüraa"
            className="h-8 w-auto object-contain"
          />
          <p className="mt-4 text-[13.5px] leading-relaxed text-[#A1A1AA] max-w-sm font-body">
            Cüraa transforms kitchens into stunning spaces, empowering home cooks with precision and innovation.
          </p>
        </div>

        {/* Social Links */}
        <div className="flex items-center gap-2.5">
          <a
            href={FOOTER_CONTACT.socials[0].href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Cüraa on Facebook"
            className="h-9 w-9 rounded-full bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 flex items-center justify-center text-white transition-colors focus-visible:ring-2 focus-visible:ring-brand"
          >
            <Facebook className="h-4 w-4" />
          </a>
          <a
            href={FOOTER_CONTACT.socials[1].href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Cüraa on Instagram"
            className="h-9 w-9 rounded-full bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 flex items-center justify-center text-white transition-colors focus-visible:ring-2 focus-visible:ring-brand"
          >
            <Instagram className="h-4 w-4" />
          </a>
          <a
            href={FOOTER_CONTACT.socials[2].href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Cüraa on YouTube"
            className="h-9 w-9 rounded-full bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 flex items-center justify-center text-white transition-colors focus-visible:ring-2 focus-visible:ring-brand"
          >
            <Youtube className="h-4 w-4" />
          </a>
        </div>

        {/* Get in touch section */}
        <div className="pt-2 flex flex-col gap-3 font-body text-[13px] text-[#D4D4D8]">
          <span className="font-heading text-[15px] font-semibold text-white tracking-wide uppercase">
            Get in touch
          </span>

          <a
            href={`mailto:${FOOTER_CONTACT.email}`}
            className="flex items-center gap-2.5 hover:text-white transition-colors underline-offset-2 hover:underline"
          >
            <Mail className="h-4 w-4 shrink-0 text-brand" />
            <span>{FOOTER_CONTACT.email}</span>
          </a>

          <div className="flex flex-col gap-1.5">
            {FOOTER_CONTACT.phones.map((phone) => (
              <a
                key={phone}
                href={`tel:${phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-2.5 hover:text-white transition-colors"
              >
                <Phone className="h-4 w-4 shrink-0 text-brand" />
                <span>{phone}</span>
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2.5 text-[#A1A1AA]">
            <Clock className="h-4 w-4 shrink-0 text-brand" />
            <span>{FOOTER_CONTACT.hours}</span>
          </div>

          <div className="flex items-start gap-2.5 text-[#A1A1AA] pt-1">
            <MapPin className="h-4 w-4 shrink-0 text-brand mt-0.5" />
            <div className="flex flex-col text-[12px] leading-relaxed max-w-xs">
              <span className="font-medium text-white">{FOOTER_CONTACT.companyName}</span>
              <span>{FOOTER_CONTACT.address}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Nav Columns (Desktop: 7 cols across Quick Links, Policies, Other) */}
      <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-8">
        {FOOTER_SECTIONS.map((section) => (
          <div key={section.title} className="flex flex-col gap-4">
            <h4 className="font-heading text-[15px] font-semibold text-white tracking-wide">
              {section.title}
            </h4>
            <ul className="flex flex-col gap-2.5 font-body text-[13px] text-[#A1A1AA]">
              {section.links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="hover:text-white transition-colors inline-block py-0.5"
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
  );
};

export default FooterNavigation;
