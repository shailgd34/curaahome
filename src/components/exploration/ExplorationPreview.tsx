import React, { useState } from 'react';
import DirectionA from './DirectionA';
import DirectionB from './DirectionB';

export const ExplorationPreview: React.FC = () => {
  const [activeDirection, setActiveDirection] = useState<'a' | 'b'>('a');

  return (
    <div className="min-h-screen bg-neutral-100 flex flex-col font-body">
      {/* Visual Direction Selector Bar */}
      <div className="sticky top-0 z-50 w-full bg-carbon text-white border-b border-neutral-800 px-6 py-4 flex items-center justify-between shadow-md">
        <div className="flex items-center gap-3">
          <span className="font-display text-[18px] font-bold tracking-tight text-white">
            Cüraa Visual Exploration
          </span>
          <span className="text-neutral-400 text-[13px] hidden sm:inline">
            | Phase 06 & 08 Redesign Exploration
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveDirection('a')}
            className={`px-4 py-1.5 rounded-full text-[13px] font-semibold transition-all ${
              activeDirection === 'a'
                ? 'bg-brand text-white'
                : 'bg-neutral-800 text-neutral-300 hover:text-white'
            }`}
          >
            Direction A: Minimal Editorial
          </button>
          <button
            type="button"
            onClick={() => setActiveDirection('b')}
            className={`px-4 py-1.5 rounded-full text-[13px] font-semibold transition-all ${
              activeDirection === 'b'
                ? 'bg-brand text-white'
                : 'bg-neutral-800 text-neutral-300 hover:text-white'
            }`}
          >
            Direction B: Bold Brand-Led
          </button>
        </div>
      </div>

      {/* Exploration View */}
      <main className="flex-1">
        {activeDirection === 'a' ? (
          <div>
            <div className="bg-neutral-900 text-neutral-300 py-3 px-6 text-center text-[12px] font-mono tracking-wider border-b border-neutral-800">
              DIRECTION A: MINIMAL EDITORIAL (12-COL ASYMMETRIC REVIEWS • CHARCOAL MARQUEE • ALL-RED OPEN FOOTER)
            </div>
            <DirectionA />
          </div>
        ) : (
          <div>
            <div className="bg-neutral-900 text-neutral-300 py-3 px-6 text-center text-[12px] font-mono tracking-wider border-b border-neutral-800">
              DIRECTION B: BOLD BRAND-LED (WARM IVORY ASYMMETRIC REVIEWS • CHARCOAL MARQUEE • ALL-RED ASYMMETRIC FOOTER)
            </div>
            <DirectionB />
          </div>
        )}
      </main>
    </div>
  );
};

export default ExplorationPreview;
