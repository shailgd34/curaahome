import React, { useEffect, useState } from 'react';
import { X, ShieldCheck, RotateCcw, CreditCard, Video, Phone, Mail, CheckCircle2 } from 'lucide-react';
import { FOOTER_CONTACT } from '@/data/footerData';

export type V3ModalType = 'warranty' | 'returns' | 'emi' | 'demo' | null;

export interface V3PolicyModalProps {
  activeModal: V3ModalType;
  basePrice: number;
  onClose: () => void;
}

export const V3PolicyModal: React.FC<V3PolicyModalProps> = ({
  activeModal,
  basePrice,
  onClose,
}) => {
  const [demoPhone, setDemoPhone] = useState('');
  const [demoSubmitted, setDemoSubmitted] = useState(false);

  useEffect(() => {
    if (!activeModal) {
      setDemoSubmitted(false);
      setDemoPhone('');
      return;
    }
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeModal, onClose]);

  if (!activeModal) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Product policy and support details"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-white rounded-[8px] border border-[#E5E5E5] p-6 sm:p-7 font-v3-body"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-3.5 border-b border-[#E5E5E5]">
          <div className="flex items-center gap-2.5">
            {activeModal === 'warranty' && <ShieldCheck className="h-5 w-5 text-[#FF003C]" />}
            {activeModal === 'returns' && <RotateCcw className="h-5 w-5 text-[#FF003C]" />}
            {activeModal === 'emi' && <CreditCard className="h-5 w-5 text-[#FF003C]" />}
            {activeModal === 'demo' && <Video className="h-5 w-5 text-[#FF003C]" />}
            <h2 className="font-v3-display text-lg font-semibold text-[#141414]">
              {activeModal === 'warranty' && '2-Year Official Warranty Policy'}
              {activeModal === 'returns' && '7-Day Returnable Policy'}
              {activeModal === 'emi' && 'Available 0% Interest EMI Options'}
              {activeModal === 'demo' && 'Book a Live Product Demo'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="h-11 w-11 -mr-2 rounded-[6px] inline-flex items-center justify-center text-[#141414] hover:bg-[#F8F6F2] transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 space-y-3 text-[14px] text-[#52525B] leading-relaxed">
          {activeModal === 'warranty' && (
            <>
              <p>
                Every BlendLab Pro 2.0 unit includes a standard <strong className="text-[#141414]">2-Year Warranty</strong> covering manufacturing defects, the 1200W pure copper motor, and internal electrical components.
              </p>
              <p>
                <strong className="text-[#141414]">Pan-India Support:</strong> Service assistance is coordinated nationwide via pickup and doorstep support channels. Normal wear consumables (silicone gaskets, blades, or accidental drops) are supported through replacement parts.
              </p>
              <p>
                Optional 1-Year (+₹549) or 2-Year (+₹899) Extended Warranty plans apply if purchased within 60 days and activate after the standard product warranty expires.
              </p>
            </>
          )}

          {activeModal === 'returns' && (
            <>
              <p>
                BlendLab Pro 2.0 is eligible under Cüraa’s <strong className="text-[#141414]">7-Day Returnable Policy</strong> from delivery for verified transit damage, missing components, or manufacturing issues.
              </p>
              <p>
                Keep the original box, serial label, jars, blade lids, and manual/warranty card intact when requesting support inspection.
              </p>
            </>
          )}

          {activeModal === 'emi' && (
            <>
              <p>
                Pay <strong className="text-[#141414]">₹1,425 now at 0% interest EMI on UPI</strong> or split <strong className="text-[#141414]">₹{basePrice.toLocaleString('en-IN')}</strong> across eligible payment providers at checkout:
              </p>
              <div className="rounded-[6px] border border-[#E5E5E5] bg-[#F8F6F2] p-3.5 space-y-2 text-[13.5px]">
                <div className="flex justify-between">
                  <span>4-Part UPI Pay-Later Option</span>
                  <strong className="text-[#141414]">₹{Math.round(basePrice / 4).toLocaleString('en-IN')}/part</strong>
                </div>
                <div className="flex justify-between border-t border-[#E5E5E5] pt-2">
                  <span>3-Month 0% EMI Plan</span>
                  <strong className="text-[#141414]">₹{Math.round(basePrice / 3).toLocaleString('en-IN')}/mo</strong>
                </div>
              </div>
              <p className="text-[12.5px] text-[#71717A]">
                Final EMI availability is verified at checkout with your bank or UPI app.
              </p>
            </>
          )}

          {activeModal === 'demo' && (
            <>
              {!demoSubmitted ? (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (demoPhone.trim().length >= 10) setDemoSubmitted(true);
                  }}
                  className="space-y-3"
                >
                  <p>
                    Schedule a live virtual walkthrough with a Cüraa product specialist to see BlendLab Pro 2.0 jar assembly, speed modes, and everyday recipes before ordering.
                  </p>
                  <div>
                    <label htmlFor="v3-demo-phone" className="block text-[13px] font-medium text-[#141414] mb-1">
                      10-digit WhatsApp or Phone Number
                    </label>
                    <input
                      id="v3-demo-phone"
                      type="tel"
                      required
                      minLength={10}
                      maxLength={15}
                      value={demoPhone}
                      onChange={(e) => setDemoPhone(e.target.value)}
                      placeholder="e.g. +91 98XXXXXXXX"
                      className="w-full h-11 px-3 rounded-[4px] border border-[#E5E5E5] text-[#141414] text-[14px] focus:outline-none focus:border-[#141414]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full h-11 rounded-[4px] bg-[#FF003C] hover:bg-[#E60036] text-white text-[14px] font-semibold transition-colors cursor-pointer"
                  >
                    Request Live Demo Callback
                  </button>
                </form>
              ) : (
                <div className="p-4 rounded-[6px] border border-[#16834B]/30 bg-[#16834B]/10 flex items-start gap-2.5 text-[#141414]">
                  <CheckCircle2 className="h-5 w-5 text-[#16834B] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold">Demo Request Noted</p>
                    <p className="text-[13px] text-[#52525B] mt-0.5">
                      Our support team ({FOOTER_CONTACT.hours}) will reach out on {demoPhone}. You can also call {FOOTER_CONTACT.phones[0]}.
                    </p>
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        <div className="mt-5 pt-4 border-t border-[#E5E5E5] flex flex-wrap items-center justify-between gap-3 text-[12.5px] text-[#52525B]">
          <div className="flex items-center gap-4">
            <a href={`mailto:${FOOTER_CONTACT.email}`} className="inline-flex items-center gap-1.5 hover:text-[#141414]">
              <Mail className="h-3.5 w-3.5 text-[#FF003C]" />
              <span>{FOOTER_CONTACT.email}</span>
            </a>
            <a href={`tel:${FOOTER_CONTACT.phones[0]}`} className="inline-flex items-center gap-1.5 hover:text-[#141414]">
              <Phone className="h-3.5 w-3.5 text-[#FF003C]" />
              <span>{FOOTER_CONTACT.phones[0]}</span>
            </a>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="h-11 px-5 rounded-[6px] bg-[#141414] text-white text-[13px] font-semibold hover:bg-neutral-800 transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default V3PolicyModal;
