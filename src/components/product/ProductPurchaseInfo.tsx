import React, { useState } from 'react';
import { Star, Copy, Check, ChevronDown, ShoppingBag, CheckCircle2, Shield } from 'lucide-react';
import { cn } from '@/utils/cn';
import { PRODUCT_DATA, ProductVariant } from '@/data/product';
import { DeliveryChecker } from '@/components/product/DeliveryChecker';
import { ProductTrustIndicators } from '@/components/product/ProductTrustIndicators';

export interface ProductPurchaseInfoProps {
  selectedVariant: ProductVariant;
  onVariantChange: (variant: ProductVariant) => void;
  onAddToCartSuccess?: () => void;
  className?: string;
}

export const ProductPurchaseInfo: React.FC<ProductPurchaseInfoProps> = ({
  selectedVariant,
  onVariantChange,
  onAddToCartSuccess,
  className,
}) => {
  const [quantity, setQuantity] = useState(1);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [activeAccordion, setActiveAccordion] = useState<string | null>('specs');
  const [isAddedToCart, setIsAddedToCart] = useState(false);
  const [hasExtendedWarranty, setHasExtendedWarranty] = useState(false);

  const price = PRODUCT_DATA.price;
  const originalPrice = PRODUCT_DATA.originalPrice;
  const savings = PRODUCT_DATA.savings;
  const discountPercent = PRODUCT_DATA.discountPercentage;

  const handleCopyCode = (code: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(code).then(() => {
        setCopiedCode(code);
        setTimeout(() => setCopiedCode(null), 2200);
      });
    }
  };

  const handleAddToCart = () => {
    setIsAddedToCart(true);
    if (onAddToCartSuccess) onAddToCartSuccess();
    setTimeout(() => setIsAddedToCart(false), 3000);
  };

  const handleBuyNow = () => {
    alert(
      `Proceeding to checkout with ${quantity}x ${selectedVariant.name}${
        hasExtendedWarranty ? ' (+ 1-Year Extended Warranty)' : ''
      } (Total: ₹${((price + (hasExtendedWarranty ? 899 : 0)) * quantity).toLocaleString('en-IN')})`
    );
  };

  return (
    <div className={cn('flex flex-col gap-5 select-none', className)}>
      {/* 1. Breadcrumb Navigation */}
      <nav aria-label="Breadcrumbs" className="flex items-center gap-1.5 text-xs font-body text-neutral-500">
        <a href="/" className="hover:text-carbon transition-colors">Home</a>
        <span>/</span>
        <a href="/collections/blend-mix" className="hover:text-carbon transition-colors">Blend & Mix</a>
        <span>/</span>
        <span className="font-medium text-carbon">BlendLab Pro 2.0</span>
      </nav>

      {/* 2. Customer Reviews Summary Row */}
      <div className="flex items-center gap-3">
        <div className="inline-flex items-center gap-1 bg-amber-50 border border-amber-200/80 px-2 py-0.5 rounded-md">
          <div className="flex items-center text-amber-500">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-3 w-3 fill-amber-400 text-amber-400" />
            ))}
          </div>
          <span className="font-body text-xs font-bold text-carbon">5.0</span>
        </div>
        <a
          href="#reviews"
          className="font-body text-xs text-neutral-500 hover:text-carbon transition-colors underline-offset-4 hover:underline"
        >
          106 Verified Reviews
        </a>
      </div>

      {/* 3. Product Title & Subtitle */}
      <div>
        <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold text-carbon tracking-tight leading-tight">
          BlendLab Pro 2.0
        </h1>
        <p className="font-body text-sm sm:text-[15px] text-neutral-600 mt-2 leading-relaxed">
          Commercial-grade 1200W high-torque nutrient extractor with 6-leaf vortex blades and unbreakable Tritan™ jars.
        </p>
      </div>

      {/* 4. Pricing & Savings Block */}
      <div className="pt-1">
        <div className="flex items-baseline gap-3 flex-wrap">
          <span className="font-body text-3xl sm:text-4xl font-bold text-carbon tracking-tight">
            ₹{price.toLocaleString('en-IN')}
          </span>
          <span className="font-body text-base text-neutral-400 line-through">
            MRP ₹{originalPrice.toLocaleString('en-IN')}
          </span>
          <span className="font-body text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200/80 px-2 py-0.5 rounded">
            Save ₹{savings.toLocaleString('en-IN')} ({discountPercent}% OFF)
          </span>
        </div>
        <p className="font-body text-xs text-neutral-400 mt-1">
          Inclusive of all taxes • Free express shipping across India
        </p>
      </div>

      {/* 5. Promotional Coupon Offers */}
      <div className="p-3.5 rounded-[12px] bg-[#F8F6F2] border border-neutral-200/80 space-y-2">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="bg-emerald-600 text-white text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded">
              OFFER
            </span>
            <span className="font-body text-[13px] font-semibold text-carbon">
              Extra 10% Off up to ₹500
            </span>
          </div>
          <button
            type="button"
            onClick={() => handleCopyCode('CURAA10')}
            className={cn(
              'inline-flex items-center gap-1 px-2.5 py-1 rounded-lg font-mono text-[11px] font-bold transition-all border active:scale-95',
              copiedCode === 'CURAA10'
                ? 'bg-emerald-600 text-white border-emerald-600'
                : 'bg-white text-carbon border-neutral-200 hover:border-brand shadow-2xs'
            )}
          >
            <span>CURAA10</span>
            {copiedCode === 'CURAA10' ? (
              <span className="inline-flex items-center gap-0.5 text-white">
                <Check className="h-3 w-3 stroke-[3]" />
                <span>Copied</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-0.5 text-neutral-500">
                <Copy className="h-3 w-3 stroke-[2]" />
                <span>Copy</span>
              </span>
            )}
          </button>
        </div>
      </div>

      {/* 6. Product Variant Selection (Square Image Swatches Matching Screenshot) */}
      <div className="space-y-2.5 pt-1">
        <div className="flex items-center gap-2">
          <span className="font-body text-[13px] font-bold uppercase tracking-wider text-neutral-500">
            VARIANT:
          </span>
          <span className="font-body text-[13.5px] font-bold text-carbon uppercase">
            {selectedVariant.id === 'crimson-red' ? 'RED' : 'GREY'}
          </span>
        </div>

        {/* Image-Based Square Swatches */}
        <div className="flex items-center gap-3">
          {PRODUCT_DATA.variants.map((v) => {
            const isSelected = selectedVariant.id === v.id;
            const imgUrl =
              v.id === 'crimson-red'
                ? '/assets/variants/imgi_293_blp2-red-web-24324f387528b4c8.webp'
                : '/assets/variants/imgi_256_blp-grey-customized-b43745e442c9ea28.webp';

            return (
              <button
                key={v.id}
                type="button"
                onClick={() => onVariantChange(v)}
                aria-label={`Select ${v.colorName} variant`}
                className={cn(
                  'relative h-[72px] w-[72px] rounded-[14px] overflow-hidden transition-all bg-[#F8F6F2] p-1 border',
                  isSelected
                    ? 'border-2 border-brand ring-2 ring-brand/25 shadow-xs scale-[1.02]'
                    : 'border-neutral-200 hover:border-neutral-400'
                )}
              >
                <img
                  src={imgUrl}
                  alt={v.colorName}
                  className="h-full w-full object-contain rounded-[10px]"
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* 7. Quantity Selector (12px max radius) */}
      <div className="flex items-center gap-4 pt-1">
        <span className="font-body text-[13px] font-bold uppercase tracking-wider text-carbon">
          QUANTITY
        </span>
        <div className="inline-flex items-center rounded-[12px] border border-neutral-300 bg-white h-11 px-1 shadow-2xs">
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            disabled={quantity <= 1}
            aria-label="Decrease quantity"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-carbon transition-colors hover:bg-neutral-100 disabled:opacity-30 disabled:hover:bg-transparent text-base font-semibold"
          >
            -
          </button>
          <span className="w-12 text-center font-body text-sm font-bold text-carbon select-none">
            {quantity}
          </span>
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.min(10, q + 1))}
            disabled={quantity >= 10}
            aria-label="Increase quantity"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-carbon transition-colors hover:bg-neutral-100 disabled:opacity-30 disabled:hover:bg-transparent text-base font-semibold"
          >
            +
          </button>
        </div>
      </div>

      {/* Optional Extended Warranty Toggle Card */}
      <label className="flex items-center gap-3 p-3 rounded-[12px] border border-neutral-200 hover:border-neutral-300 cursor-pointer transition-colors bg-white shadow-2xs">
        <input
          type="checkbox"
          checked={hasExtendedWarranty}
          onChange={(e) => setHasExtendedWarranty(e.target.checked)}
          className="h-4 w-4 rounded border-neutral-300 text-brand focus:ring-brand accent-brand cursor-pointer"
        />
        <div className="flex items-center gap-2 min-w-0">
          <Shield className="h-4 w-4 text-brand shrink-0" />
          <span className="font-body text-[13.5px] font-medium text-carbon">
            Add Extended Warranty for BlendLab Pro 2.0
          </span>
          <span className="font-body text-[12px] font-bold text-neutral-500 ml-auto">
            +₹899
          </span>
        </div>
      </label>

      {/* 8. Purchase Buttons (Max 12px Radius) */}
      <div className="space-y-2.5 pt-1">
        {/* Primary Buy Now (12px Radius) */}
        <button
          type="button"
          onClick={handleBuyNow}
          className="w-full h-12 rounded-[12px] bg-brand hover:bg-brand-hover active:scale-[0.99] text-white font-body text-[16px] font-semibold tracking-wide transition-all shadow-xs flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
        >
          Buy Now
        </button>

        {/* Secondary Add to Cart (12px Radius) */}
        <button
          type="button"
          onClick={handleAddToCart}
          className={cn(
            'w-full h-12 rounded-[12px] border-2 font-body text-[15.5px] font-semibold tracking-wide transition-all flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand',
            isAddedToCart
              ? 'bg-emerald-50 border-emerald-600 text-emerald-700'
              : 'border-carbon bg-white text-carbon hover:bg-neutral-50 active:scale-[0.99]'
          )}
        >
          {isAddedToCart ? (
            <>
              <CheckCircle2 className="h-5 w-5 text-emerald-600" />
              <span>Added to Cart!</span>
            </>
          ) : (
            <>
              <ShoppingBag className="h-4 w-4 stroke-[2]" />
              <span>Add to Cart</span>
            </>
          )}
        </button>

        {/* Tertiary Book a Live Demo Now (12px Radius) */}
        <button
          type="button"
          onClick={() => alert('Live Product Demo booking modal will open here.')}
          className="w-full h-12 rounded-[12px] border border-neutral-200 hover:border-neutral-300 hover:bg-neutral-50 text-brand font-body text-[15px] font-semibold transition-all flex items-center justify-center gap-2 active:scale-[0.99] shadow-2xs"
        >
          <span>Book a Live Demo Now</span>
        </button>
      </div>

      {/* 9. Payment Information & 0% EMI */}
      <div className="flex items-center justify-between p-3 rounded-[12px] bg-[#F8F6F2] border border-neutral-200/60">
        <div className="flex flex-col">
          <span className="font-body text-xs font-semibold text-carbon">
            Pay ₹{Math.round(price / 3).toLocaleString('en-IN')}/mo at 0% Interest EMI
          </span>
          <span className="font-body text-[11px] text-neutral-500">
            Available on UPI, Credit & Debit Cards
          </span>
        </div>
        <img
          src="/assets/icons/imgi_16_upi-logo.svg"
          alt="UPI Official"
          className="h-4 w-auto object-contain shrink-0"
        />
      </div>

      {/* 10. Delivery Availability Check */}
      <DeliveryChecker />

      {/* 11. Minimal Expandable Product Details Accordion */}
      <div className="pt-2 border-t border-neutral-200/80 divide-y divide-neutral-200/80">
        {/* Specs Accordion */}
        <div className="py-3">
          <button
            type="button"
            onClick={() => setActiveAccordion(activeAccordion === 'specs' ? null : 'specs')}
            className="flex w-full items-center justify-between text-left font-body text-[14px] font-semibold text-carbon hover:text-brand transition-colors"
          >
            <span>Technical Specifications</span>
            <ChevronDown
              className={cn(
                'h-4 w-4 text-neutral-400 transition-transform duration-200',
                activeAccordion === 'specs' && 'rotate-180 text-brand'
              )}
            />
          </button>
          {activeAccordion === 'specs' && (
            <div className="mt-3 space-y-2 text-xs font-body text-neutral-600">
              <div className="flex justify-between py-1 border-b border-neutral-100">
                <span className="text-neutral-500">Peak Motor Power</span>
                <span className="font-medium text-carbon">1200 Watts (100% Copper)</span>
              </div>
              <div className="flex justify-between py-1 border-b border-neutral-100">
                <span className="text-neutral-500">Velocity</span>
                <span className="font-medium text-carbon">22,000 RPM (No Load)</span>
              </div>
              <div className="flex justify-between py-1 border-b border-neutral-100">
                <span className="text-neutral-500">Blade System</span>
                <span className="font-medium text-carbon">Laser-Hardened SUS304 6-Blade</span>
              </div>
              <div className="flex justify-between py-1 border-b border-neutral-100">
                <span className="text-neutral-500">Jar Construction</span>
                <span className="font-medium text-carbon">BPA-Free Tritan™ (1000ml + 700ml)</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-neutral-500">Controls</span>
                <span className="font-medium text-carbon">LED Timer, Pulse & Smart Blend</span>
              </div>
            </div>
          )}
        </div>

        {/* Box Contents Accordion */}
        <div className="py-3">
          <button
            type="button"
            onClick={() => setActiveAccordion(activeAccordion === 'box' ? null : 'box')}
            className="flex w-full items-center justify-between text-left font-body text-[14px] font-semibold text-carbon hover:text-brand transition-colors"
          >
            <span>What's In The Box</span>
            <ChevronDown
              className={cn(
                'h-4 w-4 text-neutral-400 transition-transform duration-200',
                activeAccordion === 'box' && 'rotate-180 text-brand'
              )}
            />
          </button>
          {activeAccordion === 'box' && (
            <div className="mt-3 space-y-2 text-xs font-body text-neutral-600">
              {PRODUCT_DATA.boxContents.map((item, idx) => (
                <div key={idx} className="flex justify-between py-1 border-b border-neutral-100 last:border-0">
                  <span className="text-neutral-500">{item.item}</span>
                  <span className="font-medium text-carbon">Qty: {item.qty}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Warranty & Doorstep Service Accordion */}
        <div className="py-3">
          <button
            type="button"
            onClick={() => setActiveAccordion(activeAccordion === 'warranty' ? null : 'warranty')}
            className="flex w-full items-center justify-between text-left font-body text-[14px] font-semibold text-carbon hover:text-brand transition-colors"
          >
            <span>Warranty & Guarantee</span>
            <ChevronDown
              className={cn(
                'h-4 w-4 text-neutral-400 transition-transform duration-200',
                activeAccordion === 'warranty' && 'rotate-180 text-brand'
              )}
            />
          </button>
          {activeAccordion === 'warranty' && (
            <div className="mt-3 space-y-1.5 text-xs font-body text-neutral-600">
              <p className="font-medium text-carbon">2-Year Doorstep Warranty Policy</p>
              <p className="text-neutral-500 leading-relaxed">
                Covers all manufacturing, electronic, and motor defects. Doorstep pickup and technician service provided nationwide across 19,000+ PIN codes.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* 12. Compact Trust Indicators */}
      <div className="pt-2">
        <ProductTrustIndicators />
      </div>
    </div>
  );
};

export default ProductPurchaseInfo;
