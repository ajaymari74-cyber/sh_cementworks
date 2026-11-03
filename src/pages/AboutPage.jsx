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
      icon: <Factory size={28} color="#0A21C0" />,
      title: 'State-of-the-Art Tenkasi Plant',
      desc: 'Our automated yard features 100-meter hydraulic prestressing beds, high-frequency vibratory compaction tables, and dedicated steam/water curing ponds.'
    },
    {
      icon: <Clock size={28} color="#0A21C0" />,
      title: 'Rapid 4x Turnkey Installation',
      desc: 'Equipped with dedicated mobile crane trucks and trained erection specialists capable of installing 350 to 500 running feet of boundary wall daily.'
    },
    {
      icon: <Award size={28} color="#0A21C0" />,
      title: 'Direct Factory Sourcing',
      desc: 'No distributors or middlemen markups. Every quotation comes straight from our Tenkasi manufacturing plant, saving you up to 45% compared to brick walls.'
    }
  ];

  const MILESTONES = [
    {
      year: '2012',
      title: 'Foundation in Tenkasi',
      desc: 'Established by BS. Kannan with manual precast moulds catering to local farmland boundaries.'
    },
    {
      year: '2016',
      title: 'Hydraulic Prestressing Modernization',
      desc: 'Upgraded to heavy-duty automated prestressing beds and computerized concrete batching systems.'
    },
    {
      year: '2020',
      title: '500,000 Running Feet Milestone',
      desc: 'Crossed half a million running feet of installed precast walls across southern Tamil Nadu.'
    },
    {
      year: '2024',
      title: 'Expanded Product Portfolio',
      desc: 'Introduced heavy-duty RCC well rings, precast cement park benches, and architectural 3D textured panels.'
    },
    {
      year: '2026',
      title: '500+ Projects & Full Modernization',
      desc: 'Premier precast concrete manufacturer in South Tamil Nadu with dedicated crane logistics and statewide fleet.'
    }
  ];

  const MACHINERY_LIST = [
    { name: '100m Hydraulic Prestressing Tensioning Bed', spec: 'Tensions up to 10 high-tensile steel wire tendons simultaneously' },
    { name: 'High-Frequency Vibration Shaker Tables', spec: 'Eliminates air bubbles for 100% void-free M25/M30 concrete density' },
    { name: 'Automatic Concrete Batching Plant', spec: 'Accurate laser-weighed proportioning of Portland cement, aggregate & water' },
    { name: 'Submerged Water Curing Tanks', spec: 'Full 21-day hydration curing ensuring maximum decadal compressive strength' },
    { name: 'Universal Compressive Strength Testing Rig', spec: 'In-house batch-wise quality certification before dispatch' },
    { name: 'Specialized Hydraulic Mobile Crane Fleet', spec: 'Safe loading, transport, and site foundation placement' }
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
                Today, with over 500 completed sites and 1.2 million running feet installed, our reputation rests on every single panel that leaves our yard. We do not cut corners on steel gauge or cement grade. When you partner with us, you deal directly with the manufacturer."
              </p>

              <div className="about-md-highlights">
                <div className="md-hl-item">
                  <CheckCircle2 size={18} color="#16A34A" />
                  <span>14+ Years Hands-On Civil & Precasting Expertise</span>
                </div>
                <div className="md-hl-item">
                  <CheckCircle2 size={18} color="#16A34A" />
                  <span>100% In-House Manufacturing in Tenkasi</span>
                </div>
                <div className="md-hl-item">
                  <CheckCircle2 size={18} color="#16A34A" />
                  <span>Strict IS 456-2000 Civil Concrete Standards</span>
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
              Every stage of production—from raw material testing to final site crane erection—is supervised by seasoned precast engineers.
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

      {/* 4. Manufacturing Facility & Machinery Showcase */}
      <section className="section-padding about-machinery-section">
        <div className="container">
          <div className="section-header">
            <div className="section-tag">
              <Cpu size={14} />
              <span>Plant & Technology</span>
            </div>
            <h2 className="section-title">
              Our Tenkasi Automated Precasting Yard
            </h2>
            <p className="section-subtitle">
              Precision machinery and industrial infrastructure powering consistent high-density output every single day.
            </p>
          </div>

          <div className="machinery-grid">
            {MACHINERY_LIST.map((m, idx) => (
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
              <span>Our Journey</span>
            </div>
            <h2 className="section-title">
              Over a Decade of Growth & Innovation
            </h2>
            <p className="section-subtitle">
              From our humble beginnings in 2012 to becoming South Tamil Nadu's leading precast manufacturer.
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
