import React, { useState, useEffect } from 'react';
import { Type, X, Check, Columns, ArrowRight } from 'lucide-react';

export type HeadingFontOption = 'cabinet' | 'bricolage' | 'clash';

export const TypographyPreviewControl: React.FC = () => {
  const [selectedFont, setSelectedFont] = useState<HeadingFontOption>('cabinet');
  const [showModal, setShowModal] = useState<boolean>(false);

  useEffect(() => {
    const root = document.documentElement;
    if (selectedFont === 'cabinet') {
      root.style.setProperty('--font-heading', '"Cabinet Grotesk", sans-serif');
    } else if (selectedFont === 'bricolage') {
      root.style.setProperty('--font-heading', '"Bricolage Grotesque", sans-serif');
    } else {
      root.style.setProperty('--font-heading', '"Clash Display", sans-serif');
    }
  }, [selectedFont]);

  return (
    <>
      {/* Floating Minimalist Typography Controller Bar */}
      <aside
        id="typography-controller"
        aria-label="Typography Preview Controls"
        className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 p-2 bg-[#141414]/95 text-white backdrop-blur-md rounded-2xl shadow-2xl border border-neutral-700/80 max-w-[95vw] overflow-x-auto select-none"
      >
        <div className="flex items-center gap-2 px-3 py-1.5 border-r border-neutral-700/70 shrink-0">
          <Type className="h-4 w-4 text-brand" />
          <span className="font-body text-[13px] font-semibold text-neutral-200">
            Typography Preview
          </span>
        </div>

        {/* Font Selectors */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            id="btn-font-cabinet"
            onClick={() => setSelectedFont('cabinet')}
            className={`px-3.5 py-1.5 rounded-xl font-body text-[13px] font-medium transition-all cursor-pointer flex items-center gap-1.5 ${
              selectedFont === 'cabinet'
                ? 'bg-brand text-white shadow-sm font-semibold'
                : 'text-neutral-300 hover:text-white hover:bg-neutral-800'
            }`}
          >
            <span>Cabinet Grotesk</span>
            <span className="text-[11px] opacity-80">(Recommended)</span>
            {selectedFont === 'cabinet' && <Check className="h-3.5 w-3.5" />}
          </button>

          <button
            type="button"
            id="btn-font-bricolage"
            onClick={() => setSelectedFont('bricolage')}
            className={`px-3.5 py-1.5 rounded-xl font-body text-[13px] font-medium transition-all cursor-pointer flex items-center gap-1.5 ${
              selectedFont === 'bricolage'
                ? 'bg-brand text-white shadow-sm font-semibold'
                : 'text-neutral-300 hover:text-white hover:bg-neutral-800'
            }`}
          >
            <span>Bricolage Grotesque</span>
            {selectedFont === 'bricolage' && <Check className="h-3.5 w-3.5" />}
          </button>
        </div>

        {/* Side-by-side Modal Button */}
        <div className="pl-1 border-l border-neutral-700/70 shrink-0">
          <button
            type="button"
            id="btn-font-compare"
            onClick={() => setShowModal(true)}
            className="px-3 py-1.5 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-neutral-200 font-body text-[12.5px] font-medium transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <Columns className="h-3.5 w-3.5 text-neutral-300" />
            <span>Side-by-Side Specimen</span>
          </button>
        </div>
      </aside>

      {/* Side-by-Side Comparison Specimen Modal */}
      {showModal && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 lg:p-8"
          onClick={() => setShowModal(false)}
        >
          <div
            className="bg-white rounded-3xl max-w-5xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-10 shadow-2xl border border-neutral-200 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setShowModal(false)}
              className="absolute top-6 right-6 h-9 w-9 rounded-full bg-neutral-100 hover:bg-neutral-200 text-carbon flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Close comparison modal"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Modal Header */}
            <div className="border-b border-neutral-200 pb-6 mb-8">
              <span className="font-body text-[12px] font-semibold text-brand uppercase tracking-wider block mb-1">
                Typography System Exploration
              </span>
              <h2 className="font-cabinet text-3xl sm:text-4xl font-extrabold text-carbon tracking-tight">
                Headings Typography Comparison
              </h2>
              <p className="font-body text-[15px] text-neutral-600 mt-2 max-w-2xl">
                Evaluating Swiss Minimalist brutalism vs expressive organic grotesque for Cüraa consumer hardware. Body typography is strictly General Sans across both options.
              </p>
            </div>

            {/* 2-Column Comparison Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-start">
              {/* Option A: Cabinet Grotesk Bold */}
              <div className="p-6 rounded-2xl bg-neutral-50 border-2 border-neutral-300/80 flex flex-col gap-6">
                <div className="flex items-center justify-between pb-3 border-b border-neutral-200">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-brand block">
                      Option A • Recommended
                    </span>
                    <h3 className="font-cabinet text-2xl font-extrabold text-carbon">
                      Cabinet Grotesk
                    </h3>
                  </div>
                  <span className="text-xs bg-brand/10 text-brand px-2.5 py-1 rounded-full font-semibold">
                    Weights 700 / 800
                  </span>
                </div>

                {/* Specimen 1: 48px Product Title */}
                <div>
                  <span className="text-[12px] font-mono text-neutral-500 uppercase block mb-1">
                    Product Title (48px / Weight 800)
                  </span>
                  <p className="font-cabinet text-[44px] sm:text-[48px] font-extrabold text-carbon leading-[1.08] tracking-tight">
                    BlendLab Pro 2.0
                  </p>
                  <p className="font-body text-[15px] text-neutral-600 mt-2">
                    Commercial-grade 1200W high-torque nutrient extractor.
                  </p>
                </div>

                {/* Specimen 2: 38px Section Heading */}
                <div className="pt-4 border-t border-neutral-200">
                  <span className="text-[12px] font-mono text-neutral-500 uppercase block mb-1">
                    Section Heading (38px / Weight 700)
                  </span>
                  <p className="font-cabinet text-[34px] sm:text-[38px] font-bold text-carbon leading-tight tracking-tight">
                    5,000+ Reviews from Cüraa Owners
                  </p>
                  <p className="font-body text-[14px] text-neutral-500 mt-1">
                    Real stories from real homes across India.
                  </p>
                </div>

                {/* Specimen 3: 22px Customer Review Title */}
                <div className="pt-4 border-t border-neutral-200">
                  <span className="text-[12px] font-mono text-neutral-500 uppercase block mb-1">
                    Review Headline (22px / Weight 700)
                  </span>
                  <p className="font-cabinet text-[22px] font-bold text-carbon">
                    "Absolutely loving my BlendLabPro 2.0!"
                  </p>
                  <p className="font-body text-[15px] text-neutral-700 mt-1.5 leading-relaxed">
                    The 1200W motor grinds anything into a silky smooth texture in seconds.
                  </p>
                </div>

                {/* Specimen 4: Marquee Typography */}
                <div className="pt-4 border-t border-neutral-200 p-4 rounded-xl bg-brand text-white">
                  <span className="text-[11px] font-mono uppercase text-white/80 block mb-1">
                    Marquee Headline (36px / Weight 800)
                  </span>
                  <p className="font-cabinet text-[32px] font-extrabold uppercase tracking-tight leading-none">
                    REAL COOKING. REAL TOOLS.
                  </p>
                </div>

                {/* Design Characteristics */}
                <div className="pt-2 text-[13px] font-body text-neutral-600 space-y-1">
                  <p className="font-semibold text-carbon">Design Character:</p>
                  <ul className="list-disc list-inside space-y-1 text-neutral-600">
                    <li>Brutalist & neo-grotesque Swiss minimalism</li>
                    <li>Square terminals, solid optical balance, authoritative weight</li>
                    <li>Exceptional legibility for engineering numbers (1200W, 22,000 RPM)</li>
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setSelectedFont('cabinet');
                    setShowModal(false);
                  }}
                  className="w-full py-3 rounded-xl bg-carbon text-white font-body text-[14px] font-semibold hover:bg-black transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Apply Cabinet Grotesk Globally</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>

              {/* Option B: Bricolage Grotesque Bold */}
              <div className="p-6 rounded-2xl bg-neutral-50 border-2 border-neutral-300/80 flex flex-col gap-6">
                <div className="flex items-center justify-between pb-3 border-b border-neutral-200">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-500 block">
                      Option B • Alternative
                    </span>
                    <h3 className="font-bricolage text-2xl font-extrabold text-carbon">
                      Bricolage Grotesque
                    </h3>
                  </div>
                  <span className="text-xs bg-neutral-200 text-carbon px-2.5 py-1 rounded-full font-semibold">
                    Weights 700 / 800
                  </span>
                </div>

                {/* Specimen 1: 48px Product Title */}
                <div>
                  <span className="text-[12px] font-mono text-neutral-500 uppercase block mb-1">
                    Product Title (48px / Weight 800)
                  </span>
                  <p className="font-bricolage text-[44px] sm:text-[48px] font-extrabold text-carbon leading-[1.08] tracking-tight">
                    BlendLab Pro 2.0
                  </p>
                  <p className="font-body text-[15px] text-neutral-600 mt-2">
                    Commercial-grade 1200W high-torque nutrient extractor.
                  </p>
                </div>

                {/* Specimen 2: 38px Section Heading */}
                <div className="pt-4 border-t border-neutral-200">
                  <span className="text-[12px] font-mono text-neutral-500 uppercase block mb-1">
                    Section Heading (38px / Weight 700)
                  </span>
                  <p className="font-bricolage text-[34px] sm:text-[38px] font-bold text-carbon leading-tight tracking-tight">
                    5,000+ Reviews from Cüraa Owners
                  </p>
                  <p className="font-body text-[14px] text-neutral-500 mt-1">
                    Real stories from real homes across India.
                  </p>
                </div>

                {/* Specimen 3: 22px Customer Review Title */}
                <div className="pt-4 border-t border-neutral-200">
                  <span className="text-[12px] font-mono text-neutral-500 uppercase block mb-1">
                    Review Headline (22px / Weight 700)
                  </span>
                  <p className="font-bricolage text-[22px] font-bold text-carbon">
                    "Absolutely loving my BlendLabPro 2.0!"
                  </p>
                  <p className="font-body text-[15px] text-neutral-700 mt-1.5 leading-relaxed">
                    The 1200W motor grinds anything into a silky smooth texture in seconds.
                  </p>
                </div>

                {/* Specimen 4: Marquee Typography */}
                <div className="pt-4 border-t border-neutral-200 p-4 rounded-xl bg-brand text-white">
                  <span className="text-[11px] font-mono uppercase text-white/80 block mb-1">
                    Marquee Headline (36px / Weight 800)
                  </span>
                  <p className="font-bricolage text-[32px] font-extrabold uppercase tracking-tight leading-none">
                    REAL COOKING. REAL TOOLS.
                  </p>
                </div>

                {/* Design Characteristics */}
                <div className="pt-2 text-[13px] font-body text-neutral-600 space-y-1">
                  <p className="font-semibold text-carbon">Design Character:</p>
                  <ul className="list-disc list-inside space-y-1 text-neutral-600">
                    <li>Expressive, tactile 1990s British grotesque lineage</li>
                    <li>Curved inner junctions, organic personality, friendly warmth</li>
                    <li>Distinct artisanal flair with high visual eccentricity</li>
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setSelectedFont('bricolage');
                    setShowModal(false);
                  }}
                  className="w-full py-3 rounded-xl bg-carbon text-white font-body text-[14px] font-semibold hover:bg-black transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Apply Bricolage Grotesque Globally</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default TypographyPreviewControl;
