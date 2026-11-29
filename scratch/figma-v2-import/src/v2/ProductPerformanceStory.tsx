import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ChevronLeft,
  ChevronRight,
  Zap,
  Gauge,
  Cpu,
  CheckCircle2,
  ShieldCheck,
  Layers,
  Wrench,
  Sparkles,
  Wind,
  Flame,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface FeatureCard {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
}

interface SlideData {
  id: string;
  index: string;
  counter: string;
  headlineBlack: string;
  headlineRed: string;
  description: string;
  features: FeatureCard[];
  image: string;
  alt: string;
  imageScale?: string;
}

const SLIDES: SlideData[] = [
  {
    id: 'slide-motor',
    index: '01',
    counter: '01 / 03',
    headlineBlack: '1200W',
    headlineRed: 'Beast Motor',
    description: 'High torque, high RPM, and pure copper winding engineered for raw power.',
    features: [
      {
        icon: <Zap className="w-5 h-5 text-[#FF003C] stroke-[2.2]" />,
        title: '1200W',
        subtitle: 'Powerful Motor',
      },
      {
        icon: <Gauge className="w-5 h-5 text-[#FF003C] stroke-[2.2]" />,
        title: '22,000 RPM',
        subtitle: 'High-Speed',
      },
      {
        icon: <Cpu className="w-5 h-5 text-[#FF003C] stroke-[2.2]" />,
        title: '100% Copper',
        subtitle: 'Pure Copper Winding',
      },
      {
        icon: <CheckCircle2 className="w-5 h-5 text-[#FF003C] stroke-[2.2]" />,
        title: '100% Efficiency',
        subtitle: 'Across All Preset Modes',
      },
    ],
    image: '/Images/Blender Rotor with Strawberries and Ice.png',
    alt: 'Cüraa BlendLab Pro 2.0 1200W Beast Motor Rotor with Strawberries and Ice',
  },
  {
    id: 'slide-durability',
    index: '02',
    counter: '02 / 03',
    headlineBlack: 'Built to Last',
    headlineRed: 'Commercial Grade',
    description: 'Precision sealing and durable construction, designed to handle everyday blending without mess.',
    features: [
      {
        icon: <ShieldCheck className="w-5 h-5 text-[#FF003C] stroke-[2.2]" />,
        title: 'Quad-Gasket',
        subtitle: 'Leakproof Sealing',
      },
      {
        icon: <Layers className="w-5 h-5 text-[#FF003C] stroke-[2.2]" />,
        title: 'Vibration Damped',
        subtitle: 'Elastomeric Mounts',
      },
      {
        icon: <Wrench className="w-5 h-5 text-[#FF003C] stroke-[2.2]" />,
        title: 'Heavy Duty',
        subtitle: 'Commercial Drive Coupler',
      },
      {
        icon: <CheckCircle2 className="w-5 h-5 text-[#FF003C] stroke-[2.2]" />,
        title: 'Food-Grade',
        subtitle: 'BPA-Free Certified',
      },
    ],
    image: '/Images/Exploded Blender Blade Assembly.png',
    alt: 'Cüraa BlendLab Pro 2.0 Commercial Grade Exploded Blade Assembly',
  },
  {
    id: 'slide-blades',
    index: '03',
    counter: '03 / 03',
    headlineBlack: '6 Blades',
    headlineRed: 'Laser Precision',
    description: 'Laser-cut stainless steel blades designed for smooth, consistent results from soft fruits to tough nuts.',
    features: [
      {
        icon: <Sparkles className="w-5 h-5 text-[#FF003C] stroke-[2.2]" />,
        title: '304 Stainless',
        subtitle: 'Food-Grade Alloy',
      },
      {
        icon: <Wind className="w-5 h-5 text-[#FF003C] stroke-[2.2]" />,
        title: '6-Leaf Vortex',
        subtitle: 'Multi-Angle Geometry',
      },
      {
        icon: <Zap className="w-5 h-5 text-[#FF003C] stroke-[2.2]" />,
        title: 'Laser-Cut',
        subtitle: 'Micro-Ground Edges',
      },
      {
        icon: <Flame className="w-5 h-5 text-[#FF003C] stroke-[2.2]" />,
        title: 'Instant Puree',
        subtitle: 'Smooth Every Blend',
      },
    ],
    image: '/Images/Six-Blade Stainless Steel Blender Assembly.png',
    alt: 'Cüraa BlendLab Pro 2.0 Six-Blade Stainless Steel Assembly',
  },
];

export const ProductPerformanceStory: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const activeSlideIndexRef = useRef(0);

  // Content slides and image refs
  const contentSlidesRef = useRef<(HTMLDivElement | null)[]>([]);
  const imageRefs = useRef<(HTMLImageElement | null)[]>([]);
  const progressFillsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) {
        contentSlidesRef.current.forEach((el, i) => {
          if (el) gsap.set(el, { opacity: i === 0 ? 1 : 0 });
        });
        imageRefs.current.forEach((el, i) => {
          if (el) gsap.set(el, { opacity: i === 0 ? 1 : 0 });
        });
        return;
      }

      // Initial state
      SLIDES.forEach((_, i) => {
        const content = contentSlidesRef.current[i];
        const img = imageRefs.current[i];

        if (i === 0) {
          if (content) gsap.set(content, { opacity: 1, y: 0, pointerEvents: 'auto' });
          if (img) gsap.set(img, { opacity: 1, scale: 1, y: 0 });
        } else {
          if (content) gsap.set(content, { opacity: 0, y: 25, pointerEvents: 'none' });
          if (img) gsap.set(img, { opacity: 0, scale: 0.94, y: 35 });
        }
      });

      const mm = gsap.matchMedia();

      // DESKTOP & TABLET (>= 768px): Pinned GSAP ScrollTrigger timeline with snappy scrub
      mm.add('(min-width: 768px)', () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            id: 'performance-slider-trigger',
            trigger: container,
            pin: true,
          scrub: 0.5,
          start: 'top top',
          end: '+=1200',
          anticipatePin: 1,
          onUpdate: (self) => {
            const p = self.progress;
            const idx = Math.min(2, Math.floor(p * 3));
            if (idx !== activeSlideIndexRef.current) {
              activeSlideIndexRef.current = idx;
              setActiveSlideIndex(idx);
            }

            // Update Progress Bar Fills accurately
            progressFillsRef.current.forEach((bar, i) => {
              if (!bar) return;
              const segStart = i * (1 / 3);
              const segEnd = (i + 1) * (1 / 3);
              let fill = 0;
              if (p >= segEnd) {
                fill = 100;
              } else if (p > segStart) {
                fill = ((p - segStart) / (segEnd - segStart)) * 100;
              }
              bar.style.width = `${fill}%`;
            });
          },
        },
      });

      const dur = 0.12;

      // Transition Slide 1 -> Slide 2 (around progress 0.33)
      const t1 = 0.30;
      if (contentSlidesRef.current[0]) {
        tl.to(contentSlidesRef.current[0], { opacity: 0, y: -20, pointerEvents: 'none', duration: dur, ease: 'power2.inOut' }, t1);
      }
      if (imageRefs.current[0]) {
        tl.to(imageRefs.current[0], { opacity: 0, scale: 0.95, y: -25, duration: dur, ease: 'power2.inOut' }, t1);
      }

      if (contentSlidesRef.current[1]) {
        tl.fromTo(contentSlidesRef.current[1], { opacity: 0, y: 25 }, { opacity: 1, y: 0, pointerEvents: 'auto', duration: dur, ease: 'power2.out' }, t1 + 0.04);
      }
      if (imageRefs.current[1]) {
        tl.fromTo(imageRefs.current[1], { opacity: 0, scale: 0.94, y: 35 }, { opacity: 1, scale: 1, y: 0, duration: dur * 1.2, ease: 'power2.out' }, t1 + 0.03);
      }

      // Transition Slide 2 -> Slide 3 (around progress 0.66)
      const t2 = 0.64;
      if (contentSlidesRef.current[1]) {
        tl.to(contentSlidesRef.current[1], { opacity: 0, y: -20, pointerEvents: 'none', duration: dur, ease: 'power2.inOut' }, t2);
      }
      if (imageRefs.current[1]) {
        tl.to(imageRefs.current[1], { opacity: 0, scale: 0.95, y: -25, duration: dur, ease: 'power2.inOut' }, t2);
      }

      if (contentSlidesRef.current[2]) {
        tl.fromTo(contentSlidesRef.current[2], { opacity: 0, y: 25 }, { opacity: 1, y: 0, pointerEvents: 'auto', duration: dur, ease: 'power2.out' }, t2 + 0.04);
      }
      if (imageRefs.current[2]) {
        tl.fromTo(imageRefs.current[2], { opacity: 0, scale: 0.94, y: 35 }, { opacity: 1, scale: 1, y: 0, duration: dur * 1.2, ease: 'power2.out' }, t2 + 0.03);
      }

        // Settle at third slide
        tl.to({}, { duration: 0.10 }, 0.90);
      });

      // MOBILE (< 768px): No scroll pinning, fluid layout
      mm.add('(max-width: 767px)', () => {
        contentSlidesRef.current.forEach((el, i) => {
          if (el) gsap.set(el, { opacity: i === 0 ? 1 : 0, y: 0, pointerEvents: i === 0 ? 'auto' : 'none' });
        });
        imageRefs.current.forEach((el, i) => {
          if (el) gsap.set(el, { opacity: i === 0 ? 1 : 0, scale: 1, y: 0 });
        });
        progressFillsRef.current.forEach((bar, i) => {
          if (bar) bar.style.width = i === 0 ? '100%' : '0%';
        });
      });
    }, container);

    return () => ctx.revert();
  }, []);

  const handleSlideJump = (index: number) => {
    setActiveSlideIndex(index);
    activeSlideIndexRef.current = index;
    const trigger = ScrollTrigger.getById('performance-slider-trigger');
    if (trigger) {
      const start = trigger.start;
      const end = trigger.end;
      const targetP = index === 0 ? 0.05 : index === 1 ? 0.48 : 0.88;
      const targetY = start + (end - start) * targetP;
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    } else {
      contentSlidesRef.current.forEach((el, i) => {
        if (el) {
          gsap.to(el, {
            opacity: i === index ? 1 : 0,
            y: i === index ? 0 : 20,
            pointerEvents: i === index ? 'auto' : 'none',
            duration: 0.35,
          });
        }
      });
      imageRefs.current.forEach((el, i) => {
        if (el) {
          gsap.to(el, {
            opacity: i === index ? 1 : 0,
            scale: i === index ? 1 : 0.94,
            duration: 0.35,
          });
        }
      });
      progressFillsRef.current.forEach((bar, i) => {
        if (bar) bar.style.width = i <= index ? '100%' : '0%';
      });
    }
  };

  const handleArrowStep = (dir: 'prev' | 'next') => {
    const nextIdx = dir === 'next'
      ? Math.min(activeSlideIndex + 1, SLIDES.length - 1)
      : Math.max(activeSlideIndex - 1, 0);
    handleSlideJump(nextIdx);
  };

  return (
    <section
      ref={containerRef}
      id="performance-story"
      className="relative w-full h-auto min-h-0 lg:h-screen lg:min-h-[680px] lg:max-h-[1020px] bg-[#FAF8F5] overflow-hidden flex flex-col justify-between text-[#141414] border-b border-[#E5E5E5] px-4 sm:px-12 lg:px-16 xl:px-20 py-8 sm:py-10"
      aria-label="Cüraa BlendLab Pro 2.0 Engineering Specifications"
    >
      {/* ------------------------------------------------------------- */}
      {/* FLOATING LEFT & RIGHT ARROW NAVIGATION BUTTONS                */}
      {/* Matching User Design: round white/grey on left, black on right*/}
      {/* ------------------------------------------------------------- */}
      <button
        type="button"
        onClick={() => handleArrowStep('prev')}
        disabled={activeSlideIndex === 0}
        aria-label="Previous slide"
        className="absolute left-4 sm:left-6 lg:left-8 top-1/2 -translate-y-1/2 z-40 w-11 h-11 rounded-full bg-white/90 backdrop-blur-md border border-[#E5E5E5] shadow-[0_4px_16px_rgba(0,0,0,0.08)] flex items-center justify-center text-[#141414] hover:bg-white hover:border-[#FF003C] disabled:opacity-20 disabled:cursor-not-allowed transition-all cursor-pointer"
      >
        <ChevronLeft className="w-5 h-5 stroke-[2.2]" />
      </button>

      <button
        type="button"
        onClick={() => handleArrowStep('next')}
        disabled={activeSlideIndex === SLIDES.length - 1}
        aria-label="Next slide"
        className="absolute right-4 sm:right-6 lg:right-8 top-1/2 -translate-y-1/2 z-40 w-11 h-11 rounded-full bg-[#141414] text-white shadow-[0_6px_20px_rgba(0,0,0,0.2)] flex items-center justify-center hover:bg-[#FF003C] disabled:opacity-20 disabled:cursor-not-allowed transition-all cursor-pointer"
      >
        <ChevronRight className="w-5 h-5 stroke-[2.2]" />
      </button>

      {/* ------------------------------------------------------------- */}
      {/* MAIN CONTENT STAGE (LEFT: 55% COPY & CARDS)                   */}
      {/* Container constrained to max-w-7xl for editorial typography   */}
      {/* ------------------------------------------------------------- */}
      <div className="relative w-full flex-1 flex items-center max-w-7xl mx-auto px-4 sm:px-8 z-20">
        {/* Left Side: Information, Titles, Description, 4 Feature Cards */}
        {/* Uses stable CSS Grid so container height NEVER shifts or reflows on scroll */}
        <div className="w-full lg:w-[58%] xl:w-[54%] z-20 grid grid-cols-1 grid-rows-1 py-4">
          {SLIDES.map((slide, idx) => (
            <div
              key={`content-${slide.id}`}
              ref={(el) => {
                contentSlidesRef.current[idx] = el;
              }}
              className="col-start-1 row-start-1 flex flex-col justify-center will-change-transform"
              style={{ pointerEvents: activeSlideIndex === idx ? 'auto' : 'none' }}
            >
              {/* Big Double-Line Headline: Line 1 Black, Line 2 Red */}
              <div className="mb-4 sm:mb-5">
                <h2 className="font-clash font-extrabold text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-[92px] text-[#141414] leading-[0.92] tracking-tight">
                  {slide.headlineBlack}
                </h2>
                <h3 className="font-clash font-extrabold text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-[76px] text-[#FF003C] leading-[0.95] tracking-tight mt-1 sm:mt-2">
                  {slide.headlineRed}
                </h3>
              </div>

              {/* Mobile Image: Display typography first, image second, description below */}
              <div className="flex lg:hidden w-full items-center justify-center my-3 py-1">
                <img
                  src={slide.image}
                  alt={slide.alt}
                  className="max-h-[220px] sm:max-h-[260px] w-auto object-contain drop-shadow-md"
                />
              </div>

              {/* Description Paragraph */}
              <p className="font-sans text-base sm:text-lg md:text-xl text-[#3F3F46] max-w-xl leading-relaxed mb-6 sm:mb-8 font-normal">
                {slide.description}
              </p>

              {/* Four Feature Metrics (2x2 Grid: No Card Border/Background, Primary Red Bordered Icons, Large Bold Typography) */}
              <div className="grid grid-cols-2 gap-x-6 sm:gap-x-10 gap-y-5 sm:gap-y-6 max-w-[500px] w-full">
                {slide.features.map((card) => (
                  <div
                    key={card.title}
                    className="flex items-center gap-3.5 sm:gap-4"
                  >
                    {/* Icon with Crisp Circular Border in Primary Brand Red (#FF003C), No Background Fill */}
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border-[1.5px] border-[#FF003C] flex items-center justify-center flex-shrink-0 bg-transparent text-[#FF003C]">
                      {card.icon}
                    </div>
                    <div className="flex flex-col min-w-0">
                      <span className="font-clash font-bold text-base sm:text-lg lg:text-xl text-[#141414] leading-tight whitespace-nowrap">
                        {card.title}
                      </span>
                      <span className="font-sans text-xs sm:text-[13px] text-[#71717A] font-medium leading-tight mt-1 whitespace-nowrap">
                        {card.subtitle}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ------------------------------------------------------------- */}
      {/* PRODUCT IMAGE ANCHORED AT BOTTOM-RIGHT (POSITION ABSOLUTE)     */}
      {/* Clean scaled sizing with NO cropping, full visual intact       */}
      {/* ------------------------------------------------------------- */}
      <div className="hidden lg:block absolute right-4 sm:right-8 lg:right-10 xl:right-14 bottom-16 sm:bottom-20 pointer-events-none z-10">
        {SLIDES.map((slide, idx) => (
          <div
            key={`img-container-${slide.id}`}
            className="absolute right-0 bottom-0 flex items-end justify-end w-[420px] lg:w-[480px] xl:w-[530px] h-[380px] lg:h-[440px] xl:h-[480px]"
          >
            <img
              ref={(el) => {
                imageRefs.current[idx] = el;
              }}
              src={slide.image}
              alt={slide.alt}
              draggable={false}
              className="max-h-full max-w-full w-auto h-auto object-contain object-bottom object-right drop-shadow-[0_20px_45px_rgba(0,0,0,0.12)] select-none will-change-transform"
            />
          </div>
        ))}
      </div>

      {/* ------------------------------------------------------------- */}
      {/* BOTTOM THREE-STEP PROGRESS BAR (01, 02, 03)                   */}
      {/* Number above horizontal line with active #FF003C fill         */}
      {/* ------------------------------------------------------------- */}
      <footer className="w-full max-w-7xl mx-auto px-4 sm:px-8 pt-4 border-t border-[#EAE7E1] z-30">
        <div className="grid grid-cols-3 gap-6 sm:gap-12">
          {SLIDES.map((slide, idx) => {
            const isActive = activeSlideIndex === idx;
            return (
              <button
                key={`footer-step-${slide.id}`}
                type="button"
                onClick={() => handleSlideJump(idx)}
                className="flex flex-col gap-2 text-left group cursor-pointer focus:outline-none"
                aria-label={`Jump to slide ${slide.index}`}
              >
                {/* Number Label Above Line */}
                <span
                  className={`font-mono text-xs sm:text-sm font-bold tracking-wider transition-colors duration-200 ${
                    isActive ? 'text-[#141414]' : 'text-[#A1A1AA] group-hover:text-[#141414]'
                  }`}
                >
                  {slide.index}
                </span>

                {/* Progress Bar Line */}
                <div className="w-full h-[3px] bg-[#E5E5E5] relative overflow-hidden rounded-full">
                  <div
                    ref={(el) => {
                      progressFillsRef.current[idx] = el;
                    }}
                    className={`absolute left-0 top-0 h-full transition-[background-color] duration-200 ${
                      isActive ? 'bg-[#FF003C]' : 'bg-[#141414]'
                    }`}
                    style={{ width: idx === 0 ? '0%' : '0%' }}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </footer>
    </section>
  );
};

export default ProductPerformanceStory;