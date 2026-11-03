import React from 'react';
import ProjectsSection from '../components/ProjectsSection';
import { 
  MapPin, 
  ArrowRight, 
  PhoneCall 
} from 'lucide-react';

export default function ProjectsPage({ onNavigate }) {
  const STATS = [
    { label: 'Completed Installations', val: '500+', desc: 'Sites delivered on schedule' },
    { label: 'Running Feet Installed', val: '1.2M+', desc: 'Rigid precast compound walling' },
    { label: 'Districts Covered', val: '14+', desc: 'Across Tamil Nadu & Kerala border' },
    { label: 'Structural Guarantee', val: '10 Yrs', desc: 'Warranty on all RCC columns & panels' }
  ];

  const DISTRICTS = [
    { name: 'Tenkasi District', sites: '180+ Sites', hub: 'Primary Manufacturing Plant' },
    { name: 'Tirunelveli District', sites: '120+ Sites', hub: 'Direct Daily Fleet Delivery' },
    { name: 'Tuticorin / Thoothukudi', sites: '65+ Sites', hub: 'Coastal & Salt-Resistant Grade' },
    { name: 'Madurai District', sites: '50+ Sites', hub: 'Industrial Corridor & Highway' },
    { name: 'Virudhunagar & Sivakasi', sites: '45+ Sites', hub: 'Factory & Fireworks Compounds' },
    { name: 'Kanyakumari & Nagercoil', sites: '30+ Sites', hub: 'High-Wind & Rainfall Grade' },
    { name: 'Ramanathapuram', sites: '25+ Sites', hub: 'Agro & Farm Plot Enclosures' },
    { name: 'Kerala Border (Kollam/Punalur)', sites: '20+ Sites', hub: 'Cross-Border Supply Fleet' }
  ];

  return (
    <div className="projects-page-view">
      {/* 1. Page Hero Banner with Breadcrumbs */}
      <section className="page-hero-banner">
        <div className="container">
          <div className="page-breadcrumb">
            <span onClick={() => onNavigate('home')} className="crumb-link">Home</span>
            <span className="crumb-sep">/</span>
            <span className="crumb-current">Site Photo Gallery</span>
          </div>
          <h1 className="page-hero-title">
            Landmark Installations & On-Site Engineering Gallery
          </h1>
          <p className="page-hero-subtitle">
            Authentic photo gallery documenting our executed precast concrete compound walls, factory casting beds, and heavy civil boundary installations across Tamil Nadu.
          </p>
        </div>
      </section>

      {/* 2. Key Stats Strip */}
      <section className="projects-stats-strip">
        <div className="container">
          <div className="stats-strip-grid">
            {STATS.map((st, idx) => (
              <div key={idx} className="stat-strip-card">
                <span className="stat-strip-val">{st.val}</span>
                <strong className="stat-strip-label">{st.label}</strong>
                <span className="stat-strip-desc">{st.desc}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Full Projects Gallery & Masonry Grid Component */}
      <ProjectsSection />

      {/* 4. District Coverage & Logistics Network */}
      <section className="section-padding districts-coverage-section">
        <div className="container">
          <div className="section-header">
            <div className="section-tag">
              <MapPin size={14} />
              <span>Statewide Fleet Coverage</span>
            </div>
            <h2 className="section-title">
              Serving South Tamil Nadu & Kerala Borders
            </h2>
            <p className="section-subtitle">
              With our in-house crane trucks and specialized installation teams, we deliver and install precast compound walls across any terrain in southern Tamil Nadu.
            </p>
          </div>

          <div className="districts-grid">
            {DISTRICTS.map((d, idx) => (
              <div key={idx} className="district-card">
                <div className="district-card-header">
                  <MapPin size={18} color="#0A21C0" />
                  <h4>{d.name}</h4>
                </div>
                <span className="district-sites-count">{d.sites}</span>
                <p className="district-hub-note">{d.hub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Free On-Site Land Survey Banner */}
      <section className="projects-bottom-cta">
        <div className="container">
          <div className="projects-cta-card">
            <div className="projects-cta-content">
              <h3>Planning a Compound Wall for Your Site?</h3>
              <p>
                Invite our chief site engineer for a comprehensive ground survey. We measure perimeter distances, analyze soil bearing capacity, and provide a fixed turnkey quotation with zero hidden charges.
              </p>
              <div className="projects-cta-buttons">
                <button
                  className="btn btn-primary"
                  onClick={() => onNavigate('contact')}
                >
                  <span>Schedule Free Site Survey</span>
                  <ArrowRight size={17} />
                </button>
                <a
                  href="tel:8668037036"
                  className="btn btn-secondary"
                >
                  <PhoneCall size={17} />
                  <span>Call BS. Kannan: 86680 37036</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
