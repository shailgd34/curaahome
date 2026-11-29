import { useState, useEffect } from 'react';
import Header from '@/components/layout/Header';
import ProductHero from '@/components/product/ProductHero';
import ProductSectionNavigation from '@/components/story/ProductSectionNavigation';
import ProductStorytelling from '@/components/story/ProductStorytelling';
import ProductVideoSection from '@/components/video/ProductVideoSection';
import ProductTabsSection from '@/components/specs/ProductTabsSection';
import ChefCollaborationBanner from '@/components/story/ChefCollaborationBanner';
import ProductReviewsSection from '@/components/reviews/ProductReviewsSection';
import ProductFaqSection from '@/components/faq/ProductFaqSection';
import Footer from '@/components/footer/Footer';
import ComponentLibraryPage from '@/pages/ComponentLibraryPage';
import UxResearchPage from '@/pages/UxResearchPage';
import V2Page from '@/v2/V2Page';

type ViewMode = 'pdp' | 'v2' | 'components' | 'research';

export function App() {
  const [currentView, setCurrentView] = useState<ViewMode>(() => {
    const hash = window.location.hash.toLowerCase();
    if (hash.includes('v2') || hash.includes('version2') || hash.includes('swiss')) return 'v2';
    if (hash.includes('components')) return 'components';
    if (hash.includes('research') || hash.includes('ux')) return 'research';
    return 'pdp';
  });

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.toLowerCase();
      if (hash.includes('v2') || hash.includes('version2') || hash.includes('swiss')) {
        setCurrentView('v2');
      } else if (hash.includes('components')) {
        setCurrentView('components');
      } else if (hash.includes('research') || hash.includes('ux')) {
        setCurrentView('research');
      } else {
        setCurrentView('pdp');
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (view: ViewMode) => {
    setCurrentView(view);
    if (view === 'v2') {
      window.location.hash = '#v2';
    } else if (view === 'components') {
      window.location.hash = '#components';
    } else if (view === 'research') {
      window.location.hash = '#research';
    } else {
      window.location.hash = '#pdp';
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-white font-body relative">
      {/* Floating View Switcher Bar for Navigation & Figma Review */}
      {currentView !== 'v2' && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-[#141414]/95 backdrop-blur-md text-white px-2 py-1.5 rounded-full shadow-2xl border border-white/10 flex items-center gap-1">
          <button
            onClick={() => navigateTo('pdp')}
            className={`px-3 sm:px-4 py-2 rounded-full text-xs font-semibold tracking-wide transition-all ${
              currentView === 'pdp'
                ? 'bg-[#FF003C] text-white shadow-sm'
                : 'text-neutral-300 hover:text-white hover:bg-white/10'
            }`}
          >
            Product PDP (V1)
          </button>
          <button
            onClick={() => navigateTo('v2')}
            className="px-3 sm:px-4 py-2 rounded-full text-xs font-semibold tracking-wide transition-all flex items-center gap-1.5 text-neutral-300 hover:text-white hover:bg-white/10"
          >
            <span>Version 02</span>
            <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-white/20 text-white font-bold">
              NEW
            </span>
          </button>
          <button
            onClick={() => navigateTo('components')}
            className={`px-3 sm:px-4 py-2 rounded-full text-xs font-semibold tracking-wide transition-all ${
              currentView === 'components'
                ? 'bg-[#FF003C] text-white shadow-sm'
                : 'text-neutral-300 hover:text-white hover:bg-white/10'
            }`}
          >
            Components
          </button>
          <button
            onClick={() => navigateTo('research')}
            className={`px-3 sm:px-4 py-2 rounded-full text-xs font-semibold tracking-wide transition-all ${
              currentView === 'research'
                ? 'bg-[#FF003C] text-white shadow-sm'
                : 'text-neutral-300 hover:text-white hover:bg-white/10'
            }`}
          >
            UX Research
          </button>
        </div>
      )}

      {/* VIEW 1: Existing Version 01 PDP (Completely untouched) */}
      {currentView === 'pdp' && (
        <>
          <Header />
          <main className="flex-1">
            <ProductHero />
            <ProductSectionNavigation />
            <ProductStorytelling />
            <ProductVideoSection />
            <ProductTabsSection />
            <ChefCollaborationBanner />
            <ProductReviewsSection />
            <ProductFaqSection />
          </main>
          <Footer />
        </>
      )}

      {/* VIEW 2: Brand New Version 02 (Awwwards / Swiss Editorial E-Commerce) */}
      {currentView === 'v2' && (
        <V2Page />
      )}

      {/* VIEW 3: Component Library Showcase */}
      {currentView === 'components' && (
        <div>
          <Header />
          <ComponentLibraryPage />
          <Footer />
        </div>
      )}

      {/* VIEW 4: UX Research & Heuristic Audit */}
      {currentView === 'research' && (
        <div>
          <Header />
          <UxResearchPage />
          <Footer />
        </div>
      )}
    </div>
  );
}

export default App;
