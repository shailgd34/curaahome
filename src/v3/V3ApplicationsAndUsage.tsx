import React from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';

const APPLICATIONS = [
  {
    title: 'Smoothies & Protein Shakes',
    jar: '1000ml Tall Jar · Smart Blend',
    copy: 'Blends frozen berries, banana, spinach, oats, and soaked dates into a lump-free morning shake.',
    image: '/Images/strawberry-smoothie-pour.png',
    alt: 'Fresh pink strawberry smoothie poured smoothly',
  },
  {
    title: 'Fresh Chutneys & Dips',
    jar: '700ml Short Jar · Power / Pulse',
    copy: 'Grinds coriander, coconut, roasted gram, mint, and soaked ingredients with water into creamy chutneys.',
    image: '/Images/vibrant-coriander-chutney.png',
    alt: 'Fresh green coriander chutney bowl',
  },
  {
    title: 'Ice Crush & Cold Coffees',
    jar: '1000ml Tall Jar · Pulse Blend',
    copy: 'Uses short pulse bursts and high-velocity blades to crush ice and blend frothy café-style drinks.',
    image: '/Images/blender-rotor-strawberries-ice.png',
    alt: 'Crushed ice and berries vortex blending',
  },
];

const USAGE_STEPS = [
  {
    step: 'Step 01',
    title: 'Fill Within MAX Line',
    detail:
      'Add fruits, chutney ingredients, or soaked dals without crossing the MAX fill marking. Remove seeds from dry dates first.',
  },
  {
    step: 'Step 02',
    title: 'Twist Blade Lid & Lock Base',
    detail:
      'Tighten the 6-leaf blade lid onto the jar, invert onto the 1200W base, and twist until the safety interlock engages.',
  },
  {
    step: 'Step 03',
    title: 'Blend Max 60 Seconds',
    detail:
      'Select Smart Blend, Power Blend, or Pulse. Keep continuous cycles within 60 seconds and let the motor cool between heavy batches.',
  },
  {
    step: 'Step 04',
    title: 'Clean Manually & Store Safely',
    detail:
      'Rinse jars and blades by hand after use—do not place jars or blades in a dishwasher. Store blade lids upside down with blades facing inside.',
  },
];

/**
 * V3ApplicationsAndUsage — Section 06:
 * Combines real verified cooking examples with official usage & cleaning instructions
 * matching Cüraa herobanner08 and herobanner09 guidelines.
 */
export const V3ApplicationsAndUsage: React.FC = () => {
  return (
    <section
      id="usage"
      aria-label="Everyday Cooking Applications, Usage and Cleaning"
      className="w-full bg-[#FAF7F4] py-14 sm:py-18 lg:py-24 font-v3-body border-b border-[#E5E5E5]"
    >
      <div className="w-full px-5 sm:px-8 lg:px-[70px] space-y-16 lg:space-y-20">
        {/* Part A: Everyday Cooking Applications */}
        <div>
          <div className="max-w-2xl mb-10">
            <h2 className="font-v3-display text-[32px] sm:text-[38px] lg:text-[42px] font-semibold text-[#141414] tracking-tight leading-[1.12]">
              From Smoothies to Chutneys
            </h2>
            <p className="mt-3 text-[16px] text-[#52525B] leading-[1.6]">
              Designed for everyday Indian recipes—from morning shakes and cold coffees to soaked idli batter and fresh wet chutneys.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {APPLICATIONS.map((app) => (
              <article key={app.title} className="flex flex-col">
                <div className="aspect-[4/3] w-full overflow-hidden rounded-[8px] border border-[#E5E5E5] bg-[#F8F6F2]">
                  <img
                    src={app.image}
                    alt={app.alt}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="mt-4">
                  <span className="text-[12.5px] font-semibold text-[#FF003C]">
                    {app.jar}
                  </span>
                  <h3 className="mt-1 font-v3-display text-[22px] font-semibold text-[#141414]">
                    {app.title}
                  </h3>
                  <p className="mt-1.5 text-[15px] text-[#52525B] leading-[1.55]">
                    {app.copy}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Part B: Official Step-by-Step Usage & Care Instructions */}
        <div className="pt-12 border-t border-[#E5E5E5]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="font-v3-display text-[28px] sm:text-[34px] font-semibold text-[#141414] tracking-tight leading-[1.15]">
                How to Use &amp; Care
              </h2>
              <p className="mt-2 text-[15px] text-[#52525B] max-w-2xl leading-[1.6]">
                Follow these official operating guidelines to maintain clear Tritan jars and long motor life.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-b border-[#E5E5E5] divide-y sm:divide-y-0 sm:divide-x divide-[#E5E5E5]">
            {USAGE_STEPS.map((item) => (
              <div key={item.step} className="py-6 sm:px-5 first:sm:pl-0 last:sm:pr-0">
                <span className="text-[12.5px] font-semibold uppercase tracking-wider text-[#FF003C]">
                  {item.step}
                </span>
                <h3 className="mt-1.5 font-v3-display text-[20px] font-semibold text-[#141414]">
                  {item.title}
                </h3>
                <p className="mt-2 text-[14px] text-[#52525B] leading-[1.6]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          {/* Official Do & Avoid Callout Strip */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4 text-[13.5px]">
            <div className="flex items-start gap-2.5 p-4 rounded-[6px] bg-[#F8F6F2] border border-[#E5E5E5] text-[#141414]">
              <CheckCircle2 className="h-4 w-4 text-[#16834B] shrink-0 mt-0.5" />
              <span>
                <strong>Recommended for wet blending:</strong> Soaked urad dal &amp; rice (idli/dosa batter), chutneys, seeded soft/soaked dates, and hard vegetables cut into chunks with a splash of water.
              </span>
            </div>
            <div className="flex items-start gap-2.5 p-4 rounded-[6px] bg-[#F8F6F2] border border-[#E5E5E5] text-[#141414]">
              <AlertCircle className="h-4 w-4 text-[#FF003C] shrink-0 mt-0.5" />
              <span>
                <strong>Important care rules:</strong> Avoid grinding dry spices (heat causes cosmetic Tritan jar fogging without affecting performance), never run empty or continuously past 60s, and wash manually rather than in dishwashers.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default V3ApplicationsAndUsage;
