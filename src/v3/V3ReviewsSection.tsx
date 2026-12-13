import React, { useState } from 'react';
import {
  Star,
  CheckCircle2,
  PenSquare,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Award,
  Package,
  RotateCcw,
  X,
} from 'lucide-react';
import { cn } from '@/utils/cn';
import { REAL_REVIEWS, AuthenticReviewItem } from '@/components/reviews/ProductReviewsSection';

// Live BlendLab Pro 2.0 reviews verified from https://curaahome.com/products/blendlabpro2
const LIVE_SITE_REVIEWS: AuthenticReviewItem[] = [
  {
    id: 'live-1',
    name: 'Pravin Jogale',
    avatarBg: 'bg-purple-600',
    avatarText: 'PJ',
    rating: 5,
    title: 'Absolutely loving my BlendLabPro 2.0!',
    content:
      'The red colour looks stylish and premium. The blender is powerful and blends ingredients smoothly within just a few seconds. It is very convenient for everyday kitchen use. The jars and accessories are also very useful. Excellent quality, stylish design, and great performance. Definitely a fantastic addition to my kitchen. Highly recommended!',
    verified: true,
    photos: [
      'https://d3vk3ilzkajryp.cloudfront.net/yflh-customer-reviews/034d1e6f-35bf-4e1c-87be-a64870e79ead_1_thumbnail.webp',
      'https://d3vk3ilzkajryp.cloudfront.net/yflh-customer-reviews/034d1e6f-35bf-4e1c-87be-a64870e79ead_0_thumbnail.webp',
    ],
  },
  {
    id: 'live-2',
    name: 'Suresh Madhyan',
    avatarBg: 'bg-violet-600',
    avatarText: 'SM',
    rating: 5,
    title: 'Good Product',
    content: '',
    verified: true,
  },
  {
    id: 'live-3',
    name: 'Rishabh Singh',
    avatarBg: 'bg-pink-600',
    avatarText: 'RS',
    rating: 5,
    title: 'Quite a nice experience',
    content: '',
    verified: true,
  },
  {
    id: 'live-4',
    name: 'Rukmini Rai',
    avatarBg: 'bg-amber-600',
    avatarText: 'RR',
    rating: 5,
    title: 'One of the best blender ever',
    content: '',
    verified: true,
    photos: [
      'https://d3vk3ilzkajryp.cloudfront.net/yflh-customer-reviews/2da7b0bf-7999-417d-8792-c58b10d9ed23_0_thumbnail.webp',
      'https://d3vk3ilzkajryp.cloudfront.net/yflh-customer-reviews/2da7b0bf-7999-417d-8792-c58b10d9ed23_1_thumbnail.webp',
    ],
  },
  {
    id: 'live-5',
    name: 'Geeta Sapra',
    avatarBg: 'bg-blue-600',
    avatarText: 'GS',
    rating: 5,
    title: "It's been so useful, sadly my other mixer is not in use anymore as i find this more handy",
    content: '',
    verified: true,
  },
  {
    id: 'live-6',
    name: 'Darshana Sojitra',
    avatarBg: 'bg-orange-500',
    avatarText: 'DS',
    rating: 5,
    title: "It's so cool, and amazing, i just love it..",
    content: 'loved your recipe.,and ya big fan of yfl and Sanjyotkeer sir',
    verified: true,
  },
  {
    id: 'live-7',
    name: 'Shaji Joseph',
    avatarBg: 'bg-green-600',
    avatarText: 'SJ',
    rating: 5,
    title: 'Excellent performance.',
    content: 'Great companion for my cooking needs',
    verified: true,
    photos: [
      'https://d3vk3ilzkajryp.cloudfront.net/yflh-customer-reviews/5073fcb2-a0ad-4dc7-b6b9-048935325b0f_0_thumbnail.webp',
    ],
  },
  {
    id: 'live-8',
    name: 'Poonam Kolhal',
    avatarBg: 'bg-indigo-600',
    avatarText: 'PK',
    rating: 5,
    title: "It's superb product.",
    content:
      'thank you so much for wonderful grinder. Hope will it the same service and support in future as well.',
    verified: true,
  },
  {
    id: 'live-9',
    name: 'Mamta Bhupatkar',
    avatarBg: 'bg-teal-600',
    avatarText: 'MB',
    rating: 5,
    title: "Still haven't started using it",
    content: '',
    verified: true,
  },
];

// Merge live Page 1 reviews with existing verified catalog entries (avoiding duplicates)
const ALL_VERIFIED_REVIEWS: AuthenticReviewItem[] = [
  ...LIVE_SITE_REVIEWS,
  ...REAL_REVIEWS.filter(
    (r) => !['10', '9'].includes(r.id) // avoid near-duplicate Pravin card
  ),
];

const RATING_BREAKDOWN = [
  { star: 5, count: 104, pct: 98 },
  { star: 4, count: 2, pct: 2 },
  { star: 3, count: 0, pct: 0 },
  { star: 2, count: 0, pct: 0 },
  { star: 1, count: 0, pct: 0 },
];

const FILTER_COUNTS = {
  all: 106,
  5: 104,
  4: 2,
  3: 0,
  2: 0,
  1: 0,
};

const PAGE_SIZE = 9;

/**
 * V3ReviewsSection — Faithful recreation of the original Cüraa customer review
 * section (https://curaahome.com/products/blendlabpro2) using Anek Latin headings,
 * Inter body typography, WCAG AA contrast, original distribution bars, star filter
 * pills, 3-column review grid with pagination, Write a Review modal, and 4-column trust card.
 */
export const V3ReviewsSection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<'all' | 5 | 4 | 3 | 2 | 1>('all');
  const [pageIndex, setPageIndex] = useState(0);
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);
  const [writeModalOpen, setWriteModalOpen] = useState(false);
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  const filtered = ALL_VERIFIED_REVIEWS.filter((r) => {
    if (activeFilter === 'all') return true;
    return r.rating === activeFilter;
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePageIndex = Math.min(pageIndex, totalPages - 1);
  const paginated = filtered.slice(
    safePageIndex * PAGE_SIZE,
    safePageIndex * PAGE_SIZE + PAGE_SIZE
  );

  const handleFilterChange = (next: 'all' | 5 | 4 | 3 | 2 | 1) => {
    setActiveFilter(next);
    setPageIndex(0);
  };

  return (
    <section
      id="reviews"
      aria-label="5,000+ Reviews from Cüraa Owners"
      className="w-full bg-white py-14 sm:py-18 lg:py-20 font-v3-body border-b border-[#E5E5E5] scroll-mt-20"
    >
      <div className="w-full px-5 sm:px-8 lg:px-[70px]">
        {/* 1. Original Centered Header */}
        <div className="flex flex-col items-center text-center mb-10">
          <span className="px-3.5 py-1 rounded-full bg-[#FFF1F2] text-[#C80030] font-semibold text-[11px] tracking-wider uppercase mb-3">
            TRUSTED BY LAKHS
          </span>
          <h2 className="font-v3-display text-[30px] sm:text-[38px] lg:text-[42px] font-semibold text-[#141414] tracking-tight leading-tight">
            5,000+ Reviews from Cüraa Owners
          </h2>
          <p className="mt-2.5 text-[15.5px] text-[#52525B] max-w-md leading-[1.55]">
            Real stories from real homes.
            <br />
            See why families love and trust Cüraa.
          </p>
        </div>

        {/* 2. Original Summary Box: Score | Rating Distribution | Write a Review CTA */}
        <div className="rounded-[12px] border border-[#E5E5E5] bg-white p-6 sm:p-8 mb-7">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Score Block */}
            <div className="lg:col-span-3 flex flex-col items-center justify-center text-center pb-6 border-b lg:pb-0 lg:border-b-0 lg:border-r border-[#E5E5E5] lg:pr-6">
              <span className="font-v3-display text-[56px] sm:text-[64px] font-semibold text-[#FF003C] leading-none">
                4.9
              </span>
              <div className="flex items-center gap-1 mt-2.5 text-[#FF003C]" aria-hidden="true">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <span className="mt-1.5 text-[13.5px] text-[#52525B]">
                out of 5 · 106 Verified Reviews
              </span>
            </div>

            {/* Middle Distribution Bars */}
            <div className="lg:col-span-6 space-y-2 lg:px-4">
              {RATING_BREAKDOWN.map((row) => (
                <div key={row.star} className="flex items-center gap-3 text-[13px]">
                  <div className="flex items-center gap-1 w-9 shrink-0 font-medium text-[#141414]">
                    <span>{row.star}</span>
                    <Star className="h-3.5 w-3.5 fill-[#FF003C] text-[#FF003C]" aria-hidden="true" />
                  </div>
                  <div className="flex-1 h-2 bg-[#F2F2F2] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#FF003C] rounded-full transition-all duration-300"
                      style={{ width: `${row.pct}%` }}
                    />
                  </div>
                  <span className="w-9 text-right font-medium text-[#52525B] tabular-nums shrink-0">
                    {row.count}
                  </span>
                </div>
              ))}
            </div>

            {/* Right CTA Button */}
            <div className="lg:col-span-3 flex justify-center pt-6 border-t lg:pt-0 lg:border-t-0 lg:border-l border-[#E5E5E5] lg:pl-6">
              <button
                type="button"
                onClick={() => {
                  setReviewSubmitted(false);
                  setWriteModalOpen(true);
                }}
                className="min-h-[44px] px-6 rounded-[8px] border border-[#FF003C] bg-white hover:bg-[#FF003C]/5 text-[#FF003C] text-[14px] font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF003C]"
              >
                <PenSquare className="h-4 w-4 stroke-[1.9]" aria-hidden="true" />
                <span>Write a Review</span>
              </button>
            </div>
          </div>
        </div>

        {/* 3. Filter Pills Matching Live Storefront */}
        <div
          role="group"
          aria-label="Filter reviews by star rating"
          className="flex flex-wrap items-center gap-2.5 pb-6"
        >
          {[
            { id: 'all' as const, label: `All Reviews (${FILTER_COUNTS.all})` },
            { id: 5 as const, label: `5 ★ (${FILTER_COUNTS[5]})` },
            { id: 4 as const, label: `4 ★ (${FILTER_COUNTS[4]})` },
            { id: 3 as const, label: `3 ★ (${FILTER_COUNTS[3]})` },
            { id: 2 as const, label: `2 ★ (${FILTER_COUNTS[2]})` },
            { id: 1 as const, label: `1 ★ (${FILTER_COUNTS[1]})` },
          ].map((pill) => {
            const active = activeFilter === pill.id;
            return (
              <button
                key={String(pill.id)}
                type="button"
                aria-pressed={active}
                onClick={() => handleFilterChange(pill.id)}
                className={cn(
                  'min-h-[40px] px-4 rounded-full text-[13.5px] font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF003C]',
                  active
                    ? 'border border-[#FF003C] bg-[#FF003C]/[0.05] text-[#C80030] font-semibold'
                    : 'border border-[#E5E5E5] bg-white text-[#52525B] hover:border-[#141414] hover:text-[#141414]'
                )}
              >
                {pill.label}
              </button>
            );
          })}
        </div>

        {/* 4. Original 3-Column Review Masonry Grid */}
        {paginated.length === 0 ? (
          <div className="rounded-[12px] border border-[#E5E5E5] bg-[#FAF7F4] p-8 text-center text-[15px] text-[#52525B]">
            No reviews found for {activeFilter}★ rating.
          </div>
        ) : (
          <div className="columns-1 md:columns-2 lg:columns-3 gap-5 space-y-5">
            {paginated.map((rev) => {
              const isExpanded = Boolean(expandedIds[rev.id]);
              const isLong = rev.content.length > 155;

              return (
                <article
                  key={rev.id}
                  className="break-inside-avoid rounded-[12px] border border-[#E5E5E5] bg-white p-5 sm:p-6 space-y-3"
                >
                  {/* Stars */}
                  <div
                    className="flex items-center gap-0.5 text-[#FF003C]"
                    aria-label={`${rev.rating} out of 5 stars`}
                  >
                    {[...Array(rev.rating)].map((_, idx) => (
                      <Star key={idx} className="h-4 w-4 fill-current" />
                    ))}
                  </div>

                  {/* Review Title */}
                  <h3 className="font-v3-display text-[17px] font-semibold text-[#141414] leading-snug">
                    {rev.title}
                  </h3>

                  {/* Reviewer Avatar + Name + Verified Badge */}
                  <div className="flex items-center gap-2 flex-wrap">
                    <span
                      aria-hidden="true"
                      className={cn(
                        'h-7 w-7 rounded-full inline-flex items-center justify-center text-white text-[11px] font-semibold shrink-0',
                        rev.avatarBg
                      )}
                    >
                      {rev.avatarText}
                    </span>
                    <span className="text-[14px] font-semibold text-[#141414]">
                      {rev.name}
                    </span>
                    {rev.verified && (
                      <span className="inline-flex items-center gap-1 text-[12px] font-medium text-[#15803D]">
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        Verified Buyer
                      </span>
                    )}
                  </div>

                  {/* Body with Read More Toggle */}
                  {rev.content && (
                    <div>
                      <p
                        className={cn(
                          'text-[14.5px] text-[#52525B] leading-[1.6]',
                          !isExpanded && isLong && 'line-clamp-3'
                        )}
                      >
                        {rev.content}
                      </p>
                      {isLong && (
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedIds((prev) => ({
                              ...prev,
                              [rev.id]: !isExpanded,
                            }))
                          }
                          className="mt-1 text-[13px] font-medium text-[#FF003C] hover:underline underline-offset-4 cursor-pointer"
                        >
                          {isExpanded ? 'Show less' : 'Read more'}
                        </button>
                      )}
                    </div>
                  )}

                  {/* Customer Uploaded Photos */}
                  {rev.photos && rev.photos.length > 0 && (
                    <div className="pt-2 flex items-center gap-2.5 flex-wrap">
                      {rev.photos.map((photo, pIdx) => (
                        <button
                          key={pIdx}
                          type="button"
                          onClick={() => setLightboxSrc(photo)}
                          aria-label={`View photo submitted by ${rev.name}`}
                          className="h-14 w-14 rounded-[6px] border border-[#E5E5E5] overflow-hidden bg-[#F8F6F2] hover:border-[#141414] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF003C]"
                        >
                          <img
                            src={photo}
                            onError={(e) => {
                              e.currentTarget.src =
                                '/assets/reviews/imgi_39_034d1e6f-35bf-4e1c-87be-a64870e79ead_1_thumbnail.webp';
                            }}
                            alt={`Customer photo by ${rev.name}`}
                            className="h-full w-full object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}

        {/* 5. Original Pagination Row (< Previous | 1 / N | Next >) */}
        {totalPages > 1 && (
          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              type="button"
              disabled={safePageIndex === 0}
              onClick={() => setPageIndex((p) => Math.max(0, p - 1))}
              className="min-h-[40px] px-4 rounded-[8px] border border-[#E5E5E5] bg-white text-[13.5px] font-medium text-[#141414] hover:border-[#141414] disabled:opacity-40 disabled:cursor-not-allowed inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
              <span>Previous</span>
            </button>

            <span className="text-[14px] font-semibold text-[#141414] tabular-nums">
              {safePageIndex + 1} / {totalPages}
            </span>

            <button
              type="button"
              disabled={safePageIndex >= totalPages - 1}
              onClick={() => setPageIndex((p) => Math.min(totalPages - 1, p + 1))}
              className="min-h-[40px] px-4 rounded-[8px] border border-[#E5E5E5] bg-white text-[13.5px] font-medium text-[#141414] hover:border-[#141414] disabled:opacity-40 disabled:cursor-not-allowed inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <span>Next</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        )}

        {/* 6. Original 4-Column Trust Strip Card Below Reviews */}
        <div className="mt-10 rounded-[12px] border border-[#E5E5E5] bg-white p-6 sm:p-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E5E5E5] gap-6 sm:gap-0">
            <div className="flex flex-col items-center text-center px-4 pt-4 sm:pt-0">
              <ShieldCheck className="h-7 w-7 text-[#FF003C] mb-2 stroke-[1.7]" aria-hidden="true" />
              <h4 className="font-v3-display text-[16px] font-semibold text-[#FF003C]">
                100% Authentic
              </h4>
              <p className="mt-1 text-[13px] text-[#52525B]">Genuine Cüraa products</p>
            </div>

            <div className="flex flex-col items-center text-center px-4 pt-4 sm:pt-0">
              <Award className="h-7 w-7 text-[#FF003C] mb-2 stroke-[1.7]" aria-hidden="true" />
              <h4 className="font-v3-display text-[16px] font-semibold text-[#FF003C]">
                Trusted by 400K+ Homes
              </h4>
              <p className="mt-1 text-[13px] text-[#52525B]">Across India</p>
            </div>

            <div className="flex flex-col items-center text-center px-4 pt-4 sm:pt-0">
              <Package className="h-7 w-7 text-[#FF003C] mb-2 stroke-[1.7]" aria-hidden="true" />
              <h4 className="font-v3-display text-[16px] font-semibold text-[#FF003C]">
                Delivered with Care
              </h4>
              <p className="mt-1 text-[13px] text-[#52525B]">Safe packaging, on-time delivery</p>
            </div>

            <div className="flex flex-col items-center text-center px-4 pt-4 sm:pt-0">
              <RotateCcw className="h-7 w-7 text-[#FF003C] mb-2 stroke-[1.7]" aria-hidden="true" />
              <h4 className="font-v3-display text-[16px] font-semibold text-[#FF003C]">
                Easy Returns
              </h4>
              <p className="mt-1 text-[13px] text-[#52525B]">Hassle-free returns</p>
            </div>
          </div>
        </div>
      </div>

      {/* Customer Photo Lightbox */}
      {lightboxSrc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Customer review photograph"
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
          onClick={() => setLightboxSrc(null)}
        >
          <div
            className="relative max-w-xl w-full bg-white rounded-[10px] p-3 border border-[#E5E5E5]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxSrc(null)}
              aria-label="Close photo"
              className="absolute top-3 right-3 h-10 w-10 rounded-full bg-white/95 border border-[#E5E5E5] text-[#141414] inline-flex items-center justify-center cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={lightboxSrc}
              alt="Customer review photo"
              className="w-full max-h-[75vh] object-contain rounded-[6px]"
            />
          </div>
        </div>
      )}

      {/* Accessible Write a Review Modal */}
      {writeModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Write a Review"
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
          onClick={() => setWriteModalOpen(false)}
        >
          <div
            className="relative w-full max-w-md bg-white rounded-[10px] border border-[#E5E5E5] p-6 sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setWriteModalOpen(false)}
              aria-label="Close modal"
              className="absolute top-4 right-4 h-10 w-10 rounded-[6px] inline-flex items-center justify-center text-[#52525B] hover:bg-[#F8F6F2] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <h3 className="font-v3-display text-[22px] font-semibold text-[#141414]">
              Write a Review
            </h3>
            <p className="mt-1 text-[13.5px] text-[#52525B]">
              Share your experience using BlendLab Pro 2.0.
            </p>

            {reviewSubmitted ? (
              <div className="mt-5 p-4 rounded-[8px] border border-[#16834B]/30 bg-[#16834B]/10 text-[14px] text-[#141414]">
                Thank you. Your review has been queued for verified purchase checks before publishing.
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setReviewSubmitted(true);
                }}
                className="mt-5 space-y-4 text-[14px]"
              >
                <div>
                  <label htmlFor="v3-rev-title" className="block font-medium text-[#141414] mb-1">
                    Review Title
                  </label>
                  <input
                    id="v3-rev-title"
                    type="text"
                    required
                    placeholder="Summarize your experience"
                    className="w-full h-11 px-3.5 rounded-[6px] border border-[#E5E5E5] text-[#141414] focus:outline-none focus:border-[#141414]"
                  />
                </div>
                <div>
                  <label htmlFor="v3-rev-body" className="block font-medium text-[#141414] mb-1">
                    Review Details
                  </label>
                  <textarea
                    id="v3-rev-body"
                    rows={3}
                    required
                    placeholder="What did you blend and how did it perform?"
                    className="w-full p-3.5 rounded-[6px] border border-[#E5E5E5] text-[#141414] focus:outline-none focus:border-[#141414]"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full h-11 rounded-[8px] bg-[#FF003C] hover:bg-[#E60036] text-white font-semibold transition-colors cursor-pointer"
                >
                  Submit Review
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
};

export default V3ReviewsSection;
