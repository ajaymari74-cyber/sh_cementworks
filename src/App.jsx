import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AboutUsModal from './components/AboutUsModal';
import BrochureModal from './components/BrochureModal';
import SplashLoader from './components/SplashLoader';

// Dedicated Separate Pages
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import ProjectsPage from './pages/ProjectsPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';

import './App.css';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);

  // Multi-page routing state based on pathname or hash
  const getInitialPage = () => {
    const path = window.location.pathname.replace(/^\//, '').toLowerCase();
    const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
    const route = path || hash;
    if (route.startsWith('product')) return 'products';
    if (route.startsWith('project')) return 'projects';
    if (route.startsWith('about')) return 'about';
    if (route.startsWith('contact')) return 'contact';
    return 'home';
  };

  const [currentPage, setCurrentPage] = useState(getInitialPage);
  const [aboutModalOpen, setAboutModalOpen] = useState(false);
  const [brochureModalOpen, setBrochureModalOpen] = useState(false);
  const [prefilledProduct, setPrefilledProduct] = useState('');

  // Page Navigator
  const handleNavigate = (page, productPrefill = '') => {
    if (productPrefill) {
      setPrefilledProduct(productPrefill);
    }

    // Normalize page target
    let target = page;
    if (page === 'why-choose' || page === 'testimonials') {
      target = 'home';
    }

    setCurrentPage(target);
    const targetUrl = target === 'home' ? '/' : `/${target}`;
    window.history.pushState({ page: target }, '', targetUrl);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Browser Back/Forward Popstate Handler
  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname.replace(/^\//, '').toLowerCase();
      const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
      const route = path || hash;
      if (route.startsWith('product')) setCurrentPage('products');
      else if (route.startsWith('project')) setCurrentPage('projects');
      else if (route.startsWith('about')) setCurrentPage('about');
      else if (route.startsWith('contact')) setCurrentPage('contact');
      else setCurrentPage('home');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  return (
    <div className={`app-wrapper ${showSplash ? 'splash-underlay' : ''}`}>
      {/* First Time Open Loading Animation with Left-Bottom & Right-Top Split Reveal */}
      {showSplash && (
        <SplashLoader onComplete={() => setShowSplash(false)} />
      )}

      {/* Persistent Top Navigation Bar on All Pages */}
      <Navbar
        onOpenEnquiry={() => handleNavigate('contact')}
        onNavigate={(pageId) => handleNavigate(pageId)}
        activePage={currentPage}
      />

      {/* Main Multi-Page Content Area */}
      <main className="main-content-flow">
        {currentPage === 'home' && (
          <HomePage
            onNavigate={handleNavigate}
            onSelectProductForEnquiry={(prodTitle) => handleNavigate('contact', prodTitle)}
            onOpenAboutModal={() => setAboutModalOpen(true)}
          />
        )}

        {currentPage === 'products' && (
          <ProductsPage
            onNavigate={handleNavigate}
            onSelectProductForEnquiry={(prodTitle) => handleNavigate('contact', prodTitle)}
          />
        )}

        {currentPage === 'projects' && (
          <ProjectsPage
            onNavigate={handleNavigate}
          />
        )}

        {currentPage === 'about' && (
          <AboutPage
            onNavigate={handleNavigate}
          />
        )}

        {currentPage === 'contact' && (
          <ContactPage
            onNavigate={handleNavigate}
            prefilledProduct={prefilledProduct}
          />
        )}
      </main>

      {/* Persistent Corporate Footer on All Pages */}
      <Footer
        onOpenBrochure={() => setBrochureModalOpen(true)}
        onOpenEnquiry={() => handleNavigate('contact')}
        onNavigate={handleNavigate}
      />

      {/* Modals */}
      <AboutUsModal
        isOpen={aboutModalOpen}
        onClose={() => setAboutModalOpen(false)}
        onOpenEnquiry={() => {
          setAboutModalOpen(false);
          handleNavigate('contact');
        }}
      />

      <BrochureModal
        isOpen={brochureModalOpen}
        onClose={() => setBrochureModalOpen(false)}
      />
    </div>
  );
}
