import React from 'react';
import '../styles/components/Footer.css';
import {
  Phone,
  MapPin,
  Download,
  ArrowUpRight,
  MessageSquare
} from 'lucide-react';

export default function Footer({ siteLogo = '/images/logo/logoforbody.png', onOpenBrochure, onOpenEnquiry, onNavigate }) {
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
              src={siteLogo}
              alt="SriHrish Cement Works"
              className="footer-logo-img"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = "/images/logo/Sri Hrish url logo (1).png";
              }}
            />
            <p className="footer-brand-desc">
              Pioneering high-tensile M25 precast RCC compound walls and boundary solutions in Tenkasi, Tamil Nadu. Founded 5 years ago by <strong>BS. Kannan</strong> with 50+ completed landmark projects, skilled human craftsmanship, and 50+ year structural endurance.
            </p>

            {/* Social Media Icons */}
            <div className="footer-socials">
              <a
                href="https://www.instagram.com/srihrishcement?exln=MWhkMXNkeHhkcGdwdQ=="
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-link"
                title="Follow SriHrish Cement Works on Instagram"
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
                <a onClick={() => handleNavClick('projects')}>Photo Gallery & Projects</a>
              </li>
              <li className="footer-link-item">
                <a onClick={() => handleNavClick('about')}>About Founder BS. Kannan</a>
              </li>
              <li className="footer-link-item">
                <a onClick={() => handleNavClick('products')}>Manufactured Products</a>
              </li>
              <li className="footer-link-item">
                <a onClick={() => handleNavClick('why-choose')}>Why Choose Sri Hrish</a>
              </li>
              <li className="footer-link-item">
                <a onClick={() => handleNavClick('testimonials')}>Client Testimonials</a>
              </li>
              <li className="footer-link-item">
                <a onClick={() => handleNavClick('contact')}>Instant Cost Estimator</a>
              </li>
              <li className="footer-link-item">
                <a onClick={() => handleNavClick('checkout')}>Order Online & State Shipping</a>
              </li>
              <li className="footer-link-item">
                <a onClick={() => handleNavClick('profile')}>Customer Login & Profile</a>
              </li>
              <li className="footer-link-item">
                <a onClick={() => handleNavClick('my-orders')}>My Orders & Invoice PDF</a>
              </li>
              <li className="footer-link-item">
                <a onClick={() => handleNavClick('admin')}>Business CRM Portal</a>
              </li>
            </ul>
          </div>

          {/* Col 3: Exact Factory Manufactured Products */}
          <div>
            <h4 className="footer-heading">Our Factory Products</h4>
            <ul className="footer-links-list">
              <li className="footer-link-item">
                <a onClick={() => handleNavClick('products')}>Readymade Precast RCC Compound Wall</a>
              </li>
              <li className="footer-link-item">
                <a onClick={() => handleNavClick('products')}>RCC Well Rings & Septic Tank Drainage Rings</a>
              </li>
              <li className="footer-link-item">
                <a onClick={() => handleNavClick('products')}>Heavy-Duty Precast Cement Park Benches</a>
              </li>
              <li className="footer-link-item">
                <a onClick={() => handleNavClick('products')}>Architectural Designer & Textured Cement Panels</a>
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
                  <strong className="footer-contact-title">SriHrish Cement Works</strong>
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
            © 2026 <strong>SriHrish cement works</strong>. All rights reserved.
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
