import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const ProductIntroduction: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const leftBlockRef = useRef<HTMLDivElement>(null);
  const leftBlockOutlineRef = useRef<HTMLDivElement>(null);
  const artOfRef = useRef<HTMLSpanElement>(null);
  const leftHeadlineRef = useRef<HTMLHeadingElement>(null);
  const leftHeadlineOutlineRef = useRef<HTMLHeadingElement>(null);
  const rightHeadlineRef = useRef<HTMLHeadingElement>(null);
  const rightHeadlineOutlineRef = useRef<HTMLHeadingElement>(null);
  const rightBlockRef = useRef<HTMLDivElement>(null);
  const rightBlockOutlineRef = useRef<HTMLDivElement>(null);
  const productWrapperRef = useRef<HTMLDivElement>(null);
  const productImgRef = useRef<HTMLImageElement>(null);
  const shadowRef = useRef<HTMLDivElement>(null);
  const supportingTextRef = useRef<HTMLParagraphElement>(null);
  const redLineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const leftBlock = leftBlockRef.current;
    const leftBlockOutline = leftBlockOutlineRef.current;
    const artOf = artOfRef.current;
    const leftHeadline = leftHeadlineRef.current;
    const leftHeadlineOutline = leftHeadlineOutlineRef.current;
    const rightHeadline = rightHeadlineRef.current;
    const rightHeadlineOutline = rightHeadlineOutlineRef.current;
    const rightBlock = rightBlockRef.current;
    const rightBlockOutline = rightBlockOutlineRef.current;
    const productWrapper = productWrapperRef.current;
    const productImg = productImgRef.current;
    const shadow = shadowRef.current;
    const supportingText = supportingTextRef.current;
    const redLine = redLineRef.current;

    if (!container || !productImg || !leftHeadline || !rightHeadline || !shadow) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          isDesktop: '(min-width: 900px)',
          isTablet: '(min-width: 600px) and (max-width: 899px)',
          isMobile: '(max-width: 599px)',
        },
        (context) => {
          const { isDesktop } = context.conditions as { isDesktop: boolean };

          if (prefersReducedMotion) {
            gsap.set(
              [
                leftHeadline,
                leftHeadlineOutline,
                rightHeadline,
                rightHeadlineOutline,
                artOf,
                supportingText,
              ],
              { y: 0, opacity: 1 }
            );
            gsap.set(productImg, { y: 0, rotation: 30, rotateY: -6, opacity: 1, scale: 1 });
            gsap.set(shadow, { opacity: 1, scale: 1 });
            return;
          }

          // -----------------------------------------------------------
          // 01. ENTRANCE SEQUENCE
          // -----------------------------------------------------------
          const entranceTl = gsap.timeline({
            defaults: { ease: 'power3.out' },
          });

          // Set initial states
          gsap.set([leftHeadline, leftHeadlineOutline], { yPercent: 115 });
          gsap.set([rightHeadline, rightHeadlineOutline], { yPercent: -115 });
          gsap.set(artOf, { opacity: 0, y: 14 });
          gsap.set(supportingText, { opacity: 0, y: 16 });
          gsap.set(redLine, { scaleX: 0, transformOrigin: 'center' });
          gsap.set(productImg, {
            y: 95,
            rotation: 10,
            rotateY: 2,
            opacity: 0,
            scale: 0.92,
            transformPerspective: 1000,
          });
          gsap.set(shadow, { opacity: 0, scale: 0.5 });

          // 1. Red Line draws across behind product
          entranceTl.to(redLine, {
            scaleX: 1,
            duration: 0.9,
            ease: 'expo.inOut',
          });

          // 2. Left headline reveals through vertical text mask & "the art of"
          entranceTl.to(
            [leftHeadline, leftHeadlineOutline],
            {
              yPercent: 0,
              duration: 1.1,
            },
            '-=0.6'
          );

          entranceTl.to(
            artOf,
            {
              opacity: 1,
              y: 0,
              duration: 0.7,
            },
            '-=0.8'
          );

          // 3. Center blender rises from bottom with opacity and rotates smoothly to 30 degrees right side
          entranceTl.to(
            productImg,
            {
              y: 0,
              rotation: 30,
              rotateY: -6,
              opacity: 1,
              scale: 1,
              duration: 1.25,
              ease: 'power2.out',
            },
            '-=0.9'
          );

          // 4. Ground contact shadow appears
          entranceTl.to(
            shadow,
            {
              opacity: 1,
              scale: 1,
              duration: 1.0,
              ease: 'power2.out',
            },
            '-=1.0'
          );

          // 5. Right headline (solid red layer + outline layer) reveals from opposite direction
          entranceTl.to(
            [rightHeadline, rightHeadlineOutline],
            {
              yPercent: 0,
              duration: 1.1,
            },
            '-=0.9'
          );

          // 6. Supporting text reveals
          entranceTl.to(
            supportingText,
            {
              opacity: 1,
              y: 0,
              duration: 0.8,
            },
            '-=0.7'
          );

          // -----------------------------------------------------------
          // 02. SCROLL-DRIVEN MOTION
          // -----------------------------------------------------------
          const scrollTl = gsap.timeline({
            scrollTrigger: {
              trigger: container,
              start: 'top top',
              end: 'bottom top',
              scrub: 1,
              pin: false,
            },
          });

          // Headlines gentle fade on scroll without pushing text off-screen
          scrollTl.to(
            [leftBlock, leftBlockOutline],
            {
              x: isDesktop ? -50 : -20,
              opacity: 0.65,
              ease: 'none',
            },
            0
          );

          scrollTl.to(
            [rightBlock, rightBlockOutline],
            {
              x: isDesktop ? 40 : 15,
              opacity: 0.65,
              ease: 'none',
            },
            0
          );

          // Product rotates slightly further on scroll
          scrollTl.to(
            productImg,
            {
              rotation: 34,
              rotateY: -8,
              ease: 'none',
            },
            0
          );

          scrollTl.to(
            productWrapper,
            {
              y: -35,
              scale: 1.04,
              ease: 'none',
            },
            0
          );

          // -----------------------------------------------------------
          // 03. POINTER-BASED 2.5D PRODUCT TILT (DESKTOP ONLY)
          // -----------------------------------------------------------
          if (isDesktop) {
            const handleMouseMove = (e: MouseEvent) => {
              const rect = container.getBoundingClientRect();
              if (e.clientY < rect.top || e.clientY > rect.bottom) return;

              const centerX = rect.left + rect.width / 2;
              const centerY = rect.top + rect.height / 2;
              const normX = (e.clientX - centerX) / (rect.width / 2);
              const normY = (e.clientY - centerY) / (rect.height / 2);

              gsap.to(productImg, {
                rotation: 30 + normX * 4,
                rotateY: -6 + normX * 6,
                rotateX: -normY * 4,
                transformPerspective: 1000,
                duration: 0.5,
                ease: 'power2.out',
                overwrite: 'auto',
              });

              gsap.to(shadow, {
                x: normX * 8,
                duration: 0.5,
                ease: 'power2.out',
                overwrite: 'auto',
              });
            };

            const handleMouseLeave = () => {
              gsap.to(productImg, {
                rotation: 30,
                rotateY: -6,
                rotateX: 0,
                duration: 0.8,
                ease: 'power2.out',
                overwrite: 'auto',
              });
              gsap.to(shadow, {
                x: 0,
                duration: 0.8,
                ease: 'power2.out',
                overwrite: 'auto',
              });
            };

            container.addEventListener('mousemove', handleMouseMove);
            container.addEventListener('mouseleave', handleMouseLeave);

            return () => {
              container.removeEventListener('mousemove', handleMouseMove);
              container.removeEventListener('mouseleave', handleMouseLeave);
            };
          }
        }
      );
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      id="product-introduction"
      className="relative w-full h-[520px] sm:h-[600px] lg:h-[calc(100vh-64px)] lg:min-h-[640px] lg:max-h-[1020px] bg-[#F6F4F0] overflow-hidden flex items-center justify-center border-b border-[#E5E5E5]"
      style={{
        backgroundImage:
          'repeating-linear-gradient(to bottom, transparent, transparent 27px, rgba(20, 20, 20, 0.024) 28px)',
      }}
      aria-label="Cüraa BlendLab Pro 2.0 Product Introduction"
    >
      {/* 01. Thin Cüraa Red Line running horizontally behind the product across full screen */}
      <div
        ref={redLineRef}
        className="absolute inset-x-0 top-1/2 -translate-y-1/2 w-full h-[1.5px] bg-[#FF003C] pointer-events-none z-0 opacity-85"
        aria-hidden="true"
      />

      {/* ------------------------------------------------------------- */}
      {/* LAYER 1 (BEHIND PRODUCT, z-10): SOLID TEXT LAYERS            */}
      {/* ------------------------------------------------------------- */}

      {/* Left Headline Block: "the art of" + "Blending." (Solid Layer) */}
      <div
        ref={leftBlockRef}
        className="absolute top-[10%] sm:top-[14%] left-[5vw] sm:left-[7vw] lg:left-[8vw] z-10 pointer-events-none will-change-transform"
      >
        <div className="overflow-hidden mb-1 sm:mb-2">
          <span
            ref={artOfRef}
            className="block font-serif italic text-xl sm:text-2xl md:text-3xl lg:text-4xl text-[#141414] font-normal tracking-tight"
          >
            the art of
          </span>
        </div>
        <div className="overflow-hidden pb-4 -mb-4">
          <h1
            ref={leftHeadlineRef}
            className="font-clash font-extrabold text-[15vw] sm:text-[13vw] md:text-[10vw] lg:text-[8.8vw] text-[#141414] leading-[0.98] tracking-tight select-none pb-2"
          >
            Blending.
          </h1>
        </div>
      </div>

      {/* Right Headline Block: "Reinvented." (Solid Red Layer behind blender) */}
      <div
        ref={rightBlockRef}
        className="absolute bottom-[12%] sm:bottom-[15%] right-[4vw] sm:right-[5vw] lg:right-[6vw] z-10 pointer-events-none text-right will-change-transform max-w-[85vw] sm:max-w-[70vw]"
      >
        <div className="overflow-hidden pb-4 -mb-4">
          <h2
            ref={rightHeadlineRef}
            className="font-clash font-extrabold text-[12vw] sm:text-[10.5vw] md:text-[8.5vw] lg:text-[7.4vw] text-[#FF003C] leading-[0.98] tracking-tight select-none pb-2"
          >
            Reinvented.
          </h2>
        </div>
      </div>

      {/* ------------------------------------------------------------- */}
      {/* LAYER 2 (MIDDLE, z-20): 30° TILTED BLENDER HARDWARE           */}
      {/* ------------------------------------------------------------- */}
      <div
        ref={productWrapperRef}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center justify-center pointer-events-none will-change-transform"
      >
        <img
          ref={productImgRef}
          src="/assets/version02/blenderMain-transparent.png"
          alt="Cüraa BlendLab Pro 2.0 Red High Performance Blender"
          className="h-[46vh] sm:h-[54vh] lg:h-[60vh] max-h-[600px] w-auto object-contain select-none will-change-transform drop-shadow-[0_20px_35px_rgba(20,20,20,0.12)]"
          style={{
            transform: 'rotate(30deg)',
          }}
        />
        {/* Soft Ground Contact Shadow */}
        <div
          ref={shadowRef}
          className="w-[170px] sm:w-[220px] md:w-[260px] h-[20px] rounded-[50%] bg-[radial-gradient(ellipse_at_center,rgba(20,20,20,0.34)_0%,rgba(20,20,20,0)_70%)] blur-[5px] mt-[-6px] -translate-x-2 will-change-transform"
          aria-hidden="true"
        />
      </div>

      {/* ------------------------------------------------------------- */}
      {/* LAYER 3 (ABOVE PRODUCT, z-30): STROKE/OUTLINE ONLY OVERLAYS   */}
      {/* (No fill color, only border stroke overlapping the 3D model)  */}
      {/* ------------------------------------------------------------- */}

      {/* Right Headline Outline Overlay ("Reinvented." in Brand Red outline) */}
      <div
        ref={rightBlockOutlineRef}
        className="absolute bottom-[12%] sm:bottom-[15%] right-[4vw] sm:right-[5vw] lg:right-[6vw] z-30 pointer-events-none text-right will-change-transform max-w-[85vw] sm:max-w-[70vw]"
        aria-hidden="true"
      >
        <div className="overflow-hidden pb-4 -mb-4">
          <h2
            ref={rightHeadlineOutlineRef}
            className="font-clash font-extrabold text-[12vw] sm:text-[10.5vw] md:text-[8.5vw] lg:text-[7.4vw] text-transparent leading-[0.98] tracking-tight select-none pb-2"
            style={{
              WebkitTextStroke: '2px #FF003C',
            }}
          >
            Reinvented.
          </h2>
        </div>
      </div>

      {/* Left Headline Outline Overlay ("Blending." in Charcoal outline) */}
      <div
        ref={leftBlockOutlineRef}
        className="absolute top-[10%] sm:top-[14%] left-[5vw] sm:left-[7vw] lg:left-[8vw] z-30 pointer-events-none will-change-transform"
        aria-hidden="true"
      >
        <div className="overflow-hidden mb-1 sm:mb-2 opacity-0">
          <span className="block font-serif italic text-xl sm:text-2xl md:text-3xl lg:text-4xl">
            the art of
          </span>
        </div>
        <div className="overflow-hidden pb-4 -mb-4">
          <h1
            ref={leftHeadlineOutlineRef}
            className="font-clash font-extrabold text-[15vw] sm:text-[13vw] md:text-[10vw] lg:text-[8.8vw] text-transparent leading-[0.98] tracking-tight select-none pb-2"
            style={{
              WebkitTextStroke: '2px #141414',
            }}
          >
            Blending.
          </h1>
        </div>
      </div>

      {/* 04. Supporting Editorial Text (Bottom Left) */}
      <div className="absolute bottom-6 sm:bottom-8 left-6 sm:left-12 z-30 pointer-events-none">
        <p
          ref={supportingTextRef}
          className="font-body text-xs sm:text-sm md:text-base text-[#52525B] max-w-[260px] sm:max-w-md font-medium tracking-normal leading-relaxed"
        >
          Power meets precision. Made for everyday cooking.
        </p>
      </div>


    </section>
  );
};

export default ProductIntroduction;
