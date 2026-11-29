import React, { useState } from 'react';

interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

const FAQS: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'What makes BlendLab Pro 2.0 different from traditional mixer grinders?',
    answer:
      'A commercial-grade 1200W pure copper motor at 22,000 RPM with SUS304 surgical-grade vortex blades. Unlike noisy, vibrating mixers, it extracts micro-nutrients and liquefies tough ingredients like coconut, raw turmeric and fibrous greens in 15–20 seconds, on a quiet, vibration-dampened suction base.',
  },
  {
    id: 'faq-2',
    question: 'What jars and blade assemblies are included?',
    answer:
      'The package includes two shatterproof, BPA-free Tritan jars: a 1000ml Blending Jar and a 500ml Grinding Jar. You also receive a 6-leaf cross wet vortex blade lid, a 2-leaf flat milling blade lid, 2 travel sip lids, a silicone spatula, and an official warranty card.',
  },
  {
    id: 'faq-3',
    question: 'How does the 2-year official warranty work?',
    answer:
      'Covers all manufacturing, electronic, and motor defects. Doorstep pickup and technician service is provided nationwide across 19,000+ PIN codes with zero service center visits.',
  },
  {
    id: 'faq-4',
    question: 'Is it safe for hot soups and warm purées?',
    answer:
      'Yes. The food-grade Eastman Tritan jars are heat and thermal-shock resistant up to 90°C. For warm liquids, allow steam to escape through the vented sip lid and never fill past the maximum capacity line.',
  },
  {
    id: 'faq-5',
    question: 'What is the shipping time across India?',
    answer:
      'We dispatch all orders within 24 hours of confirmation. Delivery to metro cities typically takes 2–3 business days, while tier-2 and tier-3 locations receive delivery within 3–5 business days with live SMS tracking.',
  },
];

export const ProductFaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>('faq-1');

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faqs"
      aria-label="Frequently Asked Questions"
      className="w-full bg-[#F5F1E9] py-16 sm:py-20 lg:py-24 border-t border-neutral-300/80 scroll-mt-28"
    >
      <div className="w-full px-6 md:px-10 xl:px-[70px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Eyebrow, Questions display title, Support CTA */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              {/* Eyebrow */}
              <span className="font-body text-[11px] sm:text-xs font-bold tracking-widest uppercase text-brand block mb-3">
                SUPPORT
              </span>

              {/* Display Title */}
              <h2 className="font-heading text-[34px] sm:text-[42px] lg:text-[48px] font-bold text-carbon tracking-tight leading-tight mb-4">
                Frequently Asked Questions
              </h2>

              {/* Subtext */}
              <p className="font-body text-[15px] text-neutral-700 leading-relaxed max-w-sm">
                Still stuck? Our support team can help with setup, spares and service.
              </p>

              {/* Black Contact Support Button */}
              <div className="mt-6">
                <a
                  href="#contact-support"
                  onClick={(e) => {
                    e.preventDefault();
                    alert('Connecting to Cüraa 24x7 Customer Support on WhatsApp / Email...');
                  }}
                  className="inline-block bg-[#141414] hover:bg-neutral-800 text-white font-body text-sm font-semibold px-6 py-2.5 rounded-xs transition-colors shadow-2xs"
                >
                  Contact support
                </a>
              </div>

              {/* Support Contact Line */}
              <p className="font-body text-xs sm:text-[13px] text-neutral-500 mt-5">
                +91 98765 43210 · care@curaahome.com · Mon–Sat 9AM–7PM
              </p>
            </div>
          </div>

          {/* Right Column: Minimalist Accordion matching screenshot */}
          <div className="lg:col-span-7">
            <div className="border-t border-b border-neutral-300 divide-y divide-neutral-300">
              {FAQS.map((faq) => {
                const isOpen = openId === faq.id;
                return (
                  <div key={faq.id} className="py-5 sm:py-6">
                    <button
                      type="button"
                      onClick={() => toggle(faq.id)}
                      aria-expanded={isOpen}
                      className="w-full flex items-start gap-3 text-left transition-colors cursor-pointer group"
                    >
                      {/* Triangle indicator matching reference screenshot */}
                      <span className="text-[11px] sm:text-xs text-carbon mt-1 select-none shrink-0 group-hover:text-brand">
                        {isOpen ? '▼' : '►'}
                      </span>

                      <span className="font-heading text-[17px] sm:text-[19px] font-bold text-carbon tracking-tight group-hover:text-brand transition-colors leading-snug">
                        {faq.question}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="mt-3 pl-6 pr-2 sm:pr-4">
                        <p className="font-body text-[14.5px] leading-relaxed text-neutral-700">
                          {faq.answer}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductFaqSection;
