import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

// ---------------------------------------------------------------------------
// 01. TECHNICAL ANNOTATIONS: SCENE 1 (Digital Interface / Control Panel)
// Exactly aligned to the button centers and countdown display:
// - Hotspot right on the button
// - Straight horizontal & vertical 1px red connector lines
// - Clear white headings & light grey descriptions
// - ZERO pill containers
// ---------------------------------------------------------------------------
interface ControlAnnotation {
  id: string;
  index: number;
  name: string;
  description: string;
  hotspot: { x: number; y: number };
  linePath: string;
  pathLength: number;
  textAlign: 'left' | 'right' | 'center';
  textPos: string;
  maxWidth: string;
}

const CONTROL_ANNOTATIONS: ControlAnnotation[] = [
  {
    id: 'ctrl-precision',
    index: 1,
    name: 'Blend with Precision',
    description: 'LED countdown timer shows the exact blending time for consistent results.',
    hotspot: { x: 600, y: 285 },
    linePath: 'M 600 285 L 600 120',
    pathLength: 165,
    textAlign: 'center',
    textPos: 'top-[1%] left-1/2 -translate-x-1/2',
    maxWidth: 'max-w-lg',
  },
  {
    id: 'ctrl-start',
    index: 2,
    name: 'Simple Start & Stop',
    description: 'One-touch control for continuous blending up to 60 seconds.',
    hotspot: { x: 545, y: 298 },
    linePath: 'M 545 298 L 220 298',
    pathLength: 325,
    textAlign: 'right',
    textPos: 'top-[20%] left-[2%] lg:left-[4%]',
    maxWidth: 'max-w-[260px]',
  },
  {
    id: 'ctrl-pulse',
    index: 3,
    name: 'Quick Bursts of Power',
    description: 'Press and hold for high-speed blending, coarse grinding and quick fixes.',
    hotspot: { x: 560, y: 363 },
    linePath: 'M 560 363 L 220 363',
    pathLength: 340,
    textAlign: 'right',
    textPos: 'top-[54%] left-[2%] lg:left-[4%]',
    maxWidth: 'max-w-[260px]',
  },
  {
    id: 'ctrl-handsfree',
    index: 4,
    name: 'Hands-Free Perfection',
    description: 'Automatic 45-second cycle for smoothies, shakes and sauces.',
    hotspot: { x: 655, y: 298 },
    linePath: 'M 655 298 L 980 298',
    pathLength: 325,
    textAlign: 'left',
    textPos: 'top-[20%] right-[2%] lg:right-[4%]',
    maxWidth: 'max-w-[260px]',
  },
  {
    id: 'ctrl-power',
    index: 5,
    name: 'Tough Jobs Made Easy',
    description: 'Automatic 60-second high-power mode for ice, nuts and tough ingredients.',
    hotspot: { x: 640, y: 363 },
    linePath: 'M 640 363 L 980 363',
    pathLength: 340,
    textAlign: 'left',
    textPos: 'top-[54%] right-[2%] lg:right-[4%]',
    maxWidth: 'max-w-[260px]',
  },
];

// ---------------------------------------------------------------------------
// 02. TECHNICAL ANNOTATIONS: SCENE 2 (What's Inside — Component Set)
// Uses Red and Black Blender Component Set.png
// ---------------------------------------------------------------------------
interface AnatomyAnnotation {
  id: string;
  index: number;
  name: string;
  description: string;
  hotspot: { x: number; y: number };
  linePath: string;
  pathLength: number;
  textAlign: 'left' | 'right' | 'center';
  textPos: string;
  maxWidth: string;
}

const ANATOMY_ANNOTATIONS: AnatomyAnnotation[] = [
  {
    id: 'sipper-lid',
    index: 1,
    name: 'Sipper Lid',
    description: 'Twist, flip and sip. Leakproof convenience for life on the go.',
    hotspot: { x: 395, y: 215 },
    linePath: 'M 395 215 L 320 155 L 210 155',
    pathLength: 260,
    textAlign: 'right',
    textPos: 'top-[16%] left-[1%] sm:left-[2%] lg:left-[3%]',
    maxWidth: 'max-w-[240px]',
  },
  {
    id: 'tall-jar',
    index: 2,
    name: '1000ml Tall Jar',
    description: 'Your everyday smoothie companion. Blend, sip and go in one jar.',
    hotspot: { x: 395, y: 375 },
    linePath: 'M 395 375 L 210 375',
    pathLength: 240,
    textAlign: 'right',
    textPos: 'top-[54%] left-[1%] sm:left-[2%] lg:left-[3%]',
    maxWidth: 'max-w-[240px]',
  },
  {
    id: 'power-base',
    index: 3,
    name: 'Power Base',
    description: '1200W motor with pure copper winding, built for powerful blending.',
    hotspot: { x: 600, y: 265 },
    linePath: 'M 600 265 L 600 85',
    pathLength: 180,
    textAlign: 'center',
    textPos: 'top-[4%] left-1/2 -translate-x-1/2',
    maxWidth: 'max-w-md',
  },
  {
    id: 'storage-lid',
    index: 4,
    name: 'Storage Lid',
    description: 'Seal, store and stack. Keep your blends fresh for later.',
    hotspot: { x: 755, y: 295 },
    linePath: 'M 755 295 L 830 155 L 990 155',
    pathLength: 350,
    textAlign: 'left',
    textPos: 'top-[16%] right-[1%] sm:right-[2%] lg:right-[3%]',
    maxWidth: 'max-w-[240px]',
  },
  {
    id: 'short-jar',
    index: 5,
    name: '700ml Short Jar',
    description: 'Made for chutneys, sauces and wet spice blends.',
    hotspot: { x: 755, y: 415 },
    linePath: 'M 755 415 L 990 415',
    pathLength: 265,
    textAlign: 'left',
    textPos: 'top-[54%] right-[1%] sm:right-[2%] lg:right-[3%]',
    maxWidth: 'max-w-[240px]',
  },
  {
    id: 'blades',
    index: 6,
    name: '2× Blending Blades',
    description: 'Six-leaf stainless steel blades for smooth, precise blending.',
    hotspot: { x: 890, y: 440 },
    linePath: 'M 890 440 L 945 510 L 990 510',
    pathLength: 160,
    textAlign: 'left',
    textPos: 'bottom-[6%] right-[1%] sm:right-[2%] lg:right-[3%]',
    maxWidth: 'max-w-[240px]',
  },
];

export const CinematicProductFilm: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState<'control' | 'anatomy'>('control');
  const activeTabRef = useRef<'control' | 'anatomy'>('control');
  const [hoveredAnnotation, setHoveredAnnotation] = useState<string | null>(null);
  const [mobileSelectedId, setMobileSelectedId] = useState<string>('power-base');

  // GSAP element refs
  const sceneControlRef = useRef<HTMLDivElement>(null);
  const sceneAnatomyRef = useRef<HTMLDivElement>(null);
  const ctrlImgRef = useRef<HTMLImageElement>(null);
  const anatomyImgRef = useRef<HTMLImageElement>(null);

  // Scene 1 refs
  const ctrlLinesRef = useRef<(SVGPathElement | null)[]>([]);
  const ctrlHotspotsRef = useRef<(SVGCircleElement | null)[]>([]);
  const ctrlTextBlocksRef = useRef<(HTMLDivElement | null)[]>([]);

  // Scene 2 refs
  const anatomyLinesRef = useRef<(SVGPathElement | null)[]>([]);
  const anatomyHotspotsRef = useRef<(SVGCircleElement | null)[]>([]);
  const anatomyTextBlocksRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const container = containerRef.current;
    const sceneControl = sceneControlRef.current;
    const sceneAnatomy = sceneAnatomyRef.current;
    const ctrlImg = ctrlImgRef.current;
    const anatomyImg = anatomyImgRef.current;

    if (!container || !sceneControl || !sceneAnatomy) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(min-width: 768px)', () => {
        // Pinned GSAP ScrollTrigger timeline orchestrating zoom and crossfade
        const tl = gsap.timeline({
          scrollTrigger: {
            id: 'cinematic-film-trigger',
            trigger: container,
            pin: true,
            scrub: 0.5,
            start: 'top top',
            end: '+=1200',
            anticipatePin: 1,
            onUpdate: (self) => {
              const p = self.progress;
              const nextTab = p < 0.48 ? 'control' : 'anatomy';
              if (nextTab !== activeTabRef.current) {
                activeTabRef.current = nextTab;
                setActiveTab(nextTab);
              }
            },
          },
        });

      // -------------------------------------------------------------
      // 1. SCENE 1 (Scroll 0 -> 0.40): Control Panel Entrance, Zoom-In & Annotations
      // -------------------------------------------------------------
      gsap.set(sceneControl, { opacity: 1, scale: 1, display: 'flex' });
      gsap.set(sceneAnatomy, { opacity: 0, scale: 0.96, display: 'flex' });

      // Image Zoom-In Effect on scroll for Scene 1 (scale 1.0 -> 1.18)
      if (ctrlImg) {
        tl.fromTo(
          ctrlImg,
          { scale: 1.0 },
          { scale: 1.18, duration: 0.40, ease: 'none' },
          0
        );
      }

      // Animate Scene 1 annotations in
      CONTROL_ANNOTATIONS.forEach((ann, i) => {
        const startTime = 0.02 + i * 0.04;
        const hotspotEl = ctrlHotspotsRef.current[i];
        const lineEl = ctrlLinesRef.current[i];
        const textEl = ctrlTextBlocksRef.current[i];

        if (hotspotEl) {
          tl.fromTo(
            hotspotEl,
            { scale: 0, opacity: 0 },
            { scale: 1, opacity: 1, duration: 0.03, ease: 'back.out(2)' },
            startTime
          );
        }
        if (lineEl) {
          const length = ann.pathLength;
          tl.fromTo(
            lineEl,
            { strokeDasharray: length, strokeDashoffset: length, opacity: 0 },
            { strokeDashoffset: 0, opacity: 1, duration: 0.04, ease: 'power1.out' },
            startTime + 0.01
          );
        }
        if (textEl) {
          tl.fromTo(
            textEl,
            { y: 8, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.03, ease: 'power2.out' },
            startTime + 0.02
          );
        }
      });

      // -------------------------------------------------------------
      // 2. CINEMATIC CROSS-FADE TRANSITION (Scroll 0.40 -> 0.56):
      // Smooth fade out of Control Panel and fade in of Component Set
      // -------------------------------------------------------------
      tl.to(
        sceneControl,
        { opacity: 0, scale: 0.94, duration: 0.14, ease: 'power2.inOut' },
        0.40
      );

      tl.to(
        sceneAnatomy,
        { opacity: 1, scale: 1, duration: 0.14, ease: 'power2.inOut' },
        0.44
      );

      // Image Zoom-In Effect on scroll for Scene 2 (scale 0.95 -> 1.15)
      if (anatomyImg) {
        tl.fromTo(
          anatomyImg,
          { scale: 0.95 },
          { scale: 1.15, duration: 0.52, ease: 'none' },
          0.44
        );
      }

      // -------------------------------------------------------------
      // 3. SCENE 2 ANNOTATION REVEAL (Scroll 0.52 -> 0.84):
      // Hotspots -> Connector lines -> Text
      // -------------------------------------------------------------
      ANATOMY_ANNOTATIONS.forEach((ann, i) => {
        const startTime = 0.52 + i * 0.045;
        const hotspotEl = anatomyHotspotsRef.current[i];
        const lineEl = anatomyLinesRef.current[i];
        const textEl = anatomyTextBlocksRef.current[i];

        if (hotspotEl) {
          tl.fromTo(
            hotspotEl,
            { scale: 0, opacity: 0 },
            { scale: 1, opacity: 1, duration: 0.04, ease: 'back.out(2)' },
            startTime
          );
        }

        if (lineEl) {
          const length = ann.pathLength;
          tl.fromTo(
            lineEl,
            { strokeDasharray: length, strokeDashoffset: length, opacity: 0 },
            { strokeDashoffset: 0, opacity: 1, duration: 0.05, ease: 'power1.out' },
            startTime + 0.015
          );
        }

        if (textEl) {
          tl.fromTo(
            textEl,
            { y: 8, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.04, ease: 'power2.out' },
            startTime + 0.03
          );
        }
      });

        // Settle at complete anatomy presentation (0.84 -> 1.0)
        tl.to({}, { duration: 0.16 }, 0.84);
      });

      // MOBILE (< 768px): No pinning or locked height
      mm.add('(max-width: 767px)', () => {
        gsap.set(sceneControl, { opacity: 1, scale: 1, display: 'flex' });
        gsap.set(sceneAnatomy, { opacity: 0, scale: 1, display: 'none' });
      });
    }, container);

    return () => ctx.revert();
  }, []);

  const handleTabSwitch = (tab: 'control' | 'anatomy') => {
    setActiveTab(tab);
    const trigger = ScrollTrigger.getById('cinematic-film-trigger');
    if (trigger) {
      const target =
        tab === 'control'
          ? trigger.start + (trigger.end - trigger.start) * 0.18
          : trigger.start + (trigger.end - trigger.start) * 0.85;
      window.scrollTo({ top: target, behavior: 'smooth' });
    }
  };

  const selectedMobileAnnotation =
    activeTab === 'control'
      ? CONTROL_ANNOTATIONS.find((a) => a.id === mobileSelectedId) || CONTROL_ANNOTATIONS[0]
      : ANATOMY_ANNOTATIONS.find((a) => a.id === mobileSelectedId) || ANATOMY_ANNOTATIONS[2];

  return (
    <section
      ref={containerRef}
      id="cinematic-film"
      className="relative w-full min-h-0 h-auto py-12 lg:min-h-screen bg-[#080808] text-white flex flex-col justify-center items-center p-4 sm:p-6 lg:p-10 overflow-hidden border-b border-white/10"
      aria-label="Cüraa BlendLab Pro 2.0 Engineering Experience"
    >
      {/* ------------------------------------------------------------- */}
      {/* 00. SUBTLE DARK BACKGROUND WITH REFINED AMBIENT RED ACCENTS   */}
      {/* Soft atmospheric presence without heavy neon or glare         */}
      {/* ------------------------------------------------------------- */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Subtle Ambient Red Radial Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] sm:w-[800px] lg:w-[1000px] h-[400px] sm:h-[500px] lg:h-[650px] bg-[radial-gradient(ellipse_at_center,rgba(255,0,60,0.12)_0%,rgba(180,0,45,0.03)_50%,transparent_75%)] blur-3xl pointer-events-none" />

        {/* Secondary Delicate Energy Rings */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[750px] h-[750px] rounded-full border border-[#FF003C]/[0.05] pointer-events-none animate-[spin_50s_linear_infinite]" />

        {/* Corner Depth Vignettes */}
        <div className="absolute -top-32 -left-32 w-80 h-80 bg-[radial-gradient(circle,rgba(255,0,60,0.04)_0%,transparent_70%)] blur-3xl" />
        <div className="absolute -bottom-32 -right-32 w-80 h-80 bg-[radial-gradient(circle,rgba(255,0,60,0.04)_0%,transparent_70%)] blur-3xl" />

        {/* Top & Bottom Depth Vignettes */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#080808] via-transparent to-[#080808] pointer-events-none" />
      </div>

      {/* Tactile SVG Film Grain Texture Overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.12] mix-blend-screen z-10"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 250 250' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.75'/%3E%3C/svg%3E")`,
        }}
      />

      {/* ------------------------------------------------------------- */}
      {/* 01. FLOATING CLEAN VIEW SWITCHER (NO HEADER BARS OR TEXT)     */}
      {/* Positioned comfortably at the top right                       */}
      {/* ------------------------------------------------------------- */}
      <div className="absolute top-6 sm:top-8 right-6 sm:right-10 z-40">
        <div className="flex items-center gap-1.5 p-1 rounded-full bg-black/60 border border-white/15 backdrop-blur-md shadow-[0_4px_20px_rgba(0,0,0,0.5)]">
          <button
            type="button"
            onClick={() => handleTabSwitch('control')}
            className={`px-3.5 sm:px-4 py-1.5 rounded-full font-heading text-xs font-semibold transition-all cursor-pointer ${
              activeTab === 'control'
                ? 'bg-[#FF003C] text-white shadow-[0_0_15px_rgba(255,0,60,0.5)]'
                : 'text-white/60 hover:text-white'
            }`}
          >
            Digital Interface
          </button>
          <button
            type="button"
            onClick={() => handleTabSwitch('anatomy')}
            className={`px-3.5 sm:px-4 py-1.5 rounded-full font-heading text-xs font-semibold transition-all cursor-pointer ${
              activeTab === 'anatomy'
                ? 'bg-[#FF003C] text-white shadow-[0_0_15px_rgba(255,0,60,0.5)]'
                : 'text-white/60 hover:text-white'
            }`}
          >
            What's Inside
          </button>
        </div>
      </div>

      {/* ------------------------------------------------------------- */}
      {/* 01B. STAGE PREVIOUS / NEXT ARROW BUTTONS                       */}
      {/* Allows single-click crossfade transition between both images   */}
      {/* ------------------------------------------------------------- */}
      <button
        type="button"
        onClick={() => handleTabSwitch('control')}
        disabled={activeTab === 'control'}
        aria-label="Previous view (Digital Interface)"
        className="hidden md:flex absolute left-4 lg:left-8 top-1/2 -translate-y-1/2 z-40 w-11 h-11 rounded-full bg-black/60 border border-white/20 backdrop-blur-md text-white items-center justify-center hover:border-[#FF003C] hover:bg-[#FF003C] disabled:opacity-20 disabled:cursor-not-allowed transition-all cursor-pointer shadow-[0_4px_16px_rgba(0,0,0,0.4)]"
      >
        <ChevronLeft className="w-5 h-5 stroke-[2.2]" />
      </button>

      <button
        type="button"
        onClick={() => handleTabSwitch('anatomy')}
        disabled={activeTab === 'anatomy'}
        aria-label="Next view (What's Inside Component Set)"
        className="hidden md:flex absolute right-4 lg:right-8 top-1/2 -translate-y-1/2 z-40 w-11 h-11 rounded-full bg-black/60 border border-white/20 backdrop-blur-md text-white items-center justify-center hover:border-[#FF003C] hover:bg-[#FF003C] disabled:opacity-20 disabled:cursor-not-allowed transition-all cursor-pointer shadow-[0_4px_16px_rgba(0,0,0,0.4)]"
      >
        <ChevronRight className="w-5 h-5 stroke-[2.2]" />
      </button>

      {/* ------------------------------------------------------------- */}
      {/* 02. MAIN STAGE: 2 SCENES WITH SMOOTH ZOOM-IN EFFECT ON SCROLL */}
      {/* ------------------------------------------------------------- */}
      <div className="relative w-full flex-1 flex items-center justify-center overflow-hidden my-auto min-h-[520px] z-20">
        {/* ========================================================= */}
        {/* SCENE 1: SMART CONTROL INTERFACE (Image 1)                */}
        {/* Exactly aligned red hotspots & straight connector lines   */}
        {/* ========================================================= */}
        <div
          ref={sceneControlRef}
          className="absolute inset-0 w-full h-full flex items-center justify-center will-change-transform"
          style={{ pointerEvents: activeTab === 'control' ? 'auto' : 'none' }}
        >
          {/* DESKTOP & TABLET: SVG Technical Overlay Layout (>= 768px) */}
          <div className="hidden md:flex relative w-full max-w-[1360px] h-[560px] items-center justify-center">
            {/* Center Digital Motor Base Panel Image with Scroll Zoom-In (Reduced ~30% for generous breathing space) */}
            <div className="relative flex items-center justify-center mt-6">
              <div className="absolute inset-0 bg-[#FF003C]/10 blur-2xl rounded-full scale-75 pointer-events-none" />
              <img
                ref={ctrlImgRef}
                src="/Images/Blender Control Panel Close-Up.png"
                alt="Cüraa BlendLab Pro 2.0 Smart Digital Interface"
                draggable={false}
                className="max-h-[250px] sm:max-h-[280px] lg:max-h-[300px] w-auto object-contain drop-shadow-[0_25px_50px_rgba(0,0,0,0.85)] select-none relative z-10 will-change-transform"
              />
            </div>

            {/* SVG Connector Lines & Hotspots Layer */}
            <svg
              viewBox="0 0 1200 600"
              preserveAspectRatio="xMidYMid meet"
              className="absolute inset-0 w-full h-full pointer-events-auto z-20"
            >
              {CONTROL_ANNOTATIONS.map((ann, i) => {
                const isHovered = hoveredAnnotation === ann.id;
                const isDimmed = hoveredAnnotation !== null && !isHovered;

                return (
                  <g
                    key={`ctrl-svg-${ann.id}`}
                    className="transition-opacity duration-300"
                    style={{ opacity: isDimmed ? 0.35 : 1 }}
                    onMouseEnter={() => setHoveredAnnotation(ann.id)}
                    onMouseLeave={() => setHoveredAnnotation(null)}
                  >
                    {/* Thin 1px Red Technical Connector Line */}
                    <path
                      ref={(el) => {
                        ctrlLinesRef.current[i] = el;
                      }}
                      d={ann.linePath}
                      stroke="#FF003C"
                      strokeWidth={isHovered ? '2' : '1.2'}
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="transition-all duration-300"
                    />

                    {/* Small Red Hotspot (6-8px with thin white outline) */}
                    <circle
                      ref={(el) => {
                        ctrlHotspotsRef.current[i] = el;
                      }}
                      cx={ann.hotspot.x}
                      cy={ann.hotspot.y}
                      r={isHovered ? 6.5 : 4.5}
                      fill="#FF003C"
                      stroke="#FFFFFF"
                      strokeWidth="1.5"
                      className="cursor-pointer transition-transform duration-300"
                    />
                  </g>
                );
              })}
            </svg>

            {/* Clean Technical Typography Outside Product Image (ZERO Pill Containers) */}
            {CONTROL_ANNOTATIONS.map((ann, i) => {
              const isHovered = hoveredAnnotation === ann.id;
              const isDimmed = hoveredAnnotation !== null && !isHovered;

              return (
                <div
                  key={`ctrl-text-${ann.id}`}
                  ref={(el) => {
                    ctrlTextBlocksRef.current[i] = el;
                  }}
                  className={`absolute ${ann.textPos} ${ann.maxWidth} z-30 transition-all duration-300 cursor-pointer ${
                    ann.textAlign === 'right' ? 'text-right' : ann.textAlign === 'center' ? 'text-center' : 'text-left'
                  }`}
                  style={{ opacity: isDimmed ? 0.35 : 1 }}
                  onMouseEnter={() => setHoveredAnnotation(ann.id)}
                  onMouseLeave={() => setHoveredAnnotation(null)}
                >
                  <h4 className="font-heading font-semibold text-lg sm:text-xl lg:text-2xl text-[#FFFFFF] tracking-tight leading-snug mb-1.5">
                    {ann.name}
                  </h4>
                  <p className="font-body text-xs sm:text-sm lg:text-[15px] text-[#B8B8B8] leading-[1.5]">
                    {ann.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* MOBILE RESPONSIVE (< 768px): Interactive Hotspots + Details */}
          <div className="flex md:hidden flex-col items-center w-full max-w-md px-4">
            <div className="relative w-full flex items-center justify-center my-4">
              <img
                src="/Images/Blender Control Panel Close-Up.png"
                alt="Control Panel"
                className="max-h-[220px] w-auto object-contain drop-shadow-xl"
              />
              {CONTROL_ANNOTATIONS.map((ann) => {
                const isSelected = mobileSelectedId === ann.id;
                const pctX = (ann.hotspot.x / 1200) * 100;
                const pctY = (ann.hotspot.y / 600) * 100;

                return (
                  <button
                    key={`ctrl-mobile-btn-${ann.id}`}
                    type="button"
                    onClick={() => setMobileSelectedId(ann.id)}
                    style={{ left: `${pctX}%`, top: `${pctY}%` }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-mono font-bold transition-transform cursor-pointer ${
                      isSelected
                        ? 'bg-[#FF003C] text-white scale-125 shadow-[0_0_10px_#FF003C]'
                        : 'bg-black/70 border border-white/60 text-white'
                    }`}
                  >
                    {ann.index}
                  </button>
                );
              })}
            </div>

            <div className="w-full text-center mt-3 pt-3 border-t border-white/10">
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#FF003C] block mb-1">
                FEATURE {selectedMobileAnnotation.index} OF 5
              </span>
              <h4 className="font-heading font-bold text-xl text-white mb-1.5">
                {selectedMobileAnnotation.name}
              </h4>
              <p className="font-body text-sm text-[#B8B8B8] max-w-xs mx-auto leading-relaxed">
                {selectedMobileAnnotation.description}
              </p>
            </div>
          </div>
        </div>

        {/* ========================================================= */}
        {/* SCENE 2: WHAT'S INSIDE — PRODUCT ANATOMY (Image 2)        */}
        {/* Exactly uses: /Images/Red and Black Blender Component Set.png */}
        {/* ========================================================= */}
        <div
          ref={sceneAnatomyRef}
          className="absolute inset-0 w-full h-full flex items-center justify-center will-change-transform"
          style={{ pointerEvents: activeTab === 'anatomy' ? 'auto' : 'none' }}
        >
          {/* DESKTOP & TABLET: SVG Technical Overlay Layout (>= 768px) */}
          <div className="hidden md:flex relative w-full max-w-[1360px] h-[540px] items-center justify-center">
            {/* Center Product Component Set Image with Scroll Zoom-In */}
            <div className="relative flex items-center justify-center w-full">
              <div className="absolute inset-0 bg-[#FF003C]/10 blur-3xl rounded-full scale-75 pointer-events-none" />
              <img
                ref={anatomyImgRef}
                src="/Images/Red and Black Blender Component Set.png"
                alt="Cüraa BlendLab Pro 2.0 Full Component Set"
                draggable={false}
                className="max-h-[300px] sm:max-h-[340px] lg:max-h-[380px] w-auto object-contain drop-shadow-[0_25px_60px_rgba(0,0,0,0.9)] select-none relative z-10 will-change-transform"
              />
            </div>

            {/* SVG Connector Lines & Hotspots Layer (1200 x 600 Coordinate System) */}
            <svg
              viewBox="0 0 1200 600"
              preserveAspectRatio="xMidYMid meet"
              className="absolute inset-0 w-full h-full pointer-events-auto z-20"
            >
              {ANATOMY_ANNOTATIONS.map((ann, i) => {
                const isHovered = hoveredAnnotation === ann.id;
                const isDimmed = hoveredAnnotation !== null && !isHovered;

                return (
                  <g
                    key={`anat-svg-${ann.id}`}
                    className="transition-opacity duration-300"
                    style={{ opacity: isDimmed ? 0.35 : 1 }}
                    onMouseEnter={() => setHoveredAnnotation(ann.id)}
                    onMouseLeave={() => setHoveredAnnotation(null)}
                  >
                    {/* Thin 1px Red Technical Connector Line */}
                    <path
                      ref={(el) => {
                        anatomyLinesRef.current[i] = el;
                      }}
                      d={ann.linePath}
                      stroke="#FF003C"
                      strokeWidth={isHovered ? '2' : '1'}
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="transition-all duration-300"
                    />

                    {/* Small Red Hotspot (6-8px with thin white outline) */}
                    <circle
                      ref={(el) => {
                        anatomyHotspotsRef.current[i] = el;
                      }}
                      cx={ann.hotspot.x}
                      cy={ann.hotspot.y}
                      r={isHovered ? 6.5 : 4.5}
                      fill="#FF003C"
                      stroke="#FFFFFF"
                      strokeWidth="1.5"
                      className="cursor-pointer transition-transform duration-300"
                    />
                  </g>
                );
              })}
            </svg>

            {/* Clean Technical Typography Outside Product Image (ZERO Pill Containers) */}
            {ANATOMY_ANNOTATIONS.map((ann, i) => {
              const isHovered = hoveredAnnotation === ann.id;
              const isDimmed = hoveredAnnotation !== null && !isHovered;

              return (
                <div
                  key={`anat-text-${ann.id}`}
                  ref={(el) => {
                    anatomyTextBlocksRef.current[i] = el;
                  }}
                  className={`absolute ${ann.textPos} ${ann.maxWidth} z-30 transition-all duration-300 cursor-pointer ${
                    ann.textAlign === 'right' ? 'text-right' : ann.textAlign === 'center' ? 'text-center' : 'text-left'
                  }`}
                  style={{ opacity: isDimmed ? 0.35 : 1 }}
                  onMouseEnter={() => setHoveredAnnotation(ann.id)}
                  onMouseLeave={() => setHoveredAnnotation(null)}
                >
                  <h4 className="font-heading font-bold text-lg sm:text-xl text-[#FFFFFF] tracking-tight leading-snug mb-1">
                    {ann.name}
                  </h4>
                  <p className="font-body text-xs sm:text-sm text-[#B8B8B8] leading-relaxed">
                    {ann.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* MOBILE RESPONSIVE (< 768px): Interactive Hotspots + Component Details */}
          <div className="flex md:hidden flex-col items-center w-full max-w-md px-4">
            <div className="relative w-full flex items-center justify-center my-4">
              <img
                src="/Images/Red and Black Blender Component Set.png"
                alt="Cüraa BlendLab Pro 2.0 Components"
                className="max-h-[220px] w-auto object-contain drop-shadow-xl"
              />
              {ANATOMY_ANNOTATIONS.map((ann) => {
                const isSelected = mobileSelectedId === ann.id;
                const pctX = (ann.hotspot.x / 1200) * 100;
                const pctY = (ann.hotspot.y / 600) * 100;

                return (
                  <button
                    key={`anat-mobile-btn-${ann.id}`}
                    type="button"
                    onClick={() => setMobileSelectedId(ann.id)}
                    style={{ left: `${pctX}%`, top: `${pctY}%` }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-mono font-bold transition-transform cursor-pointer ${
                      isSelected
                        ? 'bg-[#FF003C] text-white scale-125 shadow-[0_0_10px_#FF003C]'
                        : 'bg-black/70 border border-white/60 text-white'
                    }`}
                  >
                    {ann.index}
                  </button>
                );
              })}
            </div>

            <div className="w-full text-center mt-3 pt-3 border-t border-white/10">
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#FF003C] block mb-1">
                COMPONENT {selectedMobileAnnotation.index} OF 6
              </span>
              <h4 className="font-heading font-bold text-xl text-white mb-1.5">
                {selectedMobileAnnotation.name}
              </h4>
              <p className="font-body text-sm text-[#B8B8B8] max-w-xs mx-auto leading-relaxed">
                {selectedMobileAnnotation.description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CinematicProductFilm;