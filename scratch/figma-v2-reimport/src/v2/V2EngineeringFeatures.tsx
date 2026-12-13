import React, { useState } from 'react';

interface FeatureGroup {
  id: string;
  tag: string;
  title: string;
  headline: string;
  description: string;
  features: string[];
  image: string;
}

export const V2EngineeringFeatures: React.FC = () => {
  const groups: FeatureGroup[] = [
    {
      id: 'drive',
      tag: 'GROUP 01 // MECHANICAL DRIVE',
      title: 'Drive & Durability',
      headline: 'Heavy-Duty Coupler & Impact Body',
      description: 'Traditional plastic gears melt under friction. BlendLab Pro 2.0 features precision metal-to-metal drive gears and reinforced internal mounting pads that absorb rotational shocks without cracking.',
      features: [
        'Zinc-Aluminum 9-Tooth Spline Coupler (Zero stripped teeth)',
        'Impact-Resistant Matte Polymer Chassis',
        'Direct-Drive Spindle with Zero Gear Lash'
      ],
      image: '/Images/herobanner03.webp'
    },
    {
      id: 'cooling',
      tag: 'GROUP 02 // THERMAL DYNAMICS',
      title: 'Cooling & Drainage',
      headline: 'Dual Directed Airflow & Spillage Hole',
      description: 'Directional vents draw cold ambient air across the stator coils while a dedicated drainage path safely routes liquid spills away from the electrical core during everyday cooking.',
      features: [
        'Dual Directed Cooling Vents prevent motor overheat',
        'Engineered Spillage Runoff Hole protects electricals',
        'Automatic Thermal Overload Protector'
      ],
      image: '/Images/herobanner04.webp'
    },
    {
      id: 'safety',
      tag: 'GROUP 03 // SAFETY & LOCKING',
      title: 'Safety Interlocks',
      headline: 'Hands-Free Twist Lock & Safety Sensor',
      description: 'No need to hold the jar lid down with a towel while blending. Twist-lock canisters lock firmly into the power base, and the smart safety sensor prevents motor activation until properly docked.',
      features: [
        'Jar Interlock Safety Sensor cuts power if unseated',
        'Hands-Free Twist Lock allows unattended blending',
        'Siliconized Spill-Proof Sip & Seal Lids'
      ],
      image: '/Images/herobanner07.webp'
    },
    {
      id: 'stability',
      tag: 'GROUP 04 // VIBRATION ISOLATION',
      title: 'Countertop Stability',
      headline: 'Suction Feet & Mounting Rubber Pads',
      description: 'High-torque blenders often walk across kitchen counters. Four industrial-grade silicone suction feet anchor the base securely to granite or quartz countertops even at 22,000 RPM.',
      features: [
        '4 High-Durometer Silicone Suction Feet (Zero walk)',
        'Internal Vibration-Absorbing Rubber Mounting Pads',
        'Low Center-of-Gravity Heavy Balanced Mass'
      ],
      image: '/Images/herobanner06.webp'
    }
  ];

  const [activeGroupId, setActiveGroupId] = useState<string>('drive');
  const activeGroup = groups.find(g => g.id === activeGroupId) || groups[0];

  return (
    <section id="features" className="bg-[#F7F3ED] py-20 sm:py-32 border-b border-[#E5E5E5] text-[#111111]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8">
        
        {/* Section Pre-title */}
        <div className="flex items-center gap-3 mb-6">
          <span className="w-10 h-[2px] bg-[#FF003C]" />
          <span className="font-mono text-xs uppercase tracking-widest text-[#666666] font-bold">
            06 // ENGINEERING DETAILS
          </span>
        </div>

        {/* Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 sm:mb-20">
          <div>
            <h2 className="font-anek text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-[#111111] leading-none">
              Engineering for<br />
              <span className="text-[#FF003C]">everyday life.</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#666666] max-w-xl font-manrope">
              Every small component is tuned for Indian kitchens: preventing countertop walking, eliminating burning smells, and protecting motors from accidental spills.
            </p>
          </div>

          {/* Group Switcher Tabs */}
          <div className="flex flex-wrap gap-2 self-start md:self-auto">
            {groups.map((grp) => (
              <button
                key={grp.id}
                onClick={() => setActiveGroupId(grp.id)}
                className={`px-4 py-2 rounded-lg text-xs font-mono font-bold tracking-wide transition-all ${
                  activeGroupId === grp.id
                    ? 'bg-[#111111] text-white shadow-xs'
                    : 'bg-white text-[#666666] hover:text-[#111111] border border-[#E5E5E5]'
                }`}
              >
                {grp.title}
              </button>
            ))}
          </div>
        </div>

        {/* Editorial Feature Showcase Spread */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-14 items-center bg-white rounded-2xl border border-[#E5E5E5] p-6 sm:p-12">
          
          {/* Left Text */}
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs font-mono font-bold text-[#FF003C] tracking-wider uppercase block">
              {activeGroup.tag}
            </span>
            <h3 className="font-anek text-3xl sm:text-4xl font-extrabold text-[#111111] leading-tight">
              {activeGroup.headline}
            </h3>
            <p className="text-sm sm:text-base text-[#666666] font-manrope leading-relaxed">
              {activeGroup.description}
            </p>

            <div className="space-y-3 pt-2">
              {activeGroup.features.map((feat, i) => (
                <div key={i} className="flex items-center gap-3 text-xs sm:text-sm font-manrope font-semibold text-[#111111]">
                  <span className="w-5 h-5 rounded-full bg-[#111111] text-white flex items-center justify-center text-[10px] shrink-0">✓</span>
                  <span>{feat}</span>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-[#E5E5E5] text-xs font-mono text-[#666666]">
              TESTED TO 15,000+ HIGH-LOAD CYCLES IN MUMBAI TEST LAB
            </div>
          </div>

          {/* Right Large Photography */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="aspect-square w-full max-w-md rounded-xl bg-[#F7F3ED] border border-[#E5E5E5] p-6 sm:p-10 flex items-center justify-center overflow-hidden group">
              <img
                src={activeGroup.image}
                alt={activeGroup.headline}
                className="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default V2EngineeringFeatures;
