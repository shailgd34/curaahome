import React, { useState } from 'react';
import { ShoppingBag, ArrowRight } from 'lucide-react';

interface V2FinalPurchaseProps {
  onQuickBuy?: (variant: string) => void;
}

export const V2FinalPurchase: React.FC<V2FinalPurchaseProps> = ({ onQuickBuy }) => {
  const [selectedVariant, setSelectedVariant] = useState<'red' | 'grey'>('red');

  return (
    <section className="bg-[#F7F3ED] py-20 sm:py-32 border-b border-[#E5E5E5] text-[#111111] overflow-hidden">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          
          {/* Left Large Product Visual from version02 */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="relative w-full max-w-lg aspect-square rounded-2xl bg-white border border-[#E5E5E5] p-6 sm:p-10 flex items-center justify-center shadow-lg group">
              <img
                src={selectedVariant === 'red' ? '/Images/version02/Red Blender with Fresh Fruit and Smoothie-1.png' : '/Images/herobanner08.webp'}
                alt="Cüraa BlendLab Pro 2.0 Finished Kitchen Composition"
                className="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute top-4 left-4 bg-[#111111] text-white px-3 py-1 rounded text-[11px] font-mono font-bold uppercase">
                {selectedVariant === 'red' ? 'CRIMSON RED' : 'SLATE GREY'}
              </div>
            </div>
          </div>

          {/* Right Conversion Block */}
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs font-mono font-bold text-[#FF003C] tracking-widest uppercase block">
              FINAL CALL // READY TO SHIP
            </span>

            <h2 className="font-anek text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-[#111111] leading-[0.92]">
              Good food<br />
              <span className="text-[#FF003C]">starts here.</span>
            </h2>

            <p className="font-manrope text-base sm:text-lg text-[#666666] leading-relaxed max-w-md">
              Upgrade your everyday cooking with commercial-grade 1200W pure copper torque. Backed by Chef Sanjyot Keer and our 2-Year Doorstep Motor Guarantee.
            </p>

            {/* Price Architecture */}
            <div className="flex items-baseline gap-3 pt-2">
              <span className="font-anek text-4xl sm:text-5xl font-extrabold text-[#111111]">
                ₹5,699
              </span>
              <span className="text-lg text-[#999999] line-through font-manrope">
                ₹8,999
              </span>
              <span className="px-2.5 py-0.5 rounded bg-[#FF003C] text-white text-xs font-mono font-bold">
                SAVE 37%
              </span>
            </div>

            {/* Color Swatch Selectors */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setSelectedVariant('red')}
                className={`px-4 py-2.5 rounded-xl border-2 flex items-center gap-2.5 text-xs font-anek font-bold transition-all ${
                  selectedVariant === 'red'
                    ? 'border-[#FF003C] bg-white shadow-xs'
                    : 'border-[#E5E5E5] bg-white hover:border-[#111111]'
                }`}
              >
                <span className="w-4 h-4 rounded-full bg-[#FF003C] shrink-0" />
                <span>Crimson Red</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedVariant('grey')}
                className={`px-4 py-2.5 rounded-xl border-2 flex items-center gap-2.5 text-xs font-anek font-bold transition-all ${
                  selectedVariant === 'grey'
                    ? 'border-[#111111] bg-white shadow-xs'
                    : 'border-[#E5E5E5] bg-white hover:border-[#111111]'
                }`}
              >
                <span className="w-4 h-4 rounded-full bg-[#373A40] shrink-0" />
                <span>Slate Grey</span>
              </button>
            </div>

            {/* Add to Cart CTA */}
            <div className="pt-2">
              <button
                onClick={() => onQuickBuy && onQuickBuy(selectedVariant)}
                className="w-full sm:w-auto px-8 h-14 rounded-xl bg-[#FF003C] hover:bg-[#E60036] active:bg-[#C2002E] text-white font-anek text-lg font-bold tracking-wider uppercase transition-all shadow-md flex items-center justify-center gap-3"
              >
                <ShoppingBag className="w-5 h-5" />
                <span>Add BlendLab Pro 2.0 to Cart</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs font-mono text-[#666666] pt-1">
              FREE EXPRESS DELIVERY • 7-DAY HOME TRIAL • 2-YEAR DOORSTEP MOTOR WARRANTY
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};

export default V2FinalPurchase;
