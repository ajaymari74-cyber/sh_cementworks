import React, { useState, useEffect, useRef } from 'react';
import { ArrowUpRight, Phone, Menu, X } from 'lucide-react';
import '../styles/components/Navbar.css';

/* --------------------------------------------------------------------------
   CUSTOM PIXEL-PERFECT NAVIGATION ICONS MATCHING USER ATTACHED SCREENSHOTS
   -------------------------------------------------------------------------- */

// 1. Home Icon (Filled modern house silhouette - exact match)
function NavHomeIcon({ size = 22, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 2.6L2.2 11.4c-.4.4-.2 1.1.4 1.1H5v8a1 1 0 001 1h4.5v-6h3v6H18a1 1 0 001-1v-8h2.4c.6 0 .8-.7.4-1.1L12 2.6z" />
    </svg>
  );
}

// 2. About Us Icon (Team of 3 people silhouette - exact match)
function NavTeamIcon({ size = 24, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="7" r="3.1" />
      <path d="M12 11.8c-2.9 0-5.6 1.7-5.9 4.3-.1.5.3.9.8.9h10.2c.5 0 .9-.4.8-.9-.3-2.6-3-4.3-5.9-4.3z" />
      <circle cx="5.8" cy="9" r="2.3" opacity="0.9" />
      <path d="M5.8 12.8c-1.9 0-3.7 1.2-4 3.1-.1.4.2.7.6.7h4.8c-.2-1.6-.7-2.9-.8-3.8z" opacity="0.9" />
      <circle cx="18.2" cy="9" r="2.3" opacity="0.9" />
      <path d="M18.2 12.8c1.9 0 3.7 1.2 4 3.1.1.4-.2.7-.6.7h-4.8c.2-1.6.7-2.9.8-3.8z" opacity="0.9" />
    </svg>
  );
}

// 3. Products / Engineering Icon (Interlocking dual gears / cogs - exact match)
function NavGearsIcon({ size = 24, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M9 2.5a.8.8 0 00-.8.6l-.3 1a5 5 0 00-1.4.8l-1-.4a.8.8 0 00-1 .4l-1 1.7a.8.8 0 00.2 1l.8.7a5.2 5.2 0 000 1.6l-.8.7a.8.8 0 00-.2 1l1 1.7a.8.8 0 001 .4l1-.4a5 5 0 001.4.8l.3 1a.8.8 0 00.8.6h2a.8.8 0 00.8-.6l.3-1a5 5 0 001.4-.8l1 .4a.8.8 0 001-.4l1-1.7a.8.8 0 00-.2-1l-.8-.7a5.2 5.2 0 000-1.6l.8-.7a.8.8 0 00.2-1l-1-1.7a.8.8 0 00-1-.4l-1 .4a5 5 0 00-1.4-.8l-.3-1a.8.8 0 00-.8-.6H9zm1 4.5a2.5 2.5 0 110 5 2.5 2.5 0 010-5z" />
      <path d="M17.5 13.5a.7.7 0 00-.6.4l-.2.8a3.8 3.8 0 00-1 .5l-.8-.3a.7.7 0 00-.8.3l-.7 1.2a.7.7 0 00.1.9l.6.5a4 4 0 000 1.2l-.6.5a.7.7 0 00-.1.9l.7 1.2a.7.7 0 00.8.3l.8-.3a3.8 3.8 0 001 .5l.2.8a.7.7 0 00.6.4h1.4a.7.7 0 00.6-.4l.2-.8a3.8 3.8 0 001-.5l.8.3a.7.7 0 00.8-.3l.7-1.2a.7.7 0 00-.1-.9l-.6-.5a4 4 0 000-1.2l.6-.5a.7.7 0 00.1-.9l-.7-1.2a.7.7 0 00-.8-.3l-.8.3a3.8 3.8 0 00-1-.5l-.2-.8a.7.7 0 00-.6-.4h-1.4zm.7 3a1.7 1.7 0 110 3.4 1.7 1.7 0 010-3.4z" />
    </svg>
  );
}

// 4. Projects / Milestones Icon (Person climbing stairs towards flag - exact match)
function NavStairsFlagIcon({ size = 24, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M19.5 3a.5.5 0 00-.5.5v3.2h-3.8a.5.5 0 00-.4.8l1.1 1.2-1.1 1.2a.5.5 0 00.4.8h3.8V12a.5.5 0 001 0V3.5a.5.5 0 00-.5-.5z" />
      <path d="M10 18h4v4h-4z" />
      <path d="M14 14h4v8h-4z" />
      <path d="M18 10h4v12h-4z" />
      <path d="M6 22h4v-2H6z" />
      <circle cx="8" cy="9.5" r="1.6" />
      <path d="M10.8 12.8L8.6 11.2c-.3-.2-.7-.2-.9.1l-1.5 1.5.9.9 1.1-1.1v3.2h1.4v-2.2l1.2 1 1.6-1.2-.6-.9-1.1.3z" />
    </svg>
  );
}

// 5. Why Choose Icon (Quality Award Badge with ribbon - distinct architectural quality)
function NavAwardIcon({ size = 24, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="8.5" r="5.8" />
      <path d="M12 5l1.2 2.5 2.8.4-2 2 .5 2.8-2.5-1.3-2.5 1.3.5-2.8-2-2 2.8-.4L12 5z" fill="#181622" />
      <path d="M8.5 14l-2.5 6.5 6-3 6 3-2.5-6.5" opacity="0.9" />
    </svg>
  );
}

// 6. Contact / User Profile Card Icon (Exact match with Image 2 circle 6)
function NavContactIcon({ size = 24, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <circle cx="8.5" cy="8.5" r="3.2" />
      <path d="M8.5 13.5c-3.2 0-5.8 1.8-6 4.3v1.2h12v-1.2c-.2-2.5-2.8-4.3-6-4.3z" />
      <rect x="15.5" y="7.5" width="6.5" height="2.2" rx="1.1" />
      <rect x="15.5" y="11.5" width="6.5" height="2.2" rx="1.1" />
      <rect x="15.5" y="15.5" width="4.5" height="2.2" rx="1.1" />
    </svg>
  );
}

export default function Navbar({ siteLogo = '/images/logo/logoforbody.png', loggedInCustomer = null, onOpenEnquiry, onNavigate, activePage, activeSection }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDockOpen, setIsDockOpen] = useState(false);
  const [hoveredNav, setHoveredNav] = useState(null);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const dockRef = useRef(null);

  const current = activePage || activeSection || 'home';

  // Navigation Items matching Image 2 & 3
  const navItems = [
    { id: 'home', label: 'HOME', icon: NavHomeIcon },
    { id: 'about', label: 'ABOUT US', icon: NavTeamIcon },
    { id: 'products', label: 'PRODUCTS', icon: NavGearsIcon },
    { id: 'projects', label: 'PROJECTS', icon: NavStairsFlagIcon },
    { id: 'why-choose', label: 'WHY CHOOSE', icon: NavAwardIcon },
    { id: 'contact', label: 'CONTACT', icon: NavContactIcon },
  ];

  // Window scroll elevation
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dock on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsDockOpen(false);
        setMobileDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Close dock when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (isDockOpen && dockRef.current && !dockRef.current.contains(e.target)) {
        // Check if click was on collapsed tab trigger
        const tabTrigger = document.querySelector('.dock-collapsed-tab');
        const pillTrigger = document.querySelector('.nav-dock-pill-btn');
        if (
          (!tabTrigger || !tabTrigger.contains(e.target)) &&
          (!pillTrigger || !pillTrigger.contains(e.target))
        ) {
          setIsDockOpen(false);
        }
      }
    };

    if (isDockOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('touchstart', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, [isDockOpen]);

  // Handle navigation clicks
  const handleNavClick = (pageId) => {
    setMobileDrawerOpen(false);
    setIsDockOpen(false);

    if (pageId === 'why-choose') {
      if (current === 'home') {
        const elem = document.getElementById('why-choose') || document.querySelector('.why-choose-two-line-section');
        if (elem) {
          elem.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      } else {
        if (onNavigate) {
          onNavigate('home');
        }
        setTimeout(() => {
          const elem = document.getElementById('why-choose') || document.querySelector('.why-choose-two-line-section');
          if (elem) {
            elem.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 120);
      }
      return;
    }

    if (onNavigate) {
      onNavigate(pageId);
    }
  };

  return (
    <>
      {/* --------------------------------------------------------------------
          PERSISTENT TOP HEADER: BRAND LOGO + CALL DIRECT + GET FREE QUOTE
          -------------------------------------------------------------------- */}
      <header className={`navbar-header ${isScrolled ? 'is-scrolled' : ''}`}>
        <div className="container nav-container">
          {/* Brand Logo - Crisp, Prominent & High Clarity */}
          <div className="brand-logo-wrap" onClick={() => handleNavClick('home')}>
            <img
              src={siteLogo}
              alt="Sri Hrish Cement Works Logo"
              className="brand-logo-img"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = "/images/logo/Sri Hrish url logo (1).png";
              }}
            />
          </div>

          {/* Quick Nav Pill + Call Direct + Quote Action */}
          <div className="nav-actions">
            {/* Quick Menu Button toggles left dock */}
            <button
              className={`nav-dock-pill-btn ${isDockOpen ? 'active' : ''}`}
              onClick={() => setIsDockOpen(!isDockOpen)}
              title={isDockOpen ? "Collapse Navigation" : "Explore Navigation Options"}
              aria-label="Toggle Side Navigation"
              aria-expanded={isDockOpen}
            >
              <span className="nav-dock-pill-dot" />
              <span className="nav-dock-pill-text">{isDockOpen ? 'CLOSE MENU' : 'MENU'}</span>
              <span className="nav-dock-pill-arrow">{isDockOpen ? '◀' : '▶'}</span>
            </button>

            {/* Direct Phone Chip to BS. Kannan */}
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

            {/* Customer Profile / My Orders CTA */}
            <button
              className="btn btn-outline nav-cta-btn"
              onClick={() => handleNavClick('profile')}
              style={{ marginRight: '6px' }}
              title={loggedInCustomer ? `Logged in as ${loggedInCustomer.name}` : 'Customer Login, Profile & My Orders'}
            >
              <span>{loggedInCustomer ? `Hi, ${loggedInCustomer.name.split(' ')[0]}` : 'My Account'}</span>
            </button>

            {/* Online Order CTA */}
            <button
              className="btn btn-outline nav-cta-btn"
              onClick={() => handleNavClick('checkout')}
              style={{ marginRight: '6px' }}
            >
              <span>Order Online</span>
            </button>

            {/* Free Quote CTA */}
            <button
              className="btn btn-primary nav-cta-btn"
              onClick={onOpenEnquiry}
              id="nav-enquire-btn"
            >
              <span>Get Free Quote</span>
              <ArrowUpRight size={16} className="btn-icon-arrow" />
            </button>

            {/* Mobile hamburger menu */}
            <button
              className={`mobile-toggle-btn ${mobileDrawerOpen ? 'open' : ''}`}
              onClick={() => setMobileDrawerOpen(!mobileDrawerOpen)}
              aria-label="Toggle navigation drawer"
            >
              {mobileDrawerOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      {/* --------------------------------------------------------------------
          IMAGE 1: COLLAPSED LEFT EDGE CURVED TAB WITH ▶ ARROW & GRADIENT ACCENT
          -------------------------------------------------------------------- */}
      <div
        className={`dock-collapsed-tab ${isDockOpen ? 'dock-hidden' : ''}`}
        onClick={() => setIsDockOpen(true)}
        title="Open Navigation Menu"
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setIsDockOpen(true);
          }
        }}
        aria-label="Open Side Navigation Menu"
      >
        {/* Luminous vertical purple-to-blue gradient stripe along curved border */}
        <div className="dock-tab-gradient-line" />

        {/* Small white right-facing arrow (▶) */}
        <div className="dock-tab-arrow" aria-hidden="true">
          <svg width="10" height="12" viewBox="0 0 10 12" fill="#ffffff">
            <path d="M1.5 1l7 5-7 5V1z" />
          </svg>
        </div>
      </div>

      {/* --------------------------------------------------------------------
          IMAGE 2 & 3: EXPANDED DOCK WITH 6 CIRCULAR ICONS & HOVER EXPANDED PILLS
          -------------------------------------------------------------------- */}
      <aside
        ref={dockRef}
        className={`dock-expanded-drawer ${isDockOpen ? 'is-open' : ''}`}
        aria-label="Side Navigation Menu"
        aria-hidden={!isDockOpen}
      >
        {/* Left purple collapse arrow button (◀) - Image 2 */}
        <button
          className="dock-collapse-btn"
          onClick={() => setIsDockOpen(false)}
          aria-label="Collapse Navigation Menu"
          title="Collapse Menu"
        >
          <svg width="10" height="12" viewBox="0 0 10 12" fill="currentColor">
            <path d="M8.5 1L2 6l6.5 5V1z" />
          </svg>
        </button>

        {/* Vertical Stack of 6 Navigation Buttons */}
        <div className="dock-items-column" role="menubar">
          {navItems.map((item) => {
            const IconComponent = item.icon;
            const isActive = current === item.id;
            const isHovered = hoveredNav === item.id;

            return (
              <button
                key={item.id}
                className={`dock-item-btn ${isActive ? 'active' : ''} ${isHovered ? 'hovered' : ''}`}
                onMouseEnter={() => setHoveredNav(item.id)}
                onMouseLeave={() => setHoveredNav(null)}
                onClick={() => handleNavClick(item.id)}
                aria-label={item.label}
                title={item.label}
                role="menuitem"
              >
                {/* Left Icon (Always visible) */}
                <span className="dock-item-icon">
                  <IconComponent size={22} />
                </span>

                {/* Text Label (Expands on Hover - Image 3) */}
                <span className="dock-item-label">{item.label}</span>
              </button>
            );
          })}
        </div>
      </aside>

      {/* Dimmed click-outside backdrop overlay when dock is open */}
      {isDockOpen && (
        <div
          className="dock-backdrop-overlay"
          onClick={() => setIsDockOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* --------------------------------------------------------------------
          MOBILE SIDE DRAWER (FOR SMALL TOUCH SCREENS)
          -------------------------------------------------------------------- */}
      <div className={`mobile-menu-drawer ${mobileDrawerOpen ? 'open' : ''}`}>
        <div className="mobile-drawer-header">
          <div className="mobile-drawer-brand">
            <img
              src="/images/logo/logoforbody.png"
              alt="Sri Hrish Precast"
              style={{ height: '48px', width: 'auto' }}
            />
          </div>
          <button
            className="mobile-drawer-close"
            onClick={() => setMobileDrawerOpen(false)}
            aria-label="Close menu"
          >
            <X size={22} />
          </button>
        </div>

        <div className="mobile-drawer-links">
          {navItems.map((item) => {
            const IconComponent = item.icon;
            const isActive = current === item.id;
            return (
              <div
                key={item.id}
                className={`mobile-nav-link ${isActive ? 'active' : ''}`}
                onClick={() => handleNavClick(item.id)}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <span style={{ color: isActive ? '#4e3f6e' : '#64748b' }}>
                    <IconComponent size={20} />
                  </span>
                  <span>{item.label}</span>
                </div>
                <ArrowUpRight size={17} />
              </div>
            );
          })}
        </div>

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
              setMobileDrawerOpen(false);
              onOpenEnquiry();
            }}
          >
            <span>Enquire Now For Best Quotation</span>
            <ArrowUpRight size={17} />
          </button>
        </div>
      </div>

      {mobileDrawerOpen && (
        <div
          className="mobile-menu-overlay"
          onClick={() => setMobileDrawerOpen(false)}
          aria-hidden="true"
        />
      )}
    </>
  );
}
