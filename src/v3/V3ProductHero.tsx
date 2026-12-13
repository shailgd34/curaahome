import React, { useState, useRef, useEffect } from 'react';
import {
  Star,
  Check,
  Copy,
  Minus,
  Plus,
  ShoppingBag,
  Loader2,
  ChevronDown,
  CheckCircle2,
  AlertCircle,
  Shield,
  Video,
} from 'lucide-react';
import { cn } from '@/utils/cn';
import { V3ProductGallery } from '@/v3/V3ProductGallery';
import { V3StickyPurchaseBar } from '@/v3/V3StickyPurchaseBar';
import { V3PolicyModal, V3ModalType } from '@/v3/V3PolicyModal';

export interface V3ProductHeroProps {
  variantId: 'crimson-red' | 'slate-grey';
  onVariantChange: (variantId: 'crimson-red' | 'slate-grey') => void;
  quantity: number;
  onQuantityChange: (delta: number) => void;
  warrantyPlan: 'none' | '1-year' | '2-year';
  onWarrantyPlanChange: (plan: 'none' | '1-year' | '2-year') => void;
  onAddToCart: (couponCode: string | null) => void;
  onBuyNow: (couponCode: string | null) => void;
}

const VERIFIED_VARIANTS = [
  {
    id: 'crimson-red' as const,
    name: 'Crimson Red',
    hex: '#D90033',
    image: '/Images/herobanner01.webp',
    ariaLabel: 'Select Crimson Red finish',
  },
  {
    id: 'slate-grey' as const,
    name: 'Slate Grey',
    hex: '#4A4D54',
    image: '/Images/herobanner11.webp',
    ariaLabel: 'Select Slate Grey finish',
  },
];

export const V3ProductHero: React.FC<V3ProductHeroProps> = ({
  variantId,
  onVariantChange,
  quantity,
  onQuantityChange,
  warrantyPlan,
  onWarrantyPlanChange,
  onAddToCart,
  onBuyNow,
}) => {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [selectedCoupon, setSelectedCoupon] = useState<string | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [addedSuccess, setAddedSuccess] = useState(false);
  const [openAccordion, setOpenAccordion] = useState<string | null>('description');
  const [activeModal, setActiveModal] = useState<V3ModalType>(null);
  const [isDescPopoverOpen, setIsDescPopoverOpen] = useState(false);
  const [showAllCoupons, setShowAllCoupons] = useState(false);

  // Pincode verification inside Delivery & Warranty
  const [pincode, setPincode] = useState('');
  const [pinStatus, setPinStatus] = useState<'idle' | 'valid' | 'error'>('idle');
  const [pinMessage, setPinMessage] = useState('');

  // Show Sticky Bar ONLY after Hero purchase buttons scroll above the viewport
  const [heroCtaScrolledPast, setHeroCtaScrolledPast] = useState(false);
  const ctaTriggerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const updateStickyVisibility = () => {
      const el = ctaTriggerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrolledPastHeroCta = rect.bottom < 72;

      const faqEl = document.getElementById('faq');
      const footerEl = document.querySelector('footer[aria-label="Cüraa Footer"]');
      const reachedFaqOrFooter = Boolean(
        (faqEl && faqEl.getBoundingClientRect().top <= window.innerHeight * 0.85) ||
          (footerEl && footerEl.getBoundingClientRect().top <= window.innerHeight)
      );

      // Show only between Hero purchase controls and FAQ/Footer sections
      setHeroCtaScrolledPast(scrolledPastHeroCta && !reachedFaqOrFooter);
    };

    updateStickyVisibility();
    window.addEventListener('scroll', updateStickyVisibility, { passive: true });
    window.addEventListener('resize', updateStickyVisibility);
    return () => {
      window.removeEventListener('scroll', updateStickyVisibility);
      window.removeEventListener('resize', updateStickyVisibility);
    };
  }, []);

  const basePrice = 5699;
  const originalPrice = 8999;
  const discountPercent = 37;
  const warrantyAddon = warrantyPlan === '1-year' ? 549 : warrantyPlan === '2-year' ? 899 : 0;
  const unitPriceWithWarranty = basePrice + warrantyAddon;
  const totalPrice = unitPriceWithWarranty * quantity;

  const selectedVariantObj =
    VERIFIED_VARIANTS.find((v) => v.id === variantId) || VERIFIED_VARIANTS[0];

  const handleCopyCoupon = (code: string) => {
    setSelectedCoupon(code);
    if (navigator.clipboard) {
      navigator.clipboard.writeText(code).catch(() => undefined);
    }
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2200);
  };

  const triggerAddToCart = () => {
    if (isAdding) return;
    setIsAdding(true);
    setTimeout(() => {
      setIsAdding(false);
      setAddedSuccess(true);
      onAddToCart(selectedCoupon);
      setTimeout(() => setAddedSuccess(false), 2200);
    }, 260);
  };

  const handleReviewScroll = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const target = document.getElementById('reviews');
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleCheckPincode = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanPin = pincode.trim();
    if (!/^[1-8][0-9]{5}$/.test(cleanPin)) {
      setPinStatus('error');
      setPinMessage('Please enter a valid 6-digit Indian PIN code.');
      return;
    }
    setPinStatus('valid');
    setPinMessage(`Delivering to ${cleanPin} · Delivery Timeline 10–12 Days · Free Prepaid Delivery`);
  };

  return (
    <>
      <section
        id="purchase"
        aria-label="BlendLab Pro 2.0 Product Overview and Purchase Options"
        className="w-full bg-[#FAF7F4] pt-6 sm:pt-8 pb-4 sm:pb-6 font-v3-body"
      >
        <div className="w-full px-5 sm:px-8 lg:px-[70px]">
          {/* 52% Left Gallery / 48% Right Purchase Info — Aligned Top with 40-48px Column Spacing */}
          <div className="grid grid-cols-1 lg:grid-cols-[52fr_48fr] gap-8 lg:gap-10 xl:gap-12 items-start">
            {/* LEFT COLUMN (52%): Product Image Gallery (Sticky on Desktop) */}
            <div className="w-full min-w-0 lg:sticky lg:top-24">
              <V3ProductGallery variantId={variantId} />
            </div>

            {/* RIGHT COLUMN (48%): Strictly Ordered Purchase Experience */}
            <div className="w-full min-w-0 flex flex-col">
              {/* 1. Compact Customer Rating and Review Count (Above Product Title) */}
              <div className="mb-1.5">
                <a
                  href="#reviews"
                  onClick={handleReviewScroll}
                  aria-label="Rated 4.9 out of 5 across 106 Verified Reviews"
                  className="inline-flex items-center gap-1.5 text-[14px] hover:opacity-85 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF003C] rounded"
                >
                  <Star className="h-4 w-4 text-[#FACC15] fill-[#FACC15] shrink-0" aria-hidden="true" />
                  <span className="font-semibold text-[#141414] border-b border-dotted border-[#141414]/60 leading-tight">
                    4.9 (106)
                  </span>
                  <span className="text-[#52525B] font-normal">
                    Verified Customer Reviews
                  </span>
                </a>
              </div>

              {/* 2. Product Title */}
              <h1 className="font-v3-display text-[34px] sm:text-[40px] lg:text-[44px] font-semibold text-[#141414] tracking-tight leading-[1.08]">
                BlendLab Pro 2.0
              </h1>

              {/* 3. Short 2-Line Description with Inline "See more" Hover/Focus Popover Box */}
              <div
                className="relative mt-2"
                onMouseLeave={() => setIsDescPopoverOpen(false)}
              >
                <p className="text-[15.5px] text-[#52525B] leading-[1.55] max-w-[58ch]">
                  1200W pure copper motor blender with 22,000 RPM speed and 6-leaf stainless steel blades—designed with Chef Sanjyot Keer.{' '}
                  <button
                    type="button"
                    onMouseEnter={() => setIsDescPopoverOpen(true)}
                    onFocus={() => setIsDescPopoverOpen(true)}
                    onBlur={() => setIsDescPopoverOpen(false)}
                    onClick={() => setIsDescPopoverOpen((prev) => !prev)}
                    onKeyDown={(e) => {
                      if (e.key === 'Escape') setIsDescPopoverOpen(false);
                    }}
                    aria-expanded={isDescPopoverOpen}
                    aria-controls="v3-full-description-box"
                    className="inline font-semibold text-[#FF003C] hover:text-[#C2002E] underline underline-offset-4 cursor-pointer align-baseline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF003C] rounded"
                  >
                    {isDescPopoverOpen ? 'Hide details' : 'See more'}
                  </button>
                </p>

                {isDescPopoverOpen && (
                  <div
                    id="v3-full-description-box"
                    role="region"
                    aria-label="Full product description"
                    onMouseEnter={() => setIsDescPopoverOpen(true)}
                    className="absolute left-0 right-0 sm:right-auto sm:w-full max-w-[540px] top-full mt-1.5 z-30 rounded-[8px] border border-[#E5E5E5] bg-white p-4 shadow-[0_10px_28px_rgba(0,0,0,0.08)] text-[14px] text-[#52525B] leading-[1.6] space-y-2"
                  >
                    <p className="font-semibold text-[#141414]">
                      BlendLab Pro 2.0
                    </p>
                    <p>
                      Built with a 1200W pure copper high-torque motor (22,000 RPM) and 6-leaf SUS304 stainless steel blades, it handles frozen fruit smoothies, soaked rice/dal batters, fresh coconut chutneys, and wet pastes with hands-free preset controls.
                    </p>
                    <p>
                      Includes dual jars (1000ml Tall Jar &amp; 700ml Short Jar), two 6-leaf blade lids, sipper and storage lids, spatula, and a 2-Year Warranty.
                    </p>
                  </div>
                )}
              </div>

              {/* 4. Selling Price, M.R.P, Discount & Tax Row (Divider Below Price) */}
              <div className="mt-4 pb-4 border-b border-[#E5E5E5]">
                <div className="flex items-baseline gap-2.5 flex-wrap">
                  <span className="font-v3-display text-[30px] sm:text-[34px] font-semibold text-[#141414] leading-none">
                    ₹{basePrice.toLocaleString('en-IN')}
                  </span>
                  <span className="text-[15.5px] font-medium text-[#71717A]">
                    M.R.P{' '}
                    <span className="line-through">
                      ₹{originalPrice.toLocaleString('en-IN')}
                    </span>
                  </span>
                  <span className="text-[15.5px] font-semibold text-[#15803D]">
                    {discountPercent}% off
                  </span>
                  <span className="text-[13px] text-[#52525B]">
                    Incl. of all Taxes
                  </span>
                </div>
              </div>

              {/* 5. Square Product Colour Variant Selector */}
              <div className="mt-4">
                <div className="flex items-center gap-2 text-[13px] font-medium text-[#52525B]">
                  <span>Colour:</span>
                  <span
                    aria-hidden="true"
                    style={{ backgroundColor: selectedVariantObj.hex }}
                    className="h-3 w-3 rounded-full border border-black/15 inline-block shrink-0"
                  />
                  <strong className="font-semibold text-[#141414]">
                    {selectedVariantObj.name}
                  </strong>
                </div>

                <div
                  role="radiogroup"
                  aria-label="Choose product colour"
                  className="mt-2.5 flex items-center gap-3"
                >
                  {VERIFIED_VARIANTS.map((variant) => {
                    const isSelected = variant.id === variantId;
                    return (
                      <button
                        key={variant.id}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        aria-label={variant.ariaLabel}
                        onClick={() => onVariantChange(variant.id)}
                        className={cn(
                          'relative h-[68px] w-[68px] p-1 rounded-[10px] bg-white transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF003C]',
                          isSelected
                            ? 'border-2 border-[#141414]'
                            : 'border border-[#E5E5E5] hover:border-[#71717A]'
                        )}
                      >
                        <img
                          src={variant.image}
                          alt=""
                          aria-hidden="true"
                          className="h-full w-full rounded-[6px] object-cover bg-[#F6F5F2]"
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 6. Extended Warranty Checkbox Card */}
              <div className="mt-4">
                <div className="rounded-[10px] border border-[#E5E5E5] bg-white transition-all">
                  <label
                    className={cn(
                      'flex items-center gap-3 px-4 py-3 cursor-pointer select-none min-h-[48px]',
                      warrantyPlan !== 'none' && 'border-b border-[#E5E5E5]'
                    )}
                  >
                    <input
                      type="checkbox"
                      checked={warrantyPlan !== 'none'}
                      onChange={(e) =>
                        onWarrantyPlanChange(e.target.checked ? '1-year' : 'none')
                      }
                      className="h-4 w-4 rounded border-[#D4D4D8] text-[#FF003C] accent-[#FF003C] cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF003C]"
                    />
                    <Shield className="h-[18px] w-[18px] text-[#FF003C] stroke-[1.8] shrink-0" aria-hidden="true" />
                    <span className="text-[14px] font-semibold text-[#141414]">
                      Add Extended Warranty for BlendLab Pro 2.0
                    </span>
                  </label>

                  {warrantyPlan !== 'none' && (
                    <div className="p-4 space-y-3">
                      <div className="flex items-center gap-3">
                        {[
                          { id: '1-year' as const, label: '1 Year', price: '+₹549' },
                          { id: '2-year' as const, label: '2 Year', price: '+₹899' },
                        ].map((plan) => {
                          const active = warrantyPlan === plan.id;
                          return (
                            <button
                              key={plan.id}
                              type="button"
                              onClick={() => onWarrantyPlanChange(plan.id)}
                              aria-pressed={active}
                              className={cn(
                                'min-w-[82px] px-4 py-2.5 rounded-[10px] border text-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF003C]',
                                active
                                  ? 'border-[#FF003C] bg-white text-[#FF003C]'
                                  : 'border-[#E5E5E5] bg-white text-[#141414] hover:border-[#A1A1AA]'
                              )}
                            >
                              <div
                                className={cn(
                                  'text-[13.5px] font-semibold leading-snug',
                                  active ? 'text-[#FF003C]' : 'text-[#141414]'
                                )}
                              >
                                {plan.label}
                              </div>
                              <div className="text-[12.5px] text-[#71717A] mt-0.5">
                                {plan.price}
                              </div>
                            </button>
                          );
                        })}
                      </div>

                      <p className="text-[12px] text-[#71717A] leading-relaxed">
                        Extended warranty must be purchased within 60 days of the original product purchase.{' '}
                        <button
                          type="button"
                          onClick={() => setActiveModal('warranty')}
                          className="font-semibold text-[#FF003C] underline underline-offset-2 hover:text-[#C2002E] cursor-pointer"
                        >
                          Extended Warranty T&amp;C
                        </button>{' '}
                        apply. Activates after the standard product warranty expires.
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* 7. Compact Single-Coupon Card + "See all coupons" Expandable Toggle (Green Highlight) */}
              <div className="mt-3.5 rounded-[10px] border border-[#16834B]/40 bg-[#F2FBF6] overflow-hidden">
                <div className="px-3.5 py-2.5 flex items-center justify-between gap-3">
                  <div className="min-w-0 space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-[12.5px] font-semibold text-[#166534]">
                        Extra 5% Off
                      </span>
                      <span className="text-[#16834B]/40" aria-hidden="true">·</span>
                      <span className="text-[12.5px] font-semibold text-[#166534]">
                        Get at ₹5,599
                      </span>
                    </div>

                    <div className="flex items-center flex-wrap gap-1.5 text-[12.5px] text-[#3F4A42]">
                      <span>Use</span>
                      <span className="px-2 py-0.5 rounded-[5px] border border-dashed border-[#16834B]/60 bg-[#16834B]/15 font-mono text-[11.5px] font-bold text-[#166534]">
                        EXTRASAVING
                      </span>
                      <span>at checkout</span>
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleCopyCoupon('EXTRASAVING')}
                      aria-label="Copy coupon code EXTRASAVING"
                      className="h-9 px-3 rounded-[6px] border border-[#16834B]/35 bg-white hover:border-[#16834B] inline-flex items-center gap-1.5 text-[12px] font-medium text-[#141414] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16834B]"
                    >
                      {copiedCode === 'EXTRASAVING' ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#16834B]" />
                          <span className="text-[#16834B] font-semibold">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5 text-[#166534]" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      aria-expanded={showAllCoupons}
                      onClick={() => setShowAllCoupons((prev) => !prev)}
                      className="text-[11.5px] font-semibold text-[#166534] hover:text-[#14532D] underline underline-offset-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16834B] rounded"
                    >
                      {showAllCoupons ? 'Hide coupons' : 'See all coupons (2)'}
                    </button>
                  </div>
                </div>

                {showAllCoupons && (
                  <div className="px-3.5 py-2.5 border-t border-dashed border-[#16834B]/30 bg-[#E8F7EE] flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded-[5px] border border-dashed border-[#16834B]/55 bg-white font-mono text-[11.5px] font-bold text-[#166534]">
                          SAVEMORE
                        </span>
                      </div>
                      <p className="text-[11.5px] text-[#3F4A42] mt-1">
                        Get Additional Savings at Checkout | Save Up to ₹100
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleCopyCoupon('SAVEMORE')}
                      aria-label="Copy coupon code SAVEMORE"
                      className="h-9 px-3 rounded-[6px] border border-[#16834B]/35 bg-white hover:border-[#16834B] inline-flex items-center gap-1.5 text-[12px] font-medium text-[#141414] shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16834B]"
                    >
                      {copiedCode === 'SAVEMORE' ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#16834B]" />
                          <span className="text-[#16834B] font-semibold">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5 text-[#166534]" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>

              {/* 8. Quantity Selector + Add to Cart Row, Primary Gradient Buy Now & Book a Live Demo */}
              <div ref={ctaTriggerRef} className="mt-4 space-y-2.5">
                <div className="flex items-center gap-3">
                  {/* Quantity Box (10px radius) */}
                  <div
                    role="group"
                    aria-label="Product quantity"
                    className="inline-flex h-[52px] items-center rounded-[10px] border border-[#E5E5E5] bg-white px-2 shrink-0"
                  >
                    <button
                      type="button"
                      onClick={() => onQuantityChange(-1)}
                      disabled={quantity <= 1}
                      aria-label="Decrease quantity"
                      className="h-11 w-9 inline-flex items-center justify-center rounded-[8px] text-[#71717A] hover:text-[#141414] disabled:opacity-35 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF003C]"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-7 text-center text-[14.5px] font-medium text-[#141414] select-none">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => onQuantityChange(1)}
                      disabled={quantity >= 10}
                      aria-label="Increase quantity"
                      className="h-11 w-9 inline-flex items-center justify-center rounded-[8px] text-[#71717A] hover:text-[#141414] disabled:opacity-35 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF003C]"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  {/* Dark Add to Cart beside Quantity (10px radius) */}
                  <button
                    type="button"
                    onClick={triggerAddToCart}
                    disabled={isAdding}
                    aria-busy={isAdding}
                    className={cn(
                      'flex-1 h-[52px] px-5 rounded-[10px] text-white text-[16px] font-semibold tracking-tight inline-flex items-center justify-center gap-2 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141414]',
                      addedSuccess
                        ? 'bg-[#16834B] hover:bg-[#16834B]'
                        : 'bg-[#141414] hover:bg-[#262626] active:bg-black disabled:opacity-75'
                    )}
                  >
                    {isAdding ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Adding to Bag...</span>
                      </>
                    ) : addedSuccess ? (
                      <>
                        <Check className="h-4 w-4 stroke-[2.5]" />
                        <span>Added — ₹{totalPrice.toLocaleString('en-IN')}</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="h-4 w-4 stroke-[2]" />
                        <span>Add to Cart</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Primary Buy Now Button (Signature Gradient, 10px radius) */}
                <button
                  type="button"
                  onClick={() => onBuyNow(selectedCoupon)}
                  style={{ background: 'linear-gradient(135deg, #ff032a 0%, #d40024 100%)' }}
                  className="w-full h-[54px] rounded-[10px] text-white text-[16px] font-semibold tracking-tight inline-flex items-center justify-center transition-opacity hover:opacity-95 active:opacity-90 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141414]"
                >
                  Buy Now — ₹{totalPrice.toLocaleString('en-IN')}
                </button>

                <div className="pt-1 flex justify-center">
                  <button
                    type="button"
                    onClick={() => setActiveModal('demo')}
                    className="inline-flex items-center gap-2 min-h-[36px] px-2 text-[14px] font-medium text-[#FF003C] underline underline-offset-4 hover:text-[#C2002E] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF003C] rounded"
                  >
                    <Video className="h-4 w-4 stroke-[1.8]" aria-hidden="true" />
                    <span>Book a Live Demo</span>
                  </button>
                </div>
              </div>

              {/* 10. UPI 0% Interest EMI Card */}
              <button
                type="button"
                onClick={() => setActiveModal('emi')}
                className="mt-4 w-full min-h-[48px] px-4 py-3 rounded-[8px] border border-[#E5E5E5] bg-[#F8F6F2]/75 hover:border-[#141414] flex items-center justify-between gap-3 text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF003C]"
              >
                <div className="min-w-0">
                  <span className="block text-[13.5px] font-semibold text-[#141414]">
                    Pay <span className="text-[#FF003C]">₹{Math.round(basePrice / 4).toLocaleString('en-IN')}</span> now
                  </span>
                  <span className="block text-[12.5px] text-[#52525B] mt-0.5">
                    at <strong>0% interest EMI</strong> on UPI · <span className="underline">View plans</span>
                  </span>
                </div>
                <img
                  src="/assets/icons/imgi_16_upi-logo.svg"
                  alt="UPI"
                  className="h-4 w-auto object-contain shrink-0"
                />
              </button>

              {/* 11. Check Estimated Time of Arrival (Direct Pincode Input) */}
              <form onSubmit={handleCheckPincode} className="mt-4">
                <label
                  htmlFor="v3-hero-pincode-input"
                  className="block text-[14px] font-semibold text-[#141414] mb-2"
                >
                  Check Estimated Time of Arrival
                </label>
                <div className="flex gap-2">
                  <input
                    id="v3-hero-pincode-input"
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    value={pincode}
                    onChange={(e) => {
                      setPincode(e.target.value.replace(/\D/g, ''));
                      if (pinStatus !== 'idle') setPinStatus('idle');
                    }}
                    placeholder="Enter Delivery Pincode"
                    className="flex-1 h-11 px-3.5 rounded-[6px] border border-[#E5E5E5] bg-white text-[14px] text-[#141414] placeholder:text-[#71717A] focus:outline-none focus:border-[#141414]"
                  />
                  <button
                    type="submit"
                    className="h-11 px-5 rounded-[6px] bg-[#141414] hover:bg-neutral-800 text-white text-[14px] font-semibold transition-colors cursor-pointer shrink-0"
                  >
                    Check
                  </button>
                </div>

                {pinStatus === 'valid' && (
                  <div className="mt-2 flex items-center gap-2 text-[12.5px] text-[#16834B] font-medium">
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    <span>{pinMessage}</span>
                  </div>
                )}
                {pinStatus === 'error' && (
                  <div className="mt-2 flex items-center gap-2 text-[12.5px] text-[#DC2626] font-medium">
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    <span>{pinMessage}</span>
                  </div>
                )}
              </form>

              {/* 12. Expandable Product Details Accordions (3 Tabs) */}
              <div
                id="specs"
                className="mt-6 border-t border-b border-[#E5E5E5] divide-y divide-[#E5E5E5] scroll-mt-24"
              >
                {/* Accordion 1: Product Description */}
                <div>
                  <button
                    type="button"
                    aria-expanded={openAccordion === 'description'}
                    onClick={() =>
                      setOpenAccordion(openAccordion === 'description' ? null : 'description')
                    }
                    className="w-full min-h-[52px] py-3.5 flex items-center justify-between text-left font-medium text-[15px] text-[#141414] hover:text-[#FF003C] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF003C]"
                  >
                    <span>Product Description</span>
                    <ChevronDown
                      className={cn(
                        'h-4 w-4 text-[#52525B] transition-transform duration-200',
                        openAccordion === 'description' && 'rotate-180 text-[#FF003C]'
                      )}
                    />
                  </button>
                  {openAccordion === 'description' && (
                    <div className="pb-4 text-[13.5px] text-[#52525B] leading-relaxed">
                      <p>
                        Co-created with Chef Sanjyot Keer, BlendLab Pro 2.0 pairs a high-velocity 22,000 RPM induction drive with preset LED controls (ON/OFF, Smart Blend, Power Blend, and Pulse) for consistent hands-free blending across daily smoothies, chutneys, dips, and soaked batters.
                      </p>
                    </div>
                  )}
                </div>

                {/* Accordion 2: Additional Information (Verbatim Original Details) */}
                <div>
                  <button
                    type="button"
                    aria-expanded={openAccordion === 'additional'}
                    onClick={() =>
                      setOpenAccordion(openAccordion === 'additional' ? null : 'additional')
                    }
                    className="w-full min-h-[52px] py-3.5 flex items-center justify-between text-left font-medium text-[15px] text-[#141414] hover:text-[#FF003C] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF003C]"
                  >
                    <span>Additional Information</span>
                    <ChevronDown
                      className={cn(
                        'h-4 w-4 text-[#52525B] transition-transform duration-200',
                        openAccordion === 'additional' && 'rotate-180 text-[#FF003C]'
                      )}
                    />
                  </button>
                  {openAccordion === 'additional' && (
                    <div className="pb-4 space-y-3 text-[13px] text-[#52525B] leading-relaxed">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-[#F8F6F2] p-3.5 rounded-[6px] border border-[#E5E5E5]">
                        <div>
                          <div className="text-[11.5px] font-semibold uppercase tracking-wide text-[#71717A]">
                            Net Quantity
                          </div>
                          <div className="text-[13.5px] font-medium text-[#141414] mt-0.5">
                            1 Number
                          </div>
                        </div>
                        <div>
                          <div className="text-[11.5px] font-semibold uppercase tracking-wide text-[#71717A]">
                            Weight
                          </div>
                          <div className="text-[13.5px] font-medium text-[#141414] mt-0.5">
                            2.80 Kgs
                          </div>
                        </div>
                        <div className="sm:col-span-2">
                          <div className="text-[11.5px] font-semibold uppercase tracking-wide text-[#71717A]">
                            Size
                          </div>
                          <div className="text-[13.5px] font-medium text-[#141414] mt-0.5">
                            15.5 cm x 15.5 cm x 38.0 cm (L x B x H)
                          </div>
                        </div>
                        <div className="sm:col-span-2">
                          <div className="text-[11.5px] font-semibold uppercase tracking-wide text-[#71717A]">
                            Your order contains
                          </div>
                          <div className="text-[13px] text-[#141414] mt-0.5">
                            1 Number 1200 W Power Base, 1 Number Tall Jar 1000ML, 2 Number Blade Lids, 1 Number Short Jar 700ML, 1 Number Storage Lid, 1 Number Sipper Lid, 1 Number Spatula, 1 Number Manual cum warranty Card
                          </div>
                        </div>
                      </div>

                      <div className="bg-[#F8F6F2] p-3.5 rounded-[6px] border border-[#E5E5E5]">
                        <div className="text-[11.5px] font-semibold uppercase tracking-wide text-[#141414] mb-1">
                          Note
                        </div>
                        <p className="text-[12.5px] text-[#52525B] leading-relaxed">
                          Do not fill containers past the maximum fill lines. Avoid using BLP 2.0 for dry grinding, as it generates heat that may cause a foggy appearance in the Tritan/PC jar; this fogging is purely cosmetic and does not affect the jar&apos;s performance or durability. Blending Time: Use a maximum of 60 seconds per cycle.
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Accordion 3: Delivery and Warranty */}
                <div>
                  <button
                    type="button"
                    aria-expanded={openAccordion === 'delivery'}
                    onClick={() =>
                      setOpenAccordion(openAccordion === 'delivery' ? null : 'delivery')
                    }
                    className="w-full min-h-[52px] py-3.5 flex items-center justify-between text-left font-medium text-[15px] text-[#141414] hover:text-[#FF003C] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF003C]"
                  >
                    <span>Delivery and Warranty</span>
                    <ChevronDown
                      className={cn(
                        'h-4 w-4 text-[#52525B] transition-transform duration-200',
                        openAccordion === 'delivery' && 'rotate-180 text-[#FF003C]'
                      )}
                    />
                  </button>
                  {openAccordion === 'delivery' && (
                    <div className="pb-4 space-y-2.5 text-[13.5px] text-[#52525B]">
                      <p>
                        Standard prepaid delivery timeline across India is <strong className="text-[#141414]">10–12 Days</strong> at zero extra shipping fee. Backed by a <strong className="text-[#141414]">2-Year Warranty</strong> and <strong className="text-[#141414]">7-Day Returnable</strong> coverage.
                      </p>
                      <div className="flex flex-wrap items-center gap-4 text-[12.5px]">
                        <button
                          type="button"
                          onClick={() => setActiveModal('warranty')}
                          className="font-semibold text-[#FF003C] underline underline-offset-4 hover:text-[#C2002E] cursor-pointer"
                        >
                          Read Warranty Policy
                        </button>
                        <button
                          type="button"
                          onClick={() => setActiveModal('returns')}
                          className="font-semibold text-[#FF003C] underline underline-offset-4 hover:text-[#C2002E] cursor-pointer"
                        >
                          Read Return Policy
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full-Width Sticky Purchase Bar */}
      <V3StickyPurchaseBar
        visible={heroCtaScrolledPast}
        variantId={variantId}
        onVariantChange={onVariantChange}
        quantity={quantity}
        onQuantityChange={onQuantityChange}
        unitPrice={unitPriceWithWarranty}
        originalPrice={originalPrice}
        discountPercent={discountPercent}
        totalPrice={totalPrice}
        isAdding={isAdding}
        onAddToCart={triggerAddToCart}
      />

      {/* Policy & EMI Modal */}
      <V3PolicyModal
        activeModal={activeModal}
        basePrice={basePrice}
        onClose={() => setActiveModal(null)}
      />
    </>
  );
};

export default V3ProductHero;
