import React, { useState, useEffect, useCallback, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

/* --------------------------------------------------------------------------
   CELESTIAL CONSTELLATION TESTIMONIALS (MATCHING REFERENCE DESIGN)
   - Deep pure black background (#000000, matching logo black)
   - Reduced section height for a compact, elegant, high-impact viewport
   - Significantly enlarged client profile picture sizes (center ~156px, orbits 72-84px)
   - Self-contained dark glass review card with quotation marks, 5 stars, author & pagination dots inside
   - Buttery smooth 60fps auto-slide carousel with hover pause & touch swipe
   -------------------------------------------------------------------------- */

const CLIENTS_DATA = [
  {
    id: 'ajay',
    name: 'Ajay M',
    location: 'Tenkasi',
    role: 'Commercial Plot Developer',
    image: '/images/testimonila/client_ajay_m.jpg',
    stars: 5,
    quote: 'Sri Harish Cement Works supplied high-grade precast compound walls for our layout in Tenkasi. BS. Kannan supervised the entire vertical alignment and the installation was completed in just 2 days. Heavy-duty quality with zero mortar mess!',
    orbitPos: { left: '50%', top: '50%', size: 156, defaultCenter: true }
  },
  {
    id: 'kannan',
    name: 'Kannan',
    location: 'Kerala',
    role: 'Estate & Drainage Project Owner',
    image: '/images/testimonila/client_kannan.jpg',
    stars: 5,
    quote: 'Ordered heavy-duty RCC well rings and septic tank drainage rings from their Tenkasi yard. Dense, void-free concrete with exceptional curing. BS. Kannan’s team delivered on time with perfect crane offloading.',
    orbitPos: { left: '13%', top: '22%', size: 82 }
  },
  {
    id: 'manoj',
    name: 'Manoj P',
    location: 'Keelakalangal, Tenkasi',
    role: 'Agricultural Farmland Owner',
    image: '/images/testimonila/client_manoj_p.jpg',
    stars: 5,
    quote: 'Secured our 5-acre agricultural farmland with their readymade compound wall. 100% human-crafted with zero mortar mess, perfectly straight alignment, and 40% cost savings compared to traditional brick boundary.',
    orbitPos: { left: '87%', top: '22%', size: 80 }
  },
  {
    id: 'mathubalan',
    name: 'Mathubalan',
    location: 'Manur, Tirunelveli',
    role: 'Civil Project Contractor',
    image: '/images/testimonila/client_mathubalan.jpg',
    stars: 5,
    quote: 'Installed their architectural textured precast wall panels and heavy-duty cement park benches. Outstanding finish, smooth concrete contours, and extreme weather resilience against heavy rains.',
    orbitPos: { left: '89%', top: '68%', size: 84 }
  },
  {
    id: 'dhamotharan',
    name: 'S. Dhamotharan',
    location: 'Sankarankovil',
    role: 'Farm Plantation Developer',
    image: '/images/testimonila/client_dhamotharan.jpg',
    stars: 5,
    quote: 'Direct factory pricing with honest estimates and zero hidden costs. BS. Kannan personally inspected our site and his skilled human masons erected 400 running feet of boundary in a single weekend.',
    orbitPos: { left: '11%', top: '68%', size: 76 }
  },
  {
    id: 'simiyon',
    name: 'Simiyon B',
    location: 'Reddiarpatti, Tirunelveli',
    role: 'Residential Layout Secretary',
    image: '/images/testimonila/client_simiyon_b.jpg',
    stars: 5,
    quote: 'Exceptional structural strength with M25 high-grade concrete pillars. Withstood seasonal monsoons without any tilt or crack. Sri Harish Cement Works is the top choice for permanent plot security.',
    orbitPos: { left: '29%', top: '80%', size: 72 }
  }
];

// Abstract decorative client pin icons (white rounded silhouette markers matching screenshot)
const DECORATIVE_PINS = [
  { left: '32%', top: '30%', size: 28 },
  { left: '72%', top: '28%', size: 30 },
  { left: '72%', top: '78%', size: 26 }
];

export default function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef(null);

  const activeClient = CLIENTS_DATA[currentIndex];

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % CLIENTS_DATA.length);
  }, []);

  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + CLIENTS_DATA.length) % CLIENTS_DATA.length);
  }, []);

  // Auto-advance carousel every 5 seconds unless paused
  useEffect(() => {
    if (isPaused) return;
    timerRef.current = setInterval(handleNext, 5000);
    return () => clearInterval(timerRef.current);
  }, [handleNext, isPaused]);

  // Touch Swipe for mobile viewports
  const touchStartX = useRef(null);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (diff > 45) handleNext();
    else if (diff < -45) handlePrev();
    touchStartX.current = null;
  };

  return (
    <section
      className="celestial-testimonials-section"
      aria-label="Client Testimonials and Reviews"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* 1. Deep Pure Black Canvas / Galactic Starfield Backdrop */}
      <div className="celestial-starfield-backdrop" aria-hidden="true">
        <div className="celestial-stars-layer-1" />
        <div className="celestial-stars-layer-2" />
        <div className="celestial-stars-layer-3" />
        <div className="celestial-radial-nebula" />
      </div>

      <div className="container celestial-container">
        {/* 2. Compact Section Header matching Screenshot */}
        <div className="celestial-header-block">
          <h2 className="celestial-main-title">
            What Our <span className="celestial-gradient-word">Clients</span> Say
          </h2>
          <p className="celestial-subtitle">
            Our Clients send us a bunch of smiles with our services and we love them
          </p>
        </div>

        {/* 3. Floating Constellation Stage with Larger Profile Pictures */}
        <div className="celestial-constellation-stage">
          {/* Central Active Avatar Spotlight (Large 156px frame with Glowing Purple Ring) */}
          <div
            className="celestial-center-spotlight"
            title={`${activeClient.name} • ${activeClient.location}`}
          >
            <div className="celestial-center-glow-aura" />
            <div className="celestial-center-avatar-frame">
              <img
                src={activeClient.image}
                alt={activeClient.name}
                className="celestial-center-avatar-img"
              />
            </div>
          </div>

          {/* Orbiting Client Avatars Distributed Across Space (Enlarged 72px-84px) */}
          {CLIENTS_DATA.map((client, idx) => {
            const isActive = idx === currentIndex;
            if (isActive) return null;

            return (
              <button
                key={client.id}
                type="button"
                className="celestial-orbit-avatar"
                style={{
                  left: client.orbitPos.left,
                  top: client.orbitPos.top,
                  width: `${client.orbitPos.size}px`,
                  height: `${client.orbitPos.size}px`,
                  animationDelay: `${(idx * 0.7).toFixed(1)}s`,
                }}
                onClick={() => setCurrentIndex(idx)}
                aria-label={`View review from ${client.name} in ${client.location}`}
                title={`${client.name} (${client.location})`}
              >
                <img
                  src={client.image}
                  alt={client.name}
                  className="celestial-orbit-img"
                />
                <span className="celestial-avatar-tooltip">
                  <strong>{client.name}</strong>
                  <span>{client.location}</span>
                </span>
              </button>
            );
          })}

          {/* Abstract Decorative White User Silhouette Pins from Screenshot */}
          {DECORATIVE_PINS.map((pin, i) => (
            <div
              key={i}
              className="celestial-decor-pin"
              style={{
                left: pin.left,
                top: pin.top,
                width: `${pin.size}px`,
                height: `${pin.size}px`,
                animationDelay: `${i * 1.2}s`,
              }}
              aria-hidden="true"
            >
              <svg viewBox="0 0 24 24" fill="currentColor">
                <circle cx="12" cy="8" r="4.2" />
                <path d="M12 14c-4.4 0-8 2.2-8 5v1h16v-1c0-2.8-3.6-5-8-5z" />
              </svg>
            </div>
          ))}
        </div>

        {/* 4. Compact Testimonial Speech Card Box matching Screenshot */}
        <div className="celestial-review-card-wrapper">
          <div className="celestial-review-card">
            {/* Top Left Quotation Mark */}
            <span className="celestial-quote-symbol quote-start" aria-hidden="true">
              “
            </span>

            {/* Review Quote Body */}
            <p className="celestial-quote-text">
              {activeClient.quote}
            </p>

            {/* 5 Gold Star Rating */}
            <div className="celestial-stars-rating" aria-label="5 out of 5 stars">
              {'★'.repeat(activeClient.stars)}
            </div>

            {/* Author Attribution with Location */}
            <div className="celestial-author-attribution">
              <span className="author-dash">-</span>
              <strong className="author-name">{activeClient.name}</strong>
              <span className="author-location"> • {activeClient.location}</span>
            </div>

            {/* Carousel Pagination Dots inside Card matching Screenshot */}
            <div className="celestial-pagination-dots" role="tablist" aria-label="Client reviews pagination">
              {CLIENTS_DATA.map((client, dotIdx) => (
                <button
                  key={client.id}
                  type="button"
                  role="tab"
                  aria-selected={currentIndex === dotIdx}
                  aria-label={`Show testimonial from ${client.name}`}
                  className={`celestial-dot-btn ${currentIndex === dotIdx ? 'active' : ''}`}
                  onClick={() => setCurrentIndex(dotIdx)}
                />
              ))}
            </div>

            {/* Bottom Right Quotation Mark */}
            <span className="celestial-quote-symbol quote-end" aria-hidden="true">
              ”
            </span>

            {/* Carousel Side Navigation Arrow Buttons */}
            <button
              type="button"
              className="celestial-nav-arrow arrow-left"
              onClick={handlePrev}
              aria-label="Previous client review"
              title="Previous Review"
            >
              <ChevronLeft size={20} />
            </button>

            <button
              type="button"
              className="celestial-nav-arrow arrow-right"
              onClick={handleNext}
              aria-label="Next client review"
              title="Next Review"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
