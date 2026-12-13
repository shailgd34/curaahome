import React, { useState } from 'react';
import { V3Header } from '@/v3/V3Header';
import { V3ProductHero } from '@/v3/V3ProductHero';
import { V3PurchaseAssurance } from '@/v3/V3PurchaseAssurance';
import { V3PolicyModal, V3ModalType } from '@/v3/V3PolicyModal';
import { V3VersionOneStorySection } from '@/v3/V3VersionOneStorySection';
import { V3ChefStory } from '@/v3/V3ChefStory';
import { V3VideoSection } from '@/v3/V3VideoSection';
import { V3ReviewsSection } from '@/v3/V3ReviewsSection';
import { V3FaqSection } from '@/v3/V3FaqSection';
import { V3Footer } from '@/v3/V3Footer';
import { V3BackToTop } from '@/v3/V3BackToTop';
import { V3CartDrawer } from '@/v3/V3CartDrawer';

/**
 * V3Page — Complete research-driven BlendLabPro 2.0 PDP redesign.
 * Combines Anek Latin + Inter typography, authentic Cüraa assets and specs,
 * V1 red header and carbon footer identity, and synchronized sticky purchasing.
 */
export const V3Page: React.FC = () => {
  const [variantId, setVariantId] = useState<'crimson-red' | 'slate-grey'>('crimson-red');
  const [quantity, setQuantity] = useState(1);
  const [warrantyPlan, setWarrantyPlan] = useState<'none' | '1-year' | '2-year'>('none');
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutMode, setCheckoutMode] = useState(false);
  const [assuranceModal, setAssuranceModal] = useState<V3ModalType>(null);

  const handleQuantityChange = (delta: number) => {
    setQuantity((prev) => Math.max(1, Math.min(10, prev + delta)));
  };

  const handleAddToCart = (couponCode: string | null) => {
    if (couponCode) setAppliedCoupon(couponCode);
    setCheckoutMode(false);
    setCartOpen(true);
  };

  const handleBuyNow = (couponCode: string | null) => {
    if (couponCode) setAppliedCoupon(couponCode);
    setCheckoutMode(true);
    setCartOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#141414] font-v3-body overflow-x-clip">
      {/* 01. Sticky Red Header & Navigation */}
      <V3Header
        cartCount={quantity}
        onOpenCart={() => {
          setCheckoutMode(false);
          setCartOpen(true);
        }}
      />

      {/* Main Content Sections */}
      <main className="flex-1 w-full">
        {/* 02. Product Hero, Gallery & Sticky Purchase Bar */}
        <V3ProductHero
          variantId={variantId}
          onVariantChange={setVariantId}
          quantity={quantity}
          onQuantityChange={handleQuantityChange}
          warrantyPlan={warrantyPlan}
          onWarrantyPlanChange={setWarrantyPlan}
          onAddToCart={handleAddToCart}
          onBuyNow={handleBuyNow}
        />

        {/* Full-Width Single-Row Purchase Assurance Bar Below Hero */}
        <V3PurchaseAssurance onOpenPolicy={(policy) => setAssuranceModal(policy)} />

        {/* 03. Complete Version 01 Product Visual Story (All 15 Official Banners & Sliders) */}
        <V3VersionOneStorySection />

        {/* 04. See it in action (Main Website YouTube Shorts Layout) */}
        <V3VideoSection />

        {/* 05. Chef Sanjyot Keer Editorial Founder Story */}
        <V3ChefStory />

        {/* 06. Customer Reviews */}
        <V3ReviewsSection />

        {/* 07. Frequently Asked Questions */}
        <V3FaqSection />
      </main>

      {/* 08. Version 01 Style Carbon Footer */}
      <V3Footer />

      {/* Accessible Back to Top Control */}
      <V3BackToTop />

      {/* Synchronized Slide-Over Cart & Express Checkout Drawer */}
      <V3CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        variantId={variantId}
        onVariantChange={setVariantId}
        quantity={quantity}
        onQuantityChange={handleQuantityChange}
        warrantyPlan={warrantyPlan}
        onWarrantyPlanChange={setWarrantyPlan}
        appliedCoupon={appliedCoupon}
        checkoutMode={checkoutMode}
      />

      <V3PolicyModal
        activeModal={assuranceModal}
        basePrice={5699}
        onClose={() => setAssuranceModal(null)}
      />
    </div>
  );
};

export default V3Page;
