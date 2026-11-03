import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Phone } from 'lucide-react';

export default function Navbar({ onOpenEnquiry, onNavigate, activePage, activeSection }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const current = activePage || activeSection || 'home';

  // Listen to window scroll position for dynamic glassmorphism elevation
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = (pageId) => {
    setMobileOpen(false);
    if (onNavigate) {
      onNavigate(pageId);
    }
  };

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'products', label: 'Products & Menu' },
    { id: 'projects', label: 'Projects' },
    { id: 'about', label: 'About Us' },
    { id: 'contact', label: 'Contact Us' },
  ];

  return (
    <>
      <nav className={`navbar-header ${isScrolled ? 'is-scrolled' : ''}`}>
        <div className="container nav-container">
          {/* Brand Logo: Clean, Prominent & High Clarity */}
          <div className="brand-logo-wrap" onClick={() => handleNavClick('home')}>
            <img
              src="/images/logo/logoforbody.png"
              alt="Sri Harish Cement Works Logo"
              className="brand-logo-img"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = "/images/logo/Sri Harish url logo (1).png";
              }}
            />
          </div>

          {/* Desktop Navigation Links */}
          <ul className="nav-links" role="menubar">
            {navItems.map((item) => {
              const isActive = current === item.id;
              return (
                <li
                  key={item.id}
                  role="menuitem"
                  className={`nav-link ${isActive ? 'active' : ''}`}
                  onClick={() => handleNavClick(item.id)}
                >
                  <span>{item.label}</span>
                  {isActive && <span className="nav-active-indicator" />}
                </li>
              );
            })}
          </ul>

          {/* Nav Actions: Direct Phone Link & Quote CTA */}
          <div className="nav-actions">
            <a
              href="tel:8668037036"
              className="nav-phone-chip"
              title="Speak directly with BS. Kannan"
            >
              <span className="phone-icon-pulse">
                <Phone size={14} />
              </span>
              <span className="phone-text">86680 37036</span>
            </a>

            <button
              className="btn btn-primary nav-cta-btn"
              onClick={onOpenEnquiry}
              id="nav-enquire-btn"
            >
              <span>Get Free Quote</span>
              <ArrowUpRight size={16} className="btn-icon-arrow" />
            </button>

            {/* Mobile Menu Hamburger Toggle */}
            <button
              className={`mobile-toggle-btn ${mobileOpen ? 'open' : ''}`}
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <div className={`mobile-menu-drawer ${mobileOpen ? 'open' : ''}`}>
          <div className="mobile-drawer-header">
            <div className="mobile-drawer-brand">
              <img
                src="/images/logo/logoforbody.png"
                alt="Sri Harish Precast"
                style={{ height: '48px', width: 'auto' }}
              />
            </div>
            <button
              className="mobile-drawer-close"
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
            >
              <X size={22} />
            </button>
          </div>

          <div className="mobile-drawer-links">
            {navItems.map((item) => (
              <div
                key={item.id}
                className={`mobile-nav-link ${current === item.id ? 'active' : ''}`}
                onClick={() => handleNavClick(item.id)}
              >
                <span>{item.label}</span>
                <ArrowUpRight size={17} />
              </div>
            ))}
          </div>

          {/* Quick Contact & Action Inside Mobile Menu */}
          <div className="mobile-drawer-footer">
            <a
              href="tel:8668037036"
              className="mobile-quick-call"
            >
              <Phone size={16} />
              <span>Call BS. Kannan: 86680 37036</span>
            </a>

            <button
              className="btn btn-primary mobile-quote-btn"
              onClick={() => {
                setMobileOpen(false);
                onOpenEnquiry();
              }}
            >
              <span>Enquire Now For Best Quotation</span>
              <ArrowUpRight size={17} />
            </button>
          </div>
        </div>
      </nav>

      {/* Backdrop overlay for mobile drawer */}
      {mobileOpen && (
        <div
          className="mobile-menu-overlay"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      )}
    </>
  );
}
