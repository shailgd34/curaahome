import React, { useState } from 'react';
import { ShieldCheck } from 'lucide-react';

interface ComponentHotspot {
  id: string;
  name: string;
  subhead: string;
  description: string;
  topPct: number;
  leftPct: number;
  spec: string;
  closeUpImage: string;
}

export const V2InteractiveAnatomy: React.FC = () => {
  const components: ComponentHotspot[] = [
    {
      id: 'sipper-lid',
      name: 'Sipper Lid',
      subhead: 'Spill-Proof Flip Cap',
      description: 'Medical-grade silicone gasket ensures 100% leak resistance when transporting fresh shakes in gym bags or car cup holders.',
      topPct: 15,
      leftPct: 50,
      spec: 'BPA-Free • Integrated Carry Loop',
      closeUpImage: '/Images/herobanner07.webp'
    },
    {
      id: 'tall-jar',
      name: 'Tall Blending Jar',
      subhead: '1000ml Tritan™ Canister',
      description: 'Shatterproof Eastman Tritan™ copolyester engineered with four interior vortex deflector ribs to push ingredients downward continuously.',
      topPct: 30,
      leftPct: 48,
      spec: '1000ml Capacity • Impact Resistant',
      closeUpImage: '/Images/tall-jar-70b555ef2a95c527.webp'
    },
    {
      id: 'short-jar',
      name: 'Short Blending Jar',
      subhead: '700ml Heavy Grinding Jar',
      description: 'Compact high-torque canister designed for dense pastes, ginger-garlic purees, and stone-ground Indian dry masalas.',
      topPct: 45,
      leftPct: 53,
      spec: '700ml Capacity • Odor & Stain Resistant',
      closeUpImage: '/Images/imgi_250_12-1-da37321cc41f2cd9.webp'
    },
    {
      id: 'blades',
      name: 'Stainless Steel Blades',
      subhead: 'SUS304 6-Leaf Vortex Head',
      description: 'Laser-tempered surgical steel head with opposing crushing wings, cutting bevels, and suction fins.',
      topPct: 58,
      leftPct: 47,
      spec: 'Rockwell C58 • Micro-Serrated Wings',
      closeUpImage: '/Images/version02/Blender Blade Assembly in Motion.gif'
    },
    {
      id: 'storage-lid',
      name: 'Storage Lid',
      subhead: 'Airtight Freshness Seal',
      description: 'Threaded screw cap with hermetic sealing to store fresh ground chutneys and dosa batter in the refrigerator for up to 7 days.',
      topPct: 70,
      leftPct: 55,
      spec: 'Food-Grade Silicone Seal • Odor Block',
      closeUpImage: '/Images/herobanner06.webp'
    },
    {
      id: 'power-base',
      name: 'Power Base',
      subhead: '1200W Copper Motor Station',
      description: 'Heavy matte housing with pure copper stator, zinc-alloy drive coupler, dual cooling vents, and silicone anti-walk suction feet.',
      topPct: 85,
      leftPct: 50,
      spec: '1200W Peak • Dual Airflow Vents • 3.85kg Mass',
      closeUpImage: '/Images/version02/Transparent Blender Motor Assembly-3.png'
    }
  ];

  const [selectedId, setSelectedId] = useState<string>('power-base');
  const activeComp = components.find(c => c.id === selectedId) || components[5];

  return (
    <section id="anatomy" className="bg-[#F7F3ED] py-20 sm:py-32 border-b border-[#E5E5E5] text-[#111111]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8">
        
        {/* Section Pre-title */}
        <div className="flex items-center gap-3 mb-6">
          <span className="w-10 h-[2px] bg-[#FF003C]" />
          <span className="font-mono text-xs uppercase tracking-widest text-[#666666] font-bold">
            04 // EXPLODED ARCHITECTURE
          </span>
        </div>

        {/* Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div>
            <h2 className="font-anek text-4xl sm:text-6xl font-extrabold tracking-tight text-[#111111] leading-none">
              Good things inside.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#666666] max-w-xl font-manrope">
              Select any component hotspot below to inspect the surgical materials, tolerances, and everyday kitchen utility.
            </p>
          </div>
          <span className="text-xs font-mono font-bold text-[#FF003C] px-3 py-1.5 rounded bg-[#FFF1F3] border border-[#FFE1E6] self-start md:self-auto">
            6 MODULAR SUBSYSTEMS
          </span>
        </div>

        {/* 2-Column Interactive Canvas */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-14 items-center">
          
          {/* Left: Product Centerpiece with Hotspots */}
          <div className="lg:col-span-7 bg-white rounded-xl border border-[#E5E5E5] p-6 sm:p-10 relative overflow-hidden flex items-center justify-center min-h-[480px] sm:min-h-[580px]">
            {/* Architectural Grid Lines */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000005_1px,transparent_1px),linear-gradient(to_bottom,#00000005_1px,transparent_1px)] bg-[size:28px_28px] pointer-events-none" />

            {/* Central Product Image */}
            <div className="relative w-64 sm:w-76 h-[420px] sm:h-[500px] flex items-center justify-center">
              <img
                src="/Images/herobanner01.webp"
                alt="Cüraa BlendLab Pro 2.0 Complete Assembly"
                className="w-full h-full object-contain mix-blend-multiply select-none pointer-events-none"
              />

              {/* Hotspot Markers */}
              {components.map((c, i) => {
                const isActive = selectedId === c.id;
                return (
                  <button
                    key={c.id}
                    onClick={() => setSelectedId(c.id)}
                    style={{ top: `${c.topPct}%`, left: `${c.leftPct}%` }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 group z-20 transition-all ${
                      isActive ? 'scale-125' : 'hover:scale-110'
                    }`}
                    aria-label={`Inspect ${c.name}`}
                  >
                    {isActive && (
                      <span className="absolute -inset-2 rounded-full bg-[#FF003C]/30 animate-ping" />
                    )}
                    <span
                      className={`relative w-7 h-7 rounded-full border-2 flex items-center justify-center font-mono text-[11px] font-bold transition-all shadow-sm ${
                        isActive
                          ? 'bg-[#FF003C] border-white text-white'
                          : 'bg-[#111111] border-white text-white group-hover:bg-[#FF003C]'
                      }`}
                    >
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="absolute bottom-4 left-4 bg-[#F7F3ED] px-3 py-1.5 rounded text-[11px] font-mono text-[#666666] border border-[#E5E5E5]">
              CLICK PINS 01–06 TO EXPLORE
            </div>
          </div>

          {/* Right: Technical Inspector Panel */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Quick Component Tabs */}
            <div className="flex flex-wrap gap-2 pb-2 border-b border-[#E5E5E5]">
              {components.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setSelectedId(c.id)}
                  className={`px-3 py-1.5 rounded-md text-xs font-mono font-bold transition-all ${
                    selectedId === c.id
                      ? 'bg-[#111111] text-white'
                      : 'bg-white text-[#666666] hover:text-[#111111] border border-[#E5E5E5]'
                  }`}
                >
                  {c.name}
                </button>
              ))}
            </div>

            {/* Selected Component Card */}
            <div className="bg-white rounded-xl border border-[#E5E5E5] p-6 sm:p-8 space-y-5">
              <div>
                <span className="text-xs font-mono font-bold text-[#FF003C] uppercase tracking-wider block mb-1">
                  {activeComp.subhead}
                </span>
                <h3 className="font-anek text-2xl sm:text-3xl font-extrabold text-[#111111] leading-tight">
                  {activeComp.name}
                </h3>
              </div>

              {/* Close-up Macro Photo Preview */}
              <div className="aspect-16/10 rounded-lg overflow-hidden bg-[#F7F3ED] border border-[#E5E5E5] p-3 flex items-center justify-center">
                <img
                  src={activeComp.closeUpImage}
                  alt={activeComp.name}
                  className="w-full h-full object-contain mix-blend-multiply"
                />
              </div>

              <p className="text-sm text-[#666666] font-manrope leading-relaxed">
                {activeComp.description}
              </p>

              <div className="p-3.5 rounded-lg bg-[#F7F3ED] border border-[#E5E5E5] flex items-center gap-3">
                <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
                <span className="font-mono text-xs font-bold text-[#111111]">
                  {activeComp.spec}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs font-mono text-[#666666] px-1">
              <span>FOOD-GRADE CERTIFIED</span>
              <span className="text-[#FF003C] font-bold">100% DISHWASHER SAFE</span>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default V2InteractiveAnatomy;
