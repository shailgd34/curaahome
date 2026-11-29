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
    if (hash.includes('components')) return 'components';
    if (hash.includes('research') || hash.includes('ux')) return 'research';
    if (hash.includes('v1') || hash.includes('legacy')) return 'pdp';
    return 'v2';
  });

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.toLowerCase();
      if (hash.includes('components')) {
        setCurrentView('components');
      } else if (hash.includes('research') || hash.includes('ux')) {
        setCurrentView('research');
      } else if (hash.includes('v1') || hash.includes('legacy')) {
        setCurrentView('pdp');
      } else {
        setCurrentView('v2');
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white font-body relative">
      {/* VIEW 1: Main Brand New Version 02 (Default Storefront) */}
      {currentView === 'v2' && (
        <V2Page />
      )}

      {/* VIEW 2: Legacy Version 01 PDP (Hidden from main, accessible via #v1) */}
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
