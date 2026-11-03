import React, { useState, useEffect, useCallback, useRef } from 'react';
import { 
  Star, 
  Quote, 
  ChevronLeft, 
  ChevronRight, 
  BadgeCheck, 
  MapPin, 
  Sparkles, 
  PhoneCall, 
  ArrowRight, 
  Building2, 
  ShieldCheck, 
  TrendingUp, 
  CheckCircle2,
  Clock
} from 'lucide-react';

const TESTIMONIALS_DATA = [
  {
    id: 'ramanathan',
    name: 'S. Ramanathan',
    role: 'Managing Director',
    organization: 'Vasanth Logistics Hub',
    location: 'Tirunelveli Bypass, TN',
    category: 'Industrial',
    categoryLabel: 'Industrial & Commercial',
    metric: '16,500 Running Feet Delivered',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=240&auto=format&fit=crop&q=80',
    initials: 'SR',
    quote: 'We needed a secure 16,500 running feet boundary wall for our logistics park. BS. Kannan and his team handled everything seamlessly from column pit excavation to groove fitting. Laser straight alignment and 35% savings compared to conventional brick masonry.',
    stars: 5,
    tag: 'Commercial Logistics Hub'
  },
  {
    id: 'shebin',
    name: 'Shebin Joe',
    role: 'Project Director',
    organization: 'High-Tech Agro Estates',
    location: 'Shenkottai Foothills, TN',
    category: 'Agro',
    categoryLabel: 'Agro & Farmland',
    metric: '40 Acres Farm Perimeter Secured',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=240&auto=format&fit=crop&q=80',
    initials: 'SJ',
    quote: 'We are very happy with the work done by Sri Harish Cement Works. They were quick, creative, and always committed to structural strength and excellence. Protected our high-value plantation from trespassers with zero delays.',
    stars: 5,
    tag: 'Agro Estate Perimeter'
  },
  {
    id: 'vetrivel',
    name: 'Er. R. Vetrivel',
    role: 'Chief Civil Engineer',
    organization: 'Greenfield Industrial Park',
    location: 'Tuticorin Port Link, TN',
    category: 'Industrial',
    categoryLabel: 'Industrial & Commercial',
    metric: '800+ Panels Relocated with Zero Loss',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=240&auto=format&fit=crop&q=80',
    initials: 'RV',
    quote: 'What impressed our engineering management most was the relocatable advantage. When we expanded our yard, Sri Harish dismantled over 800 precast panels and reinstalled them in the new boundary with zero loss. Outstanding integrity.',
    stars: 5,
    tag: 'Industrial Expansion'
  },
  {
    id: 'pandian',
    name: 'T. Sundara Pandian',
    role: 'Estate Promoter',
    organization: 'Pandian Agro Farms (40 Acres)',
    location: 'Courtallam Hill Slopes, TN',
    category: 'Agro',
    categoryLabel: 'Agro & Farmland',
    metric: '100% Wild Cattle & Intrusion Proof',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=240&auto=format&fit=crop&q=80',
    initials: 'TP',
    quote: 'Protecting 40 acres of coconut orchards from wild cattle and trespassers was our prime concern. The interlocking precast compound wall installed by Sri Harish is impenetrable, termite-free, and erected in record time without disturbing existing trees.',
    stars: 5,
    tag: 'Farmland Protection'
  },
  {
    id: 'arumugam',
    name: 'M. Arumugam Pillai',
    role: 'Chairman & Developer',
    organization: 'Sri Vignesh Gated Layouts',
    location: 'Tenkasi Main City, TN',
    category: 'Residential',
    categoryLabel: 'Residential & Gated',
    metric: 'Textured Architectural Brick Finish',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=240&auto=format&fit=crop&q=80',
    initials: 'MA',
    quote: 'We opted for the textured brick finish panels for our gated residential layout. Our plot buyers are constantly complimenting the modern, clean look. No need for annual whitewashing or plastering repairs. Elevated the entire project value.',
    stars: 5,
    tag: 'Gated Villa Layout'
  },
  {
    id: 'sundaram',
    name: 'K. Meenakshi Sundaram',
    role: 'Senior Infrastructure Consultant',
    organization: 'Southern Highways Consortium',
    location: 'Tenkasi - Ambai Corridor, TN',
    category: 'Infrastructure',
    categoryLabel: 'Highways & Infrastructure',
    metric: 'Zero Monsoon Moisture Seepage',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=240&auto=format&fit=crop&q=80',
    initials: 'KM',
    quote: 'The low-porosity finish on Sri Harish precast panels has proven exceptional. Even after two heavy continuous monsoon seasons, there is zero moisture seepage or paint cracking. Superior M25 grade resilience and high compaction.',
    stars: 5,
    tag: 'Highway Corridor'
  },
  {
    id: 'rajeshwari',
    name: 'Er. A. Rajeshwari',
    role: 'Chief Structural Engineer',
    organization: 'Apex Civil Designs',
    location: 'Madurai Highway Project, TN',
    category: 'Infrastructure',
    categoryLabel: 'Highways & Infrastructure',
    metric: 'M30 Benchmark Compaction Test',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=240&auto=format&fit=crop&q=80',
    initials: 'AR',
    quote: 'As structural consultants, we rigorously tested the core strength of Sri Harish prestressed concrete slabs and columns. The high-frequency compaction delivers benchmark M30 performance with zero micro-cracks under load.',
    stars: 5,
    tag: 'Civil Structural Audit'
  }
];

const CATEGORIES = [
  { id: 'all', label: 'All Reviews' },
  { id: 'Industrial', label: 'Industrial & Commercial' },
  { id: 'Agro', label: 'Agro & Farmland' },
  { id: 'Residential', label: 'Residential & Gated' },
  { id: 'Infrastructure', label: 'Highways & Infrastructure' }
];

const TRUST_METRICS = [
  {
    icon: Star,
    val: '4.9 / 5.0 Rating',
    label: '180+ Verified Client Reviews',
    color: '#F59E0B'
  },
  {
    icon: Building2,
    val: '500+ Projects',
    label: 'Completed Across South TN',
    color: '#0A21C0'
  },
  {
    icon: ShieldCheck,
    val: 'M25 & M30 Grade',
    label: 'High Compaction Concrete',
    color: '#059669'
  },
  {
    icon: TrendingUp,
    val: '40% Cost Savings',
    label: 'Zero Plastering & 4X Faster',
    color: '#8384BD'
  }
];

export default function TestimonialsSection({ onNavigate }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(3);
  const [isPaused, setIsPaused] = useState(false);
  const [imgErrors, setImgErrors] = useState({});

  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  // Responsive Items Per Page
  useEffect(() => {
    const handleResize = () => {
      const w = window.innerWidth;
      if (w > 1024) {
        setItemsPerPage(3);
      } else if (w > 640) {
        setItemsPerPage(2);
      } else {
        setItemsPerPage(1);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Filtered List
  const filteredList = activeCategory === 'all' 
    ? TESTIMONIALS_DATA 
    : TESTIMONIALS_DATA.filter(item => item.category === activeCategory);

  const maxIndex = Math.max(0, filteredList.length - itemsPerPage);

  // Reset index when category changes
  const handleSelectCategory = (catId) => {
    setActiveCategory(catId);
    setCurrentIndex(0);
  };

  const handlePrev = useCallback(() => {
    setCurrentIndex(prev => (prev > 0 ? prev - 1 : maxIndex));
  }, [maxIndex]);

  const handleNext = useCallback(() => {
    setCurrentIndex(prev => (prev < maxIndex ? prev + 1 : 0));
  }, [maxIndex]);

  // Autoplay rotation every 5.5s unless hovered
  useEffect(() => {
    if (isPaused || maxIndex <= 0) return;
    const timer = setInterval(handleNext, 5500);
    return () => clearInterval(timer);
  }, [isPaused, handleNext, maxIndex]);

  // Touch handlers for mobile swipe
  const handleTouchStart = (e) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current - touchEndX.current > 50) {
      handleNext();
    }
    if (touchStartX.current - touchEndX.current < -50) {
      handlePrev();
    }
  };

  const handleImageError = (id) => {
    setImgErrors(prev => ({ ...prev, [id]: true }));
  };

  const handleTalkClick = (e) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate('contact');
    } else {
      const el = document.getElementById('contact');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.location.href = '#contact';
      }
    }
  };

  return (
    <section 
      id="testimonials" 
      className="modern-testimonials-section"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-label="Client Testimonials and Reviews"
    >
      {/* Subtle Engineering Dot Grid Pattern */}
      <div className="testimonials-grid-pattern" aria-hidden="true" />
      <div className="testimonials-ambient-glow" aria-hidden="true" />

      <div className="container testimonials-modern-container">
        {/* Section Header */}
        <div className="testimonials-header-block">
          <div className="testimonials-pill-tag">
            <Sparkles size={14} />
            <span>Real Verified Client Experiences</span>
          </div>

          <h2 className="testimonials-main-title">
            Trusted by 500+ Property Owners,{' '}
            <span className="testimonials-title-accent">Developers & Engineers</span>
          </h2>

          <p className="testimonials-subtitle">
            From 40-acre agricultural farms to heavy industrial logistic zones across South Tamil Nadu — 
            discover why leading developers choose Sri Harish Precast concrete solutions.
          </p>

          {/* Trust KPI Strip */}
          <div className="testimonials-kpi-bar" aria-label="Key Performance Indicators">
            {TRUST_METRICS.map((kpi, idx) => {
              const IconComp = kpi.icon;
              return (
                <div key={idx} className="testimonials-kpi-item">
                  <div className="testimonials-kpi-icon-wrap" style={{ color: kpi.color, background: `${kpi.color}14` }}>
                    <IconComp size={18} />
                  </div>
                  <div className="testimonials-kpi-text">
                    <span className="testimonials-kpi-val">{kpi.val}</span>
                    <span className="testimonials-kpi-label">{kpi.label}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Category Filter Tabs */}
          <div className="testimonials-filter-tabs" role="tablist" aria-label="Filter reviews by project type">
            {CATEGORIES.map((cat) => {
              const count = cat.id === 'all' 
                ? TESTIMONIALS_DATA.length 
                : TESTIMONIALS_DATA.filter(t => t.category === cat.id).length;
              const isActive = activeCategory === cat.id;

              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`testimonials-tab-btn ${isActive ? 'active' : ''}`}
                  onClick={() => handleSelectCategory(cat.id)}
                >
                  <span>{cat.label}</span>
                  <span className="testimonials-tab-count">{count}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Carousel Viewport & Cards Track */}
        <div 
          className="testimonials-carousel-viewport"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <div 
            className="testimonials-cards-track"
            style={{
              transform: `translateX(calc(-${currentIndex} * (100% + 24px) / ${itemsPerPage}))`
            }}
          >
            {filteredList.map((item) => {
              const hasErr = imgErrors[item.id];

              return (
                <div 
                  key={item.id} 
                  className="testimonial-card-item"
                  style={{
                    flex: `0 0 calc((100% - ${(itemsPerPage - 1) * 24}px) / ${itemsPerPage})`
                  }}
                >
                  <div className="testimonial-card-inner">
                    {/* Top Row: Stars & Verified Badge */}
                    <div className="testimonial-card-top-row">
                      <div className="testimonial-stars-wrap">
                        {[...Array(item.stars)].map((_, i) => (
                          <Star key={i} size={15} fill="#F59E0B" color="#F59E0B" />
                        ))}
                        <span className="testimonial-rating-num">5.0</span>
                      </div>

                      <div className="testimonial-verified-badge">
                        <BadgeCheck size={14} />
                        <span>Verified Project</span>
                      </div>
                    </div>

                    {/* Metric Highlight Banner */}
                    <div className="testimonial-metric-banner">
                      <CheckCircle2 size={13} />
                      <span>{item.metric}</span>
                    </div>

                    {/* Testimonial Quote */}
                    <div className="testimonial-quote-wrap">
                      <Quote size={22} className="testimonial-quote-icon" />
                      <p className="testimonial-quote-body">
                        "{item.quote}"
                      </p>
                    </div>

                    {/* Client Footer */}
                    <div className="testimonial-author-row">
                      {!hasErr ? (
                        <img 
                          src={item.avatar} 
                          alt={item.name} 
                          className="testimonial-author-avatar"
                          onError={() => handleImageError(item.id)}
                          loading="lazy"
                        />
                      ) : (
                        <div className="testimonial-avatar-fallback">
                          <span>{item.initials}</span>
                        </div>
                      )}

                      <div className="testimonial-author-meta">
                        <div className="testimonial-author-name">{item.name}</div>
                        <div className="testimonial-author-role">
                          {item.role} • {item.organization}
                        </div>
                        <div className="testimonial-author-loc">
                          <MapPin size={12} />
                          <span>{item.location}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Carousel Bottom Controls Bar */}
        <div className="testimonials-controls-row">
          <div className="testimonials-nav-arrows">
            <button
              type="button"
              className="testimonials-arrow-btn"
              onClick={handlePrev}
              aria-label="Previous testimonial"
              title="Previous testimonial"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              className="testimonials-arrow-btn"
              onClick={handleNext}
              aria-label="Next testimonial"
              title="Next testimonial"
            >
              <ChevronRight size={20} />
            </button>

            <span className="testimonials-counter-text">
              Showing {String(currentIndex + 1).padStart(2, '0')} of {String(filteredList.length).padStart(2, '0')}
            </span>
          </div>

          {/* Dots Indicator */}
          <div className="testimonials-dots-track" role="tablist" aria-label="Testimonial slides pagination">
            {Array.from({ length: maxIndex + 1 }).map((_, dotIdx) => (
              <button
                key={dotIdx}
                type="button"
                role="tab"
                aria-selected={currentIndex === dotIdx}
                aria-label={`Go to slide group ${dotIdx + 1}`}
                className={`testimonials-carousel-dot ${currentIndex === dotIdx ? 'active' : ''}`}
                onClick={() => setCurrentIndex(dotIdx)}
              />
            ))}
          </div>

          <div className="testimonials-pause-status">
            <Clock size={13} />
            <span>{isPaused ? 'Auto-slide paused' : 'Auto-sliding active'}</span>
          </div>
        </div>

        {/* Section Bottom Consultation Callout Banner */}
        <div className="testimonials-bottom-cta-banner">
          <div className="testimonials-cta-content">
            <div className="testimonials-cta-badge">
              <CheckCircle2 size={14} />
              <span>Direct Factory Cost Estimation</span>
            </div>
            <h3 className="testimonials-cta-title">
              Ready to Protect Your Farmland, Factory, or Residential Layout?
            </h3>
            <p className="testimonials-cta-desc">
              Get an exact running-foot cost breakdown with transport and erection included. Free on-site survey anywhere in South Tamil Nadu.
            </p>
          </div>
          <div className="testimonials-cta-actions">
            <button
              type="button"
              className="btn btn-primary btn-cta-talk"
              onClick={() => onNavigate && onNavigate('contact')}
            >
              <span>Get Free Site Estimate</span>
              <ArrowRight size={16} />
            </button>
            <a
              href="tel:8668037036"
              className="btn btn-secondary btn-cta-phone"
            >
              <PhoneCall size={15} />
              <span>Call BS. Kannan: 86680 37036</span>
            </a>
          </div>
        </div>
      </div>

      {/* Decorative Rotating "LET'S TALK NOW!" Floating Interactive Badge */}
      <button
        type="button"
        className="modern-floating-talk-badge"
        onClick={handleTalkClick}
        aria-label="Let's talk now - Request a free site survey & quote"
        title="Let's talk now - Direct Technical Enquiry"
      >
        <div className="modern-talk-rotating-ring">
          <svg viewBox="0 0 120 120" className="talk-svg-circle-text">
            <path
              id="talkCirclePathModern"
              d="M 60, 60 m -45, 0 a 45,45 0 1,1 90,0 a 45,45 0 1,1 -90,0"
              fill="none"
            />
            <text fill="#0A21C0" fontWeight="800" fontSize="8.6">
              <textPath href="#talkCirclePathModern" xlinkHref="#talkCirclePathModern" startOffset="0%" textLength="280" lengthAdjust="spacing">
                • LET'S TALK NOW! • LET'S TALK NOW! 
              </textPath>
            </text>
          </svg>
        </div>

        <div className="modern-talk-center-core">
          <div className="modern-talk-pulse-ring" />
          <PhoneCall size={19} />
        </div>

        <div className="modern-talk-tooltip">
          <span>Ready to secure your land? Let's Talk!</span>
        </div>
      </button>
    </section>
  );
}
