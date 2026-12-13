import React from 'react';
import { ShoppingBag } from 'lucide-react';

export interface V3FinalPurchaseSectionProps {
  variantId: 'crimson-red' | 'slate-grey';
  unitPrice: number;
  originalPrice: number;
  onAddToCart: () => void;
}

/**
 * V3FinalPurchaseSection — Section 11: Compact Final Purchase Banner
 * Positioned above the footer and synced with selected variant and pricing.
 */
export const V3FinalPurchaseSection: React.FC<V3FinalPurchaseSectionProps> = ({
  variantId,
  unitPrice,
  originalPrice,
  onAddToCart,
}) => {
  const imgSrc =
    variantId === 'crimson-red' ? '/Images/herobanner01.webp' : '/Images/herobanner11.webp';
  const variantName = variantId === 'crimson-red' ? 'Crimson Red' : 'Slate Grey';

  return (
    <section
      aria-label="Ready to Purchase BlendLab Pro 2.0"
      className="w-full bg-[#F8F6F2] py-12 sm:py-16 font-v3-body border-b border-[#E5E5E5]"
    >
      <div className="w-full px-5 sm:px-8 lg:px-[70px]">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center bg-white border border-[#E5E5E5] rounded-[8px] p-6 sm:p-10">
          <div className="md:col-span-5">
            <img
              src={imgSrc}
              alt={`BlendLab Pro 2.0 — ${variantName}`}
              className="w-full aspect-square max-h-[300px] object-cover rounded-[6px] border border-[#E5E5E5]"
              loading="lazy"
            />
          </div>

          <div className="md:col-span-7 space-y-4">
            <h2 className="font-v3-display text-[30px] sm:text-[36px] font-semibold text-[#141414] leading-[1.12]">
              BlendLab Pro 2.0 ({variantName})
            </h2>
            <p className="text-[16px] text-[#52525B] leading-[1.6] max-w-xl">
              1200W pure copper motor, dual 1000ml &amp; 700ml Tritan jars, 6-leaf stainless blades, free prepaid delivery, and a 2-Year Warranty.
            </p>

            <div className="flex items-baseline gap-3 pt-1">
              <span className="font-v3-display text-[32px] font-semibold text-[#141414] leading-none">
                ₹{unitPrice.toLocaleString('en-IN')}
              </span>
              <span className="text-[15px] text-[#71717A] line-through">
                MRP ₹{originalPrice.toLocaleString('en-IN')}
              </span>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={onAddToCart}
                style={{ background: 'linear-gradient(135deg, #ff032a 0%, #d40024 100%)' }}
                className="h-[52px] px-8 rounded-[4px] hover:opacity-95 active:opacity-90 text-white text-[16px] font-semibold inline-flex items-center justify-center gap-2 transition-opacity cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141414]"
              >
                <ShoppingBag className="h-4 w-4 stroke-[2]" />
                <span>Add to Cart — ₹{unitPrice.toLocaleString('en-IN')}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default V3FinalPurchaseSection;
