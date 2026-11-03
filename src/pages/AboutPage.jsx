import React from 'react';
import { 
  ShieldCheck, 
  Award, 
  CheckCircle2, 
  PhoneCall, 
  ArrowRight, 
  Clock, 
  Users, 
  Cpu,
  Factory
} from 'lucide-react';

export default function AboutPage({ onNavigate }) {
  const CORE_PILLARS = [
    {
      icon: <ShieldCheck size={28} color="#0A21C0" />,
      title: 'Uncompromising Concrete Strength',
      desc: 'We cast every panel and column using certified M25 and M30 grade high-compaction concrete reinforced with 4mm/6mm high-tensile carbon steel.'
    },
    {
      icon: <Factory size={28} color="#4e3f6e" />,
      title: 'Tenkasi Handcrafted Precast Yard',
      desc: 'Our yard features precision hand-aligned steel molds, professional rebar binding cages, vibratory tables, and dedicated 14-day water curing ponds under constant supervision.'
    },
    {
      icon: <Clock size={28} color="#4e3f6e" />,
      title: 'Rapid 4x Turnkey Installation',
      desc: 'Equipped with dedicated mobile crane trucks and trained erection specialists capable of installing 350 to 500 running feet of boundary wall daily.'
    },
    {
      icon: <Award size={28} color="#4e3f6e" />,
      title: 'Direct Factory Sourcing',
      desc: 'No distributors or middlemen markups. Every quotation comes straight from our Tenkasi manufacturing plant, saving you up to 45% compared to brick walls.'
    }
  ];

  const MILESTONES = [
    {
      year: '2021',
      title: 'Foundation in Tenkasi',
      desc: 'Established 5 years ago by BS. Kannan with professional human masons and master concrete artisans dedicated to superior compound walls.'
    },
    {
      year: '2022',
      title: 'Precision Mold & Rebar Standards',
      desc: 'Standardized M25/M30 high-compaction concrete mixes and heavy-duty grooved H-column casting with personal owner inspection.'
    },
    {
      year: '2023',
      title: 'RCC Well Rings & Drainage Launch',
      desc: 'Introduced reinforced spun hydraulic well rings and soak pit rings for agricultural and domestic infrastructure.'
    },
    {
      year: '2024',
      title: 'Seating & Architectural Facades',
      desc: 'Expanded into heavy-duty precast cement park benches and architectural 3D textured designer boundary panels.'
    },
    {
      year: '2026',
      title: '50+ Landmark Projects Delivered',
      desc: 'Trusted precast manufacturer in Tenkasi with 50+ successful installations, 100% human-crafted precision, and zero-defect quality.'
    }
  ];

  const CRAFT_PROCESS_LIST = [
    { name: 'Senior Mason Rebar Fabrication', spec: 'Hand-tied high-tensile carbon steel reinforcement cages built to exact engineering drawings' },
    { name: 'Precision Hand-Aligned Steel Formwork', spec: 'Heavy gauge steel molds hand-lubricated and laser-checked for zero groove misalignment' },
    { name: 'Monitored Mechanical Vibration Compaction', spec: 'Dense mechanical vibration supervised by master craftsmen for void-free M25/M30 concrete' },
    { name: '14-Day Submerged Water Curing Tanks', spec: 'Complete deep hydration curing ensuring maximum decadal compressive strength without shortcuts' },
    { name: 'Personal Batch-by-Batch Owner Inspection', spec: 'Every single panel, column, and ring inspected on-site by BS. Kannan before release' },
    { name: 'Specialized Hydraulic Mobile Crane Fleet', spec: 'Careful loading, transportation, and laser-guided alignment on your site' }
  ];

  return (
    <div className="about-page-view">
      {/* 1. Page Hero Banner with Breadcrumbs */}
      <section className="page-hero-banner">
        <div className="container">
          <div className="page-breadcrumb">
            <span onClick={() => onNavigate('home')} className="crumb-link">Home</span>
            <span className="crumb-sep">/</span>
            <span className="crumb-current">About Us</span>
          </div>
          <h1 className="page-hero-title">
            Pioneering Engineered Precast Concrete in Tamil Nadu
          </h1>
          <p className="page-hero-subtitle">
            Founded and directed by BS. Kannan in Tenkasi, Sri Harish Cement Works is committed to manufacturing high-tensile precast RCC compound walls and infrastructure products built to last for generations.
          </p>
        </div>
      </section>

      {/* 2. Managing Director Story & Philosophy */}
      <section className="section-padding about-md-section">
        <div className="container">
          <div className="about-md-grid">
            <div className="about-md-image-col">
              <div className="about-md-img-frame">
                <img
                  src="/images/logo/logoforbody.png"
                  alt="Sri Harish Cement Works & BS. Kannan"
                  className="about-md-featured-img"
                />
                <div className="about-md-badge">
                  <Award size={18} />
                  <span>BS. Kannan — Managing Director</span>
                </div>
              </div>
            </div>

            <div className="about-md-content-col">
              <span className="section-tag">
                <Users size={14} />
                <span>Leadership & Vision</span>
              </span>
              <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '16px' }}>
                Engineering Trust, One Concrete Panel at a Time
              </h2>
              <p className="about-md-text">
                "When I founded <strong>Sri Harish Cement Works</strong> in Tenkasi, property owners and farmers were constantly frustrated by traditional brick compound walls: they took months to build, cracked with seasonal rain, required continuous plastering, and cost a fortune in mason labor.
              </p>
              <p className="about-md-text">
                My objective was simple: build a factory-controlled, prestressed precast concrete system that can be installed in a single day, costs 40% less, and never requires a single coat of plaster or paint for 50 years.
              </p>
              <p className="about-md-text">
                Today, with over 50 completed projects delivered across Tenkasi and surrounding regions, our reputation rests on every single panel that leaves our yard. We do not use automated shortcuts—instead, our experienced human masons build each piece with care, and I personally inspect every batch before it is dispatched to your site."
              </p>

              <div className="about-md-highlights">
                <div className="md-hl-item">
                  <CheckCircle2 size={18} color="#16A34A" />
                  <span>5+ Years Dedicated Civil & Precasting Craftsmanship</span>
                </div>
                <div className="md-hl-item">
                  <CheckCircle2 size={18} color="#16A34A" />
                  <span>100% In-House Human Craftsmanship in Tenkasi</span>
                </div>
                <div className="md-hl-item">
                  <CheckCircle2 size={18} color="#16A34A" />
                  <span>Direct Personal Monitoring by Owner BS. Kannan</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Core Pillars of Quality */}
      <section className="section-padding about-pillars-section">
        <div className="container">
          <div className="section-header">
            <div className="section-tag">
              <ShieldCheck size={14} />
              <span>Our Operating Philosophy</span>
            </div>
            <h2 className="section-title">
              Why Sri Harish Sets the Industry Standard
            </h2>
            <p className="section-subtitle">
              Every stage of production—from raw material selection to final on-site crane erection—is supervised by founder BS. Kannan and our senior masons.
            </p>
          </div>

          <div className="about-pillars-grid">
            {CORE_PILLARS.map((p, idx) => (
              <div key={idx} className="about-pillar-card">
                <div className="about-pillar-icon">{p.icon}</div>
                <h4 className="about-pillar-title">{p.title}</h4>
                <p className="about-pillar-desc">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Manufacturing Facility & Craftsmanship Showcase */}
      <section className="section-padding about-machinery-section">
        <div className="container">
          <div className="section-header">
            <div className="section-tag">
              <Cpu size={14} />
              <span>Workshop & Handcrafted Standards</span>
            </div>
            <h2 className="section-title">
              Our Tenkasi Handcrafted Precasting Yard
            </h2>
            <p className="section-subtitle">
              Professional human craftsmanship driven by skilled masons with continuous personal monitoring by founder BS. Kannan on every project.
            </p>
          </div>

          <div className="machinery-grid">
            {CRAFT_PROCESS_LIST.map((m, idx) => (
              <div key={idx} className="machinery-card">
                <div className="machinery-card-num">0{idx + 1}</div>
                <h4 className="machinery-card-title">{m.name}</h4>
                <p className="machinery-card-spec">{m.spec}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Company Journey Timeline */}
      <section className="section-padding about-timeline-section">
        <div className="container">
          <div className="section-header">
            <div className="section-tag">
              <Clock size={14} />
              <span>Our 5-Year Journey</span>
            </div>
            <h2 className="section-title">
              5+ Years of Dedicated Growth & Craftsmanship
            </h2>
            <p className="section-subtitle">
              From our establishment in 2021 to completing 50+ successful installations across Tenkasi and surrounding regions.
            </p>
          </div>

          <div className="timeline-container">
            {MILESTONES.map((m, idx) => (
              <div key={idx} className="timeline-item">
                <div className="timeline-badge">{m.year}</div>
                <div className="timeline-content">
                  <h4 className="timeline-title">{m.title}</h4>
                  <p className="timeline-desc">{m.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Factory Visit Invitation CTA */}
      <section className="about-bottom-cta">
        <div className="container">
          <div className="about-cta-card">
            <div className="about-cta-content">
              <h3>Visit Our Tenkasi Manufacturing Yard</h3>
              <p>
                We invite contractors, property developers, and landowners to visit our plant. Inspect our hydraulic prestressing beds, check sample panel breaking strength, and meet BS. Kannan in person.
              </p>
              <div className="about-cta-buttons">
                <button
                  className="btn btn-primary"
                  onClick={() => onNavigate('contact')}
                >
                  <span>Get Factory Location & Directions</span>
                  <ArrowRight size={17} />
                </button>
                <a
                  href="tel:8668037036"
                  className="btn btn-secondary"
                >
                  <PhoneCall size={17} />
                  <span>Call to Schedule Visit: 86680 37036</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
