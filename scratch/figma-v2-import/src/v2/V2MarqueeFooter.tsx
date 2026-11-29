import React, { useState } from 'react';
import { ArrowUp, ArrowUpRight, Instagram, Facebook, Youtube, Sparkles, Mail, Phone, Clock, MapPin } from 'lucide-react';
import { cn } from '@/utils/cn';

export interface V2MarqueeFooterProps {
  className?: string;
}

export const V2MarqueeFooter: React.FC<V2MarqueeFooterProps> = ({ className }) => {
  const [isPaused, setIsPaused] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToHero = () => {
    const el = document.getElementById('hero') || document.getElementById('purchase');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      scrollToTop();
    }
  };

  const marqueeText = 'REAL COOKING. ✦ REAL TOOLS. ✦ YOUR EVERYDAY COOKING. ✦ TOOLS YOU\'LL LOVE USING. ✦ ';
  const repeatedText = Array(4).fill(marqueeText).join('');

  return (
    <footer
      className={cn(
        'w-full bg-[#0D0D0D] text-white overflow-hidden relative select-none',
        className
      )}
      aria-label="Cüraa Website Footer"
    >
      {/* ========================================================= */}
      {/* Architectural Background Grid & Subtle Ambient Glow */}
      {/* ========================================================= */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff07_1px,transparent_1px),linear-gradient(to_bottom,#ffffff07_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />
      <div className="absolute -top-40 right-1/4 w-96 h-96 bg-[#FF003C]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 left-10 w-80 h-80 bg-[#FF003C]/5 rounded-full blur-3xl pointer-events-none" />

      {/* ========================================================= */}
      {/* 1. Animated Full-Width Red Marquee with Pause on Hover */}
      {/* ========================================================= */}
      <div
        className="relative z-10 w-full bg-[#FF003C] text-white overflow-hidden select-none py-4 sm:py-5 border-y border-[#FF003C]"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div className="flex items-center">
          <div
            className={cn(
              'flex shrink-0 items-center whitespace-nowrap will-change-transform animate-marquee',
              isPaused && 'pause-animation'
            )}
          >
            <span className="font-heading font-extrabold text-2xl sm:text-3xl lg:text-4xl text-white tracking-normal uppercase leading-none">
              {repeatedText}
            </span>
          </div>

          <div
            aria-hidden="true"
            className={cn(
              'flex shrink-0 items-center whitespace-nowrap will-change-transform animate-marquee',
              isPaused && 'pause-animation'
            )}
          >
            <span className="font-heading font-extrabold text-2xl sm:text-3xl lg:text-4xl text-white tracking-normal uppercase leading-none">
              {repeatedText}
            </span>
          </div>
        </div>
      </div>

      {/* Main Container - 1440px Grid */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
        
        {/* ========================================================= */}
        {/* 2. Editorial Headline + Animated Shape & Circular Arrow */}
        {/* ========================================================= */}
        <div className="py-16 sm:py-24 border-b border-white/10 flex flex-col lg:flex-row lg:items-end justify-between gap-10">
          
          {/* Big Bold Font Statement */}
          <div className="relative">
            {/* Technical Coordinate Label */}
            <div className="flex items-center gap-2 text-[11px] font-mono text-[#888888] tracking-widest uppercase mb-4">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF003C] animate-ping" />
              <span>SYS.ARCH // MUMBAI DESIGN LABS</span>
              <span>•</span>
              <span>EST. 2024</span>
            </div>

            <h2 className="font-heading font-extrabold text-5xl sm:text-7xl lg:text-[96px] leading-[0.92] text-white tracking-tight">
              Good food.<br />
              <span className="text-[#FF003C]">Better tools.</span>
            </h2>
          </div>

          {/* Right Action: Animated Rotating Badge + Circular Arrow Button */}
          <div className="flex items-center gap-6 sm:gap-8 self-start lg:self-end shrink-0">
            
            {/* Cool Animated Rotating Geometric Badge */}
            <div className="relative h-20 w-20 sm:h-24 sm:w-24 flex items-center justify-center">
              {/* Spinning SVG Circular Ring */}
              <svg
                viewBox="0 0 100 100"
                className="w-full h-full animate-spin-slow select-none pointer-events-none"
              >
                <path
                  id="circlePath"
                  d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                  fill="transparent"
                />
                <text className="text-[9.5px] font-mono font-bold uppercase tracking-[0.22em] fill-white/60">
                  <textPath href="#circlePath" startOffset="0%">
                    ✦ REAL COOKING ✦ REAL TOOLS ✦ CÜRAA ✦
                  </textPath>
                </text>
              </svg>

              {/* Pulsing Red Center Sparkle Shape */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="h-7 w-7 rounded-full bg-[#FF003C]/20 flex items-center justify-center animate-pulse">
                  <Sparkles className="h-3.5 w-3.5 text-[#FF003C]" />
                </div>
              </div>
            </div>

            {/* Circular Arrow Button with Glow Ring */}
            <button
              type="button"
              onClick={scrollToHero}
              aria-label="Return to purchase section"
              className="group relative h-16 w-16 sm:h-20 sm:w-20 rounded-full border border-white/20 hover:border-[#FF003C] bg-white/5 hover:bg-[#FF003C] flex items-center justify-center transition-all duration-300 cursor-pointer shadow-2xl active:scale-95"
            >
              <ArrowUpRight className="h-7 w-7 sm:h-8 sm:w-8 text-white transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
              {/* Ambient pulsing ring */}
              <span className="absolute inset-0 rounded-full border border-[#FF003C]/30 animate-ping opacity-60 pointer-events-none" />
            </button>
          </div>
        </div>

        {/* ========================================================= */}
        {/* 3. Clean 4-Column Navigation Layout */}
        {/* ========================================================= */}
        <div className="py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-14 text-[14.5px] font-body text-[#AAAAAA]">
          
          {/* Column 1: Brand */}
          <div className="space-y-4">
            <a href="#v2" className="inline-block py-1">
              <img
                src="/assets/brand/logo-white.png"
                alt="Cüraa"
                className="h-[28px] w-auto object-contain select-none"
              />
            </a>
            <p className="text-[14px] leading-relaxed text-[#AAAAAA] max-w-xs">
              Reinventing modern kitchen appliances with commercial power, honest materials and timeless utility.
            </p>
            <div className="flex items-center gap-3 pt-2 text-white">
              <a
                href="https://www.instagram.com/curaahome"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="h-9 w-9 rounded-[8px] border border-white/15 bg-white/5 hover:border-[#FF003C] hover:bg-[#FF003C] flex items-center justify-center transition-all"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="https://www.facebook.com/curaahome"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="h-9 w-9 rounded-[8px] border border-white/15 bg-white/5 hover:border-[#FF003C] hover:bg-[#FF003C] flex items-center justify-center transition-all"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href="https://www.youtube.com/@Curaahome"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="h-9 w-9 rounded-[8px] border border-white/15 bg-white/5 hover:border-[#FF003C] hover:bg-[#FF003C] flex items-center justify-center transition-all"
              >
                <Youtube className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Explore */}
          <div className="space-y-4">
            <h4 className="font-heading font-extrabold text-[19px] sm:text-[20px] text-white tracking-tight">
              Explore
            </h4>
            <ul className="space-y-2.5">
              <li><a href="#hero" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="#story-reinvented" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#hero" className="hover:text-white transition-colors">Shop BlendLab Pro 2.0</a></li>
              <li><a href="mailto:support@curaahome.com" className="hover:text-white transition-colors">Contact Us</a></li>
              <li><a href="#usage" className="hover:text-white transition-colors">Culinary Journal &amp; Recipes</a></li>
            </ul>
          </div>

          {/* Column 3: Customer Care */}
          <div className="space-y-4">
            <h4 className="font-heading font-extrabold text-[19px] sm:text-[20px] text-white tracking-tight">
              Customer Care
            </h4>
            <ul className="space-y-2.5">
              <li><a href="#specs" className="hover:text-white transition-colors">Warranty Registration</a></li>
              <li><a href="#specs" className="hover:text-white transition-colors">Extended Warranty</a></li>
              <li><a href="#specs" className="hover:text-white transition-colors">User Manuals &amp; Guides</a></li>
              <li><a href="mailto:support@curaahome.com" className="hover:text-white transition-colors">Corporate &amp; Bulk Orders</a></li>
              <li><a href="mailto:support@curaahome.com" className="hover:text-white transition-colors">International Orders</a></li>
            </ul>
          </div>

          {/* Column 4: Contact Us */}
          <div className="space-y-4">
            <h4 className="font-heading font-extrabold text-[19px] sm:text-[20px] text-white tracking-tight">
              Contact Us
            </h4>
            <div className="space-y-2.5 text-[13.5px]">
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-[#FF003C] shrink-0" />
                <a href="mailto:support@curaahome.com" className="text-white hover:text-[#FF003C] transition-colors">
                  support@curaahome.com
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-[#FF003C] shrink-0" />
                <a href="tel:+918655478726" className="text-white hover:text-[#FF003C] transition-colors">
                  +91 86554 78726
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 text-[#FF003C] shrink-0" />
                <span className="text-[#888888]">Mon–Sat: 9:30 AM – 6:30 PM IST</span>
              </div>
              <div className="pt-1.5 flex items-start gap-2.5 text-xs text-[#888888]">
                <MapPin className="h-4 w-4 text-[#FF003C] shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <p className="font-semibold text-white">Mojojojo Creators Private Limited</p>
                  <p className="leading-relaxed">901-B Block, 9th Floor, Fortune Terraces, New Link Road, Opposite Citi Mall, Andheri West, Mumbai - 400053</p>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* ========================================================= */}
        {/* 4. Oversized Brand Signature in Primary Red #FF003C */}
        {/* ========================================================= */}
        <div className="py-14 sm:py-20 flex justify-center items-center border-t border-white/10 overflow-hidden relative">
          <div className="w-full flex justify-center">
            <img
              src="/assets/brand/logo.webp"
              alt="Cüraa Brand Signature"
              className="w-[88%] max-w-[1100px] h-auto object-contain filter drop-shadow-[0_0_50px_rgba(255,0,60,0.3)] select-none pointer-events-none"
            />
          </div>
        </div>

        {/* ========================================================= */}
        {/* 5. Minimal Bottom Bar with Policy Links */}
        {/* ========================================================= */}
        <div className="py-6 pb-24 border-t border-white/10 flex flex-col lg:flex-row items-center justify-between gap-4 text-[12.5px] text-[#888888] font-body">
          <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-6">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF003C]" />
              <span>Made with love for modern Indian kitchens.</span>
            </div>

            {/* Privacy Policy, Terms of Service, Shipping Policy Links Moved Below */}
            <div className="flex items-center gap-x-3 text-xs text-[#AAAAAA]">
              <a href="#v2" className="hover:text-white transition-colors">Privacy Policy</a>
              <span className="text-white/30">•</span>
              <a href="#v2" className="hover:text-white transition-colors">Terms of Service</a>
              <span className="text-white/30">•</span>
              <a href="#v2" className="hover:text-white transition-colors">Shipping Policy</a>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <span>© 2026 Mojojojo Creators Private Limited. All rights reserved.</span>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex items-center gap-1.5 text-white hover:text-[#FF003C] transition-colors cursor-pointer group"
            >
              <span>Back to top</span>
              <ArrowUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default V2MarqueeFooter;
