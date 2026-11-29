import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface FeatureItem {
  id: string;
  number: string;
  title: string;
  displayTitle: string;
  description: string;
  image: string;
}

const FEATURES: FeatureItem[] = [
  {
    id: 'feature-hands-free',
    number: '01',
    title: 'Hands-free Operation',
    displayTitle: 'HANDS-FREE OPERATION',
    description: 'Set and forget. Automatic 45-second cycle with illuminated LED countdown.',
    image: '/Images/hands-free-operation.png',
  },
  {
    id: 'feature-coupler',
    number: '02',
    title: 'Heavy-Duty Coupler for Long Life',
    displayTitle: 'HEAVY-DUTY COUPLER',
    description: 'Commercial-grade drive coupling designed for sustained torque and maximum longevity.',
    image: '/Images/heavy-duty-coupler.png',
  },
  {
    id: 'feature-lock',
    number: '03',
    title: 'Safety Lock',
    displayTitle: 'SAFETY LOCK',
    description: 'Ensures precision jar alignment before blending to prevent accidental startups.',
    image: '/Images/safety-lock.png',
  },
  {
    id: 'feature-cooling',
    number: '04',
    title: 'Smart Cooling Vents',
    displayTitle: 'SMART COOLING VENTS',
    description: 'Radial vent geometry dissipates motor heat and prevents thermal throttling.',
    image: '/Images/smart-cooling-vents.png',
  },
  {
    id: 'feature-spillage',
    number: '05',
    title: 'Spillage Hole',
    displayTitle: 'SPILLAGE HOLE',
    description: 'Dedicated drainage channel protects internal circuitry from countertop overflows.',
    image: '/Images/spillage-hole.png',
  },
  {
    id: 'feature-suction',
    number: '06',
    title: 'Suction Feet Keep it Steady',
    displayTitle: 'SUCTION FEET',
    description: 'High-vacuum suction feet anchor the blender firmly to any countertop at 22,000 RPM.',
    image: '/Images/suction-feet.png',
  },
  {
    id: 'feature-pads',
    number: '07',
    title: 'Mounting Rubber Pads',
    displayTitle: 'MOUNTING RUBBER PADS',
    description: 'Elastomeric damping pads absorb motor vibration for remarkably stable operation.',
    image: '/Images/mounting-rubber-pads.png',
  },
  {
    id: 'feature-bottom-vent',
    number: '08',
    title: 'Bottom Vent',
    displayTitle: 'BOTTOM VENT',
    description: 'Engineered induction intake creates continuous airflow for optimal motor circulation.',
    image: '/Images/bottom-vent.png',
  },
];

export const ProductFeatureStory: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const cardImagesRef = useRef<(HTMLImageElement | null)[]>([]);
  const [activeCardIndex, setActiveCardIndex] = useState(0);
  const activeCardIndexRef = useRef(0);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;

    if (!section || !track) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // TABLET & DESKTOP (>= 768px): Full-width pinned horizontal scrub with comfortable scroll runway
      mm.add('(min-width: 768px)', () => {
        if (prefersReducedMotion) return;

        const getScrollDistance = () => {
          return Math.max(0, track.scrollWidth - window.innerWidth + 80);
        };

        const tl = gsap.timeline({
          scrollTrigger: {
            id: 'feature-story-trigger',
            trigger: section,
            pin: true,
            scrub: 0.5,
            start: 'top top',
            end: () => `+=${getScrollDistance()}`,
            invalidateOnRefresh: true,
            anticipatePin: 1,
            onUpdate: (self) => {
              const idx = Math.min(
                FEATURES.length - 1,
                Math.round(self.progress * (FEATURES.length - 1))
              );
              if (idx !== activeCardIndexRef.current) {
                activeCardIndexRef.current = idx;
                setActiveCardIndex(idx);
              }
            },
          },
        });

        // Translate the full-width track across the entire pinned scroll
        tl.to(track, {
          x: () => -getScrollDistance(),
          ease: 'none',
          duration: 1,
        });
      });

      // MOBILE (< 768px): Native swipeable snapping with entrance animation
      mm.add('(max-width: 767px)', () => {
        gsap.from(track.children, {
          opacity: 0,
          y: 20,
          stagger: 0.1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 85%',
          },
        });
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const handleScrollStep = (dir: 'prev' | 'next') => {
    const nextIdx = dir === 'next' 
      ? Math.min(activeCardIndex + 1, FEATURES.length - 1) 
      : Math.max(activeCardIndex - 1, 0);
    
    setActiveCardIndex(nextIdx);
    activeCardIndexRef.current = nextIdx;

    const track = trackRef.current;
    const card = cardsRef.current[nextIdx];
    const trigger = ScrollTrigger.getById('feature-story-trigger');

    if (trigger && track && card) {
      const cardLeft = card.offsetLeft;
      const targetOffset = Math.max(0, cardLeft - 520);
      const maxScroll = Math.max(1, track.scrollWidth - window.innerWidth);
      const progress = Math.min(1, Math.max(0, targetOffset / maxScroll));
      const targetY = trigger.start + (trigger.end - trigger.start) * progress;
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    } else {
      card?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="feature-story"
      className="relative w-full bg-[#F6F4F0] min-h-0 py-12 lg:py-20 lg:min-h-screen overflow-hidden border-b border-[#E5E5E5] flex flex-col justify-center"
      aria-label="BlendLab Pro 2.0 Feature Stories"
    >
      {/* Full-Width Horizontal Scroll Track: Scroll linked with smooth pinning on desktop, fluid touch-pan-y on mobile */}
      <div
        ref={trackRef}
        className="flex flex-col lg:flex-row flex-nowrap items-start lg:items-center w-full lg:w-max overflow-x-auto lg:overflow-visible no-scrollbar will-change-transform px-6 sm:px-12 lg:pl-20 lg:pr-0 touch-pan-y"
      >
        {/* ITEM 0: Editorial Lead Text */}
        <div className="shrink-0 w-full lg:w-[540px] xl:w-[600px] flex flex-col justify-center mb-8 lg:mb-0 lg:pr-14">
          <span className="block font-serif italic text-2xl sm:text-3xl lg:text-4xl xl:text-5xl text-[#141414] font-normal tracking-tight mb-2 sm:mb-3">
            small details,
          </span>
          <h2 className="font-clash font-extrabold text-4xl sm:text-5xl lg:text-7xl xl:text-8xl text-[#141414] leading-[0.98] tracking-normal mb-4 sm:mb-6">
            Big difference.
          </h2>
          <p className="font-body text-base sm:text-lg lg:text-xl text-[#52525B] max-w-md leading-relaxed mb-6 sm:mb-8">
            Explore what makes every blend better.
          </p>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleScrollStep('prev')}
                aria-label="Previous feature"
                className="w-10 h-10 rounded-full border border-[#D4D4D8] flex items-center justify-center text-[#141414] hover:border-[#FF003C] hover:bg-[#FF003C] hover:text-white transition-all cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4 stroke-[2]" />
              </button>
              <button
                type="button"
                onClick={() => handleScrollStep('next')}
                aria-label="Next feature"
                className="w-10 h-10 rounded-full border border-[#D4D4D8] flex items-center justify-center text-[#141414] hover:border-[#FF003C] hover:bg-[#FF003C] hover:text-white transition-all cursor-pointer"
              >
                <ChevronRight className="w-4 h-4 stroke-[2]" />
              </button>
            </div>
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#71717A]">
              <span className="font-bold text-[#FF003C]">{String(activeCardIndex + 1).padStart(2, '0')}</span>
              <span>/</span>
              <span>{String(FEATURES.length).padStart(2, '0')}</span>
            </div>
          </div>
        </div>

        {/* Mobile Horizontal Card Container / Desktop inline track */}
        <div className="flex flex-row items-start overflow-x-auto lg:overflow-visible w-full lg:w-auto pb-4 lg:pb-0 gap-5 sm:gap-8 lg:gap-14 no-scrollbar touch-pan-x">
          {/* ITEMS 1 TO 8: The 8 Feature Cards */}
          {FEATURES.map((item, index) => (
            <div
              key={item.id}
              ref={(el) => { cardsRef.current[index] = el; }}
              className="shrink-0 w-[280px] sm:w-[340px] lg:w-[440px] xl:w-[460px] group flex flex-col snap-start"
            >
              {/* Flat Tactile Card Frame (Zero Shadows, Clean Frameless Edge) */}
              <div className="relative w-full h-[200px] sm:h-[260px] lg:h-[350px] rounded-2xl bg-[#0D0507] overflow-hidden">
                {/* High-Resolution Generated Image */}
                <div className="w-full h-full overflow-hidden">
                  <img
                    ref={(el) => { cardImagesRef.current[index] = el; }}
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover will-change-transform transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>

                {/* Luxury Cinematic Vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10 pointer-events-none" />
              </div>

              {/* Subtle Accent Line Below Card */}
              <div className="w-full h-[1.5px] bg-[#E5E5E5] mt-4 mb-3 sm:mt-5 sm:mb-4 overflow-hidden rounded-full">
                <div className="w-16 h-full bg-[#FF003C]" />
              </div>

              {/* Title & Description with Aligned Rotated Circle Arrow */}
              <div className="px-0.5 flex flex-col">
                <div className="flex items-center justify-between gap-4 mb-1.5 sm:mb-2">
                  <h3 className="font-heading font-bold text-lg sm:text-2xl text-[#141414] tracking-tight leading-snug">
                    {item.title}
                  </h3>
                  <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-[#D4D4D8] flex items-center justify-center text-[#FF003C] flex-shrink-0 group-hover:border-[#FF003C] group-hover:bg-[#FF003C] group-hover:text-white transition-all duration-300">
                    <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2.2]" />
                  </div>
                </div>
                <p className="font-body text-xs sm:text-base text-[#52525B] leading-relaxed max-w-sm">
                  {item.description}
                </p>
              </div>
            </div>
          ))}

          {/* End Spacing Buffer */}
          <div className="shrink-0 w-4 lg:w-[50px]" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
};

export default ProductFeatureStory;
