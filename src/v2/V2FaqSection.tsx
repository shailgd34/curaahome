import React, { useState } from 'react';
import { Plus, X, MessageCircle, Mail } from 'lucide-react';
import { cn } from '@/utils/cn';

interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

const FAQS: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'Can it grind dates?',
    answer:
      'Yes. BlendLab Pro 2.0 effortlessly grinds pitted soft and semi-dry dates. For dry dates, add 1–2 teaspoons of warm liquid or soak for 5 minutes for a velvety smooth date paste.',
  },
  {
    id: 'faq-2',
    question: 'Does it come with multiple jars?',
    answer:
      'Yes. Every set includes two BPA-free shatterproof Eastman Tritan™ jars: a 1000ml Tall Blending Jar for smoothies, purees and batters, and a 700ml Precision Grinding Jar for chutneys and dry spices.',
  },
  {
    id: 'faq-3',
    question: 'Can the BlendLab Pro 2.0 be used for commercial purposes?',
    answer:
      'While engineered with a commercial-grade 1200W motor and SUS304 surgical blades, it is certified and warranted for residential home cooking. Many boutique cloud kitchens and café chefs also use it daily for quick recipe tests.',
  },
  {
    id: 'faq-4',
    question: 'How long can I run it continuously?',
    answer:
      'The recommended continuous blending cycle is 60 seconds, which is more than enough for 99% of recipes. An intelligent thermal overload sensor protects the motor against excessive prolonged running.',
  },
  {
    id: 'faq-5',
    question: 'Can I grind soaked rice and pulses for idli?',
    answer:
      'Yes. The high-torque 22,000 RPM vortex motor grinds soaked urad dal and parboiled rice into an aerated, silky idli and dosa batter in 45–60 seconds.',
  },
  {
    id: 'faq-6',
    question: 'How is the noise level?',
    answer:
      'At 1200W commercial speed, it emits a solid mechanical hum rather than the high-pitched rattling whine of cheap mixers. Dual acoustic damping feet on the weighted base keep countertop vibrations to a minimum.',
  },
  {
    id: 'faq-7',
    question: 'What material are the jars made of?',
    answer:
      'The jars are molded from 100% genuine Eastman Tritan™—a crystal-clear, shatterproof copolyester that is BPA-free, heat-resistant up to 90°C, and completely stain-resistant against turmeric and oil.',
  },
  {
    id: 'faq-8',
    question: 'Are the jars and blades dishwasher safe?',
    answer:
      'Yes. The Tritan™ jars, travel sip lids, and storage caps are top-rack dishwasher safe. For the blade base, we recommend a 15-second self-cleaning pulse with warm water and a drop of dish soap to protect the silicone gasket seal.',
  },
  {
    id: 'faq-9',
    question: 'What is the recommended blending time?',
    answer:
      'Most smoothies, dips, and chutneys take only 15 to 20 seconds. Heavy batters and dry spices reach fine powder texture in 30 to 45 seconds.',
  },
  {
    id: 'faq-10',
    question: 'Can it blend hard vegetables like carrots and beets?',
    answer:
      'Yes. Cut root vegetables into 1-inch chunks, add a splash of water, and run the Smart Blend preset. The 6-leaf vortex blades liquefy dense raw vegetables completely with zero gritty pulp.',
  },
  {
    id: 'faq-11',
    question: 'What are the different modes?',
    answer:
      'BlendLab Pro 2.0 features three digital modes: Smart Blend (automated pulse-and-extract sequence), Pulse Blend (manual short bursts for coarse textures like salsas), and Power Blend (continuous top-speed extraction).',
  },
  {
    id: 'faq-12',
    question: 'Can I use it for grinding dry spices?',
    answer:
      'Yes. Whole black pepper, roasted cumin, cinnamon barks, cardamom pods, and Salem turmeric root grind into an aromatic fine powder using the 700ml precision jar.',
  },
  {
    id: 'faq-13',
    question: 'More details.',
    answer:
      'All Cüraa products come with 2-year doorstep warranty, free all-India delivery, and dedicated customer support via WhatsApp (+91 86554 78726) and email (care@curaahome.com).',
  },
];

export const V2FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>('faq-1');

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      aria-label="Frequently Asked Questions"
      className="w-full bg-[#F8F6F2] py-16 sm:py-24 border-b border-[#E5E5E5] select-none scroll-mt-24"
    >
      <div className="max-w-[980px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Centered Heading on Top (Matching Big Bold Heading Consistency) */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <h2 className="font-clash font-extrabold text-4xl sm:text-5xl lg:text-6xl text-[#141414] leading-[1.02] tracking-tight">
            Good questions.<br className="sm:hidden" /> <span className="text-[#FF003C]">Real answers.</span>
          </h2>
          <p className="font-sans text-sm sm:text-base text-[#666666] mt-3.5 max-w-lg mx-auto leading-relaxed">
            Everything you need to know about BlendLab Pro 2.0 specifications, everyday Indian cooking, and official warranty.
          </p>
        </div>

        {/* Clean Individual Accordion Cards with Left Icon */}
        <div className="space-y-3 sm:space-y-3.5">
          {FAQS.map((faq) => {
            const isOpen = openId === faq.id;

            return (
              <div
                key={faq.id}
                className={cn(
                  'rounded-[10px] transition-all overflow-hidden border border-[#E5E5E5]',
                  isOpen ? 'bg-white shadow-xs' : 'bg-white/80 hover:bg-white'
                )}
              >
                <button
                  type="button"
                  onClick={() => toggle(faq.id)}
                  aria-expanded={isOpen}
                  className="w-full text-left p-4 sm:px-6 sm:py-4.5 flex items-center gap-3.5 sm:gap-4 cursor-pointer group"
                >
                  {/* Left Expand/Collapse Icon (+ or ×) */}
                  <span className="shrink-0 text-neutral-400 group-hover:text-neutral-700 transition-colors">
                    {isOpen ? (
                      <X className="h-4 w-4 stroke-[2]" />
                    ) : (
                      <Plus className="h-4 w-4 stroke-[2]" />
                    )}
                  </span>

                  {/* Bold Question Headline */}
                  <span
                    className={cn(
                      'font-heading text-[16px] sm:text-[17.5px] font-extrabold transition-colors leading-snug tracking-tight',
                      isOpen ? 'text-[#141414]' : 'text-[#141414] group-hover:text-[#FF003C]'
                    )}
                  >
                    {faq.question}
                  </span>
                </button>

                {/* Indented Answer Section */}
                {isOpen && (
                  <div className="px-4 pb-5 sm:px-6 sm:pb-5.5 pt-0">
                    <p className="font-body text-[14px] sm:text-[15px] text-[#4B5563] leading-relaxed pl-7 sm:pl-8 pr-2">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom Contact Actions */}
        <div className="mt-12 pt-8 border-t border-[#F0EFEA] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <span className="block text-sm font-heading font-bold text-[#141414]">
              Still have a question?
            </span>
            <span className="text-xs font-body text-[#666666]">
              Reach our culinary care team directly via WhatsApp or Email.
            </span>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="https://wa.me/918655478726?text=Hi%20Cüraa%20Team,%20I%20have%20a%20question%20about%20BlendLab%20Pro%202.0"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp (+91 86554 78726)"
              title="Chat on WhatsApp (+91 86554 78726)"
              className="h-11 w-11 rounded-[6px] bg-white border border-[#E0DDD8] hover:border-[#141414] text-emerald-600 flex items-center justify-center transition-all cursor-pointer shadow-2xs hover:scale-105 active:scale-95"
            >
              <MessageCircle className="h-5 w-5" />
            </a>
            <a
              href="mailto:support@curaahome.com"
              aria-label="Email support@curaahome.com"
              title="Email support@curaahome.com"
              className="h-11 w-11 rounded-[6px] bg-white border border-[#E0DDD8] hover:border-[#141414] text-[#FF003C] flex items-center justify-center transition-all cursor-pointer shadow-2xs hover:scale-105 active:scale-95"
            >
              <Mail className="h-5 w-5" />
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};

export default V2FaqSection;
