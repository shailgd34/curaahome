import React, { useState } from 'react';
import { Star, Check, Sparkle } from 'lucide-react';
import { MARQUEE_PHRASES } from '@/data/footerData';

export const DirectionB: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'photos'>('all');

  return (
    <div className="w-full bg-[#F8F6F2] text-carbon">
      {/* ─────────────────────────────────────────────────────────────
          DIRECTION B: CUSTOMER REVIEWS (BOLD BRAND-LED)
      ───────────────────────────────────────────────────────────── */}
      <section className="w-full bg-[#F8F6F2] py-16 sm:py-20 lg:py-24 border-t border-neutral-300/80">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 md:px-10 xl:px-[70px]">
          {/* Main Section Heading */}
          <div className="mb-12 sm:mb-16">
            <h2 className="font-display text-[40px] sm:text-[46px] font-semibold text-carbon tracking-tight leading-none">
              Real Kitchens. Real Feedback<span className="text-brand">.</span>
            </h2>
          </div>

          {/* 12-Column Asymmetric Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Rating Summary (4 Columns) */}
            <div className="lg:col-span-4 flex flex-col justify-between">
              <div>
                <div className="flex items-baseline gap-2">
                  <span className="font-display text-[70px] sm:text-[76px] font-bold text-carbon leading-none">
                    4.9
                  </span>
                  <div className="flex flex-col">
                    <div className="flex items-center gap-1 text-brand">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-brand text-brand" />
                      ))}
                    </div>
                    <span className="font-body text-[13px] text-neutral-500 mt-1">
                      out of 5.0
                    </span>
                  </div>
                </div>

                <p className="mt-4 font-body text-[15px] sm:text-[16px] text-neutral-600 leading-relaxed">
                  106 verified owners sharing real blending performance across India.
                </p>

                {/* Rating Distribution Bars */}
                <div className="mt-8 flex flex-col gap-2.5 max-w-xs">
                  <div className="flex items-center gap-3 font-body text-[14px]">
                    <span className="w-12 text-neutral-700 font-semibold shrink-0">5 star</span>
                    <div className="flex-1 h-2 bg-neutral-200/80 rounded-full overflow-hidden">
                      <div className="h-full bg-brand rounded-full w-[98%]" />
                    </div>
                    <span className="w-8 text-right font-semibold text-neutral-700 shrink-0">104</span>
                  </div>
                  <div className="flex items-center gap-3 font-body text-[14px]">
                    <span className="w-12 text-neutral-700 font-semibold shrink-0">4 star</span>
                    <div className="flex-1 h-2 bg-neutral-200/80 rounded-full overflow-hidden">
                      <div className="h-full bg-brand rounded-full w-[2%]" />
                    </div>
                    <span className="w-8 text-right font-semibold text-neutral-700 shrink-0">2</span>
                  </div>
                  <div className="flex items-center gap-3 font-body text-[14px]">
                    <span className="w-12 text-neutral-400 shrink-0">3 star</span>
                    <div className="flex-1 h-2 bg-neutral-200/80 rounded-full overflow-hidden" />
                    <span className="w-8 text-right text-neutral-400 shrink-0">0</span>
                  </div>
                  <div className="flex items-center gap-3 font-body text-[14px]">
                    <span className="w-12 text-neutral-400 shrink-0">2 star</span>
                    <div className="flex-1 h-2 bg-neutral-200/80 rounded-full overflow-hidden" />
                    <span className="w-8 text-right text-neutral-400 shrink-0">0</span>
                  </div>
                  <div className="flex items-center gap-3 font-body text-[14px]">
                    <span className="w-12 text-neutral-400 shrink-0">1 star</span>
                    <div className="flex-1 h-2 bg-neutral-200/80 rounded-full overflow-hidden" />
                    <span className="w-8 text-right text-neutral-400 shrink-0">0</span>
                  </div>
                </div>

                {/* Write a Review Button */}
                <div className="mt-10">
                  <button
                    type="button"
                    className="w-full sm:w-auto px-8 py-3.5 rounded-lg bg-carbon text-white font-body text-[15px] font-semibold hover:bg-black transition-colors"
                  >
                    Write a Review
                  </button>
                </div>
              </div>
            </div>

            {/* Right Customer Reviews List (8 Columns) */}
            <div className="lg:col-span-8 flex flex-col">
              {/* Text-based Filter Bar */}
              <div className="flex items-center justify-between pb-4 border-b border-neutral-300/80 mb-2">
                <div className="flex items-center gap-8 font-body text-[16px]">
                  <button
                    type="button"
                    onClick={() => setFilter('all')}
                    className={`pb-1 font-semibold transition-colors ${
                      filter === 'all'
                        ? 'text-carbon border-b-2 border-brand'
                        : 'text-neutral-500 hover:text-carbon'
                    }`}
                  >
                    All Reviews (106)
                  </button>
                  <button
                    type="button"
                    onClick={() => setFilter('photos')}
                    className={`pb-1 font-semibold transition-colors ${
                      filter === 'photos'
                        ? 'text-carbon border-b-2 border-brand'
                        : 'text-neutral-500 hover:text-carbon'
                    }`}
                  >
                    With Photos (42)
                  </button>
                </div>
              </div>

              {/* Review 1 */}
              <article className="py-8 border-b border-neutral-300/80">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-1 text-brand">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-brand text-brand" />
                    ))}
                  </div>
                  <div className="flex items-center gap-2 text-[14px] font-body text-neutral-500">
                    <span className="font-semibold text-carbon">Pravin Jagale</span>
                    <span>•</span>
                    <span className="inline-flex items-center gap-1 text-emerald-700 font-medium">
                      <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                      Verified Buyer
                    </span>
                  </div>
                </div>

                <h3 className="font-display text-[22px] font-bold text-carbon tracking-tight">
                  "Absolutely loving my BlendLabPro 2.0!"
                </h3>
                <p className="mt-3 font-body text-[16.5px] leading-relaxed text-neutral-700 max-w-2xl">
                  The red colour looks stylish and premium. The 1200W motor grinds anything into a silky smooth texture in seconds. Chef Sanjyot Keer’s design is truly remarkable for daily Indian cooking.
                </p>

                {/* Customer Photos */}
                <div className="flex items-center gap-3 mt-4">
                  <div className="h-16 w-16 rounded-lg overflow-hidden border border-neutral-300/80">
                    <img
                      src="/assets/reviews/imgi_39_034d1e6f-35bf-4e1c-87be-a64870e79ead_1_thumbnail.webp"
                      alt="Customer review photo"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="h-16 w-16 rounded-lg overflow-hidden border border-neutral-300/80">
                    <img
                      src="/assets/reviews/imgi_43_5073fcb2-a0ad-4dc7-b6b9-048935325b0f_0_thumbnail.webp"
                      alt="Customer review photo"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              </article>

              {/* Review 2 */}
              <article className="py-8 border-b border-neutral-300/80">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-1 text-brand">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-brand text-brand" />
                    ))}
                  </div>
                  <div className="flex items-center gap-2 text-[14px] font-body text-neutral-500">
                    <span className="font-semibold text-carbon">Poonam Kadhal</span>
                    <span>•</span>
                    <span className="inline-flex items-center gap-1 text-emerald-700 font-medium">
                      <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                      Verified Buyer
                    </span>
                  </div>
                </div>

                <h3 className="font-display text-[22px] font-bold text-carbon tracking-tight">
                  "It's superb product."
                </h3>
                <p className="mt-3 font-body text-[16.5px] leading-relaxed text-neutral-700 max-w-2xl">
                  Thank you so much for wonderful grinder. Hope to create many more delicious recipes everyday with this beast. Effortless cleaning and zero countertop vibration.
                </p>
              </article>

              {/* Review 3 */}
              <article className="py-8 border-b border-neutral-300/80">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-1 text-brand">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-brand text-brand" />
                    ))}
                  </div>
                  <div className="flex items-center gap-2 text-[14px] font-body text-neutral-500">
                    <span className="font-semibold text-carbon">Rukmini Rai</span>
                    <span>•</span>
                    <span className="inline-flex items-center gap-1 text-emerald-700 font-medium">
                      <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                      Verified Buyer
                    </span>
                  </div>
                </div>

                <h3 className="font-display text-[22px] font-bold text-carbon tracking-tight">
                  "One of the best blender ever"
                </h3>
                <p className="mt-3 font-body text-[16.5px] leading-relaxed text-neutral-700 max-w-2xl">
                  Grinds turmeric and dry spices like a breeze. Truly professional grade vortex velocity without heating up the ingredients.
                </p>

                <div className="flex items-center gap-3 mt-4">
                  <div className="h-16 w-16 rounded-lg overflow-hidden border border-neutral-300/80">
                    <img
                      src="/assets/reviews/imgi_43_5073fcb2-a0ad-4dc7-b6b9-048935325b0f_0_thumbnail.webp"
                      alt="Customer review photo"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              </article>

              {/* Load More Action */}
              <div className="pt-8">
                <button
                  type="button"
                  className="px-6 py-3 rounded-lg border border-neutral-400 bg-white hover:bg-neutral-50 text-carbon font-body text-[15px] font-medium transition-colors"
                >
                  Load More Reviews (103 Remaining)
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          DIRECTION B: FOOTER (CHARCOAL MARQUEE + ALL-RED FOOTER)
      ───────────────────────────────────────────────────────────── */}
      {/* 1. Charcoal Marquee */}
      <div className="w-full bg-[#141414] text-white overflow-hidden py-6 select-none border-b border-neutral-800">
        <div className="flex items-center">
          <div className="flex shrink-0 items-center gap-12 whitespace-nowrap animate-marquee">
            {[...MARQUEE_PHRASES, ...MARQUEE_PHRASES].map((phrase, idx) => (
              <div key={idx} className="flex items-center gap-12">
                <span className="font-display text-[40px] sm:text-[48px] font-semibold text-white tracking-tight uppercase">
                  {phrase}
                </span>
                <Sparkle className="h-5 w-5 fill-brand text-brand shrink-0" />
              </div>
            ))}
          </div>
          <div aria-hidden="true" className="flex shrink-0 items-center gap-12 whitespace-nowrap animate-marquee">
            {[...MARQUEE_PHRASES, ...MARQUEE_PHRASES].map((phrase, idx) => (
              <div key={`dup-${idx}`} className="flex items-center gap-12">
                <span className="font-display text-[40px] sm:text-[48px] font-semibold text-white tracking-tight uppercase">
                  {phrase}
                </span>
                <Sparkle className="h-5 w-5 fill-brand text-brand shrink-0" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 2. Main Red Footer (3-Column Asymmetric) */}
      <footer className="w-full bg-brand text-white pt-16 sm:pt-20 pb-12 select-none">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 md:px-10 xl:px-[70px]">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-white/20">
            {/* Col 1: Brand & Founder Story (5.5 cols) */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <img
                  src="/assets/brand/logo-white.png"
                  alt="Cüraa"
                  className="h-8 w-auto object-contain brightness-0 invert"
                />
                <h3 className="mt-6 font-display text-[26px] sm:text-[30px] font-semibold text-white leading-snug">
                  Real cooking. Real tools.
                </h3>
                <p className="mt-3 font-body text-[16px] leading-relaxed text-white/90 max-w-md">
                  Co-created with Chef Sanjyot Keer. Engineered specifically for Indian ingredients—extracting micro-nutrients without heat, vibration, or compromise.
                </p>

                <div className="mt-6 flex items-center gap-6 font-body text-[15px] font-medium text-white/90">
                  <a href="https://instagram.com/curaahome" target="_blank" rel="noreferrer" className="hover:text-white underline underline-offset-4">
                    Instagram ↗
                  </a>
                  <a href="https://youtube.com/@Curaahome" target="_blank" rel="noreferrer" className="hover:text-white underline underline-offset-4">
                    YouTube ↗
                  </a>
                  <a href="https://facebook.com/curaahome" target="_blank" rel="noreferrer" className="hover:text-white underline underline-offset-4">
                    Facebook ↗
                  </a>
                </div>
              </div>

              <div className="mt-8 font-body text-[14.5px] text-white/85">
                <p className="font-semibold text-white">Mojojojo Creators Private Limited</p>
                <p className="text-[13px] text-white/75 mt-0.5">Andheri West, Mumbai, Maharashtra - 400053</p>
              </div>
            </div>

            {/* Col 2: Direct Links (3.5 cols) */}
            <div className="lg:col-span-4 flex flex-col">
              <h4 className="font-display text-[22px] font-semibold text-white tracking-wide mb-6">
                Navigation
              </h4>
              <ul className="flex flex-col gap-3 font-body text-[16px] text-white/85">
                <li><a href="/" className="hover:text-white transition-colors">Home</a></li>
                <li><a href="/collections/all" className="hover:text-white transition-colors">BlendLab Pro 2.0</a></li>
                <li><a href="/pages/about-us" className="hover:text-white transition-colors">About Cüraa & Chef Sanjyot Keer</a></li>
                <li><a href="/pages/warranty-registration" className="hover:text-white transition-colors">Warranty Registration</a></li>
                <li><a href="/products/extended-warranty" className="hover:text-white transition-colors">Extended Warranty</a></li>
                <li><a href="/pages/contact-us" className="hover:text-white transition-colors">Contact Support</a></li>
              </ul>
            </div>

            {/* Col 3: Customer Care & Policies (3 cols) */}
            <div className="lg:col-span-3 flex flex-col">
              <h4 className="font-display text-[22px] font-semibold text-white tracking-wide mb-6">
                Customer Care & Policies
              </h4>
              <div className="font-body text-[15px] text-white/90 mb-5">
                <a href="mailto:support@curaahome.com" className="block hover:underline font-semibold text-white">
                  support@curaahome.com
                </a>
                <a href="tel:+918655478726" className="block hover:underline mt-1">
                  +91 8655478726
                </a>
              </div>
              <ul className="flex flex-col gap-2.5 font-body text-[15px] text-white/80">
                <li><a href="/pages/warranty-policy" className="hover:text-white">2-Year Doorstep Warranty</a></li>
                <li><a href="/policies/refund-policy" className="hover:text-white">7-Day Return Policy</a></li>
                <li><a href="/policies/shipping-policy" className="hover:text-white">Shipping & Delivery</a></li>
                <li><a href="/policies/terms-of-service" className="hover:text-white">Terms of Use</a></li>
                <li><a href="/policies/privacy-policy" className="hover:text-white">Privacy Policy</a></li>
              </ul>
            </div>
          </div>

          {/* Monumental Reversed Cüraa Wordmark */}
          <div className="pt-12 pb-8 flex justify-center">
            <img
              src="/assets/brand/logo-white.png"
              alt="Cüraa"
              className="w-full max-w-[420px] sm:max-w-[640px] md:max-w-[800px] lg:max-w-[960px] h-auto object-contain opacity-95 select-none pointer-events-none brightness-0 invert"
            />
          </div>

          {/* Bottom Bar */}
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 font-body text-[13px] text-white/80 border-t border-white/20">
            <div>
              <span>Made with ❤️ for Indian Modern Kitchens</span>
            </div>
            <div>
              <span>© 2026 Mojojojo Creators Private Limited. All rights reserved.</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default DirectionB;
