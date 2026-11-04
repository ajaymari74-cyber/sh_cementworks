import React from 'react';
import {
  Phone,
  MapPin,
  Download,
  ArrowUpRight,
  MessageSquare
} from 'lucide-react';

export default function Footer({ onOpenBrochure, onOpenEnquiry, onNavigate }) {
  const handleNavClick = (sectionId) => {
    if (onNavigate) {
      onNavigate(sectionId);
    } else {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="footer">
      <div className="container">
        {/* Main 4-Column Footer Grid */}
        <div className="footer-main-grid">
          {/* Col 1: Brand & Socials */}
          <div className="footer-brand-col">
            <img
              src="/images/logo/logoforbody.png"
              alt="SriHarish Cement Works"
              className="footer-logo-img"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = "/images/logo/Sri Harish url logo (1).png";
              }}
            />
            <p className="footer-brand-desc">
              Pioneering high-tensile M20/M25 precast RCC compound walls and boundary solutions in Tenkasi, Tamil Nadu. Founded by <strong>BS. Kannan</strong> with an uncompromising standard for structural strength, rapid erection, and zero-fading endurance.
            </p>

            {/* Social Media Icons */}
            <div className="footer-socials">
              <a
                href="https://www.instagram.com/srihrishcement?exln=MWhkMXNkeHhkcGdwdQ=="
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-link"
                title="Follow SriHarish Cement Works on Instagram"
                aria-label="Instagram"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>

              <a
                href="https://wa.me/918668037036"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-link"
                title="Chat on WhatsApp"
                aria-label="WhatsApp"
              >
                <MessageSquare size={20} />
              </a>

              <a
                href="tel:8668037036"
                className="footer-social-link"
                title="Call 866 803 7036"
                aria-label="Phone"
              >
                <Phone size={20} />
              </a>
            </div>

            {/* Download Brochure Button */}
            <div style={{ marginTop: '6px' }}>
              <button
                className="btn btn-outline-glow"
                onClick={onOpenBrochure}
                id="footer-brochure-btn"
                style={{ padding: '10px 20px', fontSize: '0.88rem' }}
              >
                <Download size={16} />
                <span>Download Brochure</span>
              </button>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div>
            <h4 className="footer-heading">Quick Navigation</h4>
            <ul className="footer-links-list">
              <li className="footer-link-item">
                <a onClick={() => handleNavClick('home')}>Home Overview</a>
              </li>
              <li className="footer-link-item">
                <a onClick={() => handleNavClick('projects')}>Projects Portfolio</a>
              </li>
              <li className="footer-link-item">
                <a onClick={() => handleNavClick('about')}>About Founder BS. Kannan</a>
              </li>
              <li className="footer-link-item">
                <a onClick={() => handleNavClick('products')}>Our Products & Slabs</a>
              </li>
              <li className="footer-link-item">
                <a onClick={() => handleNavClick('why-choose')}>Why Choose Us (3 Pillars)</a>
              </li>
              <li className="footer-link-item">
                <a onClick={() => handleNavClick('testimonials')}>Client Testimonials</a>
              </li>
              <li className="footer-link-item">
                <a onClick={() => handleNavClick('contact')}>Instant Cost Estimator</a>
              </li>
            </ul>
          </div>

          {/* Col 3: Precast Offerings */}
          <div>
            <h4 className="footer-heading">Precasting Solutions</h4>
            <ul className="footer-links-list">
              <li className="footer-link-item">
                <a onClick={() => handleNavClick('products')}>RCC Interlocking Walls</a>
              </li>
              <li className="footer-link-item">
                <a onClick={() => handleNavClick('products')}>Precast Notched H-Columns</a>
              </li>
              <li className="footer-link-item">
                <a onClick={() => handleNavClick('products')}>Textured Brick Finish Walls</a>
              </li>
              <li className="footer-link-item">
                <a onClick={() => handleNavClick('products')}>Industrial & Warehouse Barriers</a>
              </li>
              <li className="footer-link-item">
                <a onClick={() => handleNavClick('products')}>Agro & Farm Land Fencing</a>
              </li>
              <li className="footer-link-item">
                <a onClick={() => handleNavClick('products')}>Concrete Cover Blocks</a>
              </li>
            </ul>
          </div>

          {/* Col 4: Official Plant & Office Address */}
          <div>
            <h4 className="footer-heading">Contact & Location</h4>
            <div className="footer-contact-info">
              {/* Address */}
              <div className="footer-contact-row">
                <div className="footer-icon-circle">
                  <MapPin size={20} />
                </div>
                <div>
                  <strong className="footer-contact-title">SriHarish Cement Works</strong>
                  <p className="footer-contact-address">
                    123/ 36D, Kottai Madan Kovil Street,<br />
                    Vivekananthar Colony, Azath Nagar,<br />
                    Tenkasi - 627811, Ambai Main Road,<br />
                    Tamil Nadu, India.
                  </p>
                </div>
              </div>

              {/* Phone Numbers */}
              <div className="footer-contact-row">
                <div className="footer-icon-circle">
                  <Phone size={18} />
                </div>
                <div>
                  <div className="footer-contact-sublabel">
                    Direct Founder Contact / Factory Desk:
                  </div>
                  <div className="footer-phones-stacked">
                    <a
                      href="tel:8668037036"
                      className="footer-phone-primary"
                    >
                      866 803 7036
                    </a>
                    <a
                      href="tel:8489333976"
                      className="footer-phone-secondary"
                    >
                      84893 33976
                    </a>
                  </div>
                </div>
              </div>

              {/* Quick Action Button */}
              <div style={{ marginTop: '14px' }}>
                <button
                  className="btn btn-primary footer-quote-btn"
                  onClick={onOpenEnquiry}
                >
                  <span>Request Factory Quote</span>
                  <ArrowUpRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Credits */}
        <div className="footer-bottom-bar">
          <div className="footer-copyright">
            © 2026 <strong>SriHarish cement works</strong>. All rights reserved.
          </div>

          <div className="developer-credit-badge">
            <span>Design & Development</span>
            <a
              href="https://ajay-m.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              title="Visit Ajay M's Portfolio"
            >
              Ajay M
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
