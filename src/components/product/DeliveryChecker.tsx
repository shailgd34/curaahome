import React, { useState } from 'react';
import { MapPin, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { cn } from '@/utils/cn';

export interface DeliveryCheckerProps {
  className?: string;
}

export const DeliveryChecker: React.FC<DeliveryCheckerProps> = ({ className }) => {
  const [pincode, setPincode] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleCheck = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanPin = pincode.trim();

    if (!/^\d{6}$/.test(cleanPin)) {
      setStatus('error');
      setMessage('Please enter a valid 6-digit Indian PIN code.');
      return;
    }

    setStatus('loading');
    setTimeout(() => {
      setStatus('success');
      setMessage(`Delivering to ${cleanPin} within 2–4 business days • Free Express Delivery`);
    }, 400);
  };

  return (
    <div className={cn('pt-5 border-t border-[#E0DDD8]', className)}>
      <div className="flex items-center gap-2 mb-2.5">
        <MapPin className="h-4 w-4 text-[#FF003C] stroke-[2]" />
        <span className="font-body text-[14px] font-semibold text-[#141414]">
          Check Estimated Time of Arrival
        </span>
      </div>

      <form onSubmit={handleCheck} className="flex gap-2.5">
        <div className="relative flex-1">
          <input
            type="text"
            maxLength={6}
            value={pincode}
            onChange={(e) => {
              setPincode(e.target.value.replace(/\D/g, ''));
              if (status !== 'idle') setStatus('idle');
            }}
            placeholder="Enter 6-digit PIN code"
            className="w-full h-12 px-3.5 rounded-[6px] border border-[#E0DDD8] bg-white focus:border-[#FF003C] focus:outline-none font-body text-[14px] text-[#141414] placeholder:text-[#666666]/70 transition-colors"
          />
        </div>

        <button
          type="submit"
          disabled={status === 'loading' || pincode.length < 6}
          className="h-12 px-6 rounded-[6px] bg-[#141414] hover:bg-neutral-800 disabled:bg-neutral-200 disabled:text-neutral-400 text-white font-body text-[14px] font-semibold transition-colors flex items-center justify-center shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#FF003C] cursor-pointer"
        >
          {status === 'loading' ? (
            <Loader2 className="h-4 w-4 animate-spin text-white" />
          ) : (
            'Check'
          )}
        </button>
      </form>

      {/* Feedback State */}
      {status === 'success' && (
        <div className="mt-3 flex items-center gap-2.5 text-emerald-800 bg-emerald-50 border border-emerald-200 px-3.5 py-2.5 rounded-[6px] text-[13px] font-body font-medium">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
          <span>{message}</span>
        </div>
      )}

      {status === 'error' && (
        <div className="mt-3 flex items-center gap-2.5 text-rose-800 bg-rose-50 border border-rose-200 px-3.5 py-2.5 rounded-[6px] text-[13px] font-body font-medium">
          <AlertCircle className="h-4 w-4 shrink-0 text-rose-600" />
          <span>{message}</span>
        </div>
      )}
    </div>
  );
};

export default DeliveryChecker;