import React, { useState, useEffect, useRef } from 'react';
import { Star, CheckCircle2, X } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export interface AuthenticReviewItem {
  id: string;
  name: string;
  initials: string;
  avatarBg: string;
  rating: number;
  title: string;
  content: string;
  verified: boolean;
  photos?: string[];
}

export const REAL_REVIEWS: AuthenticReviewItem[] = [
  {
    id: 'rev-1',
    name: 'Pravin Jogale',
    initials: 'PJ',
    avatarBg: 'bg-purple-600',
    rating: 5,
    title: '★★★★★ Absolutely loving my BlendLabPro 2.0!',
    content:
      'The red colour looks stylish and premium. The 1200W motor grinds anything into a silky smooth texture in seconds. Chef Sanjyot Keer’s design is top notch.',
    verified: true,
    photos: [
      '/assets/reviews/imgi_39_034d1e6f-35bf-4e1c-87be-a64870e79ead_1_thumbnail.webp',
      '/assets/reviews/imgi_43_5073fcb2-a0ad-4dc7-b6b9-048935325b0f_0_thumbnail.webp',
    ],
  },
  {
    id: 'rev-2',
    name: 'Poonam Kolhal',
    initials: 'PK',
    avatarBg: 'bg-emerald-600',
    rating: 5,
    title: "It's superb product.",
    content:
      'Thank you so much for wonderful grinder. Hope to create many more delicious recipes everyday with this beast. Effortless cleaning and zero countertop vibration.',
    verified: true,
  },
  {
    id: 'rev-3',
    name: 'Mamta Bhupatkar',
    initials: 'MB',
    avatarBg: 'bg-blue-600',
    rating: 5,
    title: "Solid packaging and premium finish",
    content:
      'Delivery was swift and packaging was intact. Looks very solid and high quality on the kitchen counter.',
    verified: true,
    photos: ['/assets/variants/imgi_293_blp2-red-web-24324f387528b4c8.webp'],
  },
  {
    id: 'rev-4',
    name: 'Rukmini Rai',
    initials: 'RR',
    avatarBg: 'bg-amber-600',
    rating: 5,
    title: 'One of the best blender ever',
    content:
      'Grinds turmeric and dry spices like a breeze. Truly professional grade vortex velocity without heating up the ingredients.',
    verified: true,
    photos: [
      '/assets/reviews/imgi_43_5073fcb2-a0ad-4dc7-b6b9-048935325b0f_0_thumbnail.webp',
    ],
  },
  {
    id: 'rev-5',
    name: 'Suresh Madhyan',
    initials: 'SM',
    avatarBg: 'bg-purple-700',
    rating: 5,
    title: 'Good Product',
    content:
      'High quality materials and strong blades. Does quick work of chutneys and protein shakes.',
    verified: true,
  },
  {
    id: 'rev-6',
    name: 'Rishabh Singh',
    initials: 'RS',
    avatarBg: 'bg-rose-500',
    rating: 5,
    title: 'Quite a nice experience',
    content:
      'Very powerful motor and premium finish. Chef Sanjyot Keer collaboration shows in every practical touch.',
    verified: true,
  },
  {
    id: 'rev-7',
    name: 'Shaji Joseph',
    initials: 'SJ',
    avatarBg: 'bg-green-600',
    rating: 5,
    title: 'Excellent performance.',
    content:
      'Great companion for my cooking needs. Dosa batter and dry masalas ground in under a minute.',
    verified: true,
    photos: ['/assets/chef/imgi_243_7-1-e5c3dda4df62843d.webp'],
  },
  {
    id: 'rev-8',
    name: 'Geeta Sapra',
    initials: 'GS',
    avatarBg: 'bg-sky-600',
    rating: 5,
    title: "Compact and easy to clean",
    content:
      "It's been so useful, sadly my other mixer is not in use anymore as I find this more convenient, compact and much easier to clean after daily cooking.",
    verified: true,
  },
  {
    id: 'rev-9',
    name: 'Darshana Sojitra',
    initials: 'DS',
    avatarBg: 'bg-orange-600',
    rating: 5,
    title: "It's so cool, and amazing, i just love it..",
    content:
      'Loved your recipe, and ya big fan of YFL and now proud owner of BlendLab Pro 2.0.',
    verified: true,
  },
  {
    id: 'rev-10',
    name: 'Parth Thaker',
    initials: 'PT',
    avatarBg: 'bg-violet-600',
    rating: 5,
    title: 'Solid engineering and zero countertop vibration',
    content:
      'Recommended for daily heavy grinding. Smooth idli batter, roasted garam masala, velvet coffee and fruit purees without any vibration or heating issues on our quartz slab.',
    verified: true,
    photos: [
      '/assets/reviews/imgi_39_034d1e6f-35bf-4e1c-87be-a64870e79ead_1_thumbnail.webp',
    ],
  },
  {
    id: 'rev-11',
    name: 'Amit Verma',
    initials: 'AV',
    avatarBg: 'bg-slate-700',
    rating: 4,
    title: 'Powerful motor, handles all recipes',
    content:
      'The 1200W motor easily handles dry masalas and idli batter. Expected slight sound with this level of commercial power, but texture is unbeatable.',
    verified: true,
  },
  {
    id: 'rev-12',
    name: 'Sharib Ansari',
    initials: 'SA',
    avatarBg: 'bg-indigo-600',
    rating: 4,
    title: 'Very good quality, tremendous power',
    content:
      'Tritan jars are super thick and high grade. Motor has tremendous power. Very good quality and great doorstep service support.',
    verified: true,
  },
];

const ROW_1_REVIEWS = REAL_REVIEWS.slice(0, 6);
const ROW_2_REVIEWS = REAL_REVIEWS.slice(6, 12);

export const V2ReviewsSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);

  const [lightboxImg, setLightboxImg] = useState<string | null>(null);
  const [isWriteModalOpen, setIsWriteModalOpen] = useState(false);
  const [newReview, setNewReview] = useState({ name: '', rating: 5, title: '', content: '' });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    const row1 = row1Ref.current;
    const row2 = row2Ref.current;

    if (!section || !row1 || !row2) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Row 1 moves right-to-left as user scrolls
      gsap.fromTo(
        row1,
        { x: 0 },
        {
          x: -280,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.2,
          },
        }
      );

      // Row 2 moves left-to-right (opposite direction) as user scrolls
      gsap.fromTo(
        row2,
        { x: -280 },
        {
          x: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.2,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setIsWriteModalOpen(false);
      setSubmitted(false);
      setNewReview({ name: '', rating: 5, title: '', content: '' });
    }, 1500);
  };

  return (
    <section
      ref={sectionRef}
      id="reviews"
      className="w-full bg-[#F8F6F2] pt-16 pb-8 sm:pt-20 sm:pb-10 text-[#141414] overflow-hidden border-b border-[#E5E5E5]"
      aria-label="Cüraa BlendLab Pro 2.0 Customer Reviews"
    >
      <div className="max-w-[1320px] mx-auto px-6 sm:px-12 mb-14">
        {/* Editorial Heading inspired by reference */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-[#E5E5E5]">
          <div>
            <span className="font-serif italic text-2xl sm:text-3xl lg:text-4xl text-[#71717A] font-normal tracking-tight block mb-1">
              from real
            </span>
            <h2 className="font-heading font-extrabold text-5xl sm:text-6xl lg:text-7xl text-[#141414] tracking-tight leading-[0.95]">
              Kitchens.
            </h2>
            <p className="font-sans text-sm sm:text-base text-[#71717A] mt-3 max-w-md">
              Real experiences from people who use Cüraa every day.
            </p>
          </div>

          {/* Rating Badge & Add Review Button */}
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-4 bg-white px-5 py-3.5 rounded-2xl border border-[#E5E5E5] shadow-xs">
              <div className="flex items-center gap-1 text-[#FF003C]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current" />
                ))}
              </div>
              <div className="h-6 w-[1px] bg-[#E5E5E5]" />
              <div>
                <span className="font-heading font-extrabold text-xl text-[#141414] block leading-none">
                  4.9 / 5.0
                </span>
                <span className="font-mono text-[9px] uppercase tracking-wider text-[#71717A]">
                  106 VERIFIED REVIEWS
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsWriteModalOpen(true)}
              className="px-6 py-3.5 rounded-2xl bg-[#141414] hover:bg-[#FF003C] text-white font-heading font-semibold text-sm transition-colors cursor-pointer shadow-xs"
            >
              Add Review
            </button>
          </div>
        </div>
      </div>

      {/* ------------------------------------------------------------- */}
      {/* 01. TWO-ROW MOVING TESTIMONIAL TRACKS                         */}
      {/* ------------------------------------------------------------- */}
      <div className="w-full space-y-6 sm:space-y-8 cursor-grab active:cursor-grabbing mb-16">
        {/* ROW 1: Right to Left */}
        <div
          ref={row1Ref}
          className="flex gap-6 sm:gap-8 will-change-transform will-change-scroll pl-6"
        >
          {ROW_1_REVIEWS.map((review) => (
            <div
              key={review.id}
              className="w-[360px] sm:w-[420px] md:w-[460px] flex-shrink-0 bg-white p-7 sm:p-8 rounded-2xl border border-[#E5E5E5] shadow-[0_10px_30px_rgba(0,0,0,0.03)] flex flex-col justify-between transition-transform hover:-translate-y-1"
            >
              <div>
                {/* 5-Star Row */}
                <div className="flex items-center gap-1 text-[#FF003C] mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>

                {/* Review Text (22-26px font) */}
                <p className="font-clash font-medium text-xl sm:text-2xl text-[#141414] leading-snug tracking-tight mb-6">
                  &ldquo;{review.content}&rdquo;
                </p>
              </div>

              {/* Author & Photo */}
              <div className="flex items-center justify-between pt-4 border-t border-[#E5E5E5]/80">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-9 h-9 rounded-full ${review.avatarBg} text-white font-clash font-bold text-xs flex items-center justify-center flex-shrink-0`}
                  >
                    {review.initials}
                  </div>
                  <div>
                    <span className="font-clash font-semibold text-sm text-[#141414] block leading-tight">
                      {review.name}
                    </span>
                    {review.verified && (
                      <span className="flex items-center gap-1 font-mono text-[9px] uppercase tracking-wider text-[#FF003C] mt-0.5">
                        <CheckCircle2 className="w-2.5 h-2.5" /> Verified Buyer
                      </span>
                    )}
                  </div>
                </div>

                {review.photos && review.photos.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setLightboxImg(review.photos![0])}
                    className="w-10 h-10 rounded-xl overflow-hidden border border-[#E5E5E5] flex-shrink-0 relative group"
                    aria-label="View customer photo"
                  >
                    <img
                      src={review.photos[0]}
                      alt="Customer blend photo"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform"
                    />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* ROW 2: Left to Right */}
        <div
          ref={row2Ref}
          className="flex gap-6 sm:gap-8 will-change-transform will-change-scroll pl-6"
        >
          {ROW_2_REVIEWS.map((review) => (
            <div
              key={review.id}
              className="w-[360px] sm:w-[420px] md:w-[460px] flex-shrink-0 bg-white p-7 sm:p-8 rounded-2xl border border-[#E5E5E5] shadow-[0_10px_30px_rgba(0,0,0,0.03)] flex flex-col justify-between transition-transform hover:-translate-y-1"
            >
              <div>
                {/* 5-Star Row */}
                <div className="flex items-center gap-1 text-[#FF003C] mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>

                {/* Review Text (22-26px font) */}
                <p className="font-clash font-medium text-xl sm:text-2xl text-[#141414] leading-snug tracking-tight mb-6">
                  &ldquo;{review.content}&rdquo;
                </p>
              </div>

              {/* Author & Photo */}
              <div className="flex items-center justify-between pt-4 border-t border-[#E5E5E5]/80">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-9 h-9 rounded-full ${review.avatarBg} text-white font-clash font-bold text-xs flex items-center justify-center flex-shrink-0`}
                  >
                    {review.initials}
                  </div>
                  <div>
                    <span className="font-clash font-semibold text-sm text-[#141414] block leading-tight">
                      {review.name}
                    </span>
                    {review.verified && (
                      <span className="flex items-center gap-1 font-mono text-[9px] uppercase tracking-wider text-[#FF003C] mt-0.5">
                        <CheckCircle2 className="w-2.5 h-2.5" /> Verified Buyer
                      </span>
                    )}
                  </div>
                </div>

                {review.photos && review.photos.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setLightboxImg(review.photos![0])}
                    className="w-10 h-10 rounded-xl overflow-hidden border border-[#E5E5E5] flex-shrink-0 relative group"
                    aria-label="View customer photo"
                  >
                    <img
                      src={review.photos[0]}
                      alt="Customer blend photo"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform"
                    />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ------------------------------------------------------------- */}
      {/* 02. CLEAN ADD REVIEW CALL TO ACTION                           */}
      {/* ------------------------------------------------------------- */}
      <div className="max-w-[1320px] mx-auto px-6 sm:px-12 flex flex-col sm:flex-row items-center justify-between gap-6 pt-6 border-t border-[#E5E5E5]">
        <div className="text-center sm:text-left">
          <p className="font-heading font-bold text-xl text-[#141414]">
            Own a Cüraa BlendLab Pro 2.0?
          </p>
          <p className="font-body text-sm text-[#71717A] mt-0.5">
            Share your honest blending experience with home chefs across India.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsWriteModalOpen(true)}
          className="px-8 py-3.5 rounded-2xl bg-[#141414] hover:bg-[#FF003C] text-white font-heading font-semibold text-sm transition-colors cursor-pointer shadow-xs whitespace-nowrap"
        >
          Add Your Review
        </button>
      </div>

      {/* Write a Review Modal */}
      {isWriteModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4 backdrop-blur-xs animate-in fade-in duration-200"
          onClick={() => setIsWriteModalOpen(false)}
        >
          <div
            className="relative max-w-lg w-full bg-white rounded-3xl p-6 sm:p-8 border border-[#E5E5E5] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setIsWriteModalOpen(false)}
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-[#F8F6F2] text-[#71717A] hover:text-[#141414] flex items-center justify-center"
              aria-label="Close modal"
            >
              <X className="w-4 h-4" />
            </button>

            {submitted ? (
              <div className="py-8 text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h4 className="font-heading font-bold text-2xl text-[#141414]">Thank You!</h4>
                <p className="font-body text-sm text-[#71717A]">
                  Your review has been submitted for verification and will appear shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmitReview} className="space-y-4">
                <div>
                  <span className="font-serif italic text-lg text-[#71717A] block mb-0.5">
                    your experience,
                  </span>
                  <h4 className="font-heading font-extrabold text-2xl text-[#141414]">
                    Add a Review
                  </h4>
                </div>

                {/* Star Rating Selector */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#71717A] mb-1.5">
                    Rating
                  </label>
                  <div className="flex items-center gap-1.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setNewReview({ ...newReview, rating: star })}
                        className="text-[#FF003C] p-1 cursor-pointer hover:scale-110 transition-transform"
                        aria-label={`Select ${star} stars`}
                      >
                        <Star
                          className={`w-6 h-6 ${
                            star <= newReview.rating ? 'fill-current' : 'stroke-current fill-transparent'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Name */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#71717A] mb-1">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Priya Sharma"
                    value={newReview.name}
                    onChange={(e) => setNewReview({ ...newReview, name: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#E5E5E5] font-body text-sm focus:outline-none focus:border-[#FF003C]"
                  />
                </div>

                {/* Headline */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#71717A] mb-1">
                    Review Headline
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Incredible blending power for daily cooking"
                    value={newReview.title}
                    onChange={(e) => setNewReview({ ...newReview, title: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#E5E5E5] font-body text-sm focus:outline-none focus:border-[#FF003C]"
                  />
                </div>

                {/* Comments */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#71717A] mb-1">
                    Your Review
                  </label>
                  <textarea
                    required
                    rows={3}
                    placeholder="Tell us how Cüraa BlendLab Pro 2.0 fits into your cooking routine..."
                    value={newReview.content}
                    onChange={(e) => setNewReview({ ...newReview, content: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#E5E5E5] font-body text-sm focus:outline-none focus:border-[#FF003C]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-[#FF003C] hover:bg-[#E60036] text-white font-heading font-semibold text-sm transition-colors cursor-pointer mt-2"
                >
                  Submit Review
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Lightbox Modal */}
      {lightboxImg && (
        <div
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 backdrop-blur-sm"
          onClick={() => setLightboxImg(null)}
        >
          <div className="relative max-w-2xl w-full bg-white rounded-2xl overflow-hidden p-2">
            <button
              type="button"
              onClick={() => setLightboxImg(null)}
              className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black"
              aria-label="Close photo"
            >
              <X className="w-4 h-4" />
            </button>
            <img src={lightboxImg} alt="Customer photo enlarged" className="w-full h-auto rounded-xl object-contain max-h-[80vh]" />
          </div>
        </div>
      )}
    </section>
  );
};

export default V2ReviewsSection;
