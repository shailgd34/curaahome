import React, { useState, useRef, useEffect } from 'react';
import { Plus, Minus, ShoppingBag, Loader2, ChevronDown, Check } from 'lucide-react';
import { cn } from '@/utils/cn';

const STICKY_VARIANTS = [
  {
    id: 'crimson-red' as const,
    name: 'Crimson Red',
    hex: '#D90033',
    thumb: '/Images/herobanner01.webp',
  },
  {
    id: 'slate-grey' as const,
    name: 'Slate Grey',
    hex: '#4A4D54',
    thumb: '/Images/herobanner11.webp',
  },
];

export interface V3StickyPurchaseBarProps {
  visible: boolean;
  variantId: 'crimson-red' | 'slate-grey';
  onVariantChange: (variantId: 'crimson-red' | 'slate-grey') => void;
  quantity: number;
  onQuantityChange: (delta: number) => void;
  unitPrice: number;
  originalPrice: number;
  discountPercent: number;
  totalPrice: number;
  isAdding: boolean;
  onAddToCart: () => void;
}

/**
 * V3StickyPurchaseBar — Full-width bottom purchase bar inspired by Beast Health's
 * desktop sticky tray layout while adhering strictly to Cüraa's #FFFFFF surface,
 * #141414 typography, and #FF003C gradient CTA button.
 */
export const V3StickyPurchaseBar: React.FC<V3StickyPurchaseBarProps> = ({
  visible,
  variantId,
  onVariantChange,
  quantity,
  onQuantityChange,
  unitPrice,
  originalPrice,
  discountPercent,
  totalPrice,
  isAdding,
  onAddToCart,
}) => {
  const [isVariantMenuOpen, setIsVariantMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!visible) setIsVariantMenuOpen(false);
  }, [visible]);

  useEffect(() => {
    if (!isVariantMenuOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsVariantMenuOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsVariantMenuOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleEsc);
    };
  }, [isVariantMenuOpen]);

  const currentVariant =
    STICKY_VARIANTS.find((v) => v.id === variantId) || STICKY_VARIANTS[0];
  const thumbSrc = currentVariant.thumb;
  const variantLabel = currentVariant.name;

  return (
    <aside
      aria-label="Quick purchase bar"
      aria-hidden={!visible}
      className={cn(
        'fixed bottom-0 inset-x-0 z-40 w-full bg-white border-t border-[#E5E5E5] shadow-[0_-4px_20px_rgba(0,0,0,0.06)] font-v3-body transition-transform duration-300 ease-out motion-reduce:transition-none',
        visible ? 'translate-y-0 pointer-events-auto' : 'translate-y-full pointer-events-none'
      )}
    >
      <div className="w-full px-5 sm:px-8 lg:px-[70px]">
        {/* DESKTOP BAR (88–96px tall) */}
        <div className="hidden md:flex h-[92px] items-center justify-between gap-6">
          {/* Left: Thumbnail, Title & Price Summary */}
          <div className="flex items-center gap-4 min-w-0">
            <div className="h-14 w-14 rounded-[6px] border border-[#E5E5E5] bg-[#F6F5F2] p-1 shrink-0 flex items-center justify-center">
              <img
                src={thumbSrc}
                alt={`BlendLab Pro 2.0 ${variantLabel}`}
                className="h-full w-full object-contain"
              />
            </div>

            <div className="min-w-0">
              <div className="font-v3-display text-[17px] font-semibold text-[#141414] leading-tight truncate">
                BlendLab Pro 2.0
              </div>
              <div className="mt-1 flex items-center gap-2.5 flex-wrap">
                <span className="text-[16px] font-bold text-[#141414]">
                  ₹{unitPrice.toLocaleString('en-IN')}
                </span>
                <span className="text-[13px] text-[#71717A] line-through">
                  ₹{originalPrice.toLocaleString('en-IN')}
                </span>
                <span className="text-[11.5px] font-semibold text-[#16834B] bg-[#16834B]/10 px-2 py-0.5 rounded-[4px]">
                  {discountPercent}% OFF
                </span>
              </div>
            </div>
          </div>

          {/* Right: Synchronised Colour Circle Dropdown, Quantity & Primary CTA */}
          <div className="flex items-center gap-3.5 shrink-0">
            <div ref={dropdownRef} className="relative">
              <button
                type="button"
                aria-haspopup="listbox"
                aria-expanded={isVariantMenuOpen}
                aria-label={`Selected colour: ${variantLabel}. Change colour variant`}
                onClick={() => setIsVariantMenuOpen((prev) => !prev)}
                className="h-12 pl-3.5 pr-3.5 rounded-[10px] border border-[#E5E5E5] bg-white text-[14px] font-medium text-[#141414] hover:border-[#141414] inline-flex items-center gap-2.5 focus:outline-none focus:ring-2 focus:ring-[#FF003C] cursor-pointer"
              >
                <span
                  aria-hidden="true"
                  style={{ backgroundColor: currentVariant.hex }}
                  className="h-4 w-4 rounded-full border border-black/15 shrink-0"
                />
                <span>{variantLabel}</span>
                <ChevronDown
                  className={cn(
                    'h-4 w-4 text-[#52525B] transition-transform duration-150',
                    isVariantMenuOpen && 'rotate-180'
                  )}
                />
              </button>

              {isVariantMenuOpen && (
                <div
                  role="listbox"
                  aria-label="Colour options"
                  className="absolute bottom-full right-0 mb-2 w-56 rounded-[10px] border border-[#E5E5E5] bg-white p-1.5 shadow-[0_12px_28px_rgba(0,0,0,0.12)]"
                >
                  {STICKY_VARIANTS.map((opt) => {
                    const active = opt.id === variantId;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        role="option"
                        aria-selected={active}
                        onClick={() => {
                          onVariantChange(opt.id);
                          setIsVariantMenuOpen(false);
                        }}
                        className={cn(
                          'w-full px-2.5 py-2 rounded-[6px] flex items-center justify-between gap-2.5 text-left text-[13.5px] transition-colors cursor-pointer',
                          active
                            ? 'bg-[#F8F6F2] font-semibold text-[#141414]'
                            : 'text-[#52525B] hover:bg-[#F8F6F2] hover:text-[#141414]'
                        )}
                      >
                        <span className="flex items-center gap-2.5 min-w-0">
                          <span
                            aria-hidden="true"
                            style={{ backgroundColor: opt.hex }}
                            className="h-4 w-4 rounded-full border border-black/15 shrink-0"
                          />
                          <img
                            src={opt.thumb}
                            alt=""
                            aria-hidden="true"
                            className="h-7 w-7 rounded-[4px] object-cover border border-[#E5E5E5] shrink-0"
                          />
                          <span className="truncate">{opt.name}</span>
                        </span>
                        {active && <Check className="h-4 w-4 text-[#FF003C] shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <div
              role="group"
              aria-label="Sticky bar quantity selector"
              className="inline-flex h-12 items-center rounded-[4px] border border-[#E5E5E5] bg-white"
            >
              <button
                type="button"
                onClick={() => onQuantityChange(-1)}
                disabled={quantity <= 1}
                aria-label="Decrease quantity"
                className="h-12 w-11 inline-flex items-center justify-center text-[#141414] hover:bg-[#F8F6F2] disabled:opacity-35 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF003C]"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="w-9 text-center text-[14px] font-semibold text-[#141414] select-none">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => onQuantityChange(1)}
                disabled={quantity >= 10}
                aria-label="Increase quantity"
                className="h-12 w-11 inline-flex items-center justify-center text-[#141414] hover:bg-[#F8F6F2] disabled:opacity-35 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF003C]"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={onAddToCart}
              disabled={isAdding}
              aria-busy={isAdding}
              style={{ background: 'linear-gradient(135deg, #ff032a 0%, #d40024 100%)' }}
              className="h-12 px-7 rounded-[4px] hover:opacity-95 active:opacity-90 disabled:opacity-75 text-white text-[16px] font-semibold tracking-tight inline-flex items-center justify-center gap-2 transition-opacity cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141414]"
            >
              {isAdding ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Adding...</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="h-4 w-4 stroke-[2]" />
                  <span>Add to Cart — ₹{totalPrice.toLocaleString('en-IN')}</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* MOBILE BAR (< md, compact & unobstructed) */}
        <div className="flex md:hidden min-h-[72px] py-2.5 items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-baseline gap-2">
              <span className="text-[18px] font-bold text-[#141414]">
                ₹{totalPrice.toLocaleString('en-IN')}
              </span>
              <span className="text-[12px] font-semibold text-[#16834B]">
                {discountPercent}% OFF
              </span>
            </div>
            <p className="text-[12px] text-[#52525B] truncate">
              {variantLabel} · Qty {quantity}
            </p>
          </div>

          <button
            type="button"
            onClick={onAddToCart}
            disabled={isAdding}
            aria-busy={isAdding}
            style={{ background: 'linear-gradient(135deg, #ff032a 0%, #d40024 100%)' }}
            className="h-12 px-5 shrink-0 rounded-[4px] hover:opacity-95 active:opacity-90 disabled:opacity-75 text-white text-[14.5px] font-semibold inline-flex items-center justify-center gap-2 transition-opacity cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141414]"
          >
            {isAdding ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <>
                <ShoppingBag className="h-4 w-4 stroke-[2]" />
                <span>Add to Cart</span>
              </>
            )}
          </button>
        </div>
      </div>
    </aside>
  );
};

export default V3StickyPurchaseBar;
