import React from 'react';
import { Award, CheckCircle2 } from 'lucide-react';
import '../styles/components/WhyChooseSection.css';

const ROW_ONE_ITEMS = [
  {
    id: 'cost-effective',
    num: '01',
    title: 'Cost Effective',
    badge: '40% Savings',
    image: '/images/why-choose/cost Effective.webp',
    fallbackImage: '/images/why-choose/cost Effective.png',
    tag: 'Factory Direct Sourced'
  },
  {
    id: 'rapid-installation',
    num: '02',
    title: 'Rapid Installation',
    badge: '4x Faster',
    image: '/images/why-choose/rapit installation.webp',
    fallbackImage: '/images/why-choose/rapit installation.png',
    tag: '1-Day Completion'
  },
  {
    id: 'strong-durable',
    num: '03',
    title: 'Strong & Durable',
    badge: 'M25 / M30 Grade',
    image: '/images/why-choose/strong and durable.webp',
    fallbackImage: '/images/why-choose/strong and durable.png',
    tag: 'Carbon Steel Rebar'
  },
  {
    id: 'long-lifespan',
    num: '04',
    title: 'Long Lifespan',
    badge: '50+ Years',
    image: '/images/why-choose/long life span.webp',
    fallbackImage: '/images/why-choose/long life span.png',
    tag: 'Generational Value'
  },
  {
    id: 'no-maintenance',
    num: '05',
    title: 'Zero Maintenance',
    badge: '0% Plastering',
    image: '/images/why-choose/no maintance.webp',
    fallbackImage: '/images/why-choose/no maintance.png',
    tag: 'No Annual Painting'
  }
];

const ROW_TWO_ITEMS = [
  {
    id: 'space-saving',
    num: '06',
    title: 'Space Saving',
    badge: 'Slim 50mm Profile',
    image: '/images/why-choose/space saving.webp',
    fallbackImage: '/images/why-choose/space saving.png',
    tag: 'Maximizes Plot Area'
  },
  {
    id: 'pest-fire-resistant',
    num: '07',
    title: 'Pest & Fire Proof',
    badge: '100% Immune',
    image: '/images/why-choose/pets & fire registance.webp',
    fallbackImage: '/images/why-choose/pets & fire registance.png',
    tag: 'Class-A Fire & Termite Safe'
  },
  {
    id: 'optimal-colors',
    num: '08',
    title: 'Permanent Colors',
    badge: 'UV Fade Proof',
    image: '/images/why-choose/optimal colors.webp',
    fallbackImage: '/images/why-choose/optimal colors.png',
    tag: 'Core Mineral Pigments'
  },
  {
    id: 'built-in-designs',
    num: '09',
    title: 'Built-in Designs',
    badge: '3D Textures',
    image: '/images/why-choose/buildin desing.webp',
    fallbackImage: '/images/why-choose/buildin desing.png',
    tag: 'Brick & Stone Relief'
  }
];

export default function WhyChooseSection() {
  const renderCard = (item) => (
    <div key={item.id} className="why-two-line-card">
      <div className="why-card-img-wrapper">
        <img
          src={item.image}
          alt={item.title}
          className="why-card-img"
          loading="lazy"
          onError={(e) => {
            e.target.src = item.fallbackImage;
          }}
        />
        {/* Modern 2026 High-Tech Index Tag */}
        <span className="why-card-num-chip">{item.num}</span>
        {/* Floating High-Impact Value Metric */}
        <span className="why-card-metric-badge">{item.badge}</span>
        {/* Ambient Bottom Gradient Vignette */}
        <div className="why-card-img-overlay" aria-hidden="true" />
      </div>

      <div className="why-card-content">
        <h3 className="why-card-title">{item.title}</h3>
        <div className="why-card-tag-line">
          <CheckCircle2 size={13} className="why-card-check-icon" />
          <span>{item.tag}</span>
        </div>
      </div>
    </div>
  );

  return (
    <section id="why-choose" className="why-choose-two-line-section" aria-label="Why Choose Sri Hrish Cement Works">
      <div className="container">
        {/* Modern 2026 Section Header: Architectural & Punchy */}
        <div className="why-two-line-header">
          <div className="why-header-tag-pill">
            <Award size={14} />
            <span>The SriHrish Advantage</span>
          </div>
          <h2 className="why-header-main-title">
            Why Choose <span className="why-title-gradient">SriHrish Precasting</span>?
          </h2>
          <p className="why-header-desc">
            High-tensile precast concrete engineering delivered direct from our Tenkasi plant — built 4x faster, 40% cheaper, and guaranteed for decades.
          </p>
        </div>

        {/* EXACTLY 2 LINES OF CARDS (Line 1: 5 Items | Line 2: 4 Items Centered) */}
        <div className="why-two-line-container">
          {/* LINE 1 */}
          <div className="why-row-track why-row-1" aria-label="Core Engineering Advantages">
            {ROW_ONE_ITEMS.map(renderCard)}
          </div>

          {/* LINE 2 */}
          <div className="why-row-track why-row-2" aria-label="Architectural & Durability Advantages">
            {ROW_TWO_ITEMS.map(renderCard)}
          </div>
        </div>

        {/* Mobile Swipe Hint (visible on touch devices <= 1024px) */}
        <div className="why-mobile-swipe-hint" aria-hidden="true">
          <span>← Swipe horizontally to explore all 9 advantages →</span>
        </div>

        {/* Executive Trust & Quality Seal Ribbon */}
        <div className="why-bottom-trust-strip">
          <div className="why-trust-item">
            <span className="trust-dot" />
            <span>5+ Years Precast Excellence</span>
          </div>
          <span className="trust-divider">•</span>
          <div className="why-trust-item">
            <span className="trust-dot" />
            <span>M25 / M30 Hydraulic Concrete</span>
          </div>
          <span className="trust-divider">•</span>
          <div className="why-trust-item">
            <span className="trust-dot" />
            <span>50+ Landmark Projects Completed</span>
          </div>
          <span className="trust-divider">•</span>
          <div className="why-trust-item">
            <span className="trust-dot" />
            <span>Zero Plastering & Zero Maintenance</span>
          </div>
        </div>
      </div>
    </section>
  );
}
