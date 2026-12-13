import React, { useState } from 'react';
import { Clock, ChefHat } from 'lucide-react';

interface RecipeCategory {
  id: string;
  name: string;
  title: string;
  time: string;
  speed: string;
  jar: string;
  headline: string;
  description: string;
  howBlenderHelps: string;
  chefQuote: string;
  image: string;
}

export const V2RecipeExplorer: React.FC = () => {
  const categories: RecipeCategory[] = [
    {
      id: 'chutneys',
      name: 'Chutneys & Sauces',
      title: 'Restaurant-Style Coriander Mint Chutney',
      time: '15 SECONDS',
      speed: 'HIGH PULSE',
      jar: '700ml Grinding Jar',
      headline: 'Vibrant Green Chutney Without Darkening',
      description: 'Traditional mixer grinders generate friction heat that oxidizes tender coriander and mint leaves, turning them dull brown. BlendLab Pro 2.0’s high-torque 22,000 RPM vortex emulsifies stems and leaves in under 15 seconds, keeping the natural emerald chlorophyll intact.',
      howBlenderHelps: 'Laser-serrated SUS304 blades liquefy fibrous stems without requiring excess water.',
      chefQuote: 'Add 2 ice cubes with the greens to lock in that vivid street-food green color. — Chef Sanjyot Keer',
      image: '/Images/version02/Vibrant Coriander Chutney Still Life-5.png'
    },
    {
      id: 'spices',
      name: 'Spice Mixes',
      title: 'Stone-Ground Whole Garam Masala',
      time: '25 SECONDS',
      speed: 'MAX VELOCITY',
      jar: '700ml Grinding Jar',
      headline: 'Pulverizing Whole Turmeric & Cinnamon Bark',
      description: 'No roasting pre-treatment required. Toss hard raw turmeric fingers, dried bay leaves, black cardamom pods, and star anise straight into the 700ml canister. The zinc-alloy metal-to-metal drive transmission delivers immediate torque to crack tough bark into microscopic aromatic dust.',
      howBlenderHelps: 'Metal-to-metal direct drive coupler prevents gear tooth shearing on hard roots.',
      chefQuote: 'The aroma when you unlock the lid is 10× fresher than any store-bought packet masala. — Chef Sanjyot Keer',
      image: '/Images/version02/Vibrant Turmeric and Spice Still Life-6.png'
    },
    {
      id: 'smoothies',
      name: 'Smoothies & Shakes',
      title: 'Silk Frozen Acai & Strawberry Smoothie',
      time: '35 SECONDS',
      speed: 'SMART BLEND (60s)',
      jar: '1000ml Master Jar + Sipper Lid',
      headline: 'Velvet Texture with Zero Seed Grit',
      description: 'Solid frozen berries, chia seeds, rolled oats, and almond milk transformed into a creamy breakfast tumbler. The automated Smart Blend ramp cycle pulverizes stubborn berry seeds and creates a silky, lump-free smoothie bowl consistency.',
      howBlenderHelps: 'Four interior vortex ribs continuously circulate frozen chunks back into the blade eye.',
      chefQuote: 'Twist the spill-proof sip lid straight onto the jar and head out the door. — Chef Sanjyot Keer',
      image: '/Images/version02/Red Blender with Fresh Fruit and Smoothie-1.png'
    },
    {
      id: 'nut-butters',
      name: 'Nut Butters',
      title: 'Creamy Slow-Roasted Peanut & Almond Butter',
      time: '60 SECONDS',
      speed: 'PULSE THEN MAX',
      jar: '700ml Grinding Jar',
      headline: 'Pure 100% Single-Ingredient Nut Butters',
      description: 'Make preservative-free, zero-palm-oil peanut butter in your own kitchen. As the pure copper motor sustains torque, the natural oils release from the warm roasted nuts, transforming a crumbly paste into runny, spreadable nut butter within 60 seconds.',
      howBlenderHelps: 'Class F copper insulation prevents motor thermal shutdown during prolonged viscous grinding.',
      chefQuote: 'Add a pinch of sea salt and single tablespoon of raw honey at the very end. — Chef Sanjyot Keer',
      image: '/Images/imgi_249_3-1-9639581b1c26e401.webp'
    },
    {
      id: 'everyday-fixes',
      name: 'Everyday Fixes',
      title: 'Pillowy Idli & Paper-Thin Dosa Batter',
      time: '45 SECONDS',
      speed: 'POWER BLEND',
      jar: '1000ml Master Jar',
      headline: 'Maximum Aeration for Light Fermentation',
      description: 'Grinding soaked urad dal requires heavy rotational force to aerate the batter for sponge-soft idlis. The vortex suction Fin pulls batter through thousands of micro-shears, introducing tiny air bubbles that cut fermentation time down to 6–8 hours.',
      howBlenderHelps: 'Dual directional airflow cooling keeps the batter chilled, protecting live wild yeast cultures.',
      chefQuote: 'Always grind urad dal first until foamy, then pulse in the rice for crisp dosas. — Chef Sanjyot Keer',
      image: '/Images/imgi_247_14-7ecb7708ea4f6059.webp'
    }
  ];

  const [activeTab, setActiveTab] = useState<string>('chutneys');
  const currentRecipe = categories.find(c => c.id === activeTab) || categories[0];

  return (
    <section id="recipes" className="bg-[#F7F3ED] py-20 sm:py-32 border-b border-[#E5E5E5] text-[#111111]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8">
        
        {/* Section Pre-title */}
        <div className="flex items-center gap-3 mb-6">
          <span className="w-10 h-[2px] bg-[#FF003C]" />
          <span className="font-mono text-xs uppercase tracking-widest text-[#666666] font-bold">
            08 // INTERACTIVE RECIPE MAGAZINE
          </span>
        </div>

        {/* Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <h2 className="font-anek text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-[#111111] leading-none">
              What's cooking today?
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#666666] max-w-xl font-manrope">
              Select an everyday culinary staple below to see how BlendLab Pro 2.0 conquers real recipes in seconds.
            </p>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2 self-start md:self-auto">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`px-4 py-2 rounded-lg text-xs font-mono font-bold tracking-wide transition-all ${
                  activeTab === cat.id
                    ? 'bg-[#111111] text-white shadow-xs'
                    : 'bg-white text-[#666666] hover:text-[#111111] border border-[#E5E5E5]'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Food Magazine Spread */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-14 items-center bg-white rounded-2xl border border-[#E5E5E5] p-6 sm:p-12 shadow-sm">
          
          {/* Left Large Authentic Food Photography */}
          <div className="lg:col-span-7 relative group">
            <div className="aspect-4/3 rounded-xl overflow-hidden bg-[#F7F3ED] border border-[#E5E5E5] p-2 shadow-md">
              <img
                key={currentRecipe.image}
                src={currentRecipe.image}
                alt={currentRecipe.title}
                className="w-full h-full object-cover rounded-lg transition-all duration-700 group-hover:scale-105"
              />
            </div>
            {/* Speed & Prep Time Badge */}
            <div className="absolute top-6 left-6 bg-[#111111]/90 text-white backdrop-blur-xs px-3.5 py-1.5 rounded-md text-xs font-mono font-bold border border-white/20 flex items-center gap-2">
              <Clock className="w-3.5 h-3.5 text-[#FF003C]" />
              <span>PREP TIME: {currentRecipe.time}</span>
            </div>
          </div>

          {/* Right Editorial Magazine Text */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="text-xs font-mono font-bold text-[#FF003C] uppercase tracking-wider block mb-1">
                {currentRecipe.speed} • {currentRecipe.jar}
              </span>
              <h3 className="font-anek text-2xl sm:text-3xl font-extrabold text-[#111111] leading-tight">
                {currentRecipe.title}
              </h3>
            </div>

            <p className="text-sm sm:text-base text-[#666666] font-manrope leading-relaxed">
              {currentRecipe.description}
            </p>

            <div className="p-4 rounded-xl bg-[#F7F3ED] border border-[#E5E5E5] space-y-1.5">
              <span className="text-xs font-mono font-bold text-[#111111] uppercase block">
                HOW THE BLENDER HELPS:
              </span>
              <p className="text-xs text-[#666666] font-manrope leading-relaxed">
                {currentRecipe.howBlenderHelps}
              </p>
            </div>

            {/* Chef Tip */}
            <div className="p-4 rounded-xl bg-[#FFF1F3] border border-[#FFE1E6] flex items-start gap-3 text-xs font-manrope text-[#111111]">
              <ChefHat className="w-4 h-4 text-[#FF003C] shrink-0 mt-0.5" />
              <p className="leading-snug">
                <strong className="text-[#FF003C]">Chef Sanjyot Tip:</strong> {currentRecipe.chefQuote}
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default V2RecipeExplorer;
