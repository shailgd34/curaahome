import React, { useState } from 'react';
import { ShoppingBag, X, ArrowRight, ShieldCheck } from 'lucide-react';
import V2Header from './V2Header';
import V2ProductHero from './V2ProductHero';
import V2StickyNav from './V2StickyNav';
import CinematicProductStoryV2 from './CinematicProductStoryV2';
import ChefStory from './ChefStory';
import V2VideoGallery from './V2VideoGallery';
import V2ReviewsSection from './V2ReviewsSection';
import V2TrustBanner from './V2TrustBanner';
import V2FaqSection from './V2FaqSection';
import V2MarqueeFooter from './V2MarqueeFooter';

export const V2Page: React.FC = () => {
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState([
    {
      id: 'blp2-main',
      name: 'Cüraa BlendLab Pro 2.0',
      variant: 'Crimson Red',
      price: 5699,
      quantity: 1,
      warranty: true,
      image: '/Images/herobanner01.webp'
    }
  ]);

  const handleAddToCart = (variant: string, quantity: number, warranty: boolean) => {
    setCartItems([
      {
        id: 'blp2-main',
        name: 'Cüraa BlendLab Pro 2.0',
        variant: variant === 'red' ? 'Crimson Red' : 'Slate Grey',
        price: 5699,
        quantity,
        warranty,
        image: variant === 'red' ? '/Images/herobanner01.webp' : '/Images/herobanner08.webp'
      }
    ]);
    setCartOpen(true);
  };

  const handleQuickBuy = () => {
    setCartOpen(true);
  };

  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity) + (item.warranty ? 899 : 0), 0);
  const totalItemCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF] font-body text-[#111111] antialiased selection:bg-[#FF003C] selection:text-white">
      
      {/* 01. Minimal Header with Clean White Background & Original Navigation */}
      <V2Header cartCount={totalItemCount} onOpenCart={() => setCartOpen(true)} />

      {/* 02. Bold Product Hero with Complete Shopping Experience (60:40 Split) */}
      <V2ProductHero onAddToCart={handleAddToCart} />

      {/* 03. Minimal Sticky Product Navigation (Features, Specs, Reviews, FAQ) */}
      <V2StickyNav onQuickBuy={handleQuickBuy} />

      {/* 04. Unified Cinematic Scroll-Controlled Product Experience */}
      <CinematicProductStoryV2 />

      {/* 05. Chef Sanjyot Keer Story ("from a chef's kitchen, To yours.") */}
      <ChefStory />

      {/* See It in Action (Original YouTube Shorts Video Gallery) */}
      <V2VideoGallery />

      {/* Customer Reviews & Ratings (5.0 / 106 Verified Reviews) */}
      <V2ReviewsSection />

      {/* Trust Guarantees Banner (100% Authentic, 400K+ Homes, Delivered with Care, Easy Returns) */}
      <V2TrustBanner />

      {/* Frequently Asked Questions (Clean 2-Column Accordion) */}
      <V2FaqSection />

      {/* Brand Red Marquee & Compact Footer */}
      <V2MarqueeFooter />

      {/* Interactive Slide-Over Shopping Bag Drawer */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden animate-in fade-in duration-200">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
            onClick={() => setCartOpen(false)}
          />

          <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
            <div className="w-screen max-w-md bg-white border-l border-[#111111] shadow-2xl flex flex-col justify-between">
              
              {/* Drawer Header */}
              <div className="p-6 border-b border-[#E5E5E5] flex items-center justify-between bg-[#F7F3ED]">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5 text-[#FF003C]" />
                  <span className="font-anek text-lg font-bold text-[#111111]">
                    Your Shopping Bag ({totalItemCount})
                  </span>
                </div>
                <button
                  onClick={() => setCartOpen(false)}
                  className="p-2 text-[#666666] hover:text-[#111111] rounded-lg hover:bg-neutral-200 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Free Express Shipping Meter */}
              <div className="px-6 py-2.5 bg-[#111111] text-white text-xs font-mono flex items-center justify-between">
                <span>FREE EXPRESS SHIPPING UNLOCKED</span>
                <span className="text-[#FF003C] font-bold">✓ ALL INDIA</span>
              </div>

              {/* Cart Items List */}
              <div className="p-6 flex-1 overflow-y-auto space-y-4">
                {cartItems.map((item) => (
                  <div key={item.id} className="p-4 rounded-xl border border-[#E5E5E5] bg-[#F7F3ED]/40 space-y-3">
                    <div className="flex items-start gap-4">
                      <div className="w-20 h-20 rounded-lg bg-white border border-[#E5E5E5] p-2 shrink-0 flex items-center justify-center">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-contain mix-blend-multiply"
                        />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-anek font-bold text-base text-[#111111]">
                          {item.name}
                        </h4>
                        <span className="text-xs font-mono text-[#666666] block mt-0.5">
                          COLORWAY: {item.variant.toUpperCase()}
                        </span>
                        <div className="mt-2 flex items-center justify-between">
                          <span className="font-anek font-bold text-base text-[#111111]">
                            ₹{item.price.toLocaleString('en-IN')}
                          </span>
                          <span className="text-xs font-mono text-[#666666]">
                            QTY: {item.quantity}
                          </span>
                        </div>
                      </div>
                    </div>

                    {item.warranty && (
                      <div className="pt-2 border-t border-[#E5E5E5] flex items-center justify-between text-xs font-mono text-emerald-800">
                        <span className="flex items-center gap-1 font-semibold">
                          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                          2-Year Doorstep Warranty
                        </span>
                        <span>+₹899</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Drawer Footer & Checkout */}
              <div className="p-6 border-t border-[#E5E5E5] bg-[#F7F3ED] space-y-4">
                <div className="space-y-1.5 text-xs font-mono">
                  <div className="flex justify-between text-[#666666]">
                    <span>SUBTOTAL</span>
                    <span className="text-[#111111] font-bold">₹{subtotal.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between text-[#666666]">
                    <span>EXPRESS DOORSTEP DELIVERY</span>
                    <span className="text-emerald-700 font-bold">FREE</span>
                  </div>
                  <div className="pt-2 border-t border-[#E5E5E5] flex justify-between text-base font-anek font-extrabold text-[#111111]">
                    <span>TOTAL AMOUNT</span>
                    <span className="text-[#FF003C]">₹{subtotal.toLocaleString('en-IN')}</span>
                  </div>
                </div>

                <button
                  onClick={() => alert(`Proceeding to checkout with ₹${subtotal.toLocaleString('en-IN')}!`)}
                  className="w-full h-14 rounded-xl bg-[#FF003C] hover:bg-[#E60036] text-white font-anek text-base font-bold tracking-wider uppercase transition-all shadow-md flex items-center justify-center gap-3"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="w-5 h-5" />
                </button>

                <p className="text-[10px] text-center font-mono text-[#666666]">
                  Encrypted 256-Bit SSL Checkout • UPI, Cards & NetBanking Accepted
                </p>
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default V2Page;
