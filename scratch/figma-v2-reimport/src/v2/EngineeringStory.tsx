import React from 'react';

export interface EngineeringMacroItem {
  title: string;
  subtitle: string;
  description: string;
  image: string;
}

export interface EngineeringChapterData {
  id: string;
  category: 'durability' | 'safety' | 'stability';
  title: string;
  items: EngineeringMacroItem[];
}

export const ENGINEERING_DATA: EngineeringChapterData[] = [
  {
    id: 'durability',
    category: 'durability',
    title: 'Durability Architecture',
    items: [
      {
        title: 'Heavy-Duty Metal Coupler',
        subtitle: 'Zero-Wear Rotational Torque',
        description: 'Hardened metal-to-metal teeth provide slip-free rotational torque transmission directly from motor shaft to blade base.',
        image: '/assets/version02/cinematic/feature-coupler.webp',
      },
      {
        title: 'Mounting Rubber Pads',
        subtitle: 'Elastomeric Dampening',
        description: 'High-density elastomeric dampers absorb acoustic vibration, prevent mechanical fatigue, and maintain precision motor alignment.',
        image: '/assets/version02/cinematic/feature-pads.webp',
      },
    ],
  },
  {
    id: 'safety',
    category: 'safety',
    title: 'Safety Engineering',
    items: [
      {
        title: 'Dual Safety Lock System',
        subtitle: 'Micro-Switch Interlock',
        description: 'Magnetic micro-switch sensor prevents motor startup until the jar is securely rotated into correct alignment.',
        image: '/assets/version02/cinematic/feature-lock.webp',
      },
      {
        title: 'Liquid Spillage Drainage Hole',
        subtitle: 'Stator Bypass Route',
        description: 'Engineered drainage port safely routes accidental liquid overflow away from the copper stator windings.',
        image: '/assets/version02/cinematic/feature-spillage.webp',
      },
      {
        title: 'Hands-Free Operation',
        subtitle: 'Dynamic Balance',
        description: 'Secure mechanical interlocking and balanced low-center-of-gravity allow safe hands-free blending without holding the lid.',
        image: '/assets/version02/cinematic/feature-hands-free.webp',
      },
    ],
  },
  {
    id: 'stability',
    category: 'stability',
    title: 'Stability & Thermal Flow',
    items: [
      {
        title: 'Industrial Suction Feet',
        subtitle: 'Countertop Locking Grip',
        description: 'High-vacuum anti-skid suction cups lock the blender firmly onto smooth kitchen surfaces during peak 22,000 RPM bursts.',
        image: '/assets/version02/cinematic/feature-suction.webp',
      },
      {
        title: 'Smart Cooling Airflow Vents',
        subtitle: 'Active Motor Ventilation',
        description: 'Aerodynamic directional vents channel cool intake air directly over the copper motor windings during sustained blending.',
        image: '/assets/version02/cinematic/feature-cooling.webp',
      },
      {
        title: 'Bottom Exhaust Chamber',
        subtitle: 'Thermal Dissipation Channel',
        description: 'Underbody high-flow exhaust channel expels hot air safely out the base to prevent heat build-up.',
        image: '/assets/version02/cinematic/feature-bottom-vent.webp',
      },
    ],
  },
];

export const EngineeringStory: React.FC<{ activeChapter?: number }> = ({ activeChapter = 0 }) => {
  const chapter = ENGINEERING_DATA[activeChapter] || ENGINEERING_DATA[0];

  return (
    <div className="flex flex-col gap-4">
      <span className="font-mono text-xs uppercase tracking-widest text-[#FF003C]">
        {chapter.title}
      </span>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {chapter.items.map((item) => (
          <div key={item.title} className="p-4 rounded-xl bg-white border border-[#E5E5E5]">
            <h4 className="font-clash font-semibold text-lg text-[#141414] mb-1">{item.title}</h4>
            <p className="font-sans text-xs text-[#71717A] leading-relaxed">{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EngineeringStory;
