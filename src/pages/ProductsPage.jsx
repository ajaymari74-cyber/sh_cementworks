import React from 'react';
import ProductsSection from '../components/ProductsSection';
import { 
  CheckCircle2, 
  XCircle, 
  ArrowRight, 
  PhoneCall, 
  ShieldCheck, 
  Wrench
} from 'lucide-react';

export default function ProductsPage({ products, onNavigate, onSelectProductForEnquiry, onOrderProduct }) {
  // Direct technical comparison between traditional brick boundary walls and precast RCC walls
  const COMPARISON_DATA = [
    {
      feature: 'Installation Speed',
      precast: '350 – 500 Running Ft / Day',
      brick: '40 – 60 Running Ft / Day (8x Slower)',
      precastWin: true
    },
    {
      feature: 'Water & Curing Delay',
      precast: 'Zero Curing Needed (Ready to Use)',
      brick: '14 – 21 Days Continuous Water Curing',
      precastWin: true
    },
    {
      feature: 'Plastering & Painting',
      precast: 'Zero Plastering Required (Factory Smooth)',
      brick: 'Mandatory Double-Coat Cement Plastering',
      precastWin: true
    },
    {
      feature: 'Relocatability',
      precast: '100% Dismantlable & Reusable if Plot Expands',
      brick: 'Zero Reuse (Total Demolition Loss)',
      precastWin: true
    },
    {
      feature: 'Overall Cost Savings',
      precast: '40% to 50% Cheaper than Brick + Plaster',
      brick: 'High Labor, Sand, Brick & Mortar Costs',
      precastWin: true
    },
    {
      feature: 'Design Life & Durability',
      precast: '50+ Years (High-Tensile Steel Core)',
      brick: '15 – 20 Years (Prone to Efflorescence & Cracks)',
      precastWin: true
    }
  ];

  const INSTALLATION_STEPS = [
    {
      step: '01',
      title: 'Boundary Line Survey & Pit Excavation',
      desc: 'Our engineering crew uses laser leveling to mark post centers at 7ft intervals and excavates 3ft-4ft deep foundation pits.'
    },
    {
      step: '02',
      title: 'Prestressed Column Erection & Grouting',
      desc: 'Heavy-duty notched concrete columns are plumbed with spirit levels and anchored with M20 concrete foundation footing.'
    },
    {
      step: '03',
      title: 'Interlocking Panel Slide-In',
      desc: 'Tongue-and-groove reinforced panels are smoothly slid into the dual vertical column channels with zero mortar needed.'
    },
    {
      step: '04',
      title: 'Top Cap Sealing & Barbed Wire Arming',
      desc: 'Panels are locked with top weather caps and optional concertina razor wire / Y-post security extensions are bolted on.'
    }
  ];

  return (
    <div className="products-page-view">
      {/* 1. Page Hero Banner with Breadcrumbs */}
      <section className="page-hero-banner">
        <div className="container">
          <div className="page-breadcrumb">
            <span onClick={() => onNavigate('home')} className="crumb-link">Home</span>
            <span className="crumb-sep">/</span>
            <span className="crumb-current">Products & Specifications</span>
          </div>
          <h1 className="page-hero-title">
            Factory Direct Precast Concrete Products & Technical Catalog
          </h1>
          <p className="page-hero-subtitle">
            Explore our complete range of certified M25/M30 precast compound walls, RRC well rings, heavy-duty cement benches, and architectural designer panels. All items manufactured in our Tenkasi facility with high-frequency compaction.
          </p>
        </div>
      </section>

      {/* 2. Full Products Section Component (Hotel Menu Cards with Category Filter, Search & View Switcher) */}
      <ProductsSection
        products={products}
        onOrderProduct={onOrderProduct}
        onSelectProductForEnquiry={(prodTitle) => {
          onSelectProductForEnquiry(prodTitle);
          onNavigate('contact');
        }}
      />

      {/* 3. Precast RCC Wall vs Traditional Brick Wall Comparison Table */}
      <section className="section-padding comparison-section">
        <div className="container">
          <div className="section-header">
            <div className="section-tag">
              <ShieldCheck size={14} />
              <span>Engineering Superiority</span>
            </div>
            <h2 className="section-title">
              Why Precast RCC Outperforms Traditional Brick Walls
            </h2>
            <p className="section-subtitle">
              Compare the cost, erection speed, and maintenance requirements between traditional brick masonry and our factory-compacted precast systems.
            </p>
          </div>

          <div className="comparison-table-wrap">
            <table className="comparison-table">
              <thead>
                <tr>
                  <th>Performance Metric</th>
                  <th className="highlight-col">Sri Hrish Precast RCC System</th>
                  <th>Traditional Brick & Mortar Wall</th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON_DATA.map((row, idx) => (
                  <tr key={idx}>
                    <td className="metric-col">
                      <strong>{row.feature}</strong>
                    </td>
                    <td className="highlight-col">
                      <div className="table-cell-content">
                        <CheckCircle2 size={16} color="#16A34A" />
                        <span>{row.precast}</span>
                      </div>
                    </td>
                    <td>
                      <div className="table-cell-content text-muted">
                        <XCircle size={16} color="#EF4444" />
                        <span>{row.brick}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 4. Turnkey Installation Process */}
      <section className="section-padding install-process-section">
        <div className="container">
          <div className="section-header">
            <div className="section-tag">
              <Wrench size={14} />
              <span>Turnkey Execution</span>
            </div>
            <h2 className="section-title">
              How We Erect 500 Feet of Wall Daily
            </h2>
            <p className="section-subtitle">
              Our specialized mobile installation crews handle everything from boundary pit excavation to final weather-cap alignment across your property.
            </p>
          </div>

          <div className="install-steps-grid">
            {INSTALLATION_STEPS.map((s, idx) => (
              <div key={idx} className="install-step-card">
                <span className="install-step-num">{s.step}</span>
                <h4 className="install-step-title">{s.title}</h4>
                <p className="install-step-desc">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Custom Orders & Bulk Contracting Banner */}
      <section className="products-bottom-cta">
        <div className="container">
          <div className="products-cta-card">
            <div className="products-cta-content">
              <h3>Need Custom Sized Panels or Bulk Layout Development?</h3>
              <p>
                We provide custom mould castings, developer contractor rates, and dedicated transport logistics for industrial parks and real estate plotting layouts across Tamil Nadu.
              </p>
              <div className="products-cta-buttons">
                <button
                  className="btn btn-primary"
                  onClick={() => onNavigate('contact')}
                >
                  <span>Request Custom Technical Quote</span>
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
