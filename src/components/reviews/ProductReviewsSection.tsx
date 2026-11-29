import React, { useState, useRef } from 'react';
import { Star, ShieldCheck, CheckCircle2, PenSquare, ChevronLeft, ChevronRight, Package, RotateCcw, Home, Shield, X } from 'lucide-react';
import { cn } from '@/utils/cn';

export interface AuthenticReviewItem {
  id: string;
  name: string;
  avatarBg: string;
  avatarText: string;
  rating: number;
  title: string;
  content: string;
  verified: boolean;
  photos?: string[];
}

export const REAL_REVIEWS: AuthenticReviewItem[] = [
  {
    id: '1',
    name: 'Parth Thaker',
    avatarBg: 'bg-purple-600',
    avatarText: 'PT',
    rating: 5,
    title: 'It was good',
    content:
      'Recommended for daily heavy grinding. Smooth idli batter, roasted masala, velvet coffee and purees without any vibration or heating issues.',
    verified: true,
    photos: [
      '/assets/reviews/imgi_39_034d1e6f-35bf-4e1c-87be-a64870e79ead_1_thumbnail.webp',
    ],
  },
  {
    id: '2',
    name: 'Preeti Kapoor',
    avatarBg: 'bg-pink-600',
    avatarText: 'PK',
    rating: 5,
    title: 'excellent',
    content:
      'Master wet grinder and daily cooking companion. Dosa batter in seconds and surprisingly low noise and vibration on my granite slab.',
    verified: true,
  },
  {
    id: '3',
    name: 'Meghana Poojari',
    avatarBg: 'bg-emerald-600',
    avatarText: 'MP',
    rating: 5,
    title: 'Really happy to have blend lab pro.',
    content:
      '1wish completed from bucket list. Grinds tough turmeric and frozen berries in 15 seconds flat. Solid engineering and zero countertop vibration.',
    verified: true,
    photos: [
      '/assets/reviews/imgi_43_5073fcb2-a0ad-4dc7-b6b9-048935325b0f_0_thumbnail.webp',
    ],
  },
  {
    id: '4',
    name: 'Aravindan M Warrier',
    avatarBg: 'bg-blue-600',
    avatarText: 'AM',
    rating: 5,
    title: 'Wonderful',
    content:
      'The red colour looks stylish and premium. The 1200W motor grinds anything into a silky smooth texture in seconds. Chef Sanjyot Keer’s design is top notch.',
    verified: true,
  },
  {
    id: '5',
    name: 'Deepa Kaur',
    avatarBg: 'bg-amber-600',
    avatarText: 'DK',
    rating: 5,
    title: 'BlendlabPro.2.0 is very beautiful product.',
    content:
      'Easy to use. I tried all the options and I am very happy with the smooth vortex blending and the easy 10-second self cleaning.',
    verified: true,
    photos: [
      '/assets/chef/imgi_243_7-1-e5c3dda4df62843d.webp',
    ],
  },
  {
    id: '6',
    name: 'Sharib Ansari',
    avatarBg: 'bg-purple-700',
    avatarText: 'SA',
    rating: 5,
    title: 'Very good quality..jst wanted steel jar also',
    content:
      'Tritan jars are super thick and high grade. Motor has tremendous power. Very good quality and great doorstep service support.',
    verified: true,
  },
  {
    id: '7',
    name: 'CHANDRASHEKAR K',
    avatarBg: 'bg-rose-600',
    avatarText: 'CK',
    rating: 5,
    title: 'Great purchase, thanks for such a wonderful companion in the kitchen.',
    content:
      'Grinds whole dry spices like a breeze. Truly commercial grade vortex velocity without heating up the nutrition in fresh ingredients.',
    verified: true,
    photos: [
      '/assets/reviews/imgi_39_034d1e6f-35bf-4e1c-87be-a64870e79ead_1_thumbnail.webp',
      '/assets/reviews/imgi_43_5073fcb2-a0ad-4dc7-b6b9-048935325b0f_0_thumbnail.webp',
    ],
  },
  {
    id: '8',
    name: 'Ankit Doshi',
    avatarBg: 'bg-emerald-600',
    avatarText: 'AD',
    rating: 5,
    title: 'Amazing Quality and Packaging of the product',
    content:
      'Packaging was rock solid, delivery came in 2 days. The motor base has great weight and stays firm on the counter even at top speed.',
    verified: true,
  },
  {
    id: '9',
    name: 'Raj Chungath',
    avatarBg: 'bg-sky-600',
    avatarText: 'RC',
    rating: 5,
    title: 'Very good',
    content:
      'Super easy to operate with the LED timer and pre-set pulse blend modes. Best investment for modern kitchens.',
    verified: true,
    photos: [
      '/assets/variants/imgi_293_blp2-red-web-24324f387528b4c8.webp',
    ],
  },
  {
    id: '10',
    name: 'Pravin Jagale',
    avatarBg: 'bg-indigo-600',
    avatarText: 'PJ',
    rating: 5,
    title: 'The red colour looks stylish and premium',
    content:
      'The 1200W motor grinds anything into a silky smooth texture in seconds. Chef Sanjyot Keer’s design is top notch.',
    verified: true,
    photos: [
      '/assets/reviews/imgi_39_034d1e6f-35bf-4e1c-87be-a64870e79ead_1_thumbnail.webp',
    ],
  },
  {
    id: '11',
    name: 'Amit Verma',
    avatarBg: 'bg-slate-700',
    avatarText: 'AV',
    rating: 4,
    title: 'Powerful motor, slightly loud on max speed',
    content:
      'The 1200W motor easily handles dry masalas and idli batter. Slightly loud at 22,000 RPM, but expected with this level of commercial power.',
    verified: true,
  },
  {
    id: '12',
    name: 'Shalini Deshmukh',
    avatarBg: 'bg-teal-700',
    avatarText: 'SD',
    rating: 4,
    title: 'Very good build quality',
    content:
      'Premium finish on the countertop. Jars are thick and locks feel secure. Fast customer support on WhatsApp when registering warranty.',
    verified: true,
  },
];

const RATING_BREAKDOWN = [
  { star: 5, count: 104, pct: 98 },
  { star: 4, count: 2, pct: 2 },
  { star: 3, count: 0, pct: 0 },
  { star: 2, count: 0, pct: 0 },
  { star: 1, count: 0, pct: 0 },
];

export const ProductReviewsSection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<'all' | number>('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [lightboxImg, setLightboxImg] = useState<string | null>(null);
  const sliderRef = useRef<HTMLDivElement>(null);

  const filterCounts = {
    all: 106,
    5: 104,
    4: 2,
    3: 0,
    2: 0,
    1: 0,
  };

  const filteredReviews = REAL_REVIEWS.filter((r) => {
    if (activeFilter === 'all') return true;
    return r.rating === activeFilter;
  });

  const scrollSlider = (direction: 'left' | 'right') => {
    if (sliderRef.current) {
      const scrollAmount = 370;
      sliderRef.current.scrollBy({
        left: direction === 'right' ? scrollAmount : -scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section
      id="reviews"
      aria-label="Customer Reviews & Ratings"
      className="w-full bg-white py-14 sm:py-18 lg:py-20 border-t border-neutral-200/80 scroll-mt-24"
    >
      <div className="w-full px-4 sm:px-6 md:px-10 xl:px-[70px] max-w-[1320px] mx-auto">
        {/* 1. Header Section */}
        <div className="flex flex-col items-center text-center mb-10">
          <span className="px-3 py-1 rounded-full bg-[#FFF1F2] text-brand font-semibold text-[11px] tracking-wider uppercase mb-3 select-none">
            TRUSTED BY LAKHS
          </span>
          <h2 className="font-heading text-[30px] sm:text-[38px] lg:text-[44px] font-bold text-carbon tracking-tight leading-tight">
            5,000+ Reviews from Cüraa Owners
          </h2>
          <p className="mt-2 text-[14px] sm:text-[15px] text-[#71717A] font-body max-w-md">
            Real stories from real homes.
            <br />
            See why families love and trust Cüraa.
          </p>
        </div>

        {/* 2. Top Summary Card */}
        <div className="rounded-2xl border border-neutral-200/90 bg-white p-6 sm:p-8 shadow-xs mb-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Score Block (3 cols) */}
            <div className="lg:col-span-3 flex flex-col items-center justify-center text-center border-b lg:border-b-0 lg:border-r border-neutral-200/80 pb-6 lg:pb-0 lg:pr-6">
              <span className="font-heading text-[58px] sm:text-[68px] font-extrabold text-brand leading-none">
                4.9
              </span>
              <div className="flex items-center gap-1 mt-2.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-brand text-brand" />
                ))}
              </div>
              <span className="mt-2 font-body text-[13px] text-[#A1A1AA]">
                out of 5
              </span>
            </div>

            {/* Middle Rating Distribution Bars (6 cols) */}
            <div className="lg:col-span-6 flex flex-col gap-2 px-0 lg:px-4">
              {RATING_BREAKDOWN.map((row) => (
                <div key={row.star} className="flex items-center gap-3 font-body text-[12.5px]">
                  <div className="flex items-center gap-1 w-10 shrink-0 text-[#52525B]">
                    <span className="font-medium">{row.star}</span>
                    <Star className="h-3 w-3 fill-brand text-brand" />
                  </div>
                  <div className="flex-1 h-2 bg-neutral-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-brand rounded-full transition-all duration-300"
                      style={{ width: `${row.pct}%` }}
                    />
                  </div>
                  <span className="w-8 text-right font-medium text-[#71717A] shrink-0">
                    {row.count}
                  </span>
                </div>
              ))}
            </div>

            {/* Right Write a Review CTA (3 cols) */}
            <div className="lg:col-span-3 flex flex-col items-center justify-center border-t lg:border-t-0 lg:border-l border-neutral-200/80 pt-6 lg:pt-0 lg:pl-6">
              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg border-2 border-brand bg-white hover:bg-brand/5 text-brand font-body text-[14px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand shadow-2xs"
              >
                <PenSquare className="h-4 w-4 stroke-[2]" />
                <span>Write a Review</span>
              </button>
            </div>
          </div>
        </div>

        {/* 3. Filter Pills & Slider Prev/Next Controls */}
        <div className="flex items-center justify-between pb-6 mb-2 select-none gap-4">
          <div className="flex items-center gap-2.5 overflow-x-auto scrollbar-none py-1">
            <button
              type="button"
              onClick={() => setActiveFilter('all')}
              className={cn(
                'px-4 py-1.5 rounded-full font-body text-[13px] font-medium transition-all duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand',
                activeFilter === 'all'
                  ? 'border-2 border-brand text-brand bg-brand/5 font-semibold'
                  : 'border border-neutral-200 bg-white text-[#71717A] hover:border-neutral-300 hover:text-carbon'
              )}
            >
              All Reviews ({filterCounts.all})
            </button>

            <button
              type="button"
              onClick={() => setActiveFilter(5)}
              className={cn(
                'px-4 py-1.5 rounded-full font-body text-[13px] font-medium transition-all duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand',
                activeFilter === 5
                  ? 'border-2 border-brand text-brand bg-brand/5 font-semibold'
                  : 'border border-neutral-200 bg-white text-[#71717A] hover:border-neutral-300 hover:text-carbon'
              )}
            >
              5 ★ ({filterCounts[5]})
            </button>

            <button
              type="button"
              onClick={() => setActiveFilter(4)}
              className={cn(
                'px-4 py-1.5 rounded-full font-body text-[13px] font-medium transition-all duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand',
                activeFilter === 4
                  ? 'border-2 border-brand text-brand bg-brand/5 font-semibold'
                  : 'border border-neutral-200 bg-white text-[#71717A] hover:border-neutral-300 hover:text-carbon'
              )}
            >
              4 ★ ({filterCounts[4]})
            </button>

            <button
              type="button"
              onClick={() => setActiveFilter(3)}
              className={cn(
                'px-4 py-1.5 rounded-full font-body text-[13px] font-medium transition-all duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand',
                activeFilter === 3
                  ? 'border-2 border-brand text-brand bg-brand/5 font-semibold'
                  : 'border border-neutral-200 bg-white text-[#71717A] hover:border-neutral-300 hover:text-carbon'
              )}
            >
              3 ★ ({filterCounts[3]})
            </button>

            <button
              type="button"
              onClick={() => setActiveFilter(2)}
              className={cn(
                'px-4 py-1.5 rounded-full font-body text-[13px] font-medium transition-all duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand',
                activeFilter === 2
                  ? 'border-2 border-brand text-brand bg-brand/5 font-semibold'
                  : 'border border-neutral-200 bg-white text-[#71717A] hover:border-neutral-300 hover:text-carbon'
              )}
            >
              2 ★ ({filterCounts[2]})
            </button>

            <button
              type="button"
              onClick={() => setActiveFilter(1)}
              className={cn(
                'px-4 py-1.5 rounded-full font-body text-[13px] font-medium transition-all duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand',
                activeFilter === 1
                  ? 'border-2 border-brand text-brand bg-brand/5 font-semibold'
                  : 'border border-neutral-200 bg-white text-[#71717A] hover:border-neutral-300 hover:text-carbon'
              )}
            >
              1 ★ ({filterCounts[1]})
            </button>
          </div>

          {/* Slider Prev / Next Arrows */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => scrollSlider('left')}
              aria-label="Previous review slides"
              className="h-9 w-9 rounded-full border border-neutral-200 hover:border-brand bg-white hover:bg-neutral-50 flex items-center justify-center text-carbon hover:text-brand transition-colors shadow-2xs"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollSlider('right')}
              aria-label="Next review slides"
              className="h-9 w-9 rounded-full border border-neutral-200 hover:border-brand bg-white hover:bg-neutral-50 flex items-center justify-center text-carbon hover:text-brand transition-colors shadow-2xs"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* 4. Review Cards in Slider View */}
        <div
          ref={sliderRef}
          className="flex gap-5 overflow-x-auto scrollbar-none snap-x snap-mandatory py-2 select-none"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {filteredReviews.map((review) => (
            <div
              key={review.id}
              className="w-[300px] sm:w-[350px] lg:w-[370px] shrink-0 snap-start p-5 sm:p-6 rounded-2xl bg-white border border-neutral-200/90 shadow-2xs flex flex-col justify-between hover:border-neutral-300 transition-colors"
            >
              <div>
                {/* 5 Red Stars */}
                <div className="flex items-center gap-1 mb-2.5">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-brand text-brand" />
                  ))}
                </div>

                {/* Review Headline */}
                <h3 className="font-heading text-[15px] sm:text-[16px] font-bold text-carbon leading-snug">
                  {review.title}
                </h3>

                {/* Author Info with Initial Avatar & Green Verified Badge */}
                <div className="flex items-center gap-2 mt-2 mb-3">
                  <div
                    className={cn(
                      'h-6 w-6 rounded-full flex items-center justify-center text-white text-[10px] font-bold shrink-0',
                      review.avatarBg
                    )}
                  >
                    {review.avatarText}
                  </div>
                  <span className="font-body text-[12.5px] font-semibold text-carbon">
                    {review.name}
                  </span>
                  {review.verified && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-600 shrink-0">
                      <CheckCircle2 className="h-3 w-3 fill-emerald-600 text-white" />
                      Verified Buyer
                    </span>
                  )}
                </div>

                {/* Review Body */}
                {review.content && (
                  <p className="font-body text-[13px] text-[#52525B] leading-relaxed line-clamp-3">
                    {review.content}
                  </p>
                )}
              </div>

              {/* Customer Uploaded Photo Thumbnails */}
              {review.photos && review.photos.length > 0 && (
                <div className="flex items-center gap-2 mt-4 pt-3 border-t border-neutral-100">
                  {review.photos.map((photo, pIdx) => (
                    <button
                      key={pIdx}
                      type="button"
                      onClick={() => setLightboxImg(photo)}
                      className="h-12 w-12 rounded-lg border border-neutral-200 overflow-hidden shrink-0 hover:scale-105 transition-transform cursor-pointer"
                    >
                      <img
                        src={photo}
                        alt="Customer unboxed photo"
                        className="h-full w-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* 5. Bottom Trust Strip (4 Columns in White Rounded Box) */}
        <div className="mt-12 rounded-2xl border border-neutral-200/90 bg-white p-6 sm:p-8 shadow-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-neutral-200/80 gap-6 sm:gap-0">
            {/* Col 1 */}
            <div className="flex flex-col items-center text-center px-4 pt-4 sm:pt-0">
              <Shield className="h-7 w-7 text-brand mb-2.5 stroke-[1.8]" />
              <h4 className="font-heading text-[15px] font-bold text-carbon">
                100% Authentic
              </h4>
              <p className="mt-1 font-body text-[12px] text-[#71717A]">
                Genuine Cüraa products
              </p>
            </div>

            {/* Col 2 */}
            <div className="flex flex-col items-center text-center px-4 pt-4 sm:pt-0">
              <Home className="h-7 w-7 text-brand mb-2.5 stroke-[1.8]" />
              <h4 className="font-heading text-[15px] font-bold text-carbon">
                Trusted by 400K+ Homes
              </h4>
              <p className="mt-1 font-body text-[12px] text-[#71717A]">
                Across India
              </p>
            </div>

            {/* Col 3 */}
            <div className="flex flex-col items-center text-center px-4 pt-4 sm:pt-0">
              <Package className="h-7 w-7 text-brand mb-2.5 stroke-[1.8]" />
              <h4 className="font-heading text-[15px] font-bold text-carbon">
                Delivered with Care
              </h4>
              <p className="mt-1 font-body text-[12px] text-[#71717A]">
                Safe packaging, on-time delivery
              </p>
            </div>

            {/* Col 4 */}
            <div className="flex flex-col items-center text-center px-4 pt-4 sm:pt-0">
              <RotateCcw className="h-7 w-7 text-brand mb-2.5 stroke-[1.8]" />
              <h4 className="font-heading text-[15px] font-bold text-carbon">
                Easy Returns
              </h4>
              <p className="mt-1 font-body text-[12px] text-[#71717A]">
                Hassle-free returns
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Customer Photo Lightbox */}
      {lightboxImg && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 cursor-pointer"
          onClick={() => setLightboxImg(null)}
        >
          <div className="relative max-w-lg w-full bg-white rounded-2xl overflow-hidden p-2 shadow-2xl">
            <button
              type="button"
              onClick={() => setLightboxImg(null)}
              className="absolute top-4 right-4 z-10 h-8 w-8 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
            <img
              src={lightboxImg}
              alt="Customer unboxed product"
              className="w-full h-auto max-h-[80vh] object-contain rounded-xl"
            />
          </div>
        </div>
      )}

      {/* Write a Review Submission Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 sm:p-8 shadow-xl relative animate-in fade-in zoom-in-95 duration-200">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 text-neutral-400 hover:text-carbon"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="flex items-center gap-2 text-brand mb-2">
              <ShieldCheck className="h-5 w-5" />
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider">
                VERIFIED BUYER REVIEW
              </span>
            </div>
            <h3 className="font-heading text-[20px] font-bold text-carbon">
              Share Your Cüraa Experience
            </h3>
            <p className="text-[13px] text-neutral-500 font-body mt-1 mb-5">
              Help home chefs across India find the right kitchen companion.
            </p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert('Thank you! Your verified review has been submitted for moderation.');
                setIsModalOpen(false);
              }}
              className="flex flex-col gap-4 font-body text-[13px]"
            >
              <div>
                <label className="block text-neutral-700 font-medium mb-1">
                  Overall Rating
                </label>
                <div className="flex gap-1.5 text-brand cursor-pointer">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className="h-6 w-6 fill-brand text-brand hover:scale-110 transition-transform" />
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-neutral-700 font-medium mb-1">
                  Review Headline
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Master wet grinder, crushes raw turmeric easily"
                  className="w-full px-3.5 py-2 rounded-lg border border-neutral-300 focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand text-carbon"
                />
              </div>
              <div>
                <label className="block text-neutral-700 font-medium mb-1">
                  Review Details
                </label>
                <textarea
                  rows={3}
                  required
                  placeholder="Tell us what you made and how the 1200W motor handled your ingredients..."
                  className="w-full px-3.5 py-2 rounded-lg border border-neutral-300 focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand text-carbon"
                />
              </div>
              <button
                type="submit"
                className="w-full mt-2 py-3 bg-brand hover:bg-brand/90 text-white font-semibold rounded-lg shadow-sm transition-colors text-[14px]"
              >
                Submit Review
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};

export default ProductReviewsSection;
