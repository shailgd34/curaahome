import React from 'react';
import { Quote } from 'lucide-react';

export const FooterFounderInfo: React.FC = () => {
  return (
    <div className="py-12 sm:py-16 border-t border-b border-neutral-800 text-white">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left: Editorial Statement Pull-Quote */}
        <div className="lg:col-span-8 flex items-start gap-4 sm:gap-6">
          <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-xl bg-neutral-900 border border-neutral-800 text-brand flex items-center justify-center shrink-0 mt-1">
            <Quote className="h-5 w-5 fill-brand/20 text-brand" />
          </div>

          <div>
            <blockquote className="font-heading text-[20px] sm:text-[24px] lg:text-[28px] font-medium text-white tracking-tight leading-snug">
              "We didn't just design another mixer grinder. We engineered the appliance I always wished I had in professional kitchens—reliable torque, surgical extraction, and effortless cleaning."
            </blockquote>
            <p className="mt-4 font-body text-[13.5px] leading-relaxed text-[#A1A1AA] max-w-2xl">
              Chef Sanjyot Keer, founder of Your Food Lab and co-founder of Cüraa, is redefining Indian cooking through innovation, culinary storytelling, and chef-first design—bringing thoughtfully crafted kitchen essentials to over three lakh households across India.
            </p>
          </div>
        </div>

        {/* Right: Author Signoff Card */}
        <div className="lg:col-span-4 flex flex-col justify-center sm:border-l sm:border-neutral-800 sm:pl-8 lg:pl-10">
          <div className="flex flex-col">
            <span className="font-body text-[11px] text-neutral-500 uppercase tracking-widest mb-1.5">
              CO-CREATOR & CHEF
            </span>
            <h3 className="font-heading text-[26px] sm:text-[30px] font-semibold text-white tracking-normal">
              Sanjyot Keer
            </h3>
            <span className="font-body text-[13px] font-semibold text-brand tracking-wide mt-0.5">
              Founder, Your Food Lab & Co-Founder, Cüraa
            </span>

            <div className="mt-4 pt-4 border-t border-neutral-800 flex items-center gap-2">
              <span className="px-2.5 py-1 rounded bg-neutral-900 border border-neutral-800 font-body text-[11px] text-neutral-400">
                100% CHEF-TESTED
              </span>
              <span className="px-2.5 py-1 rounded bg-neutral-900 border border-neutral-800 font-body text-[11px] text-neutral-400">
                MUMBAI, IN
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FooterFounderInfo;
