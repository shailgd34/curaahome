import React, { useEffect, useState } from 'react';
import { X, ShoppingBag, Plus, Minus, ArrowRight, ShieldCheck, Tag, CheckCircle2 } from 'lucide-react';
import { cn } from '@/utils/cn';

export interface V3CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  variantId: 'crimson-red' | 'slate-grey';
  onVariantChange: (variantId: 'crimson-red' | 'slate-grey') => void;
  quantity: number;
  onQuantityChange: (delta: number) => void;
  warrantyPlan: 'none' | '1-year' | '2-year';
  onWarrantyPlanChange: (plan: 'none' | '1-year' | '2-year') => void;
  appliedCoupon: string | null;
  checkoutMode?: boolean;
}

export const V3CartDrawer: React.FC<V3CartDrawerProps> = ({
  isOpen,
  onClose,
  variantId,
  onVariantChange,
  quantity,
  onQuantityChange,
  warrantyPlan,
  onWarrantyPlanChange,
  appliedCoupon,
  checkoutMode = false,
}) => {
  const [checkoutSubmitted, setCheckoutSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setCheckoutSubmitted(false);
      return;
    }
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const basePrice = 5699;
  const warrantyAddon = warrantyPlan === '1-year' ? 549 : warrantyPlan === '2-year' ? 899 : 0;
  const itemSubtotal = (basePrice + warrantyAddon) * quantity;

  const couponDiscount =
    appliedCoupon === 'SAVEMORE'
      ? Math.min(100, itemSubtotal)
      : appliedCoupon === 'EXTRASAVING'
        ? Math.min(285, Math.round(itemSubtotal * 0.05))
        : 0;

  const finalTotal = Math.max(0, itemSubtotal - couponDiscount);
  const thumbSrc =
    variantId === 'crimson-red'
      ? '/Images/herobanner01.webp'
      : '/Images/herobanner11.webp';
  const variantLabel = variantId === 'crimson-red' ? 'Crimson Red' : 'Slate Grey';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
      className="fixed inset-0 z-50 flex justify-end bg-black/50"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md h-full bg-white border-l border-[#E5E5E5] flex flex-col justify-between font-v3-body"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#E5E5E5] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#FF003C]" />
            <h2 className="font-v3-display text-lg font-semibold text-[#141414]">
              {checkoutMode ? 'Express Checkout Summary' : `Your Bag (${quantity})`}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shopping bag"
            className="h-11 w-11 -mr-2 rounded-[6px] inline-flex items-center justify-center text-[#141414] hover:bg-[#F8F6F2] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
          <div className="flex gap-4 pb-5 border-b border-[#E5E5E5]">
            <div className="h-20 w-20 rounded-[6px] border border-[#E5E5E5] bg-[#F6F5F2] p-1.5 shrink-0 flex items-center justify-center">
              <img src={thumbSrc} alt={`BlendLab Pro 2.0 ${variantLabel}`} className="h-full w-full object-contain" />
            </div>

            <div className="flex-1 min-w-0">
              <h3 className="font-v3-display font-semibold text-[16px] text-[#141414] leading-snug">
                BlendLab Pro 2.0
              </h3>
              <p className="text-[13px] text-[#52525B] mt-0.5">
                Colour: <strong className="text-[#141414]">{variantLabel}</strong>
              </p>

              <div className="mt-2 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onVariantChange('crimson-red')}
                  className={cn(
                    'px-2 py-0.5 text-[11.5px] rounded-[4px] border cursor-pointer',
                    variantId === 'crimson-red'
                      ? 'border-[#FF003C] bg-[#FFF1F3] text-[#141414] font-semibold'
                      : 'border-[#E5E5E5] text-[#52525B]'
                  )}
                >
                  Crimson Red
                </button>
                <button
                  type="button"
                  onClick={() => onVariantChange('slate-grey')}
                  className={cn(
                    'px-2 py-0.5 text-[11.5px] rounded-[4px] border cursor-pointer',
                    variantId === 'slate-grey'
                      ? 'border-[#141414] bg-[#F6F5F2] text-[#141414] font-semibold'
                      : 'border-[#E5E5E5] text-[#52525B]'
                  )}
                >
                  Slate Grey
                </button>
              </div>

              <div className="flex items-center justify-between mt-3">
                <div className="inline-flex items-center rounded-[4px] border border-[#E5E5E5]">
                  <button
                    type="button"
                    onClick={() => onQuantityChange(-1)}
                    disabled={quantity <= 1}
                    aria-label="Decrease cart quantity"
                    className="h-9 w-9 inline-flex items-center justify-center text-[#141414] hover:bg-[#F8F6F2] disabled:opacity-35 cursor-pointer"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-8 text-center text-[13px] font-semibold text-[#141414]">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => onQuantityChange(1)}
                    disabled={quantity >= 10}
                    aria-label="Increase cart quantity"
                    className="h-9 w-9 inline-flex items-center justify-center text-[#141414] hover:bg-[#F8F6F2] disabled:opacity-35 cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div className="text-right">
                  <div className="font-semibold text-[16px] text-[#141414]">
                    ₹{(basePrice * quantity).toLocaleString('en-IN')}
                  </div>
                  <div className="text-[12px] text-[#71717A] line-through">
                    ₹{(8999 * quantity).toLocaleString('en-IN')}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Extended Warranty Option Sync */}
          <div className="p-3.5 rounded-[6px] border border-[#E5E5E5] bg-[#F8F6F2] space-y-2.5">
            <div className="text-[13px] font-semibold text-[#141414]">
              Optional Extended Protection (Standard 2-Yr Included Free)
            </div>
            <div className="grid grid-cols-3 gap-2 text-[12px]">
              {[
                { id: 'none' as const, label: 'Standard Free' },
                { id: '1-year' as const, label: '+1 Yr (₹549)' },
                { id: '2-year' as const, label: '+2 Yr (₹899)' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onWarrantyPlanChange(opt.id)}
                  className={cn(
                    'py-2 px-2 rounded-[4px] border font-medium transition-colors cursor-pointer',
                    warrantyPlan === opt.id
                      ? 'border-[#141414] bg-white text-[#141414] font-semibold'
                      : 'border-[#E5E5E5] text-[#52525B] hover:border-[#71717A]'
                  )}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {appliedCoupon && (
            <div className="flex items-center justify-between px-3.5 py-2.5 rounded-[6px] border border-[#16834B]/30 bg-[#16834B]/5 text-[13px]">
              <span className="inline-flex items-center gap-2 font-medium text-[#141414]">
                <Tag className="h-4 w-4 text-[#16834B]" />
                Coupon <strong>{appliedCoupon}</strong> copied
              </span>
              <span className="font-semibold text-[#16834B]">-₹{couponDiscount}</span>
            </div>
          )}

          {checkoutSubmitted && (
            <div className="p-4 rounded-[6px] border border-[#16834B]/30 bg-[#16834B]/10 flex items-start gap-2.5 text-[13px] text-[#141414]">
              <CheckCircle2 className="h-5 w-5 text-[#16834B] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold">Ready for Storefront Checkout</p>
                <p className="text-[#52525B] mt-0.5">
                  Configuration ({quantity} × {variantLabel}{warrantyPlan !== 'none' ? ` + ${warrantyPlan} ext.` : ''}) verified at ₹{finalTotal.toLocaleString('en-IN')}. Connect your live Shopify checkout endpoint in production.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-[#E5E5E5] bg-white space-y-3.5">
          <div className="space-y-1.5 text-[14px]">
            <div className="flex justify-between text-[#52525B]">
              <span>Subtotal</span>
              <span className="text-[#141414] font-medium">₹{itemSubtotal.toLocaleString('en-IN')}</span>
            </div>
            {couponDiscount > 0 && (
              <div className="flex justify-between text-[#16834B]">
                <span>Estimated Offer ({appliedCoupon})</span>
                <span className="font-medium">-₹{couponDiscount.toLocaleString('en-IN')}</span>
              </div>
            )}
            <div className="flex justify-between text-[#52525B]">
              <span>Prepaid Delivery</span>
              <span className="font-semibold text-[#16834B]">FREE</span>
            </div>
            <div className="flex justify-between text-[16px] font-bold text-[#141414] pt-2.5 border-t border-[#E5E5E5]">
              <span>Estimated Total</span>
              <span>₹{finalTotal.toLocaleString('en-IN')}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setCheckoutSubmitted(true)}
            className="w-full h-12 rounded-[4px] bg-[#FF003C] hover:bg-[#E60036] text-white text-[15px] font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <span>Proceed to Checkout</span>
            <ArrowRight className="h-4 w-4" />
          </button>

          <div className="flex items-center justify-center gap-1.5 text-[12px] text-[#52525B]">
            <ShieldCheck className="h-4 w-4 text-[#16834B]" />
            <span>Free Prepaid Delivery · 2 Years Official Warranty</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default V3CartDrawer;
