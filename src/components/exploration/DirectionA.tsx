import React, { useState } from 'react';
import { Star, Check, Sparkle } from 'lucide-react';
import { MARQUEE_PHRASES } from '@/data/footerData';

export const DirectionA: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'photos'>('all');
  const [isBioExpanded, setIsBioExpanded] = useState(false);

  return (
    <div className="w-full bg-white text-carbon">
      {/* ─────────────────────────────────────────────────────────────
          DIRECTION A: CUSTOMER REVIEWS (MINIMAL EDITORIAL)
      ───────────────────────────────────────────────────────────── */}
      <section className="w-full bg-white py-16 sm:py-20 lg:py-24 border-t border-neutral-200">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 md:px-10 xl:px-[70px]">
          {/* Main Section Heading */}
          <div className="mb-12 sm:mb-16">
            <h2 className="font-display text-[38px] sm:text-[44px] font-semibold text-carbon tracking-tight leading-none">
              Customer Reviews
            </h2>
          </div>

          {/* 12-Column Asymmetric Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Rating Summary (4 Columns) - Open, No Cards */}
            <div className="lg:col-span-4 flex flex-col">
              <div className="flex items-baseline gap-3">
                <span className="font-display text-[64px] sm:text-[72px] font-bold text-carbon leading-none">
                  4.9
                </span>
                <span className="font-body text-[18px] text-neutral-400 font-normal">
                  / 5.0
                </span>
              </div>

              {/* 5 Stars */}
              <div className="flex items-center gap-1.5 mt-3 text-brand">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-brand text-brand" />
                ))}
              </div>

              <p className="mt-3 font-body text-[15px] sm:text-[16px] text-neutral-500">
                Based on 106 verified product reviews
              </p>

              {/* Compact Minimal Rating Distribution */}
              <div className="mt-8 flex flex-col gap-2.5 max-w-xs">
                <div className="flex items-center gap-3 font-body text-[14px]">
                  <span className="w-12 text-neutral-600 font-medium shrink-0">5 star</span>
                  <div className="flex-1 h-1.5 bg-neutral-100 rounded-full overflow-hidden">
                    <div className="h-full bg-brand rounded-full w-[98%]" />
                  </div>
                  <span className="w-8 text-right font-medium text-neutral-500 shrink-0">104</span>
                </div>
                <div className="flex items-center gap-3 font-body text-[14px]">
                  <span className="w-12 text-neutral-600 font-medium shrink-0">4 star</span>
                  <div className="flex-1 h-1.5 bg-neutral-100 rounded-full overflow-hidden">
                    <div className="h-full bg-brand rounded-full w-[2%]" />
                  </div>
                  <span className="w-8 text-right font-medium text-neutral-500 shrink-0">2</span>
                </div>
                <div className="flex items-center gap-3 font-body text-[14px]">
                  <span className="w-12 text-neutral-400 shrink-0">3 star</span>
                  <div className="flex-1 h-1.5 bg-neutral-100 rounded-full overflow-hidden" />
                  <span className="w-8 text-right text-neutral-400 shrink-0">0</span>
                </div>
                <div className="flex items-center gap-3 font-body text-[14px]">
                  <span className="w-12 text-neutral-400 shrink-0">2 star</span>
                  <div className="flex-1 h-1.5 bg-neutral-100 rounded-full overflow-hidden" />
                  <span className="w-8 text-right text-neutral-400 shrink-0">0</span>
                </div>
                <div className="flex items-center gap-3 font-body text-[14px]">
                  <span className="w-12 text-neutral-400 shrink-0">1 star</span>
                  <div className="flex-1 h-1.5 bg-neutral-100 rounded-full overflow-hidden" />
                  <span className="w-8 text-right text-neutral-400 shrink-0">0</span>
                </div>
              </div>

              {/* Write a Review Button */}
              <div className="mt-10">
                <button
                  type="button"
                  className="px-7 py-3.5 rounded-none border border-carbon bg-carbon text-white font-body text-[15px] font-semibold hover:bg-neutral-800 transition-colors"
                >
                  Write a Review
                </button>
              </div>
            </div>

            {/* Right Customer Reviews List (8 Columns) - Vertical Editorial List */}
            <div className="lg:col-span-8 flex flex-col">
              {/* Text-based Filter Bar */}
              <div className="flex items-center justify-between pb-4 border-b border-neutral-200 mb-2">
                <div className="flex items-center gap-8 font-body text-[16px]">
                  <button
                    type="button"
                    onClick={() => setFilter('all')}
                    className={`pb-1 font-semibold transition-colors ${
                      filter === 'all'
                        ? 'text-brand border-b-2 border-brand'
                        : 'text-neutral-500 hover:text-carbon'
                    }`}
                  >
                    All reviews (106)
                  </button>
                  <button
                    type="button"
                    onClick={() => setFilter('photos')}
                    className={`pb-1 font-semibold transition-colors ${
                      filter === 'photos'
                        ? 'text-brand border-b-2 border-brand'
                        : 'text-neutral-500 hover:text-carbon'
                    }`}
                  >
                    With photos (42)
                  </button>
                </div>

                <span className="font-body text-[14px] text-neutral-400">
                  Showing 3 of 106 reviews
                </span>
              </div>

              {/* Review 1 */}
              <article className="py-8 border-b border-neutral-200">
                <div className="flex items-center gap-1 text-brand mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-brand text-brand" />
                  ))}
                </div>
                <h3 className="font-display text-[22px] font-semibold text-carbon tracking-tight">
                  Absolutely loving my BlendLabPro 2.0!
                </h3>
                <p className="mt-3 font-body text-[16.5px] leading-relaxed text-neutral-700 max-w-2xl">
                  The red colour looks stylish and premium. The 1200W motor grinds anything into a silky smooth texture in seconds. Chef Sanjyot Keer’s design is truly remarkable for daily Indian cooking.
                </p>

                {/* Customer Photos */}
                <div className="flex items-center gap-3 mt-4">
                  <div className="h-16 w-16 rounded-md overflow-hidden border border-neutral-200">
                    <img
                      src="/assets/reviews/imgi_39_034d1e6f-35bf-4e1c-87be-a64870e79ead_1_thumbnail.webp"
                      alt="Customer review photo"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="h-16 w-16 rounded-md overflow-hidden border border-neutral-200">
                    <img
                      src="/assets/reviews/imgi_43_5073fcb2-a0ad-4dc7-b6b9-048935325b0f_0_thumbnail.webp"
                      alt="Customer review photo"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>

                {/* Author Info */}
                <div className="flex items-center gap-3 mt-4 text-[14.5px] font-body text-neutral-500">
                  <span className="font-medium text-carbon">Pravin Jagale</span>
                  <span>•</span>
                  <span className="inline-flex items-center gap-1 text-emerald-700 font-medium">
                    <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                    Verified Buyer
                  </span>
                </div>
              </article>

              {/* Review 2 */}
              <article className="py-8 border-b border-neutral-200">
                <div className="flex items-center gap-1 text-brand mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-brand text-brand" />
                  ))}
                </div>
                <h3 className="font-display text-[22px] font-semibold text-carbon tracking-tight">
                  It's superb product.
                </h3>
                <p className="mt-3 font-body text-[16.5px] leading-relaxed text-neutral-700 max-w-2xl">
                  Thank you so much for wonderful grinder. Hope to create many more delicious recipes everyday with this beast. Effortless cleaning and zero countertop vibration.
                </p>
                <div className="flex items-center gap-3 mt-4 text-[14.5px] font-body text-neutral-500">
                  <span className="font-medium text-carbon">Poonam Kadhal</span>
                  <span>•</span>
                  <span className="inline-flex items-center gap-1 text-emerald-700 font-medium">
                    <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                    Verified Buyer
                  </span>
                </div>
              </article>

              {/* Review 3 */}
              <article className="py-8 border-b border-neutral-200">
                <div className="flex items-center gap-1 text-brand mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-brand text-brand" />
                  ))}
                </div>
                <h3 className="font-display text-[22px] font-semibold text-carbon tracking-tight">
                  One of the best blender ever
                </h3>
                <p className="mt-3 font-body text-[16.5px] leading-relaxed text-neutral-700 max-w-2xl">
                  Grinds turmeric and dry spices like a breeze. Truly professional grade vortex velocity without heating up the ingredients.
                </p>

                <div className="flex items-center gap-3 mt-4">
                  <div className="h-16 w-16 rounded-md overflow-hidden border border-neutral-200">
                    <img
                      src="/assets/reviews/imgi_43_5073fcb2-a0ad-4dc7-b6b9-048935325b0f_0_thumbnail.webp"
                      alt="Customer review photo"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>

                <div className="flex items-center gap-3 mt-4 text-[14.5px] font-body text-neutral-500">
                  <span className="font-medium text-carbon">Rukmini Rai</span>
                  <span>•</span>
                  <span className="inline-flex items-center gap-1 text-emerald-700 font-medium">
                    <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                    Verified Buyer
                  </span>
                </div>
              </article>

              {/* Load More Action */}
              <div className="pt-8">
                <button
                  type="button"
                  className="font-body text-[15px] font-semibold text-carbon hover:text-brand transition-colors underline underline-offset-4"
                >
                  Load more reviews (103 remaining) ↓
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          DIRECTION A: FOOTER (CHARCOAL MARQUEE + ALL-RED FOOTER)
      ───────────────────────────────────────────────────────────── */}
      {/* 1. Charcoal Marquee with Large Clash Display Typography */}
      <div className="w-full bg-[#111111] text-white overflow-hidden py-6 select-none border-b border-neutral-800">
        <div className="flex items-center">
          <div className="flex shrink-0 items-center gap-12 whitespace-nowrap animate-marquee">
            {[...MARQUEE_PHRASES, ...MARQUEE_PHRASES].map((phrase, idx) => (
              <div key={idx} className="flex items-center gap-12">
                <span className="font-display text-[38px] sm:text-[44px] font-semibold text-white tracking-tight uppercase">
                  {phrase}
                </span>
                <Sparkle className="h-5 w-5 fill-brand text-brand shrink-0" />
              </div>
            ))}
          </div>
          <div aria-hidden="true" className="flex shrink-0 items-center gap-12 whitespace-nowrap animate-marquee">
            {[...MARQUEE_PHRASES, ...MARQUEE_PHRASES].map((phrase, idx) => (
              <div key={`dup-${idx}`} className="flex items-center gap-12">
                <span className="font-display text-[38px] sm:text-[44px] font-semibold text-white tracking-tight uppercase">
                  {phrase}
                </span>
                <Sparkle className="h-5 w-5 fill-brand text-brand shrink-0" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 2. Main Open Red Footer */}
      <footer className="w-full bg-brand text-white pt-16 sm:pt-20 pb-12 select-none">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 md:px-10 xl:px-[70px]">
          {/* 4 Open Columns */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-10 pb-16 border-b border-white/20">
            {/* Col 1: Brand & Contact (4 cols) */}
            <div className="lg:col-span-4 flex flex-col justify-between">
              <div>
                <img
                  src="/assets/brand/logo-white.png"
                  alt="Cüraa"
                  className="h-8 w-auto object-contain brightness-0 invert"
                />
                <p className="mt-5 font-body text-[16px] leading-relaxed text-white/90 max-w-sm">
                  Cüraa transforms kitchens into stunning culinary spaces, empowering home cooks with commercial-grade precision and chef-first design.
                </p>

                {/* Natural text links for social */}
                <div className="mt-6 flex items-center gap-6 font-body text-[15px] font-medium text-white/85">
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

              {/* Direct Support Contacts */}
              <div className="mt-8 font-body text-[15px] text-white/90 flex flex-col gap-1.5">
                <a href="mailto:support@curaahome.com" className="hover:underline font-medium text-white">
                  support@curaahome.com
                </a>
                <a href="tel:+918655478726" className="hover:underline">
                  +91 8655478726 / +91 7948223620
                </a>
                <span className="text-white/75 text-[14px]">Mon–Sun, 10:00 AM – 6:00 PM IST</span>
              </div>
            </div>

            {/* Col 2: Explore (2.5 cols) */}
            <div className="lg:col-span-3 flex flex-col">
              <h4 className="font-display text-[22px] font-semibold text-white tracking-wide mb-6">
                Explore
              </h4>
              <ul className="flex flex-col gap-3.5 font-body text-[16px] text-white/85">
                <li><a href="/" className="hover:text-white transition-colors">Home</a></li>
                <li><a href="/pages/about-us" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="/collections/all" className="hover:text-white transition-colors">Shop Now</a></li>
                <li><a href="/pages/contact-us" className="hover:text-white transition-colors">Contact us</a></li>
                <li><a href="/blogs/news" className="hover:text-white transition-colors">Recipes & Blog</a></li>
              </ul>
            </div>

            {/* Col 3: Customer Care (2.5 cols) */}
            <div className="lg:col-span-2 flex flex-col">
              <h4 className="font-display text-[22px] font-semibold text-white tracking-wide mb-6">
                Customer Care
              </h4>
              <ul className="flex flex-col gap-3.5 font-body text-[16px] text-white/85">
                <li><a href="/pages/warranty-registration" className="hover:text-white transition-colors">Warranty Registration</a></li>
                <li><a href="/products/extended-warranty" className="hover:text-white transition-colors">Extended Warranty</a></li>
                <li><a href="/pages/user-manuals" className="hover:text-white transition-colors">User Manuals</a></li>
                <li><a href="/pages/bulk-orders" className="hover:text-white transition-colors">Bulk Orders</a></li>
                <li><a href="/pages/international-orders" className="hover:text-white transition-colors">International Orders</a></li>
              </ul>
            </div>

            {/* Col 4: Policies (3 cols) */}
            <div className="lg:col-span-3 flex flex-col">
              <h4 className="font-display text-[22px] font-semibold text-white tracking-wide mb-6">
                Policies
              </h4>
              <ul className="flex flex-col gap-3.5 font-body text-[16px] text-white/85">
                <li><a href="/pages/warranty-policy" className="hover:text-white transition-colors">2-Year Warranty Policy</a></li>
                <li><a href="/policies/refund-policy" className="hover:text-white transition-colors">7-Day Return & Refund</a></li>
                <li><a href="/policies/shipping-policy" className="hover:text-white transition-colors">Shipping & Delivery</a></li>
                <li><a href="/policies/terms-of-service" className="hover:text-white transition-colors">Terms of Service</a></li>
                <li><a href="/policies/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</a></li>
              </ul>
            </div>
          </div>

          {/* Concise Founder Signoff (No giant biography card) */}
          <div className="py-8 border-b border-white/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-body text-[15px] text-white/90">
            <div>
              <span>Co-created with </span>
              <strong className="text-white font-semibold">Chef Sanjyot Keer</strong>
              <span> (Founder, Your Food Lab & Co-Founder, Cüraa)</span>
            </div>
            <button
              type="button"
              onClick={() => setIsBioExpanded(!isBioExpanded)}
              className="text-white underline underline-offset-4 text-[14px] hover:text-white/80 self-start sm:self-auto"
            >
              {isBioExpanded ? 'Hide culinary philosophy ↑' : 'Read culinary philosophy ↓'}
            </button>
          </div>

          {isBioExpanded && (
            <div className="py-6 border-b border-white/20 font-body text-[14.5px] leading-relaxed text-white/90 max-w-3xl">
              "Chef Sanjyot Keer, founder of Your Food Lab and co-founder of Cüraa, is redefining Indian cooking through innovation, storytelling, and chef-first design. Reaching millions worldwide, he inspires confident home cooking while championing Indian cuisine globally, bringing thoughtfully crafted kitchen essentials to over three lakh households across India."
            </div>
          )}

          {/* Monumental Reversed Cüraa Wordmark */}
          <div className="pt-12 pb-8 flex justify-center">
            <img
              src="/assets/brand/logo-white.png"
              alt="Cüraa"
              className="w-full max-w-[420px] sm:max-w-[640px] md:max-w-[800px] lg:max-w-[960px] h-auto object-contain opacity-95 select-none pointer-events-none brightness-0 invert"
            />
          </div>

          {/* Simple Bottom Row */}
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

export default DirectionA;
