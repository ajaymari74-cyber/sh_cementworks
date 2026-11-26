import React, { useState, useEffect, Suspense, lazy } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AboutUsModal from './components/AboutUsModal';
import BrochureModal from './components/BrochureModal';
import SplashLoader from './components/SplashLoader';

import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import ProjectsPage from './pages/ProjectsPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import { customerApi, fetchPublicBootstrap, getCustomerToken, trackVisit } from './services/api';

import './App.css';

// Lazy-loaded heavy modules for fast public storefront performance
const CheckoutPage = lazy(() => import('./pages/CheckoutPage'));
const CustomerPortalPage = lazy(() => import('./pages/CustomerPortalPage'));
const AdminDashboardPage = lazy(() => import('./pages/AdminDashboardPage'));

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [bootstrap, setBootstrap] = useState(null);
  const [checkoutProduct, setCheckoutProduct] = useState(null);
  const [selectedOfferCode, setSelectedOfferCode] = useState('');
  const [customerTab, setCustomerTab] = useState('profile');
  const [loggedInCustomer, setLoggedInCustomer] = useState(null);

  const getInitialPage = () => {
    const path = window.location.pathname.replace(/^\//, '').toLowerCase();
    const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
    const route = path || hash;
    if (route.startsWith('admin')) return 'admin';
    if (route.startsWith('checkout')) return 'checkout';
    if (route.startsWith('my-orders')) return 'my-orders';
    if (route.startsWith('profile') || route.startsWith('login')) return 'profile';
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

  useEffect(() => {
    trackVisit();
    fetchPublicBootstrap()
      .then((data) => setBootstrap(data))
      .catch(() => {});
    if (getCustomerToken()) {
      customerApi
        .getProfile()
        .then((res) => setLoggedInCustomer(res.customer))
        .catch(() => {});
    }
  }, []);

  const handleNavigate = (page, productPrefill = '') => {
    if (productPrefill) {
      setPrefilledProduct(productPrefill);
    }

    let target = page;
    if (page === 'why-choose' || page === 'testimonials') {
      target = 'home';
    }
    if (page === 'my-orders') {
      setCustomerTab('orders');
    } else if (page === 'profile' || page === 'login') {
      setCustomerTab('profile');
      target = 'profile';
    }

    setCurrentPage(target);
    const targetUrl = target === 'home' ? '/' : `/${target}`;
    window.history.pushState({ page: target }, '', targetUrl);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname.replace(/^\//, '').toLowerCase();
      const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
      const route = path || hash;
      if (route.startsWith('admin')) setCurrentPage('admin');
      else if (route.startsWith('checkout')) setCurrentPage('checkout');
      else if (route.startsWith('my-orders')) {
        setCustomerTab('orders');
        setCurrentPage('my-orders');
      } else if (route.startsWith('profile') || route.startsWith('login')) {
        setCustomerTab('profile');
        setCurrentPage('profile');
      } else if (route.startsWith('product')) setCurrentPage('products');
      else if (route.startsWith('project')) setCurrentPage('projects');
      else if (route.startsWith('about')) setCurrentPage('about');
      else if (route.startsWith('contact')) setCurrentPage('contact');
      else setCurrentPage('home');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleOrderProduct = (prod) => {
    setCheckoutProduct(prod);
    handleNavigate('checkout');
  };

  const handleApplyOffer = (code) => {
    setSelectedOfferCode(code || '');
    handleNavigate('checkout');
  };

  const brandLogoUrl =
    bootstrap?.siteAssets?.find((a) => a.assetKey === 'BRAND_LOGO')?.assetUrl ||
    '/images/logo/logoforbody.png';

  const isAdminRoute = currentPage === 'admin';

  // Standalone CRM Layout: Zero official site Header, Footer, Splash, or Offers Banner
  if (isAdminRoute) {
    return (
      <Suspense fallback={<div style={{ padding: 48, textAlign: 'center' }}>Loading Sri Hrish CRM...</div>}>
        <AdminDashboardPage siteLogo={brandLogoUrl} onNavigate={handleNavigate} />
      </Suspense>
    );
  }

  return (
    <div className={`app-wrapper ${showSplash ? 'splash-underlay' : ''}`}>
      {showSplash && <SplashLoader onComplete={() => setShowSplash(false)} />}

      <Navbar
        siteLogo={brandLogoUrl}
        loggedInCustomer={loggedInCustomer}
        onOpenEnquiry={() => handleNavigate('contact')}
        onNavigate={(pageId) => handleNavigate(pageId)}
        activePage={currentPage}
      />

      {bootstrap?.bannerOffer && (
        <div
          style={{
            background: 'linear-gradient(90deg, #4e3f6e, #07031a)',
            color: '#fff',
            textAlign: 'center',
            padding: '7px 14px',
            fontSize: '0.84rem',
            fontWeight: 600,
            marginTop: '86px',
            cursor: 'pointer',
          }}
          onClick={() => handleApplyOffer(bootstrap.bannerOffer.code)}
        >
          {bootstrap.bannerOffer.bannerText} — <span style={{ textDecoration: 'underline', color: '#fde047' }}>Order Online Now →</span>
        </div>
      )}

      <main className="main-content-flow" style={bootstrap?.bannerOffer ? { paddingTop: 0 } : undefined}>
        <Suspense fallback={<div style={{ padding: '120px 24px', textAlign: 'center' }}>Loading page...</div>}>
          {currentPage === 'home' && (
            <HomePage
              bootstrap={bootstrap}
              onNavigate={handleNavigate}
              onSelectProductForEnquiry={(prodTitle) => handleNavigate('contact', prodTitle)}
              onOrderProduct={handleOrderProduct}
              onApplyOffer={handleApplyOffer}
              onOpenAboutModal={() => setAboutModalOpen(true)}
            />
          )}

          {currentPage === 'products' && (
            <ProductsPage
              products={bootstrap?.products}
              onNavigate={handleNavigate}
              onSelectProductForEnquiry={(prodTitle) => handleNavigate('contact', prodTitle)}
              onOrderProduct={handleOrderProduct}
            />
          )}

          {currentPage === 'projects' && (
            <ProjectsPage
              projectImages={bootstrap?.projectImages}
              onNavigate={handleNavigate}
            />
          )}

          {currentPage === 'about' && <AboutPage onNavigate={handleNavigate} />}

          {currentPage === 'contact' && (
            <ContactPage onNavigate={handleNavigate} prefilledProduct={prefilledProduct} />
          )}

          {currentPage === 'checkout' && (
            <CheckoutPage
              products={bootstrap?.products}
              shippingRules={bootstrap?.shippingRules}
              offers={bootstrap?.offers}
              initialProduct={checkoutProduct}
              initialOfferCode={selectedOfferCode}
              loggedInCustomer={loggedInCustomer}
              onNavigate={handleNavigate}
            />
          )}

          {(currentPage === 'profile' || currentPage === 'my-orders') && (
            <CustomerPortalPage
              initialTab={customerTab}
              onNavigate={handleNavigate}
              onAuthChange={(cust) => setLoggedInCustomer(cust)}
            />
          )}
        </Suspense>
      </main>

      <Footer
        siteLogo={brandLogoUrl}
        onOpenBrochure={() => setBrochureModalOpen(true)}
        onOpenEnquiry={() => handleNavigate('contact')}
        onNavigate={handleNavigate}
      />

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
