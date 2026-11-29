import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, Plus, Minus, Trash2, ArrowRight, ShieldCheck, Check } from 'lucide-react';

export interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose }) => {
  const [quantity, setQuantity] = useState(1);
  const [hasExtendedWarranty, setHasExtendedWarranty] = useState(false);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  const itemPrice = 5699;
  const warrantyPrice = 899;
  const subtotal = (itemPrice * quantity) + (hasExtendedWarranty ? warrantyPrice : 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
          />

          {/* Slide-over Panel from Right */}
          <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
              className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between"
            >
              {/* Header */}
              <div className="px-6 py-4.5 border-b border-neutral-100 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <ShoppingBag className="h-5 w-5 text-brand stroke-[2.2]" />
                  <h2 className="font-heading text-lg font-bold text-carbon">
                    Your Cart <span className="text-neutral-400 font-normal text-sm">({quantity} {quantity === 1 ? 'item' : 'items'})</span>
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close cart"
                  className="p-1.5 rounded-lg text-neutral-400 hover:text-carbon hover:bg-neutral-100 transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Free Delivery Bar */}
              <div className="bg-[#FFF1F3] px-6 py-2.5 border-b border-red-100/60 flex items-center justify-between text-xs font-body text-brand font-medium">
                <span className="flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 stroke-[3]" />
                  <span>Free Express Delivery unlocked!</span>
                </span>
                <span className="font-bold uppercase tracking-wider text-[10px] bg-white px-2 py-0.5 rounded shadow-2xs">
                  Save ₹199
                </span>
              </div>

              {/* Body: Items List */}
              <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
                {/* Cart Item Card */}
                <div className="flex gap-4 pb-5 border-b border-neutral-100">
                  <div className="h-20 w-20 rounded-xl bg-[#F8F6F2] p-1.5 shrink-0 border border-neutral-200/60 flex items-center justify-center">
                    <img
                      src="/assets/variants/imgi_293_blp2-red-web-24324f387528b4c8.webp"
                      alt="BlendLab Pro 2.0"
                      className="h-full w-full object-contain"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-heading font-bold text-[15px] text-carbon leading-snug truncate">
                        BlendLab Pro 2.0
                      </h3>
                      <button
                        type="button"
                        onClick={() => {
                          if (quantity > 1) setQuantity((q) => q - 1);
                        }}
                        aria-label="Remove item"
                        className="text-neutral-400 hover:text-red-500 transition-colors"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <p className="font-body text-xs text-neutral-500 mt-0.5">
                      Color: Rosso Corsa Red | 1200W
                    </p>

                    <div className="flex items-center justify-between mt-3">
                      {/* Quantity Controller */}
                      <div className="inline-flex items-center border border-neutral-200 rounded-lg">
                        <button
                          type="button"
                          onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                          className="h-7 w-7 inline-flex items-center justify-center text-neutral-600 hover:bg-neutral-100 rounded-l-lg"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-8 text-center text-xs font-semibold text-carbon">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => setQuantity((q) => q + 1)}
                          className="h-7 w-7 inline-flex items-center justify-center text-neutral-600 hover:bg-neutral-100 rounded-r-lg"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>

                      {/* Pricing */}
                      <div className="text-right">
                        <div className="font-heading font-bold text-base text-carbon">
                          ₹{(itemPrice * quantity).toLocaleString('en-IN')}
                        </div>
                        <div className="text-xs text-neutral-400 line-through">
                          ₹{(8999 * quantity).toLocaleString('en-IN')}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Extended Warranty Addon Card in Cart */}
                <div className="p-3.5 rounded-xl border border-neutral-200 bg-[#F8F6F2]/70 space-y-2">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={hasExtendedWarranty}
                      onChange={(e) => setHasExtendedWarranty(e.target.checked)}
                      className="h-4 w-4 rounded border-neutral-300 text-brand focus:ring-brand accent-brand cursor-pointer"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="font-heading font-bold text-[13px] text-carbon">
                        Add 2-Year Extended Doorstep Warranty
                      </div>
                      <div className="font-body text-xs text-neutral-500">
                        100% replacement parts &amp; motor coverage
                      </div>
                    </div>
                    <div className="font-heading font-bold text-[13px] text-carbon">
                      +₹899
                    </div>
                  </label>
                </div>
              </div>

              {/* Footer: Subtotal & Checkout CTA */}
              <div className="p-6 border-t border-neutral-100 bg-white space-y-4">
                <div className="space-y-1.5 text-sm font-body">
                  <div className="flex justify-between text-neutral-500">
                    <span>Subtotal</span>
                    <span className="font-medium text-carbon">₹{subtotal.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between text-neutral-500">
                    <span>Delivery</span>
                    <span className="font-semibold text-emerald-600">FREE</span>
                  </div>
                  <div className="flex justify-between text-base font-bold text-carbon pt-2 border-t border-neutral-100 font-heading">
                    <span>Total Amount</span>
                    <span className="text-brand">₹{subtotal.toLocaleString('en-IN')}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => alert(`Redirecting to secure payment for ₹${subtotal.toLocaleString('en-IN')}...`)}
                  className="w-full h-12 rounded-xl bg-brand hover:bg-brand-hover active:scale-[0.99] text-white font-body text-[15.5px] font-semibold transition-all flex items-center justify-center gap-2 shadow-sm"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="h-4 w-4" />
                </button>

                <div className="flex items-center justify-center gap-2 text-[11.5px] text-neutral-400 font-body">
                  <ShieldCheck className="h-4 w-4 text-emerald-600" />
                  <span>Guaranteed safe &amp; secure 256-bit SSL encrypted checkout</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
