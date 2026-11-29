import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ProductIntroduction } from './ProductIntroduction';
import { ProductFeatureStory } from './ProductFeatureStory';
import { CinematicProductFilm } from './CinematicProductFilm';
import { ProductPerformanceStory } from './ProductPerformanceStory';
import { ProductExplodedView } from './ProductExplodedView';
import { FoodGalleryStory } from './FoodGalleryStory';
import './cinematic-product-story.css';

gsap.registerPlugin(ScrollTrigger);

export function CinematicProductStoryV2() {
  useEffect(() => {
    // Recalculate all chapter ScrollTriggers in perfect sequence after initial mount
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 250);

    // The page hash selects the PDP version. Keep the Features jump within this view.
    const jumpToFeatures = (event: MouseEvent) => {
      if (!(event.target instanceof Element) || !event.target.closest('a[href="#features"]')) return;
      if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const featuresEl = document.getElementById('features');
      featuresEl?.scrollIntoView({ block: 'start', behavior: 'smooth' });
    };
    document.addEventListener('click', jumpToFeatures);

    return () => {
      clearTimeout(timer);
      document.removeEventListener('click', jumpToFeatures);
    };
  }, []);

  return (
    <section id="cinematic-story" className="cps-story" aria-label="BlendLab Pro 2.0 product exploration">
      {/* Chapter 01: Product Introduction with Oversized Split Typography & 30° Tilted Blender */}
      <ProductIntroduction />

      {/* Chapter 02: Horizontal Scroll Feature Gallery */}
      <ProductFeatureStory />

      {/* Chapter 03: Cinematic Product Film (Expanding Frame & Film Storyboard) */}
      <CinematicProductFilm />

      {/* Chapter 04: Performance Statistics (Typography-driven numbers) */}
      <ProductPerformanceStory />

      {/* Chapter 05: Product Anatomy & Technical Specifications */}
      <div id="features">
        <ProductExplodedView />
      </div>

      {/* Chapter 06: Good Food. Your Way. (Interactive Expanding Food Gallery) */}
      <FoodGalleryStory />
    </section>
  );
}

export default CinematicProductStoryV2;
