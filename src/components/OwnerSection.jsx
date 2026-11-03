import React from 'react';
import { 
  Award, 
  ShieldCheck, 
  PhoneCall, 
  ArrowRight, 
  Building2, 
  MapPin, 
  CheckCircle2, 
  MessageCircle
} from 'lucide-react';

export default function OwnerSection({ onOpenAboutModal, onNavigateAbout }) {
  const handleProfileClick = () => {
    if (onNavigateAbout) {
      onNavigateAbout();
    } else if (onOpenAboutModal) {
      onOpenAboutModal();
    }
  };

  return (
    <section id="about" className="leadership-section-wrapper">
      <div className="container">
        {/* Section Header */}
        <div className="leadership-heading-block">
          <div className="leadership-section-tag">
            <Building2 size={15} />
            <span>Company Heritage & Leadership</span>
          </div>
          <h2 className="leadership-main-title">
            Our <span className="leadership-gradient-accent">Leadership</span>
          </h2>
          <p className="leadership-main-subtitle">
            Meet the minds behind Sri Harish Cement Works — leading the way in innovation, structural engineering, and people-first solutions.
          </p>
        </div>

        {/* Master Leadership Card */}
        <div className="leadership-master-card">
          {/* Left Column: Visual & Engineering Showcase */}
          <div className="leadership-photo-col">
            <div className="leadership-photo-bg-wrap">
              <img
                src="/images/sliding images/cement products.png"
                alt="Sri Harish Precast Manufacturing Plant Tenkasi"
                className="leadership-photo-img"
              />
              <div className="leadership-photo-overlay" />
            </div>

            {/* Floating Top Pill */}
            <div className="leadership-float-pill top-pill">
              <Award size={16} color="#F59E0B" />
              <span>5+ Years Precast Excellence</span>
            </div>

            {/* Official Emblem Center Badge */}
            <div className="leadership-emblem-badge">
              <img
                src="/images/logo/logoforbody.png"
                alt="Sri Harish Cement Works Official Insignia"
                className="leadership-emblem-logo"
              />
              <div className="leadership-emblem-label">
                <span>ESTD. 2021 • TENKASI, TAMIL NADU</span>
              </div>
            </div>

            {/* Floating Bottom Founder Card */}
            <div className="leadership-float-founder-card">
              <div className="founder-avatar-circle">
                <span>BSK</span>
              </div>
              <div className="founder-avatar-info">
                <h4>BS. Kannan</h4>
                <p>Founder & Managing Director</p>
                <span className="founder-loc">
                  <MapPin size={12} /> Ambai Main Road, Tenkasi
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Executive Profile & Mission */}
          <div className="leadership-content-col">
            <div className="leadership-badge-tag-row">
              <span className="leadership-role-badge">
                <Award size={14} />
                <span>Founder & Managing Director</span>
              </span>
              <span className="leadership-verified-badge">
                <ShieldCheck size={14} />
                <span>Certified Precast Engineer</span>
              </span>
            </div>

            <h3 className="leadership-name">BS. Kannan</h3>
            <p className="leadership-role">
              Master Handcrafted Precast Concrete in Tenkasi • Sri Harish Cement Works
            </p>

            <div className="leadership-bio-paragraphs">
              <p className="leadership-bio-para">
                <span className="leadership-drop-cap">B</span>S. Kannan founded <strong>Sri Harish Cement Works</strong> in Tenkasi 5 years ago with a steadfast commitment: delivering unmatched structural resilience and permanent boundary protection through dedicated human craftsmanship and superior concrete mix designs.
              </p>
              <p className="leadership-bio-para">
                Rejecting automated shortcut machinery, our yard is powered by experienced, professional human workers and master masons. Every steel reinforcement cage, mold alignment, and curing cycle is personally overseen and monitored by BS. Kannan on-site. Under his direct leadership, Sri Harish has successfully completed over <strong>50+ landmark installations</strong> with zero defects and enduring 50+ year strength.
              </p>
            </div>

            {/* 4-Pillars Metric Strip */}
            <div className="leadership-metrics-strip">
              <div className="leadership-metric-box">
                <div className="metric-val">5+</div>
                <div className="metric-lbl">Years Excellence</div>
              </div>
              <div className="leadership-metric-box">
                <div className="metric-val">100%</div>
                <div className="metric-lbl">Human Monitored</div>
              </div>
              <div className="leadership-metric-box">
                <div className="metric-val">50+</div>
                <div className="metric-lbl">Completed Projects</div>
              </div>
              <div className="leadership-metric-box">
                <div className="metric-val">40%</div>
                <div className="metric-lbl">Cost Savings</div>
              </div>
            </div>

            {/* Direct Value Checklist */}
            <div className="leadership-check-grid">
              <div className="leadership-check-item">
                <CheckCircle2 size={16} color="#16A34A" />
                <span>Direct factory supply with zero middleman commissions</span>
              </div>
              <div className="leadership-check-item">
                <CheckCircle2 size={16} color="#16A34A" />
                <span>Rapid mobile crane turnkey erection (350–500 ft/day)</span>
              </div>
              <div className="leadership-check-item">
                <CheckCircle2 size={16} color="#16A34A" />
                <span>Strict IS 456-2000 certified void-free M25/M30 concrete</span>
              </div>
            </div>

            {/* Bottom Actions Row */}
            <div className="leadership-bottom-row">
              <button
                className="leadership-profile-btn"
                onClick={handleProfileClick}
              >
                <span>Read Full Company Profile</span>
                <ArrowRight size={16} />
              </button>

              <a
                href="tel:8668037036"
                className="leadership-contact-pill-btn"
                title="Call BS. Kannan Directly"
              >
                <PhoneCall size={15} />
                <span>Call BS. Kannan</span>
              </a>

              <a
                href="https://wa.me/918668037036?text=Hello%20BS.%20Kannan,%20I%20am%20contacting%20you%20from%20your%20website%20for%20a%20precast%20compound%20wall%20quote."
                target="_blank"
                rel="noopener noreferrer"
                className="leadership-whatsapp-pill-btn"
                title="Chat on WhatsApp"
              >
                <MessageCircle size={15} />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
