import { useId, useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { engineeringFeatures, featuresHeading, storyAssetPath } from './productStoryV2.data';

type Feature = typeof engineeringFeatures[number];

function FeatureImage({ feature, selected }: { feature: Feature; selected: boolean }) {
  const [x, y] = feature.at;
  return (
    <figure className="cps-feature-image" data-selected={selected} aria-hidden={!selected}>
      <img src={storyAssetPath + 'feature-' + feature.id + '.webp'} alt={feature.name} loading="lazy" width={664} height={404} />
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <path d={`M92 87 H${Math.min(90, x + 12)} L${x} ${y}`} />
      </svg>
      <span className="cps-feature-point" style={{ left: x + '%', top: y + '%' }} />
    </figure>
  );
}

export function ProductFeatureExplorer() {
  const id = useId();
  const [active, setActive] = useState(0);
  const [expanded, setExpanded] = useState<number | null>(0);

  return (
    <section className="cps-explorer cps-editorial" aria-labelledby={id}>
      <h2 id={id}>{featuresHeading}</h2>
      <div className="cps-explorer-desktop">
        <div className="cps-feature-visual">
          {engineeringFeatures.map((feature, index) => (
            <FeatureImage key={feature.id} feature={feature} selected={index === active} />
          ))}
        </div>
        <div className="cps-feature-nav" role="group" aria-label={featuresHeading}>
          {engineeringFeatures.map((feature, index) => (
            <div key={feature.id}>
              <button type="button" aria-pressed={index === active} onClick={() => setActive(index)}>
                {feature.name}
              </button>
              {index === active && <p aria-live="polite">{feature.description}</p>}
            </div>
          ))}
        </div>
      </div>
      <div className="cps-explorer-mobile">
        {engineeringFeatures.map((feature, index) => {
          const open = expanded === index;
          const panelId = id + '-' + feature.id;
          return (
            <div key={feature.id}>
              <h3>
                <button type="button" aria-expanded={open} aria-controls={panelId} onClick={() => setExpanded(open ? null : index)}>
                  {feature.name}
                  {open ? <Minus size={17} aria-hidden="true" /> : <Plus size={17} aria-hidden="true" />}
                </button>
              </h3>
              <div id={panelId} className="cps-feature-content" hidden={!open}>
                <p>{feature.description}</p>
                {open && <div className="cps-feature-visual"><FeatureImage feature={feature} selected /></div>}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
