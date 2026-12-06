import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { GallerySection } from './components/GallerySection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ContactGridSection } from './components/ContactGridSection';
import { CatalogPage } from './components/CatalogPage';
import { Footer } from './components/Footer';
import { PageView } from './types';

export function App() {
  const [activePage, setActivePage] = useState<PageView>('home');

  const handleNavigate = (page: PageView, sectionId?: string) => {
    setActivePage(page);
    if (page === 'home' && sectionId) {
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0B2239] antialiased">
      <Navbar activePage={activePage} onNavigate={handleNavigate} />

      <main className="flex-1">
        {activePage === 'home' ? (
          <>
            <HeroSection
              onOpenCatalog={() => handleNavigate('catalog')}
              onScrollToServices={() => handleNavigate('home', 'layanan')}
            />
            <ServicesSection />
            <GallerySection onOpenCatalog={() => handleNavigate('catalog')} />
            <TestimonialsSection />
            <ContactGridSection />
          </>
        ) : (
          <CatalogPage onBackHome={() => handleNavigate('home')} />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}

export default App;
