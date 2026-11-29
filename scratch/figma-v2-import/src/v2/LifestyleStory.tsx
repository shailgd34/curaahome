import { useId, useState } from 'react';
import { lifestyleCategories, lifestyleHeading, lifestyleKitchen, storyAssetPath } from './productStoryV2.data';

export function LifestyleStory() {
  const heading = useId();
  const [active, setActive] = useState(0);
  const category = lifestyleCategories[active];

  return (
    <section className="cps-lifestyle cps-editorial" aria-labelledby={heading}>
      <h2 id={heading}>{lifestyleHeading}</h2>
      <div className="cps-lifestyle-spread">
        <img className="cps-lifestyle-kitchen" src={lifestyleKitchen} alt="Grey and red BlendLab Pro blenders on a kitchen counter" loading="lazy" width={935} height={535} />
        <div className="cps-lifestyle-detail">
          {lifestyleCategories.map((item, index) => (
            <img key={item.id} src={storyAssetPath + 'lifestyle-' + item.id + '.webp'} alt={item.alt}
              data-selected={index === active} aria-hidden={index !== active} loading="lazy" width={384} height={480} />
          ))}
        </div>
      </div>
      <div className="cps-lifestyle-nav" role="group" aria-label="What will you blend today?">
        {lifestyleCategories.map((item, index) => (
          <button key={item.id} type="button" aria-pressed={active === index} onClick={() => setActive(index)}>
            {item.name}
          </button>
        ))}
      </div>
      <p className="cps-ingredients" aria-live="polite">{category.ingredients}</p>
    </section>
  );
}
