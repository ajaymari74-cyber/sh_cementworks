import React from 'react';
import ProjectsSection from '../components/ProjectsSection';
import { 
  ArrowRight, 
  PhoneCall 
} from 'lucide-react';

export default function ProjectsPage({ projectImages, onNavigate }) {
  const STATS = [
    { label: 'Completed Installations', val: '50+', desc: 'Executed by professional human masons' },
    { label: 'Running Feet Erected', val: '150,000+', desc: 'High-compaction precast walling' },
    { label: 'Quality Compliance', val: 'IS 456', desc: 'Dense M25/M30 certified concrete' },
    { label: 'Structural Durability', val: '50+ Yrs', desc: 'Permanent boundary protection' }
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
            On-Site Precast Concrete Engineering Gallery
          </h1>
          <p className="page-hero-subtitle">
            Authentic photo gallery documenting our executed precast concrete compound walls, manufacturing casting yard, and heavy civil boundary installations.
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

      {/* 3. Full Projects Gallery: Album Style One-by-One Scrolling & View All (Pure Images Only) */}
      <ProjectsSection projectImages={projectImages} onNavigate={onNavigate} />

      {/* 4. Free On-Site Land Survey Consultation Banner */}
      <section className="projects-bottom-cta">
        <div className="container">
          <div className="projects-cta-card">
            <div className="projects-cta-content">
              <h3>Planning a Compound Wall for Your Site?</h3>
              <p>
                Invite our technical team for a comprehensive ground survey. We measure perimeter distances, analyze ground leveling, and provide an exact direct-factory quotation with zero hidden charges.
              </p>
              <div className="projects-cta-buttons">
                <button
                  type="button"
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
