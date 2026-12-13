import React from 'react';
import { Truck, ShieldCheck, Clock, Headphones, RotateCcw, Lock } from 'lucide-react';
import { cn } from '@/utils/cn';

export interface V3PurchaseAssuranceProps {
  onOpenPolicy: (policy: 'warranty' | 'returns') => void;
  className?: string;
}

/**
 * V3PurchaseAssurance — Full-width single-row purchase assurance strip placed
 * directly below the Hero section (Atomberg reference horizontal card rhythm
 * adapted cleanly to Cüraa tokens and verified store policies).
 */
export const V3PurchaseAssurance: React.FC<V3PurchaseAssuranceProps> = ({
  onOpenPolicy,
  className,
}) => {
  return (
    <section
      aria-label="Purchase Assurance and Verified Benefits"
      className={cn(
        'w-full bg-[#FAF7F4] pt-6 pb-10 sm:pt-8 sm:pb-12 border-b border-[#E5E5E5] font-v3-body',
        className
      )}
    >
      <div className="w-full px-5 sm:px-8 lg:px-[70px]">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-y-8 gap-x-6 lg:gap-x-8">
          {/* 1. Free Prepaid Delivery */}
          <div className="flex flex-col items-center text-center">
            <Truck
              className="h-11 w-11 sm:h-12 sm:w-12 text-[#141414] stroke-[1.35]"
              aria-hidden="true"
            />
            <div className="mt-3.5 text-[15px] font-semibold text-[#141414] leading-snug">
              Free Prepaid Delivery
            </div>
            <div className="mt-1 text-[13px] text-[#52525B] leading-snug">
              All across India
            </div>
          </div>

          {/* 2. 2 Years Warranty — Read Policy */}
          <div className="flex flex-col items-center text-center">
            <ShieldCheck
              className="h-11 w-11 sm:h-12 sm:w-12 text-[#141414] stroke-[1.35]"
              aria-hidden="true"
            />
            <div className="mt-3.5 text-[15px] font-semibold text-[#141414] leading-snug">
              2 Years Warranty
            </div>
            <button
              type="button"
              onClick={() => onOpenPolicy('warranty')}
              className="mt-1 text-[13px] font-medium text-[#FF003C] underline underline-offset-4 hover:text-[#C2002E] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF003C] rounded"
            >
              Read Policy
            </button>
          </div>

          {/* 3. Delivery Timeline — 10-12 Days */}
          <div className="flex flex-col items-center text-center">
            <Clock
              className="h-11 w-11 sm:h-12 sm:w-12 text-[#141414] stroke-[1.35]"
              aria-hidden="true"
            />
            <div className="mt-3.5 text-[15px] font-semibold text-[#141414] leading-snug">
              Delivery Timeline
            </div>
            <div className="mt-1 text-[13px] text-[#52525B] leading-snug">
              10–12 Days
            </div>
          </div>

          {/* 4. Pan India Support */}
          <div className="flex flex-col items-center text-center">
            <Headphones
              className="h-11 w-11 sm:h-12 sm:w-12 text-[#141414] stroke-[1.35]"
              aria-hidden="true"
            />
            <div className="mt-3.5 text-[15px] font-semibold text-[#141414] leading-snug">
              Pan India Support
            </div>
            <div className="mt-1 text-[13px] text-[#52525B] leading-snug">
              After-sales service
            </div>
          </div>

          {/* 5. 7 Days Returnable — Read Policy */}
          <div className="flex flex-col items-center text-center">
            <RotateCcw
              className="h-11 w-11 sm:h-12 sm:w-12 text-[#141414] stroke-[1.35]"
              aria-hidden="true"
            />
            <div className="mt-3.5 text-[15px] font-semibold text-[#141414] leading-snug">
              7 Days Returnable
            </div>
            <button
              type="button"
              onClick={() => onOpenPolicy('returns')}
              className="mt-1 text-[13px] font-medium text-[#FF003C] underline underline-offset-4 hover:text-[#C2002E] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF003C] rounded"
            >
              Read Policy
            </button>
          </div>

          {/* 6. Secure Transaction */}
          <div className="flex flex-col items-center text-center">
            <Lock
              className="h-11 w-11 sm:h-12 sm:w-12 text-[#141414] stroke-[1.35]"
              aria-hidden="true"
            />
            <div className="mt-3.5 text-[15px] font-semibold text-[#141414] leading-snug">
              Secure Transaction
            </div>
            <div className="mt-1 text-[13px] text-[#52525B] leading-snug">
              Safe encrypted payments
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default V3PurchaseAssurance;
