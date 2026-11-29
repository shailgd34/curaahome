import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight, CheckCircle2 } from 'lucide-react';

export interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LoginModal: React.FC<LoginModalProps> = ({ isOpen, onClose }) => {
  const [identifier, setIdentifier] = useState('');
  const [step, setStep] = useState<'input' | 'otp' | 'success'>('input');
  const [otp, setOtp] = useState(['', '', '', '']);

  // Reset state on open/close
  useEffect(() => {
    if (isOpen) {
      setStep('input');
      setIdentifier('');
      setOtp(['', '', '', '']);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleSubmitIdentifier = (e: React.FormEvent) => {
    e.preventDefault();
    if (!identifier.trim()) return;
    setStep('otp');
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('success');
    setTimeout(() => {
      onClose();
    }, 1500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl border border-neutral-100 p-6 sm:p-8 z-10"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="absolute top-4 right-4 p-1.5 rounded-lg text-neutral-400 hover:text-carbon hover:bg-neutral-100 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Brand Logo & Header */}
            <div className="text-center mb-6">
              <div className="inline-flex items-center justify-center h-10 w-auto px-4 py-1.5 rounded-xl bg-brand mb-3">
                <img
                  src="/assets/brand/logo-white.png"
                  alt="Cüraa"
                  className="h-5 w-auto object-contain"
                />
              </div>

              <h2 className="font-heading text-2xl font-bold text-carbon tracking-tight">
                {step === 'input' && 'Sign in to Cüraa'}
                {step === 'otp' && 'Verify with OTP'}
                {step === 'success' && 'Welcome Back!'}
              </h2>
              <p className="font-body text-xs sm:text-[13px] text-neutral-500 mt-1 max-w-xs mx-auto">
                {step === 'input' && 'Enter your mobile number or email for instant access to your orders and warranty.'}
                {step === 'otp' && `Enter the 4-digit verification code sent to ${identifier}.`}
                {step === 'success' && 'You have successfully signed in.'}
              </p>
            </div>

            {/* Step 1: Input Mobile/Email */}
            {step === 'input' && (
              <form onSubmit={handleSubmitIdentifier} className="space-y-4">
                <div>
                  <label htmlFor="auth-identifier" className="block text-xs font-semibold text-carbon font-body mb-1.5">
                    Mobile Number or Email
                  </label>
                  <div className="relative">
                    <input
                      id="auth-identifier"
                      type="text"
                      required
                      value={identifier}
                      onChange={(e) => setIdentifier(e.target.value)}
                      placeholder="e.g. 9876543210 or name@example.com"
                      className="w-full h-11 px-3.5 rounded-xl border border-neutral-200 text-carbon font-body text-sm focus:outline-none focus:ring-2 focus:ring-brand focus:border-brand transition-all"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full h-11 rounded-xl bg-brand hover:bg-brand-hover active:scale-[0.99] text-white font-body text-sm font-semibold transition-all flex items-center justify-center gap-2 shadow-xs"
                >
                  <span>Continue</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            )}

            {/* Step 2: OTP Verification */}
            {step === 'otp' && (
              <form onSubmit={handleVerifyOtp} className="space-y-5">
                <div className="flex justify-center gap-3">
                  {[0, 1, 2, 3].map((idx) => (
                    <input
                      key={idx}
                      type="text"
                      maxLength={1}
                      autoFocus={idx === 0}
                      value={otp[idx]}
                      onChange={(e) => {
                        const val = e.target.value;
                        const newOtp = [...otp];
                        newOtp[idx] = val;
                        setOtp(newOtp);
                        if (val && idx < 3) {
                          const nextInput = document.getElementById(`otp-${idx + 1}`);
                          nextInput?.focus();
                        }
                      }}
                      id={`otp-${idx}`}
                      className="w-12 h-12 text-center text-lg font-bold font-heading rounded-xl border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-brand focus:border-brand"
                    />
                  ))}
                </div>

                <button
                  type="submit"
                  className="w-full h-11 rounded-xl bg-brand hover:bg-brand-hover active:scale-[0.99] text-white font-body text-sm font-semibold transition-all flex items-center justify-center gap-2 shadow-xs"
                >
                  <span>Verify &amp; Sign In</span>
                </button>

                <div className="text-center">
                  <button
                    type="button"
                    onClick={() => setStep('input')}
                    className="text-xs font-semibold text-neutral-500 hover:text-brand font-body"
                  >
                    Change mobile number / email
                  </button>
                </div>
              </form>
            )}

            {/* Step 3: Success */}
            {step === 'success' && (
              <div className="text-center py-6">
                <CheckCircle2 className="h-12 w-12 text-emerald-600 mx-auto mb-2 animate-bounce" />
                <p className="font-heading font-bold text-base text-carbon">
                  Signing you in...
                </p>
              </div>
            )}

            {/* Terms notice */}
            <p className="text-[11px] text-neutral-400 text-center font-body mt-6 leading-relaxed">
              By continuing, you agree to Cüraa&apos;s{' '}
              <a href="#terms" className="underline hover:text-carbon">Terms of Service</a> and{' '}
              <a href="#privacy" className="underline hover:text-carbon">Privacy Policy</a>.
            </p>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default LoginModal;
