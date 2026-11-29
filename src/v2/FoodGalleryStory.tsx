import React, { useState } from 'react';

interface FoodPanel {
  id: string;
  number: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  accentColor: string;
}

const PANELS: FoodPanel[] = [
  {
    id: 'smoothies',
    number: '01',
    title: 'Smoothies & Shakes',
    description: 'Fresh fruits, creamy shakes and protein blends.',
    image: '/assets/version02/Strawberry Smoothie Pour-4.png',
    alt: 'Fresh strawberry smoothie pour with fresh fruits',
    accentColor: '#FF003C',
  },
  {
    id: 'spices',
    number: '02',
    title: 'Spice Mixes',
    description: 'Freshly ground flavour for everyday cooking.',
    image: '/assets/version02/Vibrant Turmeric and Spice Still Life-6.png',
    alt: 'Authentic Indian turmeric, red chillies and freshly ground masalas',
    accentColor: '#EAB308',
  },
  {
    id: 'nuts',
    number: '03',
    title: 'Nut Butters',
    description: 'Homemade spreads with your favourite nuts.',
    image: '/assets/version02/cinematic/lifestyle-nuts.webp',
    alt: 'Fresh nut butter with almonds, cashews and peanuts',
    accentColor: '#D97706',
  },
  {
    id: 'chutneys',
    number: '04',
    title: 'Chutneys & Sauces',
    description: 'Fresh chutneys and flavourful homemade sauces.',
    image: '/assets/version02/Vibrant Coriander Chutney Still Life-5.png',
    alt: 'Fresh coriander mint chutney in stoneware bowl with herbs',
    accentColor: '#16A34A',
  },
  {
    id: 'everyday',
    number: '05',
    title: 'Everyday Fixes',
    description: 'Simple preparation for everyday meals.',
    image: '/assets/version02/cinematic/lifestyle-everyday.webp',
    alt: 'Freshly prepared soups, dressings and everyday purees',
    accentColor: '#EA580C',
  },
];

export const FoodGalleryStory: React.FC = () => {
  // Panel 01 is active by default; stays active when cursor leaves
  const [activeId, setActiveId] = useState<string>('smoothies');

  return (
    <section
      id="food-gallery"
      className="relative w-full bg-[#F7F5F1] text-[#141414] border-b border-[#DDDDDD] py-20 sm:py-24 lg:py-28 select-none"
      aria-label="Good food. Your way. — Interactive Food Gallery"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
        {/* ------------------------------------------------------------- */}
        {/* 01. SECTION HEADER (CENTRED WITH BALANCED WHITESPACE)          */}
        {/* ------------------------------------------------------------- */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-18 lg:mb-20">
          <h2 className="font-clash font-extrabold text-5xl sm:text-6xl lg:text-[72px] leading-[0.96] tracking-tight text-[#141414]">
            Good food.
            <span className="block text-[#FF003C] mt-1 sm:mt-2">Your way.</span>
          </h2>
          <p className="font-sans text-base sm:text-lg lg:text-[18px] text-[#606060] mt-4 sm:mt-5 max-w-xl mx-auto leading-relaxed font-normal">
            From morning smoothies to homemade masalas, make something delicious every day.
          </p>
        </div>

        {/* ------------------------------------------------------------- */}
        {/* 02. DESKTOP COMPOSITION (5 EXPANDING VERTICAL PANELS)          */}
        {/* Active: 40% (flex-[4]), Remaining 4: 15% each (flex-[1.5])    */}
        {/* Height: 500-520px, Gap: 6-8px, Square corners                 */}
        {/* ------------------------------------------------------------- */}
        <div
          className="hidden md:flex flex-row w-full h-[500px] lg:h-[530px] gap-2 overflow-hidden"
          role="region"
          aria-label="Interactive Food Recipe Gallery"
        >
          {PANELS.map((panel) => {
            const isActive = activeId === panel.id;

            return (
              <div
                key={panel.id}
                role="button"
                tabIndex={0}
                aria-expanded={isActive}
                onClick={() => setActiveId(panel.id)}
                onMouseEnter={() => setActiveId(panel.id)}
                onFocus={() => setActiveId(panel.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveId(panel.id);
                  }
                }}
                className={`relative h-full overflow-hidden cursor-pointer rounded-none group transition-[flex] duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF003C] ${
                  isActive ? 'flex-[4]' : 'flex-[1.5]'
                }`}
              >
                {/* Full-bleed Food Photography */}
                <img
                  src={panel.image}
                  alt={panel.alt}
                  className={`w-full h-full object-cover rounded-none transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] ${
                    isActive ? 'scale-105' : 'scale-100 group-hover:scale-105'
                  }`}
                  loading="lazy"
                />

                {/* Subtle Contrast Overlay for Text Readability */}
                <div
                  className={`absolute inset-0 transition-opacity duration-500 ${
                    isActive
                      ? 'bg-gradient-to-t from-black/80 via-black/35 to-black/10 opacity-100'
                      : 'bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-90 group-hover:opacity-100'
                  }`}
                />

                {/* Active Panel Content: Category Title + Description */}
                {isActive && (
                  <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 lg:p-10 flex flex-col justify-end text-white z-10 animate-in fade-in duration-500">
                    <span className="font-mono text-xs uppercase tracking-widest text-[#FF003C] font-semibold mb-2">
                      {panel.number} // CULINARY FOCUS
                    </span>
                    <h3 className="font-clash font-bold text-2xl sm:text-3xl lg:text-[34px] leading-tight text-white tracking-tight">
                      {panel.title}
                    </h3>
                    <p className="font-sans text-sm sm:text-base text-white/90 mt-2 max-w-md leading-relaxed font-normal">
                      {panel.description}
                    </p>
                  </div>
                )}

                {/* Inactive Panel Label: Elegant Vertical Typography */}
                {!isActive && (
                  <div className="absolute inset-0 flex flex-col justify-between p-5 z-10 pointer-events-none">
                    <span className="font-mono text-xs text-white/70 font-medium">
                      {panel.number}
                    </span>
                    <div className="[writing-mode:vertical-rl] rotate-180 font-clash font-bold text-lg lg:text-xl text-white tracking-wide whitespace-nowrap mb-2">
                      {panel.title}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* ------------------------------------------------------------- */}
        {/* 03. MOBILE COMPOSITION (VERTICAL EXPANDING IMAGE GALLERY)      */}
        {/* Inactive: ~110px, Active: ~320px, Gap: 6-8px                   */}
        {/* ------------------------------------------------------------- */}
        <div className="flex md:hidden flex-col w-full gap-2 overflow-hidden">
          {PANELS.map((panel) => {
            const isActive = activeId === panel.id;

            return (
              <div
                key={`mobile-${panel.id}`}
                role="button"
                tabIndex={0}
                aria-expanded={isActive}
                onClick={() => setActiveId(panel.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveId(panel.id);
                  }
                }}
                className={`relative w-full overflow-hidden cursor-pointer rounded-none transition-[height] duration-600 ease-[cubic-bezier(0.25,1,0.5,1)] focus:outline-none ${
                  isActive ? 'h-[320px]' : 'h-[110px]'
                }`}
              >
                {/* Full-bleed Food Photography */}
                <img
                  src={panel.image}
                  alt={panel.alt}
                  className="w-full h-full object-cover rounded-none"
                  loading="lazy"
                />

                {/* Subtle Contrast Overlay */}
                <div
                  className={`absolute inset-0 transition-opacity duration-300 ${
                    isActive
                      ? 'bg-gradient-to-t from-black/80 via-black/35 to-black/10'
                      : 'bg-black/40'
                  }`}
                />

                {/* Mobile Active Content */}
                {isActive ? (
                  <div className="absolute inset-x-0 bottom-0 p-5 flex flex-col justify-end text-white z-10">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[#FF003C] font-semibold mb-1">
                      {panel.number} // CULINARY FOCUS
                    </span>
                    <h3 className="font-clash font-bold text-2xl leading-tight text-white">
                      {panel.title}
                    </h3>
                    <p className="font-sans text-xs text-white/90 mt-1 leading-relaxed">
                      {panel.description}
                    </p>
                  </div>
                ) : (
                  <div className="absolute inset-0 p-4 flex items-center justify-between text-white z-10">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs text-white/70 font-semibold">
                        {panel.number}
                      </span>
                      <h3 className="font-clash font-bold text-lg text-white">
                        {panel.title}
                      </h3>
                    </div>
                    <span className="text-white/60 text-xs font-mono">Tap to view</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FoodGalleryStory;
