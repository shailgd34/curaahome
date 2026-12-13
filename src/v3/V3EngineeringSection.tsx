import React from 'react';

const ENGINEERING_FEATURES = [
  {
    title: '1200W Pure Copper Motor',
    benefit:
      'Delivers 22,000 RPM high-torque drive to blend thick soaked dal batters and frozen fruit without stalling.',
    image: '/Images/Exploded Red-and-Black Blender Assembly.png',
    alt: 'Internal copper winding motor architecture',
  },
  {
    title: '4 Digital Control Presets',
    benefit:
      'Illuminated digital timer with ON/OFF, Smart Blend, Pulse Blend, and Power Blend for consistent results.',
    image: '/Images/blender-control-panel.png',
    alt: 'Digital timer control panel',
  },
  {
    title: 'Laser-Hardened 6-Leaf Blades',
    benefit:
      'Multi-angle SUS304 stainless steel blades pull ingredients downward into a continuous vortex.',
    image: '/Images/six-blade-assembly.png',
    alt: 'Six-blade SUS304 stainless steel assembly',
  },
  {
    title: 'Smart Cooling Vents',
    benefit:
      'Directional airflow vents dissipate motor heat across back-to-back daily kitchen batches.',
    image: '/Images/smart-cooling-vents.png',
    alt: 'Dual cooling vent airflow openings',
  },
  {
    title: 'Heavy-Duty Metal Coupler & Pads',
    benefit:
      'Reinforced metal drive coupling paired with rubber mounting pads reduces wear and dampens motor noise.',
    image: '/Images/heavy-duty-coupler.png',
    alt: 'Heavy-duty reinforced drive coupler',
  },
  {
    title: 'Safety Interlock & Suction Feet',
    benefit:
      'Runs only when the jar is twisted securely into lock position while vacuum suction feet keep the base steady.',
    image: '/Images/safety-lock.png',
    alt: 'Safety interlock switch and suction base grip',
  },
];

/**
 * V3EngineeringSection — Section 05: "Built for Better Performance"
 * Consolidates motor, blade, cooling, stability, and safety hardware details
 * into one scannable visual layout instead of repetitive carousels.
 */
export const V3EngineeringSection: React.FC = () => {
  return (
    <section
      id="engineering"
      aria-label="Engineering, Performance and Safety"
      className="w-full bg-[#F8F6F2] py-14 sm:py-18 lg:py-24 font-v3-body border-b border-[#E5E5E5]"
    >
      <div className="w-full px-5 sm:px-8 lg:px-[70px]">
        <div className="max-w-2xl mb-10">
          <h2 className="font-v3-display text-[32px] sm:text-[38px] lg:text-[42px] font-semibold text-[#141414] tracking-tight leading-[1.12]">
            Built for Better Performance
          </h2>
          <p className="mt-3 text-[16px] text-[#52525B] leading-[1.6]">
            Engineered with pure copper windings, thermal airflow cooling, safety interlocks, and countertop stability features.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Central Exploded Architecture Image */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 bg-white rounded-[8px] border border-[#E5E5E5] p-6 sm:p-8 flex flex-col items-center justify-center">
            <img
              src="/Images/Exploded Red-and-Black Blender Assembly.png"
              alt="Exploded engineering view of BlendLab Pro 2.0 showing Tritan jar, 6-leaf blade lid, coupler, cooling housing and 1200W copper motor"
              className="w-full max-h-[460px] object-contain"
              loading="lazy"
            />
            <p className="mt-4 pt-3 border-t border-[#E5E5E5] w-full text-center text-[13px] text-[#52525B]">
              1200W Peak Output · Reinforced Coupler · Thermal Overload Protection · Built-in Spillage Drainage Hole
            </p>
          </div>

          {/* Right: Open Hairline Feature List with Close-Up Hardware Photography */}
          <div className="lg:col-span-7 divide-y divide-[#E5E5E5] border-t border-b border-[#E5E5E5]">
            {ENGINEERING_FEATURES.map((feat) => (
              <div
                key={feat.title}
                className="py-5 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6"
              >
                <div className="h-20 w-20 sm:h-24 sm:w-24 rounded-[6px] border border-[#E5E5E5] bg-white p-1.5 shrink-0 flex items-center justify-center">
                  <img
                    src={feat.image}
                    alt={feat.alt}
                    className="h-full w-full object-contain"
                    loading="lazy"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-v3-display text-[20px] sm:text-[22px] font-semibold text-[#141414] leading-snug">
                    {feat.title}
                  </h3>
                  <p className="mt-1 text-[15px] text-[#52525B] leading-[1.55]">
                    {feat.benefit}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default V3EngineeringSection;
