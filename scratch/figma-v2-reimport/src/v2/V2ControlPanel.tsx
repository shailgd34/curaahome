import React, { useState, useEffect } from 'react';
import { Play } from 'lucide-react';

interface BlendMode {
  id: string;
  name: string;
  duration: number;
  description: string;
  bestFor: string;
  rpm: string;
}

export const V2ControlPanel: React.FC = () => {
  const modes: BlendMode[] = [
    {
      id: 'smart',
      name: 'Smart Blend',
      duration: 60,
      description: 'Automated speed-ramping sequence: pulses for 5 seconds to crush large chunks, pauses for 2 seconds to let ingredients settle, then ramps to maximum 22,000 RPM for silky emulsification.',
      bestFor: 'Whole fruit smoothies, almond milk, frozen berry purees, and green detox shakes.',
      rpm: '0 – 22,000 RPM (Automated Curve)'
    },
    {
      id: 'pulse',
      name: 'Pulse Blend',
      duration: 15,
      description: 'Micro-second tactile burst control. Motor engages instantly upon press and cuts power the millisecond you release. Gives you complete control over coarse vs fine textures.',
      bestFor: 'Coarse salsa, chopped onions, crushing raw ice for cocktails, and cracked pepper.',
      rpm: 'Instant 22,000 RPM Bursts'
    },
    {
      id: 'power',
      name: 'Power Blend',
      duration: 45,
      description: 'Continuous peak torque output. Bypasses speed curves and locks into maximum horsepower to pulverize rock-hard dried turmeric roots, roasted coffee beans, and dense urad dal.',
      bestFor: 'Hard turmeric grinding, fermented idli-dosa batter, garam masala, and nut butters.',
      rpm: 'Constant 22,000 RPM'
    },
    {
      id: 'power-off',
      name: 'Standby / Off',
      duration: 0,
      description: 'Safety interlock state. Power cuts to the motor whenever jar is unseated or during thermal safety cooldown.',
      bestFor: 'Docking and unlocking canisters safely.',
      rpm: '0 RPM'
    }
  ];

  const [activeModeId, setActiveModeId] = useState<string>('smart');
  const [timerSeconds, setTimerSeconds] = useState<number>(60);
  const [isRunning, setIsRunning] = useState<boolean>(false);

  const activeMode = modes.find(m => m.id === activeModeId) || modes[0];

  useEffect(() => {
    setTimerSeconds(activeMode.duration);
    setIsRunning(false);
  }, [activeModeId, activeMode.duration]);

  useEffect(() => {
    let interval: any = null;
    if (isRunning && timerSeconds > 0) {
      interval = setInterval(() => {
        setTimerSeconds(prev => prev - 1);
      }, 1000);
    } else if (timerSeconds === 0) {
      setIsRunning(false);
    }
    return () => clearInterval(interval);
  }, [isRunning, timerSeconds]);

  const toggleRun = () => {
    if (timerSeconds === 0) {
      setTimerSeconds(activeMode.duration);
    }
    setIsRunning(!isRunning);
  };

  return (
    <section id="controls" className="bg-[#FFFFFF] py-20 sm:py-32 border-b border-[#E5E5E5] text-[#111111]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8">
        
        {/* Section Pre-title */}
        <div className="flex items-center gap-3 mb-6">
          <span className="w-10 h-[2px] bg-[#FF003C]" />
          <span className="font-mono text-xs uppercase tracking-widest text-[#666666] font-bold">
            05 // INTUITIVE INTERFACE
          </span>
        </div>

        {/* Heading */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14 sm:mb-20">
          <div className="lg:col-span-8">
            <h2 className="font-anek text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-[#111111] leading-[0.92]">
              Power at<br />
              <span className="text-[#FF003C]">your fingertips.</span>
            </h2>
          </div>
          <div className="lg:col-span-4">
            <p className="font-manrope text-sm sm:text-base text-[#666666] leading-relaxed">
              No complicated multi-button menus or confusing digital programs. Four tactile, backlit controls tuned for real kitchen tasks.
            </p>
          </div>
        </div>

        {/* 2-Column Interactive Simulator */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-14 items-center">
          
          {/* Left: The Virtual Dial / Control Station */}
          <div className="lg:col-span-6 bg-[#111111] text-white rounded-2xl p-8 sm:p-12 relative overflow-hidden flex flex-col justify-between shadow-2xl">
            {/* LED Countdown Display */}
            <div className="flex items-center justify-between border-b border-white/10 pb-6 mb-8">
              <div>
                <span className="text-[10px] font-mono tracking-widest text-neutral-400 uppercase block">
                  DIGITAL VORTEX TIMER
                </span>
                <span className="font-mono text-xs text-[#FF003C] font-bold">
                  {isRunning ? '● RUNNING CYCLE' : '○ STANDBY'}
                </span>
              </div>

              {/* Digital LED Timer */}
              <div className="bg-black/80 border border-white/15 px-5 py-2.5 rounded-lg font-mono text-3xl sm:text-4xl font-bold tracking-widest text-[#FF003C] shadow-inner">
                {String(Math.floor(timerSeconds / 60)).padStart(2, '0')}:{String(timerSeconds % 60).padStart(2, '0')}
              </div>
            </div>

            {/* Simulated 4 Controls on the Base */}
            <div className="space-y-4 my-6">
              <span className="text-xs font-mono text-neutral-400 block mb-2">
                SELECT OPERATING MODE TO TEST:
              </span>

              <div className="grid grid-cols-2 gap-3">
                {modes.map((mode) => {
                  const isSelected = activeModeId === mode.id;
                  return (
                    <button
                      key={mode.id}
                      onClick={() => setActiveModeId(mode.id)}
                      className={`p-4 rounded-xl border text-left transition-all ${
                        isSelected
                          ? 'border-[#FF003C] bg-white/10 shadow-md ring-2 ring-[#FF003C]/30'
                          : 'border-white/10 bg-white/5 hover:border-white/30'
                      }`}
                    >
                      <span className="font-anek text-lg font-bold block text-white">
                        {mode.name}
                      </span>
                      <span className="text-[11px] font-mono text-neutral-400 block mt-0.5">
                        {mode.duration > 0 ? `${mode.duration}s Sequence` : 'Manual Safety'}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Start / Pause Interactive Simulator */}
              <button
                onClick={toggleRun}
                className="w-full mt-4 h-13 rounded-xl bg-[#FF003C] hover:bg-[#E60036] text-white font-anek text-base font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>{isRunning ? 'PAUSE TEST' : 'START 4K MOTOR DEMO'}</span>
              </button>
            </div>

            <div className="pt-6 border-t border-white/10 flex items-center justify-between text-xs font-mono text-neutral-400">
              <span>LED BACKLIT DIAL</span>
              <span>100% WATERPROOF CONTROLS</span>
            </div>
          </div>

          {/* Right: Technical Explanation of Selected Mode */}
          <div className="lg:col-span-6 space-y-6">
            <div className="p-6 sm:p-8 rounded-2xl bg-[#F7F3ED] border border-[#E5E5E5] space-y-5">
              <div>
                <span className="text-xs font-mono font-bold text-[#FF003C] uppercase tracking-wider block mb-1">
                  SELECTED PROFILE // {activeMode.name.toUpperCase()}
                </span>
                <h3 className="font-anek text-2xl sm:text-3xl font-extrabold text-[#111111]">
                  {activeMode.name}
                </h3>
              </div>

              <p className="text-sm sm:text-base text-[#666666] font-manrope leading-relaxed">
                {activeMode.description}
              </p>

              <div className="p-4 rounded-xl bg-white border border-[#E5E5E5] space-y-2">
                <span className="font-anek text-xs font-bold text-[#111111] uppercase tracking-wide block">
                  IDEAL CULINARY APPLICATIONS:
                </span>
                <p className="text-xs text-[#666666] font-manrope leading-relaxed">
                  {activeMode.bestFor}
                </p>
              </div>

              <div className="pt-2 flex items-center justify-between text-xs font-mono text-[#111111]">
                <span>VELOCITY PROFILE:</span>
                <strong className="text-[#FF003C]">{activeMode.rpm}</strong>
              </div>
            </div>

            <div className="p-4 rounded-xl border border-[#E5E5E5] bg-white flex items-center gap-3 text-xs font-manrope text-[#666666]">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span>Smart Thermal Sensor automatically monitors stator heat every millisecond.</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default V2ControlPanel;
