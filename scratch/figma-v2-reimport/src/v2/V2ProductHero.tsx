import React, { useState } from 'react';
import {
  Star,
  Shield,
  Truck,
  RotateCcw,
  Plus,
  Minus,
  ChevronLeft,
  ChevronRight,
  Calendar,
  Lock,
  Headphones,
  Clock,
  CreditCard,
  X,
} from 'lucide-react';

interface V2ProductHeroProps {
  onAddToCart?: (variant: string, quantity: number, warranty: boolean) => void;
}

export const V2ProductHero: React.FC<V2ProductHeroProps> = ({ onAddToCart }) => {
  const [selectedVariant, setSelectedVariant] = useState<'red' | 'grey'>('red');
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [hasExtendedWarranty, setHasExtendedWarranty] = useState(false);
  const [warrantyPlan, setWarrantyPlan] = useState<'1-year' | '2-year'>('2-year');
  const [pincode, setPincode] = useState('');
  const [pincodeStatus, setPincodeStatus] = useState<string | null>(null);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [isEmiModalOpen, setIsEmiModalOpen] = useState(false);
  const [openProductSection, setOpenProductSection] = useState<string | null>(null);

  const toggleProductSection = (section: string) => {
    setOpenProductSection((prev) => (prev === section ? null : section));
  };

  const orderContainsItems = [
    '1 Number 1200 W Power Base',
    '1 Number Tall Jar 1000ML',
    '2 Number Blade Lids',
    '1 Number Short Jar 700ML',
    '1 Number Storage Lid',
    '1 Number Sipper Lid',
    '1 Number Spatula',
    '1 Number Manual cum warranty Card',
  ];

  // Original product gallery images
  const redImages = [
    '/Images/herobanner01.webp',
    '/Images/herobanner02.webp',
    '/Images/herobanner03.webp',
    '/Images/herobanner04.webp',
    '/Images/herobanner05.webp',
    '/Images/herobanner06.webp',
    '/Images/herobanner07.webp',
  ];

  const greyImages = [
    '/Images/herobanner08.webp',
    '/Images/herobanner09.webp',
    '/Images/herobanner10.webp',
    '/Images/imgi_256_blp-grey-customized-b43745e442c9ea28.webp',
    '/Images/herobanner03.webp',
    '/Images/herobanner04.webp',
  ];

  const currentGallery = selectedVariant === 'red' ? redImages : greyImages;
  const activeImage = currentGallery[activeImageIndex] || currentGallery[0];

  const handleVariantChange = (variant: 'red' | 'grey') => {
    setSelectedVariant(variant);
    setActiveImageIndex(0);
  };

  const handleQuantityChange = (delta: number) => {
    setQuantity((prev) => Math.max(1, Math.min(10, prev + delta)));
  };

  const handleCopyCode = (code: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(code).then(() => {
        setCopiedCode(code);
        setTimeout(() => setCopiedCode(null), 2000);
      });
    }
  };

  const handlePincodeCheck = (e: React.FormEvent) => {
    e.preventDefault();
    if (pincode.length === 6) {
      setPincodeStatus(`Delivering to ${pincode} • Delivery Timeline 7-10 Days • Free Prepaid Delivery`);
    } else {
      setPincodeStatus('Please enter a valid 6-digit Indian PIN code');
    }
  };

  const basePrice = 5699;
  const originalPrice = 8999;
  const savings = originalPrice - basePrice;
  const discountPercent = 37;
  const warrantyPrice = warrantyPlan === '1-year' ? 549 : 899;
  const totalItemPrice = basePrice + (hasExtendedWarranty ? warrantyPrice : 0);
  const finalTotalPrice = totalItemPrice * quantity;

  return (
    <section id="hero" className="bg-white border-b border-[#E5E5E5] text-[#111111]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8 py-8 sm:py-12">
        {/* 60:40 Desktop Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-14 items-start">
          
          {/* ========================================================= */}
          {/* LEFT: Product Photography & Thumbnail Gallery (60% sticky) */}
          {/* ========================================================= */}
          <div className="lg:col-span-7 lg:sticky lg:top-20 self-start flex flex-col gap-4">
            {/* Primary Hero Stage (Clean pure white background, no card container) */}
            <div className="relative rounded-[8px] overflow-hidden aspect-square flex items-center justify-center group">
              <img
                key={activeImage}
                src={activeImage}
                alt={`Cüraa BlendLab Pro 2.0 ${selectedVariant === 'red' ? 'Red' : 'Grey'}`}
                className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
              />

              {/* Minimal Prev / Next Arrows */}
              <button
                type="button"
                onClick={() => setActiveImageIndex((prev) => (prev > 0 ? prev - 1 : currentGallery.length - 1))}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 border border-[#E5E5E5] shadow-xs flex items-center justify-center text-[#111111] hover:bg-[#111111] hover:text-white transition-all opacity-0 group-hover:opacity-100 cursor-pointer"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setActiveImageIndex((prev) => (prev < currentGallery.length - 1 ? prev + 1 : 0))}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 border border-[#E5E5E5] shadow-xs flex items-center justify-center text-[#111111] hover:bg-[#111111] hover:text-white transition-all opacity-0 group-hover:opacity-100 cursor-pointer"
                aria-label="Next image"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Thumbnail Gallery Rail */}
            <div className="flex items-center gap-2.5 overflow-x-auto pb-1 scrollbar-none">
              {currentGallery.map((imgSrc, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveImageIndex(idx)}
                  className={`relative w-18 h-18 sm:w-20 sm:h-20 rounded-[6px] shrink-0 p-1 bg-white overflow-hidden transition-all cursor-pointer ${
                    activeImageIndex === idx
                      ? 'border-2 border-[#FF003C] shadow-xs'
                      : 'border border-[#E5E5E5] hover:border-[#111111]'
                  }`}
                >
                  <img
                    src={imgSrc}
                    alt={`Thumbnail ${idx + 1}`}
                    className="w-full h-full object-contain"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* ========================================================= */}
          {/* RIGHT: Authentic Shopping & Product Information (40%) */}
          {/* ========================================================= */}
          <div className="lg:col-span-5 flex flex-col space-y-5">
            
            {/* 1. Rating Directly on Background */}
            <div className="flex items-center gap-2">
              <div className="flex items-center text-[#FF003C]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current text-[#FF003C]" />
                ))}
              </div>
              <span className="text-sm font-bold font-body text-[#111111]">5.0</span>
              <span className="text-[#666666] text-sm">•</span>
              <a href="#reviews" className="text-sm text-[#666666] font-body hover:text-[#111111] transition-colors">
                106 Verified Reviews
              </a>
            </div>

            {/* 2. Product Name & Subtitle */}
            <div>
              <h1 className="font-heading text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#111111] leading-tight">
                BlendLabPro 2.0
              </h1>
              <p className="mt-2 text-sm sm:text-base text-[#666666] font-body leading-relaxed">
                High-torque nutrient extractor with 6-leaf SUS304 vortex blades and shatterproof Tritan™ jars.
              </p>
            </div>

            {/* 3. Pricing Directly on Background (NO Beige Container) */}
            <div className="pt-0.5">
              <div className="flex items-baseline gap-3 flex-wrap">
                <span className="font-body text-3xl sm:text-4xl font-bold text-[#111111]">
                  ₹{basePrice.toLocaleString('en-IN')}
                </span>
                <span className="font-body text-base sm:text-lg text-neutral-400 line-through">
                  MRP ₹{originalPrice.toLocaleString('en-IN')}
                </span>
                <span className="font-body text-sm font-semibold text-[#FF003C]">
                  Save ₹{savings.toLocaleString('en-IN')} ({discountPercent}% OFF)
                </span>
              </div>
              <p className="text-xs text-[#666666] font-body mt-1">
                Inclusive of all taxes
              </p>
            </div>

            {/* 4. Promotional Payment Coupons (CURAABF10 & EXTRASAVING) */}
            <div className="rounded-[6px] bg-white border border-[#E5E5E5] divide-y divide-[#E5E5E5] overflow-hidden">
              <div className="p-3 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="bg-[#111111] text-white text-[10px] font-bold px-2 py-0.5 rounded-[3px]">
                    OFFER
                  </span>
                  <span className="font-body text-xs sm:text-[13px] font-semibold text-[#111111] truncate">
                    Extra 10% Off · Get at ₹5,199 (up to ₹500)
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopyCode('CURAABF10')}
                  className="px-2.5 py-1 rounded-[4px] font-body text-xs font-bold border border-[#E5E5E5] bg-[#F7F3ED] text-[#111111] hover:border-[#111111] transition-colors shrink-0 cursor-pointer"
                >
                  {copiedCode === 'CURAABF10' ? 'Copied' : 'CURAABF10'}
                </button>
              </div>

              <div className="p-3 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="bg-[#FF003C] text-white text-[10px] font-bold px-2 py-0.5 rounded-[3px]">
                    SALE
                  </span>
                  <span className="font-body text-xs sm:text-[13px] font-semibold text-[#111111] truncate">
                    Extra 5% Off · Get at ₹5,599
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopyCode('EXTRASAVING')}
                  className="px-2.5 py-1 rounded-[4px] font-body text-xs font-bold border border-[#E5E5E5] bg-[#F7F3ED] text-[#111111] hover:border-[#111111] transition-colors shrink-0 cursor-pointer"
                >
                  {copiedCode === 'EXTRASAVING' ? 'Copied' : 'EXTRASAVING'}
                </button>
              </div>
            </div>

            {/* 5. Clean Color Variant Selection (Simple Swatches with Thin Red Border) */}
            <div className="space-y-2 pt-1">
              <span className="text-xs font-bold text-[#111111] uppercase block">
                VARIANT: <strong className="text-[#FF003C]">{selectedVariant === 'red' ? 'RED' : 'GREY'}</strong>
              </span>

              <div className="flex items-center gap-3">
                {/* Red Swatch */}
                <button
                  type="button"
                  onClick={() => handleVariantChange('red')}
                  aria-label="Select Red Variant"
                  className={`w-12 h-12 rounded-[6px] border bg-white p-1 flex items-center justify-center transition-all cursor-pointer ${
                    selectedVariant === 'red'
                      ? 'border-2 border-[#FF003C] shadow-xs'
                      : 'border-[#E5E5E5] hover:border-[#111111]'
                  }`}
                >
                  <span className="w-8 h-8 rounded-[4px] bg-[#D90033] block" />
                </button>

                {/* Grey Swatch */}
                <button
                  type="button"
                  onClick={() => handleVariantChange('grey')}
                  aria-label="Select Grey Variant"
                  className={`w-12 h-12 rounded-[6px] border bg-white p-1 flex items-center justify-center transition-all cursor-pointer ${
                    selectedVariant === 'grey'
                      ? 'border-2 border-[#FF003C] shadow-xs'
                      : 'border-[#E5E5E5] hover:border-[#111111]'
                  }`}
                >
                  <span className="w-8 h-8 rounded-[4px] bg-[#4A4D54] block" />
                </button>
              </div>
            </div>

            {/* 6. Extended Warranty Checkbox */}
            <div className="p-3.5 rounded-[6px] border border-[#E5E5E5] bg-white">
              <label className="flex items-center gap-2.5 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={hasExtendedWarranty}
                  onChange={(e) => setHasExtendedWarranty(e.target.checked)}
                  className="h-4 w-4 rounded border-[#E5E5E5] text-[#FF003C] focus:ring-[#FF003C] accent-[#FF003C] cursor-pointer"
                />
                <span className="font-heading font-semibold text-sm text-[#111111]">
                  Add Extended Warranty for BlendLab Pro 2.0
                </span>
                {!hasExtendedWarranty && (
                  <span className="text-xs font-semibold text-[#666666] ml-auto">
                    +₹899
                  </span>
                )}
              </label>

              {hasExtendedWarranty && (
                <div className="mt-3 pt-3 border-t border-[#E5E5E5] flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setWarrantyPlan('1-year')}
                    className={`flex-1 py-2 px-3 rounded-[4px] text-xs font-semibold border transition-all cursor-pointer ${
                      warrantyPlan === '1-year'
                        ? 'border-2 border-[#FF003C] text-[#FF003C] bg-[#FF003C]/5'
                        : 'border-[#E5E5E5] text-[#111111]'
                    }`}
                  >
                    1 Year (+₹549)
                  </button>
                  <button
                    type="button"
                    onClick={() => setWarrantyPlan('2-year')}
                    className={`flex-1 py-2 px-3 rounded-[4px] text-xs font-semibold border transition-all cursor-pointer ${
                      warrantyPlan === '2-year'
                        ? 'border-2 border-[#FF003C] text-[#FF003C] bg-[#FF003C]/5'
                        : 'border-[#E5E5E5] text-[#111111]'
                    }`}
                  >
                    2 Year (+₹899)
                  </button>
                </div>
              )}
            </div>

            {/* 7. Quantity Stepper & Prominent 48–52px Purchase Buttons */}
            <div className="space-y-3 pt-1">
              <div className="flex items-center gap-3">
                {/* Stepper */}
                <div className="flex items-center border border-[#E5E5E5] rounded-[6px] bg-white h-12 px-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleQuantityChange(-1)}
                    disabled={quantity <= 1}
                    aria-label="Decrease quantity"
                    className="w-10 h-10 rounded-[4px] hover:bg-neutral-100 flex items-center justify-center text-[#111111] transition-colors disabled:opacity-30 cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-10 text-center font-body text-sm font-bold text-[#111111]">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleQuantityChange(1)}
                    disabled={quantity >= 10}
                    aria-label="Increase quantity"
                    className="w-10 h-10 rounded-[4px] hover:bg-neutral-100 flex items-center justify-center text-[#111111] transition-colors disabled:opacity-30 cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                {/* Add to Cart */}
                <button
                  type="button"
                  onClick={() => onAddToCart && onAddToCart(selectedVariant, quantity, hasExtendedWarranty)}
                  className="flex-1 h-12 rounded-[6px] border-2 border-[#111111] bg-white hover:bg-neutral-50 text-[#111111] font-body text-sm sm:text-base font-semibold transition-all cursor-pointer"
                >
                  Add to Cart
                </button>
              </div>

              {/* Buy Now Button */}
              <button
                type="button"
                onClick={() => onAddToCart && onAddToCart(selectedVariant, quantity, hasExtendedWarranty)}
                className="w-full h-12 rounded-[6px] bg-[#FF003C] hover:bg-[#D90033] active:scale-[0.99] text-white font-body text-base font-semibold transition-all shadow-xs cursor-pointer"
              >
                Buy Now — ₹{finalTotalPrice.toLocaleString('en-IN')}
              </button>

              {/* Book Live Demo */}
              <button
                type="button"
                onClick={() => alert('Live Demo booking will open here.')}
                className="w-full h-12 rounded-[6px] border border-[#111111]/30 hover:border-[#111111] bg-transparent text-[#111111] font-body text-sm font-semibold transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>Book a Live Demo Now</span>
              </button>
            </div>

            {/* 8. Cüraa Pay Later 0% Interest EMI Banner */}
            <div className="flex items-center justify-between p-3 sm:p-3.5 rounded-[14px] bg-[#EBE8E1] border border-[#DDD9CE]">
              <div className="flex flex-col">
                <span className="font-heading text-sm sm:text-base font-bold text-[#141414] leading-tight">
                  Pay <span className="text-[#FF003C]">₹1,425 now</span>
                </span>
                <span className="font-body text-xs text-[#555555] leading-tight mt-0.5 flex items-center gap-1 font-medium">
                  at <strong className="font-bold text-[#141414]">0% interest EMI</strong> on{' '}
                  <span className="font-extrabold italic text-[#222222] tracking-tighter inline-flex items-center ml-0.5">
                    UPI<span className="text-[#097939] text-[9px] not-italic ml-0.5">▶</span>
                  </span>
                </span>
              </div>

              <div className="flex items-center gap-3">
                <div className="h-8 w-[1px] bg-[#CBC6B8] hidden sm:block" />
                <button
                  type="button"
                  onClick={() => setIsEmiModalOpen(true)}
                  className="bg-[#FF003C] hover:bg-[#e00035] text-white px-3.5 py-1.5 rounded-[10px] flex flex-col items-center justify-center text-center shadow-xs transition-colors cursor-pointer"
                  aria-label="Cüraa Pay later - View EMI Plans"
                >
                  <span className="font-bold text-xs leading-none tracking-tight">cüraa</span>
                  <span className="text-[10px] font-medium leading-none mt-0.5 opacity-95 whitespace-nowrap">Pay later</span>
                </button>
              </div>
            </div>

            {/* 9. Delivery Pincode Checker */}
            <div className="pt-2">
              <span className="font-body text-xs font-semibold text-[#111111] block mb-2">
                Check Estimated Time of Arrival
              </span>
              <form onSubmit={handlePincodeCheck} className="flex gap-2">
                <input
                  type="text"
                  maxLength={6}
                  placeholder="Enter 6-digit PIN code"
                  value={pincode}
                  onChange={(e) => {
                    setPincode(e.target.value.replace(/\D/g, ''));
                    if (pincodeStatus) setPincodeStatus(null);
                  }}
                  className="flex-1 h-11 px-3 rounded-[6px] border border-[#E5E5E5] text-xs font-body text-[#111111] placeholder:text-neutral-400 focus:outline-none focus:border-[#FF003C]"
                />
                <button
                  type="submit"
                  disabled={pincode.length < 6}
                  className="px-5 h-11 rounded-[6px] bg-[#111111] hover:bg-neutral-800 disabled:bg-neutral-200 disabled:text-neutral-400 text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  Check
                </button>
              </form>
              {pincodeStatus && (
                <p className="text-xs text-emerald-700 font-medium pt-2">
                  {pincodeStatus}
                </p>
              )}
            </div>

            {/* 10. Authentic Trust & Service Benefits Grid (Matching Screenshot 1:1) */}
            <div className="pt-6 border-t border-[#E5E5E5]">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-y-6 gap-x-6">
                
                {/* 1. Free Prepaid Delivery */}
                <div className="flex items-start gap-3">
                  <Truck className="h-6 w-6 stroke-[1.6] text-[#FF003C] shrink-0 mt-0.5" />
                  <span className="font-body text-[13.5px] font-medium text-[#141414] leading-snug">
                    Free Prepaid Delivery
                  </span>
                </div>

                {/* 2. 2 Years Warranty - Read policy */}
                <div className="flex items-start gap-2.5">
                  <Shield className="h-6 w-6 stroke-[1.6] text-[#FF003C] shrink-0 mt-0.5" />
                  <div className="font-body text-[13px] sm:text-[13.5px] font-medium text-[#141414] leading-snug">
                    <span className="whitespace-nowrap">2 Years Warranty –</span>
                    <a href="#specs" className="block text-[#141414] hover:text-[#FF003C] transition-colors whitespace-nowrap">
                      Read policy
                    </a>
                  </div>
                </div>

                {/* 3. Delivery Timeline 7-10 Days */}
                <div className="flex items-start gap-2.5">
                  <Clock className="h-6 w-6 stroke-[1.6] text-[#FF003C] shrink-0 mt-0.5" />
                  <div className="font-body text-[13px] sm:text-[13.5px] font-medium text-[#141414] leading-snug">
                    <span className="block">Delivery Timeline</span>
                    <span className="block whitespace-nowrap">7-10 Days</span>
                  </div>
                </div>

                {/* 4. Pan India After Sales Support */}
                <div className="flex items-start gap-2.5">
                  <Headphones className="h-6 w-6 stroke-[1.6] text-[#FF003C] shrink-0 mt-0.5" />
                  <div className="font-body text-[13px] sm:text-[13.5px] font-medium text-[#141414] leading-snug">
                    <span className="block whitespace-nowrap">Pan India After Sales</span>
                    <span className="block">Support</span>
                  </div>
                </div>

                {/* 5. 7 days returnable - Read policy */}
                <div className="flex items-start gap-2.5">
                  <RotateCcw className="h-6 w-6 stroke-[1.6] text-[#FF003C] shrink-0 mt-0.5" />
                  <div className="font-body text-[13px] sm:text-[13.5px] font-medium text-[#141414] leading-snug">
                    <span className="whitespace-nowrap">7 days returnable –</span>
                    <a href="#specs" className="block text-[#141414] hover:text-[#FF003C] transition-colors whitespace-nowrap">
                      Read policy
                    </a>
                  </div>
                </div>

                {/* 6. Secure Transaction */}
                <div className="flex items-start gap-3">
                  <Lock className="h-6 w-6 stroke-[1.6] text-[#FF003C] shrink-0 mt-0.5" />
                  <span className="font-body text-[13.5px] font-medium text-[#141414] leading-snug">
                    Secure Transaction
                  </span>
                </div>

              </div>
            </div>

            {/* 11. Authentic Product Details Accordion */}
            <div className="pt-6 border-t border-[#E5E5E5]">
              <div className="border border-[#E5E5E5] rounded-[8px] overflow-hidden bg-white">
                <button
                  type="button"
                  onClick={() => toggleProductSection('details')}
                  className="w-full px-4 py-3.5 flex items-center justify-between text-left font-heading font-bold text-sm text-[#141414] hover:bg-neutral-50 transition-colors cursor-pointer"
                >
                  <span className="font-heading font-bold text-base text-[#141414]">Details</span>
                  {openProductSection === 'details' ? (
                    <Minus className="h-4 w-4 text-[#FF003C]" />
                  ) : (
                    <Plus className="h-4 w-4 text-[#666666]" />
                  )}
                </button>

                {openProductSection === 'details' && (
                  <div className="px-5 pb-5 pt-3 border-t border-[#F0EFEA] bg-[#FAFAF8] space-y-4">
                    {/* Net Quantity */}
                    <div className="flex items-baseline gap-2 text-xs sm:text-sm font-body text-[#141414]">
                      <span className="font-semibold text-[#141414]">Net Quantity:</span>
                      <span className="text-[#333333]">1 Number</span>
                    </div>

                    {/* Your Order Contains */}
                    <div className="space-y-2 pt-2 border-t border-[#EAE8E3]">
                      <span className="font-semibold text-xs sm:text-sm text-[#141414] block">
                        Your order contains
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 text-xs font-body text-[#333333]">
                        {orderContainsItems.map((item, i) => (
                          <div key={i} className="flex items-center gap-2 py-0.5">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#FF003C] shrink-0" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Size & Weight */}
                    <div className="pt-2 border-t border-[#EAE8E3] grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm font-body text-[#333333]">
                      <div>
                        <span className="text-[#666666] block text-[11px] uppercase tracking-wider font-semibold">Size</span>
                        <strong className="text-[#141414] font-semibold">15.5 cm x 15.5 cm x 38.0 cm (L x B x H)</strong>
                      </div>
                      <div>
                        <span className="text-[#666666] block text-[11px] uppercase tracking-wider font-semibold">Weight</span>
                        <strong className="text-[#141414] font-semibold">2.80 Kgs</strong>
                      </div>
                    </div>

                    {/* Note */}
                    <div className="pt-2 border-t border-[#EAE8E3] text-xs font-body text-[#555555] leading-relaxed space-y-1">
                      <span className="font-semibold text-[#141414] block">Note</span>
                      <p>
                        Do not fill containers past the maximum fill lines. Avoid using BLP 2.0 for dry grinding, as it generates heat that may cause a foggy appearance in the Tritan/PC jar; this fogging is purely cosmetic and does not affect the jar's performance or durability. Blending Time: Use a maximum of 60 seconds per cycle.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* EMI Modal */}
      {isEmiModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="w-full max-w-md bg-white rounded-[8px] p-6 shadow-xl border border-[#E5E5E5]">
            <div className="flex items-center justify-between pb-3 border-b border-[#E5E5E5]">
              <div className="flex items-center gap-2">
                <CreditCard className="h-5 w-5 text-[#FF003C]" />
                <h3 className="font-heading font-bold text-base text-[#111111]">
                  0% Interest EMI Plans
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsEmiModalOpen(false)}
                className="text-[#666666] hover:text-[#111111] p-1 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="py-4 space-y-3 font-body text-sm">
              <div className="flex justify-between py-2 border-b border-[#E5E5E5]">
                <span className="font-medium text-[#111111]">3 Months Plan</span>
                <span className="font-bold text-[#FF003C]">₹{Math.round(basePrice / 3).toLocaleString('en-IN')}/mo</span>
              </div>
              <div className="flex justify-between py-2 border-b border-[#E5E5E5]">
                <span className="font-medium text-[#111111]">6 Months Plan</span>
                <span className="font-bold text-[#FF003C]">₹{Math.round(basePrice / 6).toLocaleString('en-IN')}/mo</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="font-medium text-[#111111]">9 Months Plan</span>
                <span className="font-bold text-[#FF003C]">₹{Math.round(basePrice / 9).toLocaleString('en-IN')}/mo</span>
              </div>
              <p className="text-xs text-[#666666] pt-2">
                *Zero processing fees. Instant approval on eligible credit cards and UPI.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsEmiModalOpen(false)}
              className="w-full h-10 bg-[#111111] hover:bg-neutral-800 text-white rounded-[6px] font-semibold text-xs cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default V2ProductHero;
