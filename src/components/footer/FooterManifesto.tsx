import React from 'react';
import FooterClock from './FooterClock';
import { ArrowUpRight, MessageSquare, Zap } from 'lucide-react';

export const FooterManifesto: React.FC = () => {
  return (
    <div className="py-12 sm:py-16 lg:py-20 border-b border-neutral-800/80">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Left Column: Big Editorial Statement */}
        <div className="lg:col-span-7 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="h-1.5 w-1.5 rounded-full bg-brand" />
              <span className="font-mono text-[11px] tracking-widest text-[#A1A1AA] uppercase">
                // ARCHITECTURAL CULINARY HARDWARE
              </span>
            </div>

            <h2 className="font-display text-[32px] sm:text-[44px] lg:text-[54px] font-semibold text-white tracking-tight leading-[1.08]">
              Redefining culinary precision for Indian kitchens<span className="text-brand">.</span>
            </h2>

            <p className="mt-5 text-[15px] sm:text-[16px] leading-relaxed text-[#A1A1AA] max-w-xl font-body">
              Co-created with Chef Sanjyot Keer. Engineered with 1200W commercial-grade copper torque, 
              22,000 RPM vortex velocity, and surgical SUS304 steel to bring professional cooking standards home.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3 text-[12px] font-mono text-neutral-400">
            <span className="px-3 py-1 rounded-full bg-neutral-900 border border-neutral-800 flex items-center gap-1.5">
              <Zap className="h-3 w-3 text-brand" />
              1200W PURE COPPER TORQUE
            </span>
            <span className="px-3 py-1 rounded-full bg-neutral-900 border border-neutral-800">
              SUS304 SURGICAL STEEL
            </span>
            <span className="px-3 py-1 rounded-full bg-neutral-900 border border-neutral-800">
              EASTMAN TRITAN JARS
            </span>
          </div>
        </div>

        {/* Right Column: Architectural Live Hub & Direct Contact */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="p-6 sm:p-7 rounded-2xl bg-neutral-900/60 border border-neutral-800 flex flex-col justify-between">
            <div className="flex items-center justify-between pb-5 border-b border-neutral-800">
              <span className="font-body text-[12px] font-medium text-neutral-400">
                HEADQUARTERS
              </span>
              <FooterClock />
            </div>

            <div className="pt-5">
              <h4 className="font-display text-[18px] sm:text-[20px] font-semibold text-white">
                Have questions before ordering?
              </h4>
              <p className="mt-1.5 font-body text-[13px] text-[#A1A1AA] leading-relaxed">
                Connect with our in-house culinary specialists for live demonstrations, recipe pairing, or warranty support.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <a
                  href="https://wa.me/918655478726"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand hover:bg-[#E00035] text-white font-body text-[13px] font-semibold transition-all duration-150 shadow-sm active:scale-95"
                >
                  <MessageSquare className="h-4 w-4" />
                  <span>Chat on WhatsApp</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-80" />
                </a>

                <a
                  href="tel:+918655478726"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-neutral-800 hover:bg-neutral-700 border border-neutral-700/80 text-white font-body text-[13px] font-medium transition-colors"
                >
                  <span>+91 8655478726</span>
                </a>
              </div>
            </div>
          </div>

          <div className="px-4 py-3 rounded-xl bg-neutral-900/40 border border-neutral-800/80 flex items-center justify-between text-[11px] font-mono text-neutral-400">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              <span>DISPATCH: UNDER 24 HOURS</span>
            </div>
            <span>PAN-INDIA • 19,000+ PIN CODES</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FooterManifesto;
