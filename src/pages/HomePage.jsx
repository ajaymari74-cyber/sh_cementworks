import React from 'react';
import HeroSlider from '../components/HeroSlider';
import OwnerSection from '../components/OwnerSection';
import WhyChooseSection from '../components/WhyChooseSection';
import TestimonialsSection from '../components/TestimonialsSection';
import { 
  ArrowRight, 
  Layers, 
  Building2, 
  MapPin, 
  PhoneCall
} from 'lucide-react';

export default function HomePage({ onNavigate, onSelectProductForEnquiry, onOpenAboutModal }) {
  // Top 3 featured precast items for quick preview
  const FEATURED_PRODUCTS = [
    {
      id: 'readymade-compound-wall',
      title: 'Readymade Precast RCC Compound Wall',
      tag: 'Best Seller • Factory Direct',
      grade: 'M25 / M30 High Compaction',
      image: '/images/products/readymade compound wall.webp',
      fallbackImage: '/images/products/readymade compound wall.png',
      desc: 'Interlocking tongue-and-groove prestressed concrete panels. Erects 350-500 running feet per day with zero mortar plastering and 50+ years design life.'
    },
    {
      id: 'rcc-rings',
      title: 'RCC Well Rings & Drainage Rings',
      tag: 'Heavy Civil Infrastructure',
      grade: 'M30 Reinforced Spun Concrete',
      image: '/images/products/rrc rings.webp',
      fallbackImage: '/images/products/rrc rings.png',
      desc: 'Dense vibrated hydraulic concrete rings for deep well sinking, groundwater recharge pits, and septic tank digestion chambers with welded spiral steel rebar.'
    },
    {
      id: 'cement-benches',
      title: 'Heavy-Duty Precast Cement Benches',
      tag: 'Architectural Seating',
      grade: 'M30 Polymer-Infused Finish',
      image: '/images/products/cement benches.webp',
      fallbackImage: '/images/products/cement benches.png',
      desc: 'Heavyweight anti-theft (180kg+) ergonomic concrete seating for public parks, temple premises, educational campuses, and residential gardens.'
    }
  ];

  const RECENT_PROJECTS = [
    {
      title: 'Commercial Industrial Layout Compound Wall',
      location: 'Tenkasi Industrial Belt, TN',
      length: '4,200 Running Feet',
      image: '/images/IMG_20240922_125137.jpg'
    },
    {
      title: 'Agro Farmland High-Perimeter Wall',
      location: 'Shencottai Agro Estate, TN',
      length: '2,800 Running Feet',
      image: '/images/tn_farm_compound_wall_1792641295907.jpg'
    },
    {
      title: 'Highway Perimeter Security Barrier',
      location: 'Tenkasi Bypass Corridor, TN',
      length: '3,500 Running Feet',
      image: '/images/tn_highway_compound_wall_1792641968836.jpg'
    }
  ];

  return (
    <div className="home-page-view">
      {/* 1. Hero Section with Cinematic Sliding Images */}
      <HeroSlider
        onOpenEnquiry={() => onNavigate('contact')}
        onExploreProjects={() => onNavigate('projects')}
        onNavigate={onNavigate}
      />

      {/* 2. Leadership & About Sri Harish Precasting Preview */}
      <OwnerSection onOpenAboutModal={onOpenAboutModal} onNavigateAbout={() => onNavigate('about')} />

      {/* 4. Featured Products Teaser (Hotel Menu Highlights) */}
      <section className="section-padding home-featured-products">
        <div className="container">
          <div className="section-header">
            <div className="section-tag">
              <Layers size={14} />
              <span>Signature Precasting Lineup</span>
            </div>
            <h2 className="section-title">
              Top Featured Precast Concrete Products
            </h2>
            <p className="section-subtitle">
              Engineered for residential layouts, agricultural farms, commercial zones, and civil infrastructure across Tenkasi and surrounding regions.
            </p>
          </div>

          <div className="home-products-preview-grid">
            {FEATURED_PRODUCTS.map((prod) => (
              <div key={prod.id} className="home-product-card">
                <div className="home-product-img-wrap">
                  <img
                    src={prod.image}
                    alt={prod.title}
                    className="home-product-img"
                    onError={(e) => {
                      e.target.src = prod.fallbackImage;
                    }}
                  />
                  <span className="home-product-badge">{prod.tag}</span>
                  <span className="home-product-grade">{prod.grade}</span>
                </div>

                <div className="home-product-body">
                  <div className="home-product-header">
                    <h3 className="home-product-title">{prod.title}</h3>
                  </div>
                  <p className="home-product-desc">{prod.desc}</p>
                  
                  <div className="home-product-actions">
                    <button
                      className="btn btn-primary"
                      onClick={() => {
                        onSelectProductForEnquiry(prod.title);
                        onNavigate('contact');
                      }}
                    >
                      <span>Get Instant Quote</span>
                      <ArrowRight size={15} />
                    </button>
                    <button
                      className="btn btn-secondary"
                      onClick={() => onNavigate('products')}
                    >
                      <span>View Specifications</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Big CTA Button to View Complete Products Page */}
          <div className="home-section-cta-wrap">
            <button
              className="btn btn-primary btn-large-cta"
              onClick={() => onNavigate('products')}
            >
              <span>Explore Complete Product Catalog & Technical Specifications</span>
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </section>

      {/* 5. Why Choose Sri Harish Cement Works? (Bento Grid) */}
      <WhyChooseSection />

      {/* 6. Recent Projects Showcase Teaser */}
      <section className="section-padding home-projects-preview-section">
        <div className="container">
          <div className="section-header">
            <div className="section-tag">
              <Building2 size={14} />
              <span>Completed Installations</span>
            </div>
            <h2 className="section-title">
              Proven Track Record Across Tamil Nadu
            </h2>
            <p className="section-subtitle">
              Over 50+ successful installations across Tenkasi, Shenkottai, Kadayanallur, and surrounding regions.
            </p>
          </div>

          <div className="home-projects-preview-grid">
            {RECENT_PROJECTS.map((proj, idx) => (
              <div key={idx} className="home-project-card">
                <div className="home-project-thumb-wrap">
                  <img src={proj.image} alt={proj.title} className="home-project-thumb" />
                  <span className="home-project-length-badge">{proj.length}</span>
                </div>
                <div className="home-project-info">
                  <div className="home-project-loc">
                    <MapPin size={14} color="#4e3f6e" />
                    <span>{proj.location}</span>
                  </div>
                  <h4 className="home-project-title">{proj.title}</h4>
                </div>
              </div>
            ))}
          </div>

          <div className="home-section-cta-wrap">
            <button
              className="btn btn-primary btn-large-cta"
              onClick={() => onNavigate('projects')}
            >
              <span>View All 50+ Projects & Photo Gallery</span>
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </section>

      {/* 7. Client Reviews & Testimonials */}
      <TestimonialsSection 
        onNavigate={onNavigate} 
        onSelectProductForEnquiry={onSelectProductForEnquiry} 
      />

      {/* 8. Bottom Call to Action Banner */}
      <section className="home-quote-banner-section">
        <div className="container">
          <div className="home-quote-banner-card">
            <div className="home-quote-banner-content">
              <span className="quote-banner-tag">Direct Manufacturing Yard • Tenkasi</span>
              <h2>Ready to Secure Your Plot or Agricultural Boundary?</h2>
              <p>
                Get a comprehensive free cost estimate with direct transportation and professional on-site erection included. Owner BS. Kannan and his technical team visit your site in Tenkasi and surrounding regions for a free on-site survey.
              </p>
              <div className="home-quote-btn-group">
                <button
                  className="btn btn-primary btn-large-cta"
                  onClick={() => onNavigate('contact')}
                >
                  <span>Request Free Site Estimate</span>
                  <ArrowRight size={18} />
                </button>
                <a
                  href="tel:8668037036"
                  className="btn btn-secondary btn-large-cta"
                >
                  <PhoneCall size={18} />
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
