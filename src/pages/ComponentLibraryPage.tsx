import { useState } from 'react';
import {
  Star,
  ShieldCheck,
  Check,
  ShoppingBag,
  Plus,
  Minus,
  RotateCcw,
  Package,
  Home,
  Shield,
  Play
} from 'lucide-react';
import { cn } from '@/utils/cn';

export const ComponentLibraryPage: React.FC = () => {
  const [selectedVariant, setSelectedVariant] = useState<'red' | 'grey'>('red');
  const [quantity, setQuantity] = useState(1);
  const [warrantyChecked, setWarrantyChecked] = useState(true);
  const [warrantyPlan, setWarrantyPlan] = useState<'1yr' | '2yr'>('2yr');
  const [activeTab, setActiveTab] = useState<'specs' | 'box' | 'warranty'>('specs');
  const [accordionOpen, setAccordionOpen] = useState<number | null>(0);

  return (
    <div className="min-h-screen bg-[#FBFBFA] text-carbon pb-24 font-body">
      {/* Top Banner / Header */}
      <div className="bg-[#141414] text-white py-12 px-6 md:px-12 border-b border-neutral-800">
        <div className="max-w-[1320px] mx-auto">
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <span className="px-3 py-1 rounded-full bg-brand/20 text-brand text-xs font-mono font-bold tracking-wider uppercase border border-brand/30">
              CÜRAA DESIGN SYSTEM v2.0
            </span>
            <span className="text-neutral-400 text-xs font-mono">
              // FIGMA COMPONENT LIBRARY SPECIFICATION
            </span>
          </div>
          <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            Component Library & Design Tokens
          </h1>
          <p className="mt-2 text-neutral-400 text-sm sm:text-base max-w-2xl">
            Atomic components, typography hierarchy, variant states, and interactive UI controls powering the Cüraa BlendLab Pro 2.0 product experience.
          </p>
        </div>
      </div>

      <div className="max-w-[1320px] mx-auto px-6 md:px-12 pt-12 space-y-16">
        {/* ========================================================= */}
        {/* SECTION 1: COLOR PALETTE & TOKENS */}
        {/* ========================================================= */}
        <section className="bg-white rounded-2xl border border-neutral-200 p-6 sm:p-8 shadow-xs">
          <div className="border-b border-neutral-100 pb-4 mb-6 flex items-center justify-between">
            <div>
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-carbon">
                01. Core Color Tokens
              </h2>
              <p className="text-xs sm:text-sm text-neutral-500 mt-0.5">
                Canonical brand tokens defined in tokens.json and Tailwind configuration.
              </p>
            </div>
            <span className="text-xs font-mono bg-neutral-100 px-2.5 py-1 rounded text-neutral-600">
              6 Canonical Values
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {/* Primary Brand Red */}
            <div className="flex flex-col gap-2">
              <div className="h-24 rounded-xl bg-brand shadow-xs flex items-end p-2.5">
                <span className="text-[11px] font-mono text-white font-bold bg-black/30 px-1.5 py-0.5 rounded">
                  #FF003C
                </span>
              </div>
              <div>
                <span className="font-heading text-sm font-bold block text-carbon">Brand Red</span>
                <span className="text-xs text-neutral-500 font-mono">--color-brand</span>
              </div>
            </div>

            {/* Carbon Black */}
            <div className="flex flex-col gap-2">
              <div className="h-24 rounded-xl bg-[#141414] shadow-xs flex items-end p-2.5">
                <span className="text-[11px] font-mono text-white font-bold bg-white/20 px-1.5 py-0.5 rounded">
                  #141414
                </span>
              </div>
              <div>
                <span className="font-heading text-sm font-bold block text-carbon">Carbon Black</span>
                <span className="text-xs text-neutral-500 font-mono">--color-carbon</span>
              </div>
            </div>

            {/* Warm Ivory */}
            <div className="flex flex-col gap-2">
              <div className="h-24 rounded-xl bg-[#F8F6F2] border border-neutral-200 shadow-xs flex items-end p-2.5">
                <span className="text-[11px] font-mono text-carbon font-bold bg-white/70 px-1.5 py-0.5 rounded">
                  #F8F6F2
                </span>
              </div>
              <div>
                <span className="font-heading text-sm font-bold block text-carbon">Warm Ivory</span>
                <span className="text-xs text-neutral-500 font-mono">--color-surface-soft</span>
              </div>
            </div>

            {/* Pure White */}
            <div className="flex flex-col gap-2">
              <div className="h-24 rounded-xl bg-white border border-neutral-200 shadow-xs flex items-end p-2.5">
                <span className="text-[11px] font-mono text-carbon font-bold bg-neutral-100 px-1.5 py-0.5 rounded">
                  #FFFFFF
                </span>
              </div>
              <div>
                <span className="font-heading text-sm font-bold block text-carbon">Pure White</span>
                <span className="text-xs text-neutral-500 font-mono">--color-surface-white</span>
              </div>
            </div>

            {/* Secondary Text Zinc */}
            <div className="flex flex-col gap-2">
              <div className="h-24 rounded-xl bg-[#71717A] shadow-xs flex items-end p-2.5">
                <span className="text-[11px] font-mono text-white font-bold bg-black/30 px-1.5 py-0.5 rounded">
                  #71717A
                </span>
              </div>
              <div>
                <span className="font-heading text-sm font-bold block text-carbon">Zinc Neutral</span>
                <span className="text-xs text-neutral-500 font-mono">--color-text-secondary</span>
              </div>
            </div>

            {/* Emerald Success */}
            <div className="flex flex-col gap-2">
              <div className="h-24 rounded-xl bg-emerald-600 shadow-xs flex items-end p-2.5">
                <span className="text-[11px] font-mono text-white font-bold bg-black/30 px-1.5 py-0.5 rounded">
                  #059669
                </span>
              </div>
              <div>
                <span className="font-heading text-sm font-bold block text-carbon">Emerald Verified</span>
                <span className="text-xs text-neutral-500 font-mono">--color-success</span>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* SECTION 2: TYPOGRAPHY SYSTEM */}
        {/* ========================================================= */}
        <section className="bg-white rounded-2xl border border-neutral-200 p-6 sm:p-8 shadow-xs">
          <div className="border-b border-neutral-100 pb-4 mb-6">
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-carbon">
              02. Typography System
            </h2>
            <p className="text-xs sm:text-sm text-neutral-500 mt-0.5">
              Headings: Anek Latin / Anek Devanagari. Body & UI: General Sans.
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between border-b border-neutral-100 pb-4">
              <span className="text-xs font-mono text-neutral-400 w-44 shrink-0">Display Hero (56px)</span>
              <span className="font-heading text-4xl sm:text-5xl font-bold text-carbon">
                BlendLab Pro 2.0
              </span>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between border-b border-neutral-100 pb-4">
              <span className="text-xs font-mono text-neutral-400 w-44 shrink-0">Heading 1 (40px)</span>
              <span className="font-heading text-3xl sm:text-4xl font-bold text-carbon">
                Cüraa × Sanjyot Keer
              </span>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between border-b border-neutral-100 pb-4">
              <span className="text-xs font-mono text-neutral-400 w-44 shrink-0">Heading 2 (30px)</span>
              <span className="font-heading text-2xl sm:text-3xl font-bold text-carbon">
                5,000+ Reviews from Cüraa Owners
              </span>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between border-b border-neutral-100 pb-4">
              <span className="text-xs font-mono text-neutral-400 w-44 shrink-0">Heading 3 (20px)</span>
              <span className="font-heading text-xl font-bold text-carbon">
                Frequently Asked Questions
              </span>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between border-b border-neutral-100 pb-4">
              <span className="text-xs font-mono text-neutral-400 w-44 shrink-0">Body Regular (15px)</span>
              <p className="font-body text-[15px] text-neutral-700 max-w-xl leading-relaxed">
                Commercial-grade 1200W high-torque nutrient extractor with SUS304 surgical stainless steel blades and unbreakable Tritan™ jars.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between">
              <span className="text-xs font-mono text-neutral-400 w-44 shrink-0">Micro Eyebrow (11px)</span>
              <span className="font-heading text-[11px] font-bold tracking-widest uppercase text-brand">
                06 — TECHNICAL SPECIFICATIONS
              </span>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* SECTION 3: BUTTONS & INTERACTIVE STATES */}
        {/* ========================================================= */}
        <section className="bg-white rounded-2xl border border-neutral-200 p-6 sm:p-8 shadow-xs">
          <div className="border-b border-neutral-100 pb-4 mb-6">
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-carbon">
              03. Buttons & Action Components
            </h2>
            <p className="text-xs sm:text-sm text-neutral-500 mt-0.5">
              Primary, Secondary, Outline, and Icon action states with active feedback.
            </p>
          </div>

          <div className="space-y-6">
            {/* Primary Brand Red Buttons */}
            <div>
              <span className="text-xs font-mono text-neutral-400 block mb-3 uppercase">Primary Variant (Brand Red)</span>
              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  className="h-12 px-8 rounded-lg bg-brand hover:bg-brand/90 text-white font-body text-sm font-bold shadow-sm transition-colors cursor-pointer"
                >
                  Buy Now
                </button>
                <button
                  type="button"
                  className="h-10 px-6 rounded-lg bg-brand hover:bg-brand/90 text-white font-body text-xs font-bold shadow-sm transition-colors cursor-pointer"
                >
                  Submit Review
                </button>
                <button
                  type="button"
                  disabled
                  className="h-12 px-8 rounded-lg bg-neutral-200 text-neutral-400 font-body text-sm font-bold cursor-not-allowed"
                >
                  Sold Out (Disabled)
                </button>
              </div>
            </div>

            {/* Secondary & Dark Buttons */}
            <div>
              <span className="text-xs font-mono text-neutral-400 block mb-3 uppercase">Secondary Variant (Carbon Black)</span>
              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  className="h-12 px-8 rounded-lg bg-carbon hover:bg-neutral-800 text-white font-body text-sm font-semibold transition-colors cursor-pointer"
                >
                  Contact support
                </button>
                <button
                  type="button"
                  className="h-11 px-6 rounded-lg border-2 border-carbon text-carbon hover:bg-carbon hover:text-white font-body text-sm font-bold transition-colors cursor-pointer inline-flex items-center gap-2"
                >
                  <ShoppingBag className="h-4 w-4" />
                  <span>Add to Cart</span>
                </button>
              </div>
            </div>

            {/* White Pill Collaboration Button */}
            <div>
              <span className="text-xs font-mono text-neutral-400 block mb-3 uppercase">Pill Media CTA Variant (On Brand Backgrounds)</span>
              <div className="bg-brand p-5 rounded-xl inline-block">
                <button
                  type="button"
                  className="inline-flex items-center gap-2.5 bg-white hover:bg-neutral-100 text-carbon font-body text-[14px] font-bold px-7 py-3 rounded-full transition-all shadow-md cursor-pointer"
                >
                  <span>Watch the full story</span>
                  <Play className="h-3.5 w-3.5 fill-carbon text-carbon" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* SECTION 4: BADGES, CHIPS & RATING CONTROLS */}
        {/* ========================================================= */}
        <section className="bg-white rounded-2xl border border-neutral-200 p-6 sm:p-8 shadow-xs">
          <div className="border-b border-neutral-100 pb-4 mb-6">
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-carbon">
              04. Badges, Tags & Rating Indicators
            </h2>
            <p className="text-xs sm:text-sm text-neutral-500 mt-0.5">
              Verified trust badges, discount chips, rating breakdown bars, and star ratings.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left: Badges */}
            <div className="space-y-4">
              <span className="text-xs font-mono text-neutral-400 block uppercase">Trust & Status Badges</span>
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand/10 text-brand text-xs font-semibold">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>2 Year Warranty Included</span>
                </span>

                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold border border-emerald-200">
                  <Check className="h-3 w-3 stroke-[3]" />
                  <span>Verified Buyer</span>
                </span>

                <span className="inline-flex items-center gap-1 px-3 py-1 rounded bg-[#108A00] text-white text-xs font-bold">
                  <span>OFFER</span>
                  <span className="font-normal">Extra 10% Off</span>
                </span>

                <span className="inline-flex items-center gap-1 px-3 py-1 rounded bg-[#EAF7EE] text-[#0E7A00] text-xs font-semibold">
                  <span>Save ₹3,300 (37% OFF)</span>
                </span>
              </div>
            </div>

            {/* Right: Star Ratings & Summary */}
            <div className="space-y-4">
              <span className="text-xs font-mono text-neutral-400 block uppercase">Star Indicators & 4.9 Score Card</span>
              <div className="flex items-center gap-4 bg-neutral-50 p-4 rounded-xl border border-neutral-200/80">
                <div className="flex flex-col items-center justify-center">
                  <span className="font-heading text-3xl font-extrabold text-brand leading-none">4.9</span>
                  <div className="flex items-center gap-0.5 mt-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-brand text-brand" />
                    ))}
                  </div>
                  <span className="text-[11px] text-neutral-400 font-mono mt-0.5">106 Verified</span>
                </div>

                <div className="flex-1 space-y-1.5">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="w-6 text-neutral-500 font-mono">5★</span>
                    <div className="flex-1 h-1.5 bg-neutral-200 rounded-full overflow-hidden">
                      <div className="h-full bg-brand rounded-full w-[98%]" />
                    </div>
                    <span className="w-7 text-right text-neutral-500 font-mono">104</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <span className="w-6 text-neutral-500 font-mono">4★</span>
                    <div className="flex-1 h-1.5 bg-neutral-200 rounded-full overflow-hidden">
                      <div className="h-full bg-brand rounded-full w-[2%]" />
                    </div>
                    <span className="w-7 text-right text-neutral-500 font-mono">2</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* SECTION 5: PURCHASE & VARIANT SELECTION MODULES */}
        {/* ========================================================= */}
        <section className="bg-white rounded-2xl border border-neutral-200 p-6 sm:p-8 shadow-xs">
          <div className="border-b border-neutral-100 pb-4 mb-6">
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-carbon">
              05. Purchase Controls & Extended Warranty Selector
            </h2>
            <p className="text-xs sm:text-sm text-neutral-500 mt-0.5">
              Live interactive variant swatches, quantity stepper, and conditional warranty plan cards.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left: Swatches and Quantity */}
            <div className="space-y-6">
              {/* Color Variant Selector */}
              <div>
                <span className="text-xs font-mono text-neutral-500 block mb-2 font-bold">
                  VARIANT: {selectedVariant.toUpperCase()}
                </span>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedVariant('red')}
                    className={cn(
                      'relative h-16 w-16 rounded-xl overflow-hidden border-2 transition-all p-1 bg-white cursor-pointer',
                      selectedVariant === 'red' ? 'border-brand ring-2 ring-brand/20' : 'border-neutral-200 hover:border-neutral-400'
                    )}
                  >
                    <img
                      src="/assets/variants/imgi_293_blp2-red-web-24324f387528b4c8.webp"
                      alt="Red Variant"
                      className="h-full w-full object-contain"
                    />
                  </button>

                  <button
                    type="button"
                    onClick={() => setSelectedVariant('grey')}
                    className={cn(
                      'relative h-16 w-16 rounded-xl overflow-hidden border-2 transition-all p-1 bg-white cursor-pointer',
                      selectedVariant === 'grey' ? 'border-brand ring-2 ring-brand/20' : 'border-neutral-200 hover:border-neutral-400'
                    )}
                  >
                    <img
                      src="/assets/variants/imgi_256_blp-grey-customized-b43745e442c9ea28.webp"
                      alt="Carbon Grey Variant"
                      className="h-full w-full object-contain"
                    />
                  </button>
                </div>
              </div>

              {/* Quantity Stepper */}
              <div>
                <span className="text-xs font-mono text-neutral-500 block mb-2 font-bold">
                  QUANTITY SELECTOR
                </span>
                <div className="inline-flex items-center border border-neutral-300 rounded-lg h-11 bg-white">
                  <button
                    type="button"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="h-full px-3.5 text-neutral-600 hover:text-carbon transition-colors"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-10 text-center font-heading font-bold text-sm text-carbon">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity(quantity + 1)}
                    className="h-full px-3.5 text-neutral-600 hover:text-carbon transition-colors"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Right: Extended Warranty Interactive Card */}
            <div>
              <span className="text-xs font-mono text-neutral-500 block mb-2 font-bold">
                EXTENDED WARRANTY COMPONENT
              </span>
              <div className="rounded-2xl border border-neutral-200/90 bg-white p-5 shadow-2xs">
                {/* Header Checkbox */}
                <label className="flex items-center gap-3 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={warrantyChecked}
                    onChange={(e) => setWarrantyChecked(e.target.checked)}
                    className="h-5 w-5 rounded border-neutral-300 text-brand focus:ring-brand accent-brand cursor-pointer"
                  />
                  <div className="flex items-center gap-2">
                    <Shield className="h-4 w-4 text-brand" />
                    <span className="font-heading font-bold text-[14px] text-carbon">
                      Add Extended Warranty for BlendLab Pro 2.0
                    </span>
                  </div>
                </label>

                {/* Sub Plan Selection */}
                {warrantyChecked && (
                  <div className="mt-4 pt-4 border-t border-neutral-100 animate-in fade-in duration-200">
                    <div className="grid grid-cols-2 gap-3 mb-3">
                      <button
                        type="button"
                        onClick={() => setWarrantyPlan('1yr')}
                        className={cn(
                          'p-3 rounded-xl border text-center transition-all cursor-pointer',
                          warrantyPlan === '1yr'
                            ? 'border-brand bg-brand/5 ring-1 ring-brand font-bold text-brand'
                            : 'border-neutral-200 hover:border-neutral-300 text-neutral-700'
                        )}
                      >
                        <div className="font-heading text-sm">1 Year</div>
                        <div className="text-xs text-neutral-500 mt-0.5">+₹549</div>
                      </button>

                      <button
                        type="button"
                        onClick={() => setWarrantyPlan('2yr')}
                        className={cn(
                          'p-3 rounded-xl border text-center transition-all cursor-pointer',
                          warrantyPlan === '2yr'
                            ? 'border-brand bg-brand/5 ring-1 ring-brand font-bold text-brand'
                            : 'border-neutral-200 hover:border-neutral-300 text-neutral-700'
                        )}
                      >
                        <div className="font-heading text-sm">2 Year</div>
                        <div className="text-xs text-neutral-500 mt-0.5">+₹899</div>
                      </button>
                    </div>

                    <p className="text-[11.5px] text-neutral-500 font-body leading-relaxed">
                      Extended warranty must be purchased within 60 days of original purchase.{' '}
                      <span className="text-brand underline font-medium">T&C apply</span>. Activates after standard 2-year warranty expires.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* SECTION 6: TABS, ACCORDIONS & SUPPORT COMPONENTS */}
        {/* ========================================================= */}
        <section className="bg-white rounded-2xl border border-neutral-200 p-6 sm:p-8 shadow-xs">
          <div className="border-b border-neutral-100 pb-4 mb-6">
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-carbon">
              06. Tabs & Accordions
            </h2>
            <p className="text-xs sm:text-sm text-neutral-500 mt-0.5">
              Accessible keyboard-friendly content switchers with animated transitions.
            </p>
          </div>

          <div className="space-y-8">
            {/* Tabs */}
            <div>
              <span className="text-xs font-mono text-neutral-400 block mb-3 uppercase">Pill Tabs Switcher</span>
              <div className="inline-flex items-center gap-1.5 p-1 rounded-xl bg-neutral-100 border border-neutral-200">
                <button
                  type="button"
                  onClick={() => setActiveTab('specs')}
                  className={cn(
                    'px-4 py-2 rounded-lg text-xs font-heading font-bold transition-all cursor-pointer',
                    activeTab === 'specs' ? 'bg-white text-carbon shadow-2xs' : 'text-neutral-500 hover:text-carbon'
                  )}
                >
                  Technical Specifications
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('box')}
                  className={cn(
                    'px-4 py-2 rounded-lg text-xs font-heading font-bold transition-all cursor-pointer',
                    activeTab === 'box' ? 'bg-white text-carbon shadow-2xs' : 'text-neutral-500 hover:text-carbon'
                  )}
                >
                  What's In The Box
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('warranty')}
                  className={cn(
                    'px-4 py-2 rounded-lg text-xs font-heading font-bold transition-all cursor-pointer',
                    activeTab === 'warranty' ? 'bg-white text-carbon shadow-2xs' : 'text-neutral-500 hover:text-carbon'
                  )}
                >
                  Warranty Coverage
                </button>
              </div>
            </div>

            {/* Accordions */}
            <div>
              <span className="text-xs font-mono text-neutral-400 block mb-3 uppercase">FAQ Triangle Accordions</span>
              <div className="divide-y divide-neutral-200 border-t border-b border-neutral-200 max-w-2xl">
                {[
                  {
                    q: 'What makes BlendLab Pro 2.0 different from traditional mixer grinders?',
                    a: 'A commercial-grade 1200W pure copper motor at 22,000 RPM with SUS304 surgical-grade vortex blades liquefies tough ingredients like coconut and raw turmeric in 15–20 seconds on a vibration-dampened base.'
                  },
                  {
                    q: 'What jars and blade assemblies are included?',
                    a: '1 Number 1200W Power Base, 1 Number Tall Jar (1000ML), 1 Number Short Jar (700ML), 2 Blade Lids, Storage Lid, Sipper Lid, and Manual cum warranty card.'
                  }
                ].map((item, idx) => (
                  <div key={idx} className="py-4">
                    <button
                      type="button"
                      onClick={() => setAccordionOpen(accordionOpen === idx ? null : idx)}
                      className="w-full flex items-center justify-between text-left font-heading font-bold text-[15.5px] text-carbon cursor-pointer"
                    >
                      <span className="flex items-center gap-2">
                        <span className="text-xs text-brand">{accordionOpen === idx ? '▼' : '►'}</span>
                        {item.q}
                      </span>
                    </button>
                    {accordionOpen === idx && (
                      <p className="mt-2.5 pl-5 text-sm text-neutral-600 font-body leading-relaxed animate-in fade-in duration-150">
                        {item.a}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* SECTION 7: TRUST STRIP 4-COLUMN COMPONENT */}
        {/* ========================================================= */}
        <section className="bg-white rounded-2xl border border-neutral-200 p-6 sm:p-8 shadow-xs">
          <div className="border-b border-neutral-100 pb-4 mb-6">
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-carbon">
              07. Trust Banner Component
            </h2>
            <p className="text-xs sm:text-sm text-neutral-500 mt-0.5">
              4-column conversion guarantee module placed above reviews and footer.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-neutral-200/80 gap-6 sm:gap-0">
            <div className="flex flex-col items-center text-center px-4 pt-4 sm:pt-0">
              <Shield className="h-7 w-7 text-brand mb-2.5 stroke-[1.8]" />
              <h4 className="font-heading text-[15px] font-bold text-carbon">100% Authentic</h4>
              <p className="mt-1 font-body text-[12px] text-[#71717A]">Genuine Cüraa products</p>
            </div>

            <div className="flex flex-col items-center text-center px-4 pt-4 sm:pt-0">
              <Home className="h-7 w-7 text-brand mb-2.5 stroke-[1.8]" />
              <h4 className="font-heading text-[15px] font-bold text-carbon">Trusted by 400K+ Homes</h4>
              <p className="mt-1 font-body text-[12px] text-[#71717A]">Across India</p>
            </div>

            <div className="flex flex-col items-center text-center px-4 pt-4 sm:pt-0">
              <Package className="h-7 w-7 text-brand mb-2.5 stroke-[1.8]" />
              <h4 className="font-heading text-[15px] font-bold text-carbon">Delivered with Care</h4>
              <p className="mt-1 font-body text-[12px] text-[#71717A]">Safe packaging, on-time delivery</p>
            </div>

            <div className="flex flex-col items-center text-center px-4 pt-4 sm:pt-0">
              <RotateCcw className="h-7 w-7 text-brand mb-2.5 stroke-[1.8]" />
              <h4 className="font-heading text-[15px] font-bold text-carbon">Easy Returns</h4>
              <p className="mt-1 font-body text-[12px] text-[#71717A]">Hassle-free returns</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default ComponentLibraryPage;

