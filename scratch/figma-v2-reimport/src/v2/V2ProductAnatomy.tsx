import React, { useState } from 'react';
import { Layers, ShieldCheck } from 'lucide-react';

interface AnatomyPart {
  id: string;
  name: string;
  tag: string;
  headline: string;
  description: string;
  spec: string;
  topPct: number;
  leftPct: number;
  image: string;
}

export const V2ProductAnatomy: React.FC = () => {
  const parts: AnatomyPart[] = [
    {
      id: 'jar',
      name: '1000ml Tritan™ Canister',
      tag: 'ZONE 01 // VESSEL',
      headline: 'Shatterproof Tritan™ with Vortex Ribs',
      description: 'Engineered from Eastman Tritan™ copolyester that withstands high-velocity impacts from hard ice and turmeric roots. Features 4 interior vortex deflector ribs that continuously push ingredients back into the blade path.',
      spec: '100% BPA-Free • Dishwasher Safe • Impact Resistant',
      topPct: 24,
      leftPct: 50,
      image: '/Images/tall-jar-70b555ef2a95c527.webp'
    },
    {
      id: 'blades',
      name: 'SUS304 Laser Vortex Blades',
      tag: 'ZONE 02 // BLADE ASSEMBLY',
      headline: '6-Leaf Surgical Steel Extraction System',
      description: 'Laser-tempered grade 304 stainless steel arranged in three opposing angles: two serrated crushing wings, two horizontal cutting bevels, and two downforce vortex fins that pulverize seeds at cellular levels.',
      spec: 'Rockwell C58 Hardness • 0.8mm Thickness • Micro-Serrated',
      topPct: 44,
      leftPct: 52,
      image: '/Images/herobanner05.webp'
    },
    {
      id: 'coupler',
      name: 'All-Metal Spline Coupler',
      tag: 'ZONE 03 // DRIVE LINKAGE',
      headline: 'High-Tensile Zinc-Aluminum Coupling',
      description: 'Direct-drive metal-to-metal teeth replace weak plastic clutches. Seamlessly transfers 1200W peak motor output into the blade spindle with zero tooth shearing or slippage under maximum jar resistance.',
      spec: '9-Tooth Spline • Zero Backlash • Self-Aligning Drive',
      topPct: 56,
      leftPct: 48,
      image: '/Images/herobanner03.webp'
    },
    {
      id: 'motor',
      name: '1200W Pure Copper Motor',
      tag: 'ZONE 04 // PROPULSION',
      headline: 'Heavy-Duty Copper Induction Core',
      description: 'Precision-balanced copper rotor and stator with Class F thermal insulation. Delivers continuous commercial torque without stalling, even when grinding sticky fermented idli batter or dense fibrous roots.',
      spec: '1200W Peak • 22,000 RPM • Dual Sealed Ball Bearings',
      topPct: 70,
      leftPct: 50,
      image: '/Images/herobanner02.webp'
    },
    {
      id: 'cooling',
      name: 'Aerodynamic Thermal Vents',
      tag: 'ZONE 05 // BASE & COOLING',
      headline: 'Dual Directed Airflow Base with Silicone Feet',
      description: 'High-volume intake vents pull cold ambient air through the stator coils and exhaust heated air horizontally away from the countertop. 4 high-durometer suction feet eliminate blender walking during heavy pulverizing.',
      spec: 'Thermal Overload Protection • Zero Walk Base • Noise Damping',
      topPct: 88,
      leftPct: 50,
      image: '/Images/herobanner04.webp'
    }
  ];

  const [activePartId, setActivePartId] = useState<string>('motor');
  const activePart = parts.find(p => p.id === activePartId) || parts[3];

  return (
    <section id="anatomy" className="bg-[#FFFFFF] py-20 sm:py-32 border-b border-[#E5E5E5] text-[#111111]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        
        {/* Section Pre-title */}
        <div className="flex items-center gap-3 mb-6">
          <span className="w-10 h-[2px] bg-[#FF003C]" />
          <span className="font-mono text-xs uppercase tracking-widest text-[#71717A] font-bold">
            02 // INTERACTIVE DISASSEMBLY
          </span>
        </div>

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <h2 className="font-clash text-4xl sm:text-6xl font-bold tracking-tight text-[#111111] leading-none">
              Good things inside.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#71717A] max-w-xl font-body">
              Click any component hotspot below to inspect the surgical materials, precision clearances, and commercial-grade engineering built into every unit.
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs font-mono text-[#71717A] bg-[#F4F0E8] px-4 py-2 rounded-full border border-[#E5E5E5] self-start md:self-auto">
            <Layers className="w-4 h-4 text-[#FF003C]" />
            <span>5 INTERACTIVE SUBSYSTEMS</span>
          </div>
        </div>

        {/* 2-Column Interactive Anatomy Canvas */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-14 items-center">
          
          {/* Left: Interactive Diagram Stage with Hotspots */}
          <div className="lg:col-span-7 bg-[#F4F0E8] rounded-2xl border border-[#E5E5E5] p-6 sm:p-12 relative overflow-hidden flex items-center justify-center min-h-[500px] sm:min-h-[620px]">
            {/* Background Grid Lines */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

            {/* Central Blender Full Cutout */}
            <div className="relative w-64 sm:w-80 h-[460px] sm:h-[560px] flex items-center justify-center">
              <img
                src="/Images/herobanner01.webp"
                alt="BlendLab Pro 2.0 Anatomy"
                className="w-full h-full object-contain mix-blend-multiply select-none pointer-events-none drop-shadow-xl"
              />

              {/* Hotspot Markers */}
              {parts.map((part) => {
                const isActive = activePartId === part.id;
                return (
                  <button
                    key={part.id}
                    onClick={() => setActivePartId(part.id)}
                    style={{ top: `${part.topPct}%`, left: `${part.leftPct}%` }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 group z-20 transition-all ${
                      isActive ? 'scale-125' : 'hover:scale-110'
                    }`}
                    aria-label={`Inspect ${part.name}`}
                  >
                    {/* Pulsing ring when active */}
                    {isActive && (
                      <span className="absolute -inset-2 rounded-full bg-[#FF003C]/30 animate-ping" />
                    )}
                    <span
                      className={`relative w-8 h-8 rounded-full border-2 flex items-center justify-center font-mono text-xs font-bold transition-all shadow-md ${
                        isActive
                          ? 'bg-[#FF003C] border-white text-white shadow-[#FF003C]/40'
                          : 'bg-[#111111] border-white text-white group-hover:bg-[#FF003C]'
                      }`}
                    >
                      {part.id === 'jar' && '01'}
                      {part.id === 'blades' && '02'}
                      {part.id === 'coupler' && '03'}
                      {part.id === 'motor' && '04'}
                      {part.id === 'cooling' && '05'}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Instruction Callout */}
            <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-xs px-3.5 py-1.5 rounded-full text-[11px] font-mono text-[#71717A] border border-[#E5E5E5] flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#FF003C]" />
              <span>CLICK NUMBERS TO INSPECT ARCHITECTURE</span>
            </div>
          </div>

          {/* Right: Technical Inspector Card */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Selector Pills */}
            <div className="flex flex-wrap gap-2 pb-2 border-b border-[#E5E5E5]">
              {parts.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setActivePartId(p.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all ${
                    activePartId === p.id
                      ? 'bg-[#111111] text-white'
                      : 'bg-[#F4F0E8] text-[#71717A] hover:text-[#111111] hover:bg-neutral-200'
                  }`}
                >
                  {p.name.split(' ')[0]}
                </button>
              ))}
            </div>

            {/* Active Part Detail Card */}
            <div className="bg-[#F4F0E8] rounded-2xl border border-[#E5E5E5] p-6 sm:p-8 space-y-6">
              <div>
                <span className="text-xs font-mono font-bold text-[#FF003C] tracking-wider uppercase block mb-1">
                  {activePart.tag}
                </span>
                <h3 className="font-clash text-2xl sm:text-3xl font-bold text-[#111111] leading-tight">
                  {activePart.headline}
                </h3>
              </div>

              {/* Close-up Macro Photo Preview */}
              <div className="aspect-16/9 rounded-xl overflow-hidden bg-white border border-[#E5E5E5] p-4 flex items-center justify-center">
                <img
                  src={activePart.image}
                  alt={activePart.name}
                  className="w-full h-full object-contain mix-blend-multiply transition-transform duration-300 hover:scale-105"
                />
              </div>

              <p className="text-sm text-[#71717A] font-body leading-relaxed">
                {activePart.description}
              </p>

              <div className="p-4 rounded-xl bg-white border border-[#E5E5E5] flex items-center gap-3">
                <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
                <span className="font-mono text-xs font-bold text-[#111111]">
                  {activePart.spec}
                </span>
              </div>
            </div>

            {/* Quick Summary Pill */}
            <div className="flex items-center justify-between text-xs font-mono text-[#71717A] px-2">
              <span>DESIGNED FOR 10+ YEARS DAILY USE</span>
              <span className="text-[#FF003C] font-bold">100% MODULAR REPAIRABLE</span>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default V2ProductAnatomy;
