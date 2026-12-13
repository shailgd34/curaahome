import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const VERIFIED_FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Does it come with multiple jars?',
    answer:
      'Yes. BlendLab Pro 2.0 includes two BPA-free jars: a 1000ml Tall Jar for smoothies, shakes, and soaked batters, plus a 700ml Short Jar for fresh chutneys, dips, and wet pastes—along with two 6-leaf blade lids, one sipper lid, one storage lid, and a spatula.',
  },
  {
    id: 'faq-2',
    question: 'Can I use BlendLab Pro 2.0 for grinding dry spices?',
    answer:
      'We recommend avoiding dry grinding of spices. Dry grinding generates heat that can cause a foggy appearance inside Tritan jars (cosmetic only, with no functional impact). For wet masalas, coconut chutneys, and ginger-garlic pastes, add a splash of water.',
  },
  {
    id: 'faq-3',
    question: 'What is the recommended blending time and continuous run limit?',
    answer:
      'Most smoothies and chutneys finish in 15 to 45 seconds. Keep continuous blending cycles to a maximum of 60 seconds per cycle, allowing the motor to cool briefly if additional rounds are needed.',
  },
  {
    id: 'faq-4',
    question: 'Can I grind soaked rice and pulses for idli or dosa batter?',
    answer:
      'Yes. Soaked urad dal and rice grind smoothly with adequate water inside the jars when kept below the MAX fill line.',
  },
  {
    id: 'faq-5',
    question: 'Can it grind dates and harder ingredients like carrots or beetroot?',
    answer:
      'Yes. Always remove seeds from dry dates and cut dense vegetables into smaller chunks with water/liquid so ingredients circulate smoothly.',
  },
  {
    id: 'faq-6',
    question: 'Are the jars and blade lids dishwasher safe?',
    answer:
      'No. According to the official BlendLab Pro 2.0 care instructions, jars and blades are not dishwasher safe—please rinse and clean jars and blades manually with water.',
  },
  {
    id: 'faq-7',
    question: 'What are the four digital preset modes?',
    answer:
      'The LED control panel provides ON/OFF (manual operation), Smart Blend (automated cycle for smoothies and everyday mixes), Pulse Blend (short bursts for crushed ice and coarse textures), and Power Blend (sustained top speed for tougher dense mixes).',
  },
  {
    id: 'faq-8',
    question: 'What warranty, delivery, and customer support is included?',
    answer:
      'Every unit includes a 2-Year Warranty, Free Prepaid Delivery across India (10–12 days delivery timeline), and 7-Day Returnable policy. Customer care is reachable Mon–Sun (10:00 AM – 6:00 PM IST) via support@curaahome.com or +91 86554 78726.',
  },
];

/**
 * V3FaqSection — Section 10: Minimal Accordion FAQ layout
 * Consolidates original website questions & official herobanner08/09 rules without contradictions.
 */
export const V3FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <section
      id="faq"
      aria-label="Frequently Asked Questions"
      className="w-full bg-white py-16 sm:py-20 lg:py-24 font-v3-body scroll-mt-20"
    >
      <div className="w-full px-5 sm:px-8 lg:px-[70px]">
        <div className="max-w-[780px] mx-auto">
          <h2 className="text-center font-v3-display text-[32px] sm:text-[38px] lg:text-[42px] font-semibold text-[#141414] tracking-tight leading-[1.12] mb-10 sm:mb-12">
            Frequently Asked Questions
          </h2>

          <div className="border-b border-[#E5E5E5] divide-y divide-[#E5E5E5]">
            {VERIFIED_FAQS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    aria-expanded={isOpen}
                    className="w-full min-h-[64px] py-5 flex items-center justify-between gap-6 text-left cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF003C]"
                  >
                    <span className="font-v3-display text-[17px] sm:text-[18.5px] font-semibold text-[#141414] group-hover:text-[#FF003C] transition-colors leading-snug">
                      {item.question}
                    </span>
                    {isOpen ? (
                      <Minus className="h-4 w-4 text-[#141414] shrink-0" aria-hidden="true" />
                    ) : (
                      <Plus className="h-4 w-4 text-[#141414] shrink-0" aria-hidden="true" />
                    )}
                  </button>
                  {isOpen && (
                    <div className="pb-5 pr-8 text-[15px] text-[#52525B] leading-[1.65]">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default V3FaqSection;
