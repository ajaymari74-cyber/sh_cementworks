import React from 'react';
import '../styles/components/OwnerSection.css';
import {
  Award,
  ShieldCheck,
  PhoneCall,
  ArrowRight,
  Building2,
  MapPin,
  CheckCircle2,
  MessageCircle,
  Users,
  HardHat,
  Factory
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
    <section id="about" className="leadership-section-wrapper" aria-label="Company Heritage & Leadership">
      <div className="container">
        {/* Section Header */}
        <div className="leadership-heading-block">
          <div className="leadership-section-tag">
            <Building2 size={15} />
            <span>Company Heritage & Direct Leadership</span>
          </div>
          <h2 className="leadership-main-title">
            Master Precast Engineering & <span className="leadership-gradient-accent">Direct Leadership</span>
          </h2>
          <p className="leadership-main-subtitle">
            Founded 5 years ago in Tenkasi by <strong>BS. Kannan</strong> — driven by skilled human craftsmanship, strict on-site quality monitoring, and over 50+ completed landmark boundary installations.
          </p>
        </div>

        {/* Master Leadership Card */}
        <div className="leadership-master-card">
          {/* Left Column: Visual & Engineering Showcase */}
          <div className="leadership-photo-col">
            <div className="leadership-photo-bg-wrap">
              <img
                src="/images/sliding images/sliding-img1.png"
                alt="Sri Hrish Precast Manufacturing Plant Tenkasi"
                className="leadership-photo-img"
              />
              <div className="leadership-photo-overlay" />
            </div>

            {/* Floating Top Pill */}
            <div className="leadership-float-pill top-pill">
              <Award size={16} color="#F59E0B" />
              <span>5+ Years Precast Mastery • Estd. 2021</span>
            </div>

            {/* Official Emblem Center Badge */}
            <div className="leadership-emblem-badge">
              <img
                src="/images/logo/logoforbody.png"
                alt="Sri Hrish Cement Works Official Insignia"
                className="leadership-emblem-logo"
              />
              <div className="leadership-emblem-label">
                <span>SRI HRISH CEMENT WORKS • TENKASI YARD</span>
              </div>
              <div className="leadership-emblem-subtag">
                <HardHat size={12} />
                <span>100% Human-Supervised Production</span>
              </div>
            </div>

            {/* Floating Bottom Founder Card */}
            <div className="leadership-float-founder-card">
              <div className="founder-avatar-circle">
                <span className="founder-avatar-initials">BSK</span>
              </div>
              <div className="founder-avatar-info">
                <h4>BS. Kannan</h4>
                <p>Founder & Technical Superintendent</p>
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
                <span>On-Site Quality Monitoring</span>
              </span>
              <span className="leadership-artisan-badge">
                <Users size={14} />
                <span>Skilled Human Workforce</span>
              </span>
            </div>

            <h3 className="leadership-name">BS. Kannan</h3>
            <p className="leadership-role">
              Founder & Chief Technical Director • Sri Hrish Cement Works, Tenkasi
            </p>

            <div className="leadership-bio-paragraphs">
              <p className="leadership-bio-para">
                <span className="leadership-drop-cap">F</span>ive years ago, <strong>BS. Kannan</strong> established <strong>Sri Hrish Cement Works</strong> on Ambai Main Road, Tenkasi, with a clear conviction: unmatched concrete durability comes from genuine craftsmanship, dense vibratory casting, and honest direct-yard pricing.
              </p>
              <p className="leadership-bio-para">
                Rejecting automated shortcut machines that often create brittle voids, our yard is powered by <strong>dedicated, professional human workers and master masons</strong>. Every steel reinforcement mesh, concrete aggregate ratio, and curing stage is <strong>personally overseen and monitored on-site by BS. Kannan</strong>. Under his direct supervision, Sri Hrish has successfully completed over <strong>50+ landmark boundary projects</strong> with zero defects and 50+ year permanent strength.
              </p>
            </div>

            {/* 4 Core Factory Manufacturing Products */}
            <div className="leadership-products-overview">
              <div className="leadership-products-title">
                <Factory size={14} />
                <span>Our Factory Manufactured Products:</span>
              </div>
              <div className="leadership-products-pills">
                <span className="product-spec-pill">1. Readymade Precast RCC Compound Wall</span>
                <span className="product-spec-pill">2. RCC Well Rings & Septic Tank Drainage Rings</span>
                <span className="product-spec-pill">3. Heavy-Duty Precast Cement Park Benches</span>
                <span className="product-spec-pill">4. Architectural Designer & Textured Cement Panels</span>
              </div>
            </div>

            {/* 4-Pillars Metric Strip */}
            <div className="leadership-metrics-strip">
              <div className="leadership-metric-box">
                <div className="metric-val">5+</div>
                <div className="metric-lbl">Years Established</div>
              </div>
              <div className="leadership-metric-box">
                <div className="metric-val">50+</div>
                <div className="metric-lbl">Completed Projects</div>
              </div>
              <div className="leadership-metric-box">
                <div className="metric-val">100%</div>
                <div className="metric-lbl">Human Monitored</div>
              </div>
              <div className="leadership-metric-box">
                <div className="metric-val">40%</div>
                <div className="metric-lbl">Cost Savings</div>
              </div>
            </div>

            {/* Direct Technical Value Checklist */}
            <div className="leadership-check-grid">
              <div className="leadership-check-item">
                <CheckCircle2 size={16} color="#16A34A" />
                <span>Direct factory supply with zero broker commissions or middleman costs</span>
              </div>
              <div className="leadership-check-item">
                <CheckCircle2 size={16} color="#16A34A" />
                <span>Rapid mobile crane turnkey erection (350–500 ft completed per day)</span>
              </div>
              <div className="leadership-check-item">
                <CheckCircle2 size={16} color="#16A34A" />
                <span>High-grade dense M25 concrete with strict IS 456-2000 certified curing</span>
              </div>
            </div>

            {/* Bottom Actions Row */}
            <div className="leadership-bottom-row">
              <button
                type="button"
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
                title="Chat with BS. Kannan on WhatsApp"
              >
                <MessageCircle size={15} />
                <span>WhatsApp Enquiry</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
