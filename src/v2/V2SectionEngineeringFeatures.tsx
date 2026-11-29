import React from 'react';
import { Shield, Zap, Lock, Wind, Gauge, Anchor, Timer, RefreshCw } from 'lucide-react';

export const V2SectionEngineeringFeatures: React.FC = () => {
  const engineeringPoints = [
    {
      num: '01',
      title: 'Motor & Blade Assembly',
      desc: '1200W pure copper stator paired with SUS304 6-leaf vortex blades designed to pull ingredients down and eliminate unblended chunks.',
      icon: Zap,
    },
    {
      num: '02',
      title: 'Heavy-Duty Metal Coupler',
      desc: 'Precision zinc-aluminum drive spline provides a direct metal-to-metal connection that will not strip or melt under heavy load.',
      icon: Anchor,
    },
    {
      num: '03',
      title: 'Smart, Pulse & Power Blend Modes',
      desc: 'Three digital touch controls: automated smart sequence, manual pulse for coarse textures, and continuous power blend.',
      icon: RefreshCw,
    },
    {
      num: '04',
      title: 'LED Countdown Timer',
      desc: 'Digital display gives precise visual feedback on remaining cycle time for repeatable culinary textures.',
      icon: Timer,
    },
    {
      num: '05',
      title: 'Hands-Free Twist Lock & Safety Sensor',
      desc: 'Twist-and-lock canister lets you blend unattended. An intelligent safety sensor cuts power immediately if the jar is unseated.',
      icon: Lock,
    },
    {
      num: '06',
      title: 'Precision Airtight Sealing',
      desc: 'Food-grade silicone gaskets ensure leak-free operation during high-speed extraction and safe refrigerator storage.',
      icon: Shield,
    },
    {
      num: '07',
      title: 'Cooling Vents & Spillage Hole',
      desc: 'Direct bottom airflow channels dissipate stator heat, while a dedicated drainage hole routes liquid spills away from the motor.',
      icon: Wind,
    },
    {
      num: '08',
      title: 'Suction Feet & Mounting Rubber Pads',
      desc: 'Four high-grip silicone suction feet and internal dampening rubber pads absorb vibration and keep the machine anchored on counters.',
      icon: Gauge,
    },
  ];

  return (
    <section id="features" className="bg-[#FFFFFF] py-20 lg:py-28 border-b border-[#E5E5E5] text-[#111111]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8">
        
        {/* Section Heading */}
        <div className="max-w-2xl mb-14">
          <span className="font-heading font-bold text-xs uppercase tracking-widest text-[#FF003C] block mb-2">
            Engineering Specifications
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#111111] leading-tight">
            Product Engineering &amp; Features
          </h2>
          <p className="font-body text-base text-[#666666] mt-3 leading-relaxed">
            Every component is engineered for high torque, countertop stability, and effortless everyday cooking.
          </p>
        </div>

        {/* 2-Column Balanced Architecture */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Left Column: Large Original Exploded Anatomy Image */}
          <div className="lg:col-span-5 bg-[#F7F3ED] border border-[#E5E5E5] rounded-[10px] p-6 lg:p-8 flex items-center justify-center">
            <div className="relative w-full aspect-[4/5] max-w-[420px]">
              <img
                src="/Images/version02/Exploded Blender Assembly and Accessories-2.png"
                alt="Exploded view of Cüraa BlendLab Pro 2.0 components and accessories"
                className="w-full h-full object-contain select-none"
              />
            </div>
          </div>

          {/* Right Column: Clearly Organized Features Grid (All Visible without Sliders) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-7">
            {engineeringPoints.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.num} className="flex items-start gap-3.5">
                  <span className="font-heading font-bold text-xs text-[#FF003C] bg-[#FF003C]/10 px-2 py-1 rounded-[4px] shrink-0 mt-0.5 flex items-center gap-1">
                    <Icon className="h-3 w-3 text-[#FF003C]" />
                    <span>{item.num}</span>
                  </span>
                  <div>
                    <h3 className="font-heading font-bold text-base text-[#111111] leading-snug">
                      {item.title}
                    </h3>
                    <p className="font-body text-xs text-[#666666] mt-1.5 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};

export default V2SectionEngineeringFeatures;
