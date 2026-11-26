import React from 'react';
import HeroSlider from '../components/HeroSlider';
import OwnerSection from '../components/OwnerSection';
import WhyChooseSection from '../components/WhyChooseSection';
import TestimonialsSection from '../components/TestimonialsSection';
import OffersSection from '../components/OffersSection';
import { 
  ArrowRight, 
  Layers, 
  PhoneCall,
  Camera,
  Maximize2
} from 'lucide-react';

export default function HomePage({ bootstrap, onNavigate, onSelectProductForEnquiry, onOrderProduct, onApplyOffer, onOpenAboutModal }) {
  // Top 3 featured precast items for quick preview (live from CRM or fallback)
  const FEATURED_PRODUCTS = bootstrap?.products?.length
    ? bootstrap.products.slice(0, 3).map((p) => ({
        id: p.id,
        title: p.title,
        tag: p.menuTag,
        grade: p.grade,
        image: p.image,
        fallbackImage: p.fallbackImage || p.image,
        desc: p.desc,
        unitPrice: p.unitPrice,
        unitType: p.unitType,
      }))
    : [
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

  // Minimal 4-photo showcase on Home Page (Pure Images - No Place Names)
  const HOME_MINIMAL_GALLERY = bootstrap?.projectImages?.length
    ? bootstrap.projectImages.slice(0, 4).map((img) => ({ id: img.id, src: img.imageUrl }))
    : [
    { id: 1, src: '/images/IMG_20260214_153436.jpg' },
    { id: 2, src: '/images/IMG_20240922_125137.jpg' },
    { id: 3, src: '/images/IMG_20230517_102927.jpg' },
    { id: 4, src: '/images/tn_farm_compound_wall_1792641295907.jpg' },
  ];

  return (
    <div className="home-page-view">
      {/* 1. Hero Section with Cinematic Sliding Images */}
      <HeroSlider
        slides={bootstrap?.heroSlides}
        onOpenEnquiry={() => onNavigate('contact')}
        onExploreProjects={() => onNavigate('projects')}
        onNavigate={onNavigate}
      />

      {/* 2. Leadership & About Sri Hrish Precasting Preview */}
      <OwnerSection
        onNavigateAbout={() => onNavigate('about')}
        onOpenAboutModal={onOpenAboutModal}
      />

      {/* 4. Featured Products Teaser (Hotel Menu Highlights) */}
      <section className="section-padding home-products-preview-section">
        <div className="container">
          <div className="section-header">
            <div className="section-tag">
              <Layers size={14} />
              <span>Core Factory Specialization</span>
            </div>
            <h2 className="section-title">
              Certified Precast Concrete Solutions
            </h2>
            <p className="section-subtitle">
              Engineered with high-compaction M25/M30 concrete, ribbed steel cages, and tested for 50+ years decadal structural stability.
            </p>
          </div>

          <div className="home-products-preview-grid">
            {FEATURED_PRODUCTS.map((prod) => (
              <div key={prod.id} className="home-prod-card">
                <div className="home-prod-img-wrap">
                  <picture>
                    <source srcSet={prod.image} type="image/webp" />
                    <img
                      src={prod.fallbackImage}
                      alt={prod.title}
                      className="home-prod-img"
                      loading="lazy"
                    />
                  </picture>
                  <span className="home-prod-tag">{prod.tag}</span>
                </div>
                <div className="home-prod-body">
                  <span className="home-prod-grade">{prod.grade}</span>
                  <h3 className="home-prod-title">{prod.title}</h3>
                  <p className="home-prod-desc">{prod.desc}</p>
                  <div className="home-prod-actions">
                    <button
                      className="btn btn-outline btn-sm"
                      onClick={() => onNavigate('products')}
                    >
                      <span>Specifications</span>
                    </button>
                    {onOrderProduct && (
                      <button
                        className="btn btn-primary btn-sm"
                        onClick={() => onOrderProduct(prod)}
                      >
                        <span>Order Online</span>
                      </button>
                    )}
                    <button
                      className="btn btn-outline btn-sm"
                      onClick={() => onSelectProductForEnquiry && onSelectProductForEnquiry(prod.id)}
                    >
                      <span>Free Estimate</span>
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

      {/* 5. Why Choose Sri Hrish Cement Works? (Bento Grid) */}
      <WhyChooseSection />

      {/* 6. Real Site Photography Minimal Preview (Pure Images Only - No Place Names) */}
      <section className="section-padding home-gallery-preview-section">
        <div className="container">
          <div className="section-header">
            <div className="section-tag">
              <Camera size={14} />
              <span>Real Site Photography</span>
            </div>
            <h2 className="section-title">
              On-Site Precast Engineering Gallery
            </h2>
            <p className="section-subtitle">
              Authentic on-site photographs from our executed precast compound wall installations and manufacturing casting yard.
            </p>
          </div>

          {/* Minimal 4-Photo Showcase (Pure Image Only - No Place Names) */}
          <div className="home-minimal-gallery-grid">
            {HOME_MINIMAL_GALLERY.map((item, idx) => (
              <div
                key={item.id}
                className="home-minimal-photo-card"
                onClick={() => onNavigate('projects')}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && onNavigate('projects')}
                aria-label={`View photo ${idx + 1} in full projects gallery`}
              >
                <div className="home-minimal-photo-frame">
                  <img
                    src={item.src}
                    alt="Sri Hrish Precast Wall Installation"
                    className="home-minimal-photo-img"
                    loading="lazy"
                  />
                  <div className="home-minimal-hover-veil">
                    <div className="home-minimal-expand-icon">
                      <Maximize2 size={20} color="#FFFFFF" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* View All Projects Button (Navigates to Project Page) */}
          <div className="home-section-cta-wrap">
            <button
              type="button"
              className="btn btn-primary btn-large-cta"
              onClick={() => onNavigate('projects')}
            >
              <span>View All Projects & Complete Photo Gallery</span>
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </section>

      {/* 7. Client Reviews & Testimonials */}
      <TestimonialsSection 
        reviews={bootstrap?.reviews}
        onNavigate={onNavigate} 
        onSelectProductForEnquiry={onSelectProductForEnquiry} 
      />

      {/* 7b. Active Offers Section (Renders ONLY when active offers exist in DB) */}
      <OffersSection
        offers={bootstrap?.offers}
        onApplyOffer={(code) => (onApplyOffer ? onApplyOffer(code) : onNavigate('checkout'))}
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
