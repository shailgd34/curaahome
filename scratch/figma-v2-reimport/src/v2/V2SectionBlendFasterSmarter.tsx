import React from 'react';

export const V2SectionBlendFasterSmarter: React.FC = () => {
  const culinaryUseCases = [
    {
      title: 'Smoothies & Shakes',
      prepTime: '20 seconds',
      description: 'Frozen berries, whole bananas, greens, and protein powders emulsified into a velvety texture.',
      image: '/Images/herobanner08.webp',
    },
    {
      title: 'Spice Mixes',
      prepTime: '45 seconds',
      description: 'Roasted cumin, whole black pepper, cinnamon, and Salem turmeric pulverized into fine aromatic powder.',
      image: '/Images/version02/Indian Food Preparation Top View-1.png',
    },
    {
      title: 'Nut Butters',
      prepTime: '60 seconds',
      description: 'Slow-roasted almonds and peanuts ground with their natural oils into spreadable, preservative-free butter.',
      image: '/Images/herobanner09.webp',
    },
    {
      title: 'Chutneys & Sauces',
      prepTime: '30 seconds',
      description: 'Traditional fresh coconut, roasted chana dal, coriander, and mint ground to authentic homestyle consistency.',
      image: '/Images/herobanner06.webp',
    },
    {
      title: 'Everyday Fixes',
      prepTime: '45 seconds',
      description: 'Fermented idli-dosa batter, smooth tomato curry gravy, and stone-ground ginger-garlic paste.',
      image: '/Images/version02/Cinematic Red Blender Detail Montage-3.png',
    },
  ];

  return (
    <section id="usage" className="bg-[#F7F3ED] py-20 lg:py-28 border-b border-[#E5E5E5] text-[#111111]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="font-heading font-bold text-xs uppercase tracking-widest text-[#FF003C] block mb-2">
              Everyday Culinary Versatility
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#111111] leading-tight">
              Blend Faster. Blend Smarter.
            </h2>
          </div>
          <p className="font-body text-sm text-[#666666] max-w-md">
            From morning smoothies to authentic regional chutneys, engineered to handle dense Indian ingredients without stalling.
          </p>
        </div>

        {/* Clean Editorial Photography Grid (5 Authentic Use Cases) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {culinaryUseCases.map((useCase) => (
            <div
              key={useCase.title}
              className="group bg-white rounded-[8px] border border-[#E5E5E5] overflow-hidden flex flex-col justify-between transition-all hover:border-[#111111]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EAE6DF]">
                <img
                  src={useCase.image}
                  alt={useCase.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>

              <div className="p-4 flex flex-col justify-between flex-1">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <h3 className="font-heading font-bold text-sm text-[#111111]">
                      {useCase.title}
                    </h3>
                    <span className="font-heading text-[11px] font-bold text-[#FF003C] shrink-0">
                      {useCase.prepTime}
                    </span>
                  </div>
                  <p className="font-body text-xs text-[#666666] leading-relaxed">
                    {useCase.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default V2SectionBlendFasterSmarter;
