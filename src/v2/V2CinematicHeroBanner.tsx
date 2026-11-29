import React, { useEffect, useRef } from 'react';
import { ChevronDown, Play, Menu, ArrowDown } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const V2CinematicHeroBanner: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const blenderRef = useRef<HTMLImageElement>(null);
  const shadowRef = useRef<HTMLDivElement>(null);
  const leftTextRef = useRef<HTMLDivElement>(null);
  const rightTextRef = useRef<HTMLDivElement>(null);
  const waveLineRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const blender = blenderRef.current;
    const shadow = shadowRef.current;
    const leftText = leftTextRef.current;
    const rightText = rightTextRef.current;
    const waveLine = waveLineRef.current;

    if (!container || !blender || !shadow) return;

    // Honor prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // 1. Initial entrance timeline: bottom-to-top opacity fade & rotation
      const entranceTl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: 'top 85%',
          end: 'top 25%',
          scrub: 1.2,
        },
      });

      entranceTl.fromTo(
        blender,
        {
          opacity: 0,
          y: 70,
          rotation: -14,
          scale: 0.92,
          transformPerspective: 1000,
          rotateY: 18,
        },
        {
          opacity: 1,
          y: 0,
          rotation: -4,
          scale: 1,
          rotateY: 0,
          ease: 'power2.out',
        }
      );

      entranceTl.fromTo(
        shadow,
        {
          opacity: 0,
          scaleX: 0.5,
          scaleY: 0.5,
        },
        {
          opacity: 1,
          scaleX: 1,
          scaleY: 1,
          ease: 'power2.out',
        },
        0
      );

      // 2. Continuous scroll scrubbing: cinematic 3D product camera rotation
      const scrubTl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.8,
        },
      });

      scrubTl.to(blender, {
        rotation: 4,
        rotateY: -12,
        y: -30,
        scale: 1.04,
        ease: 'none',
      });

      if (leftText && rightText) {
        scrubTl.to(
          leftText,
          {
            x: -30,
            opacity: 0.85,
            ease: 'none',
          },
          0
        );
        scrubTl.to(
          rightText,
          {
            x: 30,
            opacity: 0.85,
            ease: 'none',
          },
          0
        );
      }

      if (waveLine) {
        scrubTl.to(
          waveLine,
          {
            strokeDashoffset: -120,
            ease: 'none',
          },
          0
        );
      }
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[calc(100vh-64px)] min-h-[640px] max-h-[960px] bg-[#F8F6F2] overflow-hidden flex flex-col justify-between py-5 sm:py-6 px-4 sm:px-8 lg:px-12 select-none border-b border-[#E5E5E5]"
      style={{
        backgroundImage: 'repeating-linear-gradient(to bottom, transparent, transparent 27px, rgba(20, 20, 20, 0.028) 28px)',
      }}
    >
      {/* 01. Top HUD Bar */}
      <div className="w-full flex items-center justify-between z-20 shrink-0">
        {/* Left: Circular Chevron Down Button */}
        <button
          type="button"
          onClick={() => {
            const el = document.getElementById('features');
            el?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white border border-[#E5E5E5] shadow-xs flex items-center justify-center text-[#141414] hover:bg-[#141414] hover:text-white transition-all cursor-pointer"
          aria-label="Scroll to product features"
        >
          <ChevronDown className="w-4 h-4" />
        </button>

        {/* Center: Audio Waveform Ticks + CÜRAA • BLENDLAB PRO 2.0 */}
        <div className="flex flex-col items-center">
          <div className="flex items-center gap-[2.5px] h-3.5 mb-1.5 justify-center opacity-70">
            <span className="w-[1.5px] h-1.5 bg-[#71717A]" />
            <span className="w-[1.5px] h-2 bg-[#71717A]" />
            <span className="w-[1.5px] h-3 bg-[#71717A]" />
            <span className="w-[1.5px] h-4 bg-[#141414]" />
            <span className="w-[1.5px] h-3.5 bg-[#71717A]" />
            <span className="w-[1.5px] h-2.5 bg-[#71717A]" />
            <span className="w-[1.5px] h-3 bg-[#71717A]" />
            <span className="w-[1.5px] h-2 bg-[#71717A]" />
            <span className="w-[1.5px] h-1.5 bg-[#71717A]" />
          </div>
          <span className="font-mono text-[9px] sm:text-[10px] md:text-[11px] font-semibold text-[#71717A] tracking-[0.28em] uppercase">
            CÜRAA &nbsp;•&nbsp; BLENDLAB PRO 2.0
          </span>
        </div>

        {/* Right: Pill Badge with 1200W + Red Dot + Signal Bars */}
        <div className="bg-white px-3 sm:px-3.5 py-1.5 rounded-full border border-[#E5E5E5] shadow-xs flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#FF003C] animate-pulse" />
          <span className="font-mono text-[11px] sm:text-xs font-bold text-[#141414]">1200W</span>
          <div className="flex items-end gap-[1.5px] h-3 pb-[1px]" aria-hidden="true">
            <span className="w-[2px] h-1 bg-[#141414] rounded-xs" />
            <span className="w-[2px] h-1.5 bg-[#141414] rounded-xs" />
            <span className="w-[2px] h-2 bg-[#141414] rounded-xs" />
            <span className="w-[2px] h-3 bg-[#141414] rounded-xs" />
          </div>
        </div>
      </div>

      {/* 02. Center Visual Stage */}
      <div className="relative w-full my-auto flex items-center justify-center grow">
        {/* Horizontal Red Sine Wave passing behind everything */}
        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 w-full pointer-events-none z-0 overflow-hidden">
          <svg
            className="w-full h-24"
            viewBox="0 0 1440 96"
            fill="none"
            preserveAspectRatio="none"
          >
            <path
              ref={waveLineRef}
              d="M0,48 Q200,43 400,48 T800,52 T1200,45 T1440,48"
              stroke="#FF003C"
              strokeWidth="1.8"
              strokeOpacity="0.95"
            />
          </svg>
        </div>

        {/* 3-Column Split Typography & Center Blender */}
        <div className="relative z-10 w-full max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-center justify-between gap-2 md:gap-4 px-2 sm:px-4">
          
          {/* Left Column: Blending. + REIN */}
          <div ref={leftTextRef} className="flex flex-col items-center md:items-start justify-center">
            <span className="font-serif italic text-2xl sm:text-4xl md:text-5xl lg:text-6xl text-[#141414] leading-none mb-1 sm:mb-2 font-normal">
              Blending.
            </span>
            <span className="font-clash font-extrabold text-[18vw] sm:text-[14vw] md:text-[9.5vw] lg:text-[10vw] leading-[0.82] tracking-tighter text-[#141414] uppercase select-none">
              REIN
            </span>
          </div>

          {/* Center Column: Blender Hardware Display */}
          <div className="relative flex flex-col items-center justify-center my-2 md:my-0 shrink-0 px-2 sm:px-4">
            <div className="relative flex flex-col items-center">
              <img
                ref={blenderRef}
                src="/assets/version02/blender-tilted-hero.png"
                alt="Cüraa BlendLab Pro 2.0 Tilted Studio Cutout"
                className="w-[160px] sm:w-[200px] md:w-[230px] lg:w-[260px] xl:w-[275px] h-auto object-contain select-none transition-transform"
                style={{
                  transform: 'rotate(-4deg)',
                }}
              />
              {/* Realistic Ground Contact Shadow */}
              <div
                ref={shadowRef}
                className="w-[160px] sm:w-[190px] md:w-[220px] h-[20px] rounded-[50%] bg-[radial-gradient(ellipse_at_center,rgba(20,20,20,0.32)_0%,rgba(20,20,20,0)_70%)] blur-[4px] mt-[-4px]"
              />
            </div>
            {/* Center Subtitle */}
            <p className="font-serif italic text-base sm:text-lg md:text-xl lg:text-2xl text-[#141414] mt-2 font-normal text-center select-none">
              Power meets precision.
            </p>
          </div>

          {/* Right Column: VENTED. */}
          <div ref={rightTextRef} className="flex items-baseline justify-center md:justify-end">
            <span className="font-clash font-extrabold text-[18vw] sm:text-[14vw] md:text-[9.5vw] lg:text-[10vw] leading-[0.82] tracking-tighter text-[#141414] uppercase select-none">
              VENTED
            </span>
            {/* Solid Brand Red Square Period */}
            <span className="inline-block w-[2.2vw] sm:w-[1.8vw] md:w-[1.3vw] lg:w-[1.2vw] h-[2.2vw] sm:h-[1.8vw] md:h-[1.3vw] lg:h-[1.2vw] bg-[#FF003C] ml-1 sm:ml-2 self-end mb-[0.14em] shrink-0" />
          </div>
        </div>
      </div>

      {/* 03. Bottom HUD Bar */}
      <div className="w-full flex flex-col sm:flex-row items-center sm:items-end justify-between gap-3 sm:gap-4 z-20 shrink-0">
        {/* Left: Technical Readout */}
        <div className="font-mono text-[9px] sm:text-[10px] md:text-[11px] text-[#71717A] tracking-wider leading-relaxed text-center sm:text-left order-2 sm:order-1">
          <div>1200W HIGH PERFORMANCE BLENDER</div>
          <div>22,000 RPM &nbsp;•&nbsp; MULTI-BLEND MODES</div>
        </div>

        {/* Center: Floating Interaction Pill */}
        <div className="bg-[#141414] text-white pl-2 pr-5 py-2 rounded-full flex items-center gap-3.5 shadow-xl border border-white/10 hover:border-white/20 transition-all cursor-pointer group order-1 sm:order-2">
          <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#FF003C] flex items-center justify-center text-white shadow-xs group-hover:scale-105 transition-transform">
            <Play className="w-3.5 h-3.5 fill-current ml-0.5 text-white" />
          </span>
          <span className="font-sans text-xs sm:text-sm font-medium tracking-normal text-white">
            Explore BlendLab Pro 2.0
          </span>
          <Menu className="w-4 h-4 text-[#A1A1AA] group-hover:text-white transition-colors" />
        </div>

        {/* Right: Scroll Indicator */}
        <div className="font-mono text-[9px] sm:text-[10px] md:text-[11px] text-[#71717A] tracking-widest font-medium flex items-center gap-1.5 order-3">
          <span>— SCROLL TO EXPLORE</span>
          <ArrowDown className="w-3.5 h-3.5 text-[#FF003C] animate-bounce" />
        </div>
      </div>
    </div>
  );
};
